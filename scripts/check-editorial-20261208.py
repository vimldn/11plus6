"""Focused release gate: built HTML by default, or live origin as first argument."""
import json,sys,urllib.request,urllib.parse,xml.etree.ElementTree as ET
from pathlib import Path
from fractions import Fraction
from decimal import Decimal, ROUND_HALF_UP
from bs4 import BeautifulSoup
base='https://www.11plusexampapers.com'
live=sys.argv[1].rstrip('/') if len(sys.argv)>1 else None
queue=json.loads(Path('docs/editorial-queue-2026-12-02.json').read_text())
items=[x for x in queue['items'] if x['number'] in (11,23,57)]
def get(path):
 if live:
  with urllib.request.urlopen(live+path,timeout=40) as r:
   assert r.status==200
   assert 'noindex' not in r.headers.get('X-Robots-Tag','')
   return r.read()
 return Path('.next/server/app'+('/index' if path=='/' else path)+('.body' if path.endswith('.xml') else '.html')).read_bytes()
xml=get('/sitemap.xml');urls=[x.text for x in ET.fromstring(xml).findall('.//{*}loc')]
assert len(urls)==len(set(urls))==263
assert not any(any(t in u for t in ['/tutors','/tutor/','/api/','/quiz','preview','__qa']) for u in urls)
parents={11:'/mock-exams',23:'/papers',57:'/subjects/maths'}
original={11:'2025-06-11',23:'2026-12-08',57:'2026-12-08'}
results=[]
for item in items:
 path=urllib.parse.urlsplit(item['canonical']).path;s=BeautifulSoup(get(path),'html.parser')
 assert [h.get_text() for h in s.select('h1')]==[item['approvedTitle']]
 assert s.select_one('link[rel=canonical]')['href']==base+path
 assert s.select_one('meta[name=description]')['content']
 assert all('noindex' not in m.get('content','') for m in s.select('meta[name=robots]'))
 assert base+path in urls
 assert 'fictional editorial persona' in s.get_text()
 art='/blog-artwork/'+path.split('/')[-1]+'.webp'
 assert s.select_one('meta[property="og:image"]')['content']==base+art
 assert s.select_one('meta[name="twitter:image"]')['content']==base+art
 schemas=[json.loads(n.string) for n in s.select('script[type="application/ld+json"]')]
 nodes=[node for schema in schemas for node in schema.get('@graph',[schema])]
 article=next(n for n in nodes if n.get('@type') in ['Article','BlogPosting'])
 assert article['image']==[base+art]
 assert article['datePublished'].startswith(original[item['number']])
 assert article['dateModified'].startswith('2026-12-08')
 assert s.select_one('main img')['src']==art
 assert any(a.get('href')==parents[item['number']] for a in s.select('a'))
 if not live and item['number'] in (11,23):
  assert path in Path({11:'app/mock-exams/MockExamsClient.tsx',23:'app/papers/PapersClient.tsx'}[item['number']]).read_text()
 else:
  parent=BeautifulSoup(get(parents[item['number']]),'html.parser')
  assert parent.select_one('a[href="'+path+'"]')
 assert not any('/tutor' in a.get('href','') for a in s.select('a'))
 for a in s.select('main a[href^="/"]'):
  target=urllib.parse.urlsplit(a['href']).path
  assert base+target in urls or Path('public'+target).is_file() or (target=='/quiz' and Path('app/quiz/page.tsx').is_file()),target
 assert len(s.select('details'))=={11:0,23:3,57:5}[item['number']]
 for suffix in ['.webp','-600.webp']:
  p='/blog-artwork/'+path.split('/')[-1]+suffix
  data=urllib.request.urlopen(live+p,timeout=20).read() if live else Path('public'+p).read_bytes()
  assert data[:4]==b'RIFF' and data[8:12]==b'WEBP'
 results.append({'number':item['number'],'canonical':base+path,'metadata':True,'reciprocalLinks':True,'artwork':True,'answers':len(s.select('details'))})

for p in ['/papers/maths-practice.pdf','/papers/maths-worked-answers.pdf']:
 data=urllib.request.urlopen(live+p,timeout=20).read() if live else Path('public'+p).read_bytes()
 assert data.startswith(b'%PDF')
print(json.dumps({'scope':live or 'production build','sitemapUrls':len(urls),'articles':results,'pdfPairs':1},indent=2))

# Independent arithmetic checks using exact rational/decimal arithmetic, plus geometric enumeration.
assert 3*30+3*20==150 and 2*20+30==70
assert Decimal('7.50')*4==Decimal('30') and Decimal('6.25')*4==Decimal('25')
assert Fraction(3,4)*28==21 and Fraction(21)/Fraction(3,4)==28
assert 6*Fraction(1,2)==3
assert sum([7,3,7,3])==sum([6,4,6,4])==20
assert len([(x,y) for x in range(7) for y in range(3)])==21
assert len([(x,y) for x in range(6) for y in range(4)])==24
assert 48+27==50+25==75 and 50+27==77
