// Identity comes from the saved story strand. A shared past survives a fork,
// whereas two timelines can both assign story-1 to entirely different people.
function sitter(g,id){
 const p=g.w.people[id],v=g.w.arc?.paths?.find(q=>q.id===id);
 if(!p?.original||!v||!v.stage)return null;
 const source=g.log.find(e=>[e.a.opening,e.a.followup,e.a.plan].some(d=>d?.paths?.some(q=>q.name===p.name&&q.spark===v.spark)));
 return {format:1,fictional:true,origin:source?.id||g.log.find(e=>e.t>=p.since)?.id||id,id,name:p.name,role:p.role,age:p.age,date:day(p.since),location:places[venues[v.field]][1],region:districts[v.zone],cause:v.cause,event:v.spark,goal:v.aim,interest:fields[v.field]}
}
// The first descriptor stays byte-for-byte compatible with the original album.
function sittings(g,id){
 const first=sitter(g,id);
 if(!first)return [];
 const p=g.w.people[id],out=[{t:p.since,person:first}];
 for(let y=nextDecade(p.since);y<=Math.min(1990,p.until||1990);y+=10){
  const t=january(y);
  if(t>g.w.t)break;
  const age=p.age+Math.floor((t-p.since)/(365.25*DAY));
  out.push({t,person:{...first,format:2,age,date:day(t),debut:first.date}})
 }
 return out
}
function printDate(w,paper,id){
 if(paper.kind==='Special edition'){
  const vol=w.arc?.volumes?.find(v=>paper.title.startsWith(v.range));
  return vol?.items.find(a=>a.who===id)?.t??paper.t
 }
 const reports=publicEvents(w,paper.t,'market');
 return reports.filter(e=>e.who===id&&paper.body.includes(printLine(e))).at(-1)?.t??paper.t
}
function printSitters(w,paper){
 if(!['Newspaper','Special edition'].includes(paper.kind))return [];
 const ids=paper.kind==='Special edition'?(w.arc?.volumes||[]).find(v=>paper.title.startsWith(v.range))?.items.map(a=>a.who):
 publicEvents(w,paper.t,'market').filter(e=>e.who&&paper.body.includes(printLine(e))).map(e=>e.who);
 return [...new Set(ids||[])].filter(k=>k&&w.people[k]?.original&&!w.people[k].hidden).slice(0,4)
}
function validStudy(s){
 return typeof s==='string'&&s.trim().length>=8&&s.length<=460&&!/[<>{}|\[\]\x00-\x1f]/.test(s)
}
function validPrint(pic){
 return typeof pic==='string'&&pic.length>650&&pic.length<390000&&/^data:image\/webp;base64,UklGR[A-Za-z0-9+/]+=*$/.test(pic)
}
