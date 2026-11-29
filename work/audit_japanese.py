from pathlib import Path
from collections import Counter,defaultdict
import json,re,unicodedata
root=Path('.');cats=['japanese','hackers_n3','darakwon_n3','darakwon_n4','joayo'];rows=[];issues=[]
for cat in cats:
 for p in sorted((root/'public'/cat).glob('*.txt')):
  for n,line in enumerate(p.read_text().splitlines(),1):
   if not line.strip():continue
   c=[v.strip() for v in line.split('\t')];r={'category':cat,'file':str(p),'line':n,'columns':c,'word':c[1] if len(c)>1 else '', 'reading':c[2] if len(c)>2 else '', 'meaning':c[3] if len(c)>3 else ''};rows.append(r)
   reasons=[]
   if len(c)<4:reasons.append('fewer_than_four_columns')
   if len(c)>4 and any(c[4:]):reasons.append('extra_nonempty_columns')
   if not r['word']:reasons.append('missing_word')
   if not r['reading']:reasons.append('missing_reading')
   if not r['meaning']:reasons.append('missing_meaning')
   if re.search('[가-힣一-鿿]',r['reading']):reasons.append('non_kana_reading')
   if re.search(r'updated|update|https?://|<html',line,re.I):reasons.append('placeholder_or_html')
   if reasons:issues.append({**r,'reasons':reasons})
byword=defaultdict(list)
for r in rows:byword[r['word']].append(r)
conflicts=[]
for word,rs in byword.items():
 readings=defaultdict(list)
 for r in rs:
  readings[r['reading']].append(r)
 if len(readings)>1:conflicts.append({'word':word,'variants':[{'reading':k,'meanings':list(dict.fromkeys(r['meaning'] for r in v)),'occurrences':[f"{r['file']}:{r['line']}" for r in v]} for k,v in readings.items()]})
data=json.loads(Path('src/data/kanji.json').read_text());pending=json.loads(Path('src/data/kanji-pending.json').read_text());urls=defaultdict(list)
for k,v in data.items():urls[v['sourceUrl']].append((k,v))
sourceconflicts=[{'url':url,'entries':e} for url,e in urls.items() if len({v.get('reading') for k,v in e})>1]
summary={'rows':len(rows),'files':len({r['file'] for r in rows}),'unique_words':len(byword),'unique_word_reading_pairs':len({(r['word'],r['reading']) for r in rows}),'issues':len(issues),'reason_counts':dict(Counter(reason for r in issues for reason in r['reasons'])),'multiple_readings':len(conflicts),'kanji_entries':len(data),'kanji_pending':pending,'kanji_source_conflicts':sourceconflicts}
for name,obj in [('audit-summary',summary),('audit-issues',issues),('audit-reading-variants',conflicts),('audit-rows',rows)]:Path('work/'+name+'.json').write_text(json.dumps(obj,ensure_ascii=False,indent=2))
print(json.dumps(summary,ensure_ascii=False,indent=2))
print('READING VARIANTS')
for x in conflicts:print(x['word'],[(v['reading'],v['meanings'][:3]) for v in x['variants']])
