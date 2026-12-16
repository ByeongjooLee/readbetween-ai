export type Counted={doi:string;title:string;year:number;count:number|null;kci?:number;kciAsOf?:string}
export type Work=Counted&{venue:number;author:string;url?:string}
export type Snapshot={asOf:string;crossrefAsOf?:string;items:Work[];related:Counted[]}
export const journals=['Digital Scholarship in the Humanities','Journal of Cultural Analytics','International Journal of Humanities and Arts Computing','Journal of Open Humanities Data','디지털인문학']
export const short=['DSH','JCA','IJHAC','JOHD','디지털인문학']
export const topics=[
 ['생성형 AI·언어 모델',/\b(?:generative (?:artificial intelligence|ai|models?)|(?:large |small )?language models?|LLMs?|chatgpt|gpt[0-9-]*|retrieval.augmented generation|RAG|ai.generated)\b|생성형|언어\s*모델|챗지피티/i],
 ['문체·저자 판별',/\b(?:stylometr\w*|authorship|authorial|writing styles?|literary styles?|style imitation|stylistics?)\b|문체|저자\s*(?:판별|추정)/i],
 ['시·운율',/\b(?:poe(?:t|tic|tics|ts|try|ms?)|verse|versification|prosody|metre|meter|metrical|rhyme)\b|현대시|시인|율격|운율|시문학/i],
 ['소설·서사',/\b(?:novels|novelists?|novelistic|fiction(?:al)?|narrati(?:ve|ves|on)|narrators?|short stor(?:y|ies)|storytelling)\b|\b(?:the|austen.s|english|chinese|french|korean) novel\b|소설|서사/i],
 ['학술 인용·지식 전이',/\b(?:co.citations?|citations?|bibliometr\w*|scientometr\w*|intellectual networks?|knowledge (?:transfer|circulation)|history of ideas)\b|동시\s*인용|공동\s*인용|학맥|지식\s*전이|계량서지/i],
 ['관계망·지식 그래프',/\b(?:networks?|knowledge graphs?|linked (?:open )?data|ontolog\w*|semantic web)\b|네트워크|관계망|온톨로지|링크드 데이터|지식\s*그래프/i],
 ['OCR·필사본 판독',/\b(?:OCR|HTR|(?:text|character|handwriting) recognition|transcription[s]?|handwritten manuscripts?)\b|문자\s*인식|판독|필사본/i],
 ['텍스트 분석·말뭉치',/\b(?:corpus|corpora|(?:text|topic|discourse|sentiment|thematic) (?:mining|analysis|modell?ing)|natural language processing|NLP|word embeddings?|distant reading)\b|텍스트\s*마이닝|감성\s*분석|말뭉치|형태소|자연어\s*처리|담론/i],
 ['교육·글쓰기',/\b(?:teach\w*|pedagog\w*|education\w*|curricul\w*|classroom\w*|students?|creative writing|writing instruction)\b|교육|교수법|수업|글쓰기/i],
 ['한국어·한국 자료',/\b(?:korea|korean|joseon|chosŏn|hangul|hanja)\b|한국|한글|국한문|조선|일제강점|한문\s*사료|박경리|이상 단편소설|제1공화국/i],
 ['문화유산·아카이브',/\b(?:heritage|archives?|archival|museums?|preservation|digitization|digitisation)\b|문화유산|아카이브|박물관|기록관|디지털화/i],
 ['지도·공간',/\b(?:GIS|geographic\w*|geospatial|spatial|cartograph\w*|toponyms?|historical maps?)\b|공간\s*분석|지리\s*정보|역사\s*지도/i]
] as const
export const matchTopics=(text:string)=>topics.flatMap(([,rx],i)=>rx.test(i===5?text.replace(/(?:neural|deep) networks?/gi,''):i===2?text.replace(/RULER and VERSE/g,''):text)?[i]:[])
export const years=[2024,2025,2026]
export function analyze(items:Work[]){
 const records=items.map(w=>({...w,ids:matchTopics(w.title)}))
 const totals=years.map(y=>records.filter(r=>r.year===y).length)
 const trends=topics.map(([label],id)=>{
  const rows=records.filter(r=>r.ids.includes(id))
  const stats=years.map((y,i)=>{
   const subset=rows.filter(r=>r.year===y),n=subset.length
   return {y,n,total:totals[i],pct:totals[i]?100*n/totals[i]:0,journals:new Set(subset.map(r=>r.venue)).size}
  })
  const [start,prev,last]=stats
  return {label,id,stats,start,prev,last,delta:last.pct-prev.pct,spread:last.journals-prev.journals,
   expanding:last.n>=5&&last.journals>=2&&last.journals>prev.journals&&last.pct>prev.pct&&prev.total>0}
 }).sort((a,b)=>Number(b.expanding)-Number(a.expanding)||b.delta-a.delta||b.last.n-a.last.n)
 return {records,totals,trends}
}
export const doiKey=(doi:string)=>doi.trim().toLowerCase().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/,'')
export function matchCount(data:Snapshot,link:string){
 const key=doiKey(link)
 if(!key.startsWith('10.'))return
 return data.items.find(w=>doiKey(w.doi)===key)||data.related.find(w=>doiKey(w.doi)===key)
}
export const byCites=(a:Counted,b:Counted)=>(b.count??-1)-(a.count??-1)||b.year-a.year||a.doi.localeCompare(b.doi)
export const byKci=(a:Counted,b:Counted)=>(hasKci(b)?b.kci!:-1)-(hasKci(a)?a.kci!:-1)||b.year-a.year||a.doi.localeCompare(b.doi)
export const labels=[
 '생성형 AI, 언어 모델, LLM, GPT, RAG','문체, 계량문체학, 저자 판별, 문체 모방','시, 시인, 시학, 운율, 압운','소설, 서사, 화자, 스토리텔링','인용, 동시 인용, 계량서지, 학맥, 지식 전이','네트워크, 온톨로지, 지식 그래프, 링크드 데이터','OCR, HTR, 문자 인식, 전사, 필사본','텍스트마이닝, 말뭉치, 감성·담론 분석, 자연어 처리','교육, 교수법, 수업, 학생, 창작 글쓰기','한국, 한국어, 조선, 국한문, 한국 문학 자료','문화유산, 아카이브, 박물관, 보존, 디지털화','GIS, 지리, 공간, 지도 제작'
]
export const selections=[
 ['10.1093/llc/fqaf035','GPT-4o는 작가의 문체를 얼마나 닮게 쓸까','문체·저자 판별','헤밍웨이와 메리 셸리의 문체를 모방한 글 45편을 원작과 비교합니다. 주제를 맞춘 뒤에도 어떤 문체 지표가 두 작가를 구별하는지 살펴보세요.'],
 ['10.23287/KJDH.2026.3.2.2','고전 문집을 검색할 때, 인용문 속 화자는 누구인가','한국어 자료·검색 증강 생성','기정진의 『노사집』에는 상대의 주장을 인용하고 바로 반박하는 편지가 있습니다. 문단을 통째로 검색할 때 상대의 말을 기정진의 견해로 읽을 위험을 발화 단위로 살핍니다.'],
 ['10.1093/llc/fqad086','17세기 편지에서 함께 언급된 인물들을 잇는 법','인용·지식 전이','편지에서 함께 언급한 이름을 연결해 지식인의 관계를 살핍니다. 비평가 두 명이 함께 거론된 이유를 동의와 반박으로 나눠 읽어 보세요.'],
 ['10.1093/llc/fqae001','시를 읽는 자연어 처리 도구는 무엇을 측정할까','시·운율','유럽 언어권의 시 분석 도구를 언어와 기능별로 검토합니다. 한국 현대시에 같은 도구를 쓰기 전에 어떤 율격과 행 구분을 전제하는지 확인해 보세요.'],
 ['10.23287/KJDH.2024.1.2.5','근대 국한문 자료를 어떤 단위로 나눌까','국한문·형태소 분석','신문·잡지 기사 약 230만 건으로 어휘 크기가 다른 형태소 분석기 세 가지를 만듭니다. 비평문에 같은 개념이 한자와 한글로 등장할 때 검색 단위가 어떻게 달라질지 생각해 볼 수 있습니다.'],
 ['10.1093/llc/fqae010','홍콩의 연설문에서 중국을 말하는 방식은 어떻게 달라졌을까?','텍스트마이닝·담론 분석','홍콩 반환 이후 20년간 행정장관 세 명의 연설문을 분석했습니다. KH Coder로 찾은 주제를 담론 전략과 구체적인 표현에 연결해 읽는 과정을 살펴보세요.']
] as const
export const workUrl=(w:Work)=>w.url||'https://doi.org/'+w.doi
export const crossref=(doi:string)=>'https://api.crossref.org/works/'+doi
export const fmt=(n:number)=>n.toLocaleString('ko-KR')
export const hasKci=(w:Counted)=>Number.isSafeInteger(w.kci)&&w.kci!>=0&&!!w.kciAsOf
export const kciUrl=(w:Work)=>'https://www.accesson.kr/kjdh/kciApi/citation/'+w.url?.split('/').pop()
export const citeText=(w:Counted)=>hasKci(w)?'KCI 피인용 '+fmt(w.kci!)+'회':w.count===null?'피인용 미확인':'피인용 '+fmt(w.count)+'회'
export function formatChange(v:number){return (v>0?'+':'')+v.toFixed(1)+'%p'}
export type MetricData=ReturnType<typeof analyze>&Snapshot
export const prepare=(data:Snapshot):MetricData=>({...data,...analyze(data.items)})
let loading:Promise<MetricData>|undefined
export function getMetrics(){
 if(!loading)loading=fetch('/dh-index.json',{signal:AbortSignal.timeout(18000)}).then(r=>{
  if(!r.ok)throw Error()
  return r.json() as Promise<Snapshot>
 }).then(prepare).catch(e=>{loading=undefined;throw e})
 return loading
}
