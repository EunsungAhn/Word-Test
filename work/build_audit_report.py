import json,re,collections
from pathlib import Path
rows=json.loads(Path('work/audit-rows.json').read_text());sources=json.loads(Path('work/audit-naver.json').read_text());findings=[]
def source(q):
 s=next((s for s in sources if s['query']==q),None)
 if not s:return None
 for r in s['rows']:
  for link in r['links']:
   if '/entry/jako/' in link['url']:return link['url']
 return s['url']
def add(kind,word,field,old,new,reason,q=None,level='수정 권고'):
 matches=[r for r in rows if r['word']==word and r.get(field)==old]
 if not matches:return
 findings.append({'type':kind,'level':level,'word':word,'field':field,'before':old,'suggested':new,'reason':reason,'source':source(q) if q else None,'locations':[{'file':r['file'],'line':r['line']} for r in matches]})
for w,o,n,q in [
 ('上げる','げる','あげる','上げる'),('楽だ','くだ','らくだ','楽'),('お祈り','おいのおり','おいのり','お祈り'),('利用','りょう','りよう','利用'),('飲酒','いんしゅう','いんしゅ','飲酒'),('静かだ','しずくだ','しずかだ','静か'),('一人で','ひとりて','ひとりで','一人で'),('自分で','じぶんて','じぶんで','自分で'),('試験に受かる','しけんにかかる','しけんにうかる','受かる'),('何か','なに','なにか','何か'),('誰か','だれ','だれか','誰か'),('早朝','あさはや','そうちょう','早朝'),('不満だ','ふまだん','ふまんだ','不満'),('他の人','ほかのでひと','ほかのひと','他'),('漫画学','まんかがく','まんががく','漫画'),('お腹が空く','おなかがあく','おなかがすく','お腹が空く'),('お祭り','まつ','おまつり','お祭り'),('お腹が痛い','おなかいたい','おなかがいたい','お腹が痛い'),('お腹がぺこぺこだ','おなかはぺこぺこだ','おなかがぺこぺこだ','お腹がぺこぺこ')]:
 add('독음',w,'reading',o,n,'표제어 전체를 읽을 때 가나·조사·탁음·장음이 누락되거나 맞지 않음. 복합 표현은 사전의 기본어와 문장 구성을 함께 대조.',q)
for old,new,reading,q in [('기분','気分','きぶん','気分'),('발명','発明','はつめい','発明'),('선배','先輩','せんぱい','先輩')]:add('표제어',old,'reading',reading,new+' / '+reading,'일본어 표제어 열에 한국어가 들어가 있음.',q)
add('표제어','両親]','word','両親]','両親','닫는 대괄호가 잘못 붙음.')
for w,rd,new,q in [('下げろ','さげる','下げる','下げる'),('取り付けろ','とりつける','取り付ける','取り付ける')]:add('표제어·독음',w,'reading',rd,new+' / '+rd,'현재 표제어는 명령형(~해라), 읽기와 뜻은 사전형. 사전형 학습 의도라면 표제어 수정.',q)
add('표제어·뜻','だらしなくない','meaning','칠칠치 못하다, 야무지지 못하다','だらしない / だらしない / 칠칠치 못하다, 야무지지 못하다','불필요한 부정이 더 붙어 제시된 뜻과 반대가 됨.','だらしない')
add('표제어','前をもって','word','前をもって','前もって','사전에 제시된 부사 표기와 다름.','前もって')
add('표제어·독음','上手にお話せます','word','上手にお話せます','上手に話せます / じょうずにはなせます','제시된 뜻과 독음에 맞는 표기에는 お가 없음. 존경·겸양 표현으로 바꾸려는 경우에는 문장 전체를 별도로 검토해야 함.','話せる')
for w,o,n,q in [('試合','시험, 경기','시합, 경기','試合'),('吠える','짓다','짖다','吠える'),('駐車場','주차','주차장','駐車場'),('隣','옆, 겉','옆, 이웃','隣'),('昼間','점심, 낮','낮, 낮 동안','昼間')]:add('뜻',w,'meaning',o,n,'원문의 뜻 또는 한국어 표기가 잘못되었거나 불필요한 뜻이 섞임.',q)
for w,o,n in [('入る','들어가지, 들어오다','들어가다, 들어오다'),('入る','들어갈다','들어가다'),('入る','들어가지','들어가다'),('直後','직후s','직후'),('直接','직접s','직접'),('政治','정치s','정치'),('畳む','접다, 개だ','접다, 개다'),('あて先','수수인','수취인 또는 수신인'),('テイクアウト','테イクアウト','테이크아웃'),('ぎりぎり','빼듯한, 아슬아슬','빠듯한, 아슬아슬'),('たいてい','대게, 대체로','대개, 대체로'),('コミュニケーション','커뮤니케ーション','커뮤니케이션'),('パーセント','퍼セント','퍼센트'),('バス','바ス, 목욕(탕)','배스, 목욕(탕)'),('スパゲッティ','스파ゲ티','스파게티'),('わがまま','제멋대로 굼','제멋대로 행동함')]:add('한국어 오타',w,'meaning',o,n,'한국어 설명에 오타 또는 일본 문자가 섞여 있음.')
# Mixed-script readings are distinguished from intentionally reversed kanji-writing drills.
replacements={
 'シャワーをあびる':'シャワーをあびる','仕事に行く':'しごとにいく','気に入る':'きにいる','手に入る':'てにはいる／てにいる（용례 확인）','火が通っていない':'ひがとおっていない','夜が明ける':'よがあける','日のぼる':'日が昇る / ひがのぼる','気に入っている':'きにいっている','気温が高い':'きおんがたかい','力を入れる':'ちからをいれる','旅に出る':'たびにでる'}
for w,new in replacements.items():
 for rd in dict.fromkeys(r['reading'] for r in rows if r['word']==w and re.search('[一-鿿]',r['reading'])):
  add('혼합 독음',w,'reading',rd,new,'요미가나에 읽지 않은 한자가 남아 있음. 완전한 가나 표기로 정리 필요. 手に入る는 사전의 てにいる 표기도 있어 용례 확인 필요.',w if w in {s['query'] for s in sources} else None)
add('표제어 중복','通ってははいけない','word','通ってははいけない','通ってはいけない / とおってはいけない','금지 표현의 は가 중복되고 요미가나에도 한자가 남아 있음.','通る')
add('표제어 중복','渡ってはいけない','reading','わたってははいけない','わたってはいけない','요미가나의 は가 중복됨.','渡る')
# Editorial choices that should not be silently treated as wrong.
add('추가 검토','だるい','meaning','나른하다, 지루하다','나른하다, 노곤하다 중심으로 정리 검토','네이버 정식 사전의 중심 뜻은 몸이 나른한 상태. 지루하다는 구어·문맥 범위를 확인해야 함.','だるい','문맥 검토')
add('추가 검토','立つ','meaning','(건물이) 서다, 지어지다','建つ 사용 여부 검토','건물이 세워진다는 뜻의 建つ와 일반적인 立つ를 구분해 학습하는 편이 명확함.','建つ','문맥 검토')
add('추가 검토','いたずら好きだ','reading','いたずらすきだ','いたずらずきだ','복합어 好き의 연탁 후보. 네이버에서 해당 복합어 전체의 독음을 직접 확인하지 못했으므로 확정 교정과 구분.',None,'추가 사전 확인')
add('학습 범위','ご自由に行う','reading','ごじゆうに','ご自由に만 제시하거나, 전체 읽기 ごじゆうにおこなう로 정리','표제어의 行う가 읽기와 뜻에서 빠짐. 의도한 학습 범위를 확인해야 함.','ご自由に','편집 의도 확인')
# Honorific prefixes and copula omission: list separately, never classify as incorrect without intent.
prefix=[];stems=[]
for r in rows:
 if r['file'].endswith('한자단어.txt'):continue
 w,rd=r['word'],r['reading']
 if w.startswith(('お','ご')) and rd and not rd.startswith(w[0]) and not re.search('[一-鿿가-힣]',rd) and len(r['columns'])>=4:prefix.append(r)
 if w.endswith('だ') and not rd.endswith('だ') and re.fullmatch('[ぁ-ゖァ-ヺー]+',rd):stems.append(r)
summary=json.loads(Path('work/audit-summary.json').read_text());summary['findings']=len(findings);summary['flagged_occurrences']=sum(len(f['locations']) for f in findings);summary['source_searches']=len(sources);summary['unique_source_queries']=len({s['query'] for s in sources});summary['kanji_live_rechecks']=20;summary['prefix_occurrences']=len(prefix);summary['stem_occurrences']=len(stems)
root=Path('/Users/eunsungahn/Documents/Codex/2026-11-11/github-https-github-com-eunsungahn-word/outputs');root.mkdir(exist_ok=True)
(root/'japanese-audit.json').write_text(json.dumps({'summary':summary,'findings':findings,'prefix_consistency':prefix,'copula_consistency':stems},ensure_ascii=False,indent=2))
def esc(v):return str(v).replace('|','／').replace('\n',' ')
lines=['# 일본어 학습 데이터 점검 보고서','', '점검일: 2026-11-11 (한국 시간)','', '## 결론과 검증 범위','', '**모든 항목이 정확한 상태는 아니다.** 원본 TXT와 코드는 수정하지 않았으며, 이 보고서는 수정 권고와 미확인 항목을 구분한다.','', f'- 5개 일본어 메뉴의 184개 TXT, {len(rows):,}행을 구조 검사했다. 중복 표제어를 제외하면 5,072개다.', '- 이 중 `joayo/한자단어.txt`의 314행은 한국 한자어·한국어 정의 학습 자료로 보이므로 일본어 요미가나 오류로 일괄 판정하지 않았다.', '- 나머지 자료에서 중복을 제거한 완전한 단어·읽기·뜻 조합 6,021개와 문법 메모 100행을 1차 검토했다.', f'- 오류 후보를 중심으로 네이버 일본어사전 {len(sources)}회 검색({summary["unique_source_queries"]}개 검색어)을 수행했다. 복합 문장 중에는 사전의 기본어와 문법을 조합해 제안한 항목이 있으며, 이를 단어 전체가 사전에 그대로 실렸다고 주장하지 않는다.', '- 한자 JSON 1,328개 전체의 필드·출처 도메인·연결 충돌을 검사했다. 그중 위험도가 높은 20개를 실시간 원문과 재대조했고 20개 모두 저장 표기와 일치했다. **이번 점검에서 1,328개 전부를 다시 조회한 것은 아니다.**', '- 5,072개 단어의 모든 의미·용례를 사전과 일대일 대조한 최종 감수는 아니다. 1차 검토에서 이상이 발견되지 않은 항목도 사전 전수 검증 완료로 해석하면 안 된다.', '', '## 화면 표시를 깨뜨리는 데이터 형식','', '1. `public/japanese/0_N3문법_1.txt`~`0_N3문법_5.txt`: 총 100행이 `번호 / 표현 / 설명`의 3열이다. 현재 JAPANESEQuiz는 `번호 / 단어 / 요미가나 / 뜻`의 4열을 읽어 설명이 요미가나에 들어가고 뜻이 빈칸이 된다. 기존 설명을 보존한 4열 변환 또는 별도 문법 파서가 필요하다.', '2. `public/joayo/1_좋아요下_03.txt:1`: 업데이트 안내와 `忙しい / いそがしい / 바쁘다`가 한 줄로 붙어 7열이 되었다. 현재 화면에는 안내 문자열이 단어로 나오고 실제 첫 단어는 무시된다.', '3. `public/joayo/1_좋아요下_14.txt:63`: `テレビ`의 요미가나가 비어 있다. 가타카나 단어라 음을 추론할 수 있지만 데이터 완결성 측면에서는 `テレビ`를 넣는 편이 일관된다.', '', '## 개별 수정 권고 및 추가 검토','', f'{len(findings)}개 교정 유형, 원본 위치 기준 {summary["flagged_occurrences"]}행이다. 같은 표제어라도 정상인 다른 행은 변경 대상으로 포함하지 않았다.','', '| 상태 | 항목 | 현재 | 권고 | 이유·근거 | 위치 |','|---|---|---|---|---|---|']
for f in findings:
 loc='<br>'.join(f"`{p['file']}:{p['line']}`" for p in f['locations']);why=esc(f['reason'])+(f" [네이버]({f['source']})" if f['source'] else '')
 lines.append(f"| {f['level']} | {esc(f['word'])} ({f['type']}) | {esc(f['before'])} | {esc(f['suggested'])} | {why} | {loc} |")
lines+=['','## 오류로 단정하지 않은 형식 차이','', '- 다락원 N4의 일부 문제 2·3 파일은 가나를 문제로, 한자를 답으로 제시하는 역방향 학습 자료다. 두 열을 자동으로 뒤집으면 학습 목적이 달라지므로 수정하지 않았다.', f'- 표제어에 お/ご가 있으나 독음에는 접두사가 생략된 행이 {len(prefix)}개다. 한자 부분만 읽도록 만든 의도인지 확인하고, 전체 단어 읽기로 통일한다면 접두사를 복원한다.', f'- 표제어에는 だ가 있고 읽기는 어간까지만 적힌 행이 {len(stems)}개다. 예: 確実だ / かくじつ. 어간 학습 목적일 수 있어 단순 오타로 판정하지 않았다.', '- 辛い(からい/つらい), 開く(あく/ひらく), 止める(とめる/やめる), 空く(あく/すく), 昨日(きのう/さくじつ), 家(いえ/うち), 行き先(いきさき/ゆきさき), 紅葉(もみじ/こうよう) 등은 뜻과 용례를 함께 봐야 하는 복수 독음으로, 서로 다른 읽기만으로 오류로 보지 않았다.', '- `新ただ / あらただ`는 `新た＋だ` 형태이므로 잘못된 표제어로 보지 않았다.', '', '## 한자 말풍선 데이터','', '- 1,341자 중 한국 훈음 확인 항목 1,326자, 네이버에 한국 훈음이 없는 예외 2자(働/珊), 확인 전 13자다.', '- 동일 네이버 출처 URL을 공유하면서 서로 다른 훈음을 저장한 충돌은 0건이다. 옛 글자·일본식 글자·호환 한자는 동일 출처를 공유할 수 있다.', '- 20개 원문 재대조 대상: 殺 契 射 寧 湯 反 食 率 楽 便 考 好 駅 学 国 内 糸 歳 労 読. 모두 저장 표기와 일치했다.', '- 미확인 13자: 剥 噌 噛 畫 眩 舉 萬 蛛 蜘 蝉 蝿 蟻 躾. 원래 표시대로 확인 전 상태를 유지한다.', '- `verified` 상태는 저장 시 네이버의 한국한자 표기를 확인했다는 뜻이다. 단어별 일본어 발음과 한국 한자 훈음은 서로 다른 정보이며, 단어 발음을 한국 훈음으로 검증할 수는 없다.', '', '## 권장 수정 순서','', '1. 문법 100행 및 붙어 버린 첫 행을 복구해 화면에서 정보가 빠지는 문제 해결.', '2. 독음·표제어·반대 의미·한국어 오타 등 수정 권고 반영.', '3. 역방향 문제, 접두사·だ 생략처럼 학습 의도에 따른 항목을 정리.', '4. 나머지 단어의 사전 의미·용례 전수 대조가 필요하면 중복을 묶어 별도 상태표로 진행. 현재 이상 없음으로 100% 정확 판정을 내리지 않는다.','']
(root/'japanese-audit.md').write_text('\n'.join(lines))
print(json.dumps(summary,ensure_ascii=False,indent=2))
