// Review status belongs to a version of a work. A DOI, journal name or
// citation count cannot establish it. Earlier issues carry it in "type".
export type Review='reviewed'|'unknown'|'unreviewed'|'news'
export function reviewStatus(raw:string):Review{
 const t=raw.normalize('NFKC').toLowerCase().replace(/[\s·_–—-]+/g,'')
 if(/미심사|심사미(?:진행|실시|적용)|심사없|심사전(?:원고|논문|$)|심사를?받지|심사안함|심사를?거치지|notpeerreviewed|nonpeerreviewed|unreviewed/.test(t))return 'unreviewed'
 if(/미확인|확인불가|확인되지|불명|심사중|심사진행중|심사여부|심사예정|심사대기|심사대상|프리프린트|사전출판|워킹페이퍼|작업논문|기술보고서|preprint|workingpaper|arxiv|underreview/.test(t))return 'unknown'
 if(/동료심사(?:논문|확인|학술|완료|정식|게재|통과|학회|$)|peerreviewed|심사완료|심사통과/.test(t))return 'reviewed'
 if(/논문|논고|보고서|연구원고|연구노트|article|paper|review/.test(t))return 'unknown'
 if(/소식|공지|기관발표|기술발표|데이터공개|데이터셋공개|칼럼|보도자료|공식발표|행사|뉴스|서비스공개|제품발표|자료공개|정책발표|출시|업데이트|기사/.test(t))return 'news'
 return 'unknown'
}
export const reviewOrder=(r:Review)=>r==='unreviewed'?2:r==='unknown'?1:0
export const reviewLabels={reviewed:'동료심사 확인',unknown:'심사 미확인',unreviewed:'미심사',news:''}
export function labelType(type:string,status:Review){
 const label=reviewLabels[status]
 return !label||type.includes(label)||status==='reviewed'&&type.startsWith('동료심사')?type:label+' · '+type
}
export function orderIssue<T extends {type:string;grade:string}>(rows:T[]){
 return rows.map((r,i)=>{
  const status=reviewStatus(r.type),tier=reviewOrder(status)
  return {tier,sourceRank:i+1,item:{...r,type:labelType(r.type,status),grade:tier?'참고' as const:r.grade}}
 }).sort((a,b)=>a.tier-b.tier||a.sourceRank-b.sourceRank)
}
