"""Focused release gate: built HTML by default, or live origin as first argument."""
import json,sys,urllib.request,urllib.parse,xml.etree.ElementTree as ET
from pathlib import Path
from fractions import Fraction
from decimal import Decimal, ROUND_HALF_UP
from bs4 import BeautifulSoup
base='https://www.11plusexampapers.com'
live=sys.argv[1].rstrip('/') if len(sys.argv)>1 else None
queue=json.loads(Path('docs/editorial-queue-2026-12-02.json').read_text())
items=[x for x in queue['items'] if x['number'] in (12,54,68)]
def get(path):
 if live:
  with urllib.request.urlopen(live+path,timeout=40) as r:
   assert r.status==200
   assert 'noindex' not in r.headers.get('X-Robots-Tag','')
   return r.read()
 return Path('.next/server/app'+('/index' if path=='/' else path)+('.body' if path.endswith('.xml') else '.html')).read_bytes()
xml=get('/sitemap.xml');urls=[x.text for x in ET.fromstring(xml).findall('.//{*}loc')]
assert len(urls)==len(set(urls))==261
assert not any(any(t in u for t in ['/tutors','/tutor/','/api/','/quiz','preview','__qa']) for u in urls)
parents={12:'/mock-exams',54:'/subjects/maths',68:'/subjects/english'}
original={12:'2025-06-18',54:'2026-10-21',68:'2026-11-03'}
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
 assert article['dateModified'].startswith('2026-12-05')
 assert s.select_one('main img')['src']==art
 assert any(a.get('href')==parents[item['number']] for a in s.select('a'))
 if not live and item['number']==12:
  assert path in Path('app/mock-exams/MockExamsClient.tsx').read_text()
 else:
  parent=BeautifulSoup(get(parents[item['number']]),'html.parser')
  assert parent.select_one('a[href="'+path+'"]')
 assert not any('/tutor' in a.get('href','') for a in s.select('a'))
 for a in s.select('main a[href^="/"]'):
  target=urllib.parse.urlsplit(a['href']).path
  assert base+target in urls or Path('public'+target).is_file() or (target=='/quiz' and Path('app/quiz/page.tsx').is_file()),target
 assert len(s.select('details'))=={12:1,54:11,68:4}[item['number']]
 for suffix in ['.webp','-600.webp']:
  p='/blog-artwork/'+path.split('/')[-1]+suffix
  data=urllib.request.urlopen(live+p).read() if live else Path('public'+p).read_bytes()
  assert data[:4]==b'RIFF' and data[8:12]==b'WEBP'
 results.append({'number':item['number'],'canonical':base+path,'metadata':True,'reciprocalLinks':True,'artwork':True,'answers':len(s.select('details'))})
# Independently recalculate new and retained maths examples.
assert 6*8-13==35 and (30-3)*60/24==67.5
assert divmod(7*12-29,5)==(11,0) and divmod(7*12-31,5)==(10,3)
assert 2000-5*175-3*60==945 and 360-5*45==135
assert 13*60+48+57+18==15*60+3
assert (87+7)//8==11 and 11*8-87==1
assert 180*(1-Fraction(1,3))*(1-Fraction(1,4))==90
assert 48*Fraction(3,4)+Fraction(7,2)==Fraction(79,2)
assert (83-29+7)//8==7 and divmod(3*18-7,4)==(11,3)
assert (37+4+7)//8==6 and 420-5*60==120 and (30-6)*7==168
assert 3000-(4*365+680)==860
assert 72-24-24==24 and 72-24-36==12 and (102+15)//16==7
for p in ['/papers/maths-practice.pdf','/papers/maths-worked-answers.pdf']:
 data=urllib.request.urlopen(live+p).read() if live else Path('public'+p).read_bytes()
 assert data.startswith(b'%PDF')
print(json.dumps({'scope':live or 'production build','sitemapUrls':len(urls),'articles':results,'independentMathsChecks':'new examples and retained worked/practice answers','pdfPairs':1},indent=2))
