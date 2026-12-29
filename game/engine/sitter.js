// Identity comes from the saved story strand. A shared past survives a fork,
// whereas two timelines can both assign story-1 to entirely different people.
function appearance(description){
 const s=String(description).toLowerCase().replace(/[’]/g,"'");
 const explicit=s.match(/\b(?:looks?|appears?|seems?|physical age|apparent age|appearance of|aged?|age of|body of|visually|physically)(?: (?:like|about|to be|around|of|an?|is|roughly))*\s*[:=]?\s*(\d{1,4})\b/)||s.match(/\b(\d{1,4})[- ]?(?:years?|yrs?)[ -]old\b/);
 const era=s.match(/\b(?:(early|mid|late)[ -])?(twenties|thirties|forties|fifties|sixties|seventies|eighties|nineties|[2-9]0s)\b/);
 const age=explicit?+explicit[1]:era?((parseInt(era[2])||20+10*'twenties thirties forties fifties sixties seventies eighties nineties'.split(' ').indexOf(era[2]))+({early:2,late:8}[era[1]]||5)):
  /\b(?:infant|baby|newborn)\b/.test(s)?0:/\b(?:teen|teenage|teenager|adolescent)\b/.test(s)?16:/\b(?:young child|little girl|little boy|preteen|appears (?:as )?a child)\b/.test(s)?9:25;
 const timeless=/\b(?:ageless|unaging|unageing|non[- ]?ag(?:e)?ing|never (?:grows? old(?:er)?|ages?)|cannot age|can’t age|can't age|does(?:n't| not) age|will (?:not|never) age|won't age|stops? ag(?:e)?ing|eternal youth|forever young|does not grow old|never gets older|doesn't grow older|will never grow old|(?:looks?|appears?) (?:about )?\d+ forever|frozen (?:in time|at)|ceases? to age|permanently youthful)\b/;
 const normal=/\b(?:(?:not|isn't|no longer|never) (?:ageless|unaging|unageing)|ages? (?:normally|naturally|like a human)|grows? older normally)\b/;
 return {age,ageless:timeless.test(s)&&!normal.test(s)}
}
function createdAt(g,p){
 return p.since??g?.log.find(e=>e.a.kind==='design'&&e.a.name.trim()===p.name)?.t??g?.w.t??0
}
function portraitAge(p,t,g){
 const f=appearance(p.design),start=day(createdAt(g,p)),now=day(t);
 const elapsed=Number(now.slice(0,4))-Number(start.slice(0,4))-Number(now.slice(5)<start.slice(5));
 return (p.portraitAge??f.age)+((p.ageless??f.ageless)?0:Math.max(0,elapsed))
}
function sitter(g,id){
 const p=g.w.people[id],v=g.w.arc?.paths?.find(q=>q.id===id);
 if(p?.design){
  const e=g.log.find(e=>e.a.kind==='design'&&e.a.name.trim()===p.name);
  if(!e)return null;
  const f=appearance(p.design);
  return {format:1,fictional:true,companion:true,origin:e.id,id,name:p.name,role:'Homunculus · Level '+p.level,age:p.portraitAge??f.age,ageless:p.ageless??f.ageless,date:day(e.t),location:place(g.w,e.at)[1],region:place(g.w,e.at)[0],design:p.design,event:'Created by scroll at '+place(g.w,e.at)[1]+'.'}
 }
 if(!p?.original||!v||!v.stage)return null;
 const source=g.log.find(e=>[e.a.opening,e.a.followup,e.a.plan].some(d=>d?.paths?.some(q=>q.name===p.name&&q.spark===v.spark)));
 return {format:1,fictional:true,origin:source?.id||g.log.find(e=>e.t>=p.since)?.id||id,id,name:p.name,role:p.role,age:p.age,date:day(p.since),location:places[venues[v.field]][1],region:districts[v.zone],cause:v.cause,event:v.spark,goal:v.aim,interest:fields[v.field]}
}
// The first descriptor stays byte-for-byte compatible with the original album.
function sittings(g,id){
 const first=sitter(g,id);
 if(!first)return [];
 const p=g.w.people[id],since=createdAt(g,p),out=[{t:since,person:first}];
 if(first.ageless)return out;
 for(let y=nextDecade(since);y<=Math.min(1990,p.until||1990);y+=10){
  const t=january(y);
  if(t>g.w.t)break;
  const age=p.design?portraitAge(p,t,g):p.age+Math.floor((t-p.since)/(365.25*DAY));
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
 return [...new Set(ids||[])].filter(k=>k&&(w.people[k]?.original||w.people[k]?.design)&&!w.people[k].hidden).slice(0,4)
}
function validStudy(s){
 return typeof s==='string'&&s.trim().length>=8&&s.length<=460&&!/[<>{}|\[\]\x00-\x1f]/.test(s)
}
function validPrint(pic){
 return typeof pic==='string'&&pic.length>650&&pic.length<390000&&/^data:image\/webp;base64,UklGR[A-Za-z0-9+/]+=*$/.test(pic)
}
