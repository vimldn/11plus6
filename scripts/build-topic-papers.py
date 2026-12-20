"""Build topic practice paper PDFs from tmp/pdfs/topic-papers.json.
Export first: npx tsx --tsconfig tsconfig.json scripts/export-topic-papers.ts"""
from pathlib import Path
import json,re,html
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.enums import TA_LEFT

ROOT=Path(__file__).resolve().parents[1]
papers=json.loads((ROOT/'tmp/pdfs/topic-papers.json').read_text())
for n,f in [('Body','DejaVuSans.ttf'),('Bold','DejaVuSans-Bold.ttf')]:
 pdfmetrics.registerFont(TTFont(n,'/usr/share/fonts/truetype/dejavu/'+f))
W,H=595.276,841.89
GREEN=HexColor('#153f35'); INK=HexColor('#233b34'); MUTED=HexColor('#58645d'); GOLD=HexColor('#bb934f')
style=ParagraphStyle('body',fontName='Body',fontSize=10.5,leading=16,textColor=INK)
small=ParagraphStyle('small',parent=style,fontSize=8.5,leading=13,textColor=MUTED)
class Book:
 def __init__(self,path,title,label):
  self.c=canvas.Canvas(str(path),pagesize=(W,H));self.c.setTitle(title);self.c.setAuthor('11 Plus Exam Papers');self.title=title;self.label=label;self.page=0;self.new()
 def new(self):
  if self.page:self.footer();self.c.showPage()
  self.page+=1;self.y=755
  self.c.setFillColor(GREEN);self.c.rect(0,H-61,W,61,fill=1,stroke=0)
  self.c.setFillColor(HexColor('#ffffff'));self.c.setFont('Bold',12);self.c.drawString(44,H-29,'11 PLUS EXAM PAPERS')
  self.c.setFont('Body',8);self.c.drawRightString(W-44,H-29,self.label)
 def footer(self):
  self.c.setStrokeColor(HexColor('#d7ded7'));self.c.line(44,48,W-44,48)
  self.c.setFillColor(MUTED);self.c.setFont('Body',8);self.c.drawString(44,33,'Original topic practice | 20 December 2026 | 11plusexampapers.com');self.c.drawRightString(W-44,33,str(self.page))
 def p(self,text,kind=style,gap=10):
  text=re.sub(r'\[([^]]+)\]\(([^)]+)\)',r'\1 (\2)',text)
  text=text.replace('–','-').replace('—','-').replace('\u2011','-')
  p=Paragraph(html.escape(text),kind);_,h=p.wrap(W-88,700)
  if self.y-h<66:self.new()
  p.drawOn(self.c,44,self.y-h);self.y-=h+gap
 def heading(self,text):
  self.p(text,ParagraphStyle('h',fontName='Bold',fontSize=15,leading=21,textColor=GREEN),14)
 def titleblock(self):
  self.p(self.title,ParagraphStyle('title',fontName='Bold',fontSize=24,leading=30,textColor=GREEN),18)
 def lines(self,n=3):
  for _ in range(n):
   self.c.setStrokeColor(HexColor('#dde3dc'));self.c.line(44,self.y-15,W-44,self.y-15);self.y-=25
 def save(self):self.footer();self.c.save()

out=ROOT/'public/papers';out.mkdir(exist_ok=True)
for paper in papers:
 qs=paper['questions']
 for answers in [False,True]:
  suffix='worked-answers' if answers else 'practice'
  b=Book(out/f"{paper['id']}-{suffix}.pdf",paper['title']+(': worked answers' if answers else ': question booklet'),'WORKED ANSWERS' if answers else 'QUESTION BOOKLET')
  b.titleblock()
  b.p(f"{len(qs)} original questions for 11 Plus preparation. Supports families preparing for tests taken in 2027. Not an official paper, past paper or school-specific mock.")
  b.p('Covers: '+paper['scope'])
  b.p('Use untimed first. '+('Check the method as well as the final answer, then return to the linked guide for teaching and more questions.' if answers else 'Work on paper, show your reasoning and keep the separate answer booklet closed until you finish.'))
  b.p('More free papers and online practice: https://www.11plusexampapers.com/papers',small)
  b.p('Questions are selected from our original, checked skill guides. © 2026 11 Plus Exam Papers.',small)
  if not answers:b.p('Name: __________________________    Date: __________________')
  b.new()
  number=0;last=None
  for q in qs:
   number+=1
   if q['source']!=last:
    title=q['sourceTitle'].replace('11+ ','').split(':')[0]
    if b.y<230:b.new()  # keep each heading with its first question
    b.heading(title);last=q['source']
   text=q['text']
   if answers:
    opts=q.get('options') or []
    parts=[f'{number}. {text}']+[f"   {'ABCD'[i]}) {o}" for i,o in enumerate(opts)]+['Answer: '+q['answer']]+(['Why: '+q['explanation']] if q.get('explanation') else [])
    total=18
    for part in parts:
     total+=Paragraph(html.escape(part),style).wrap(W-88,700)[1]+10
    if b.y-total<66:b.new()
    b.p(parts[0],ParagraphStyle('q',parent=style,fontName='Bold'),5)
    for part in parts[1:]:b.p(part,gap=5)
    b.y-=12
   else:
    opts=q.get('options') or []
    p=Paragraph(html.escape(f'{number}. {text}'),style);_,height=p.wrap(W-88,700)
    need=height+(len(opts)*20+40 if opts else 90)
    if b.y-need<66:b.new()
    b.p(f'{number}. {text}',gap=4)
    if opts:
     b.p('\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0'.join(f"{'ABCD'[i]}) {o}" for i,o in enumerate(opts)),gap=4)
     b.p('Answer: ______',small,gap=14)
    else:
     b.lines(3);b.y-=12
  b.save()
 print('built',paper['id'],len(qs))
