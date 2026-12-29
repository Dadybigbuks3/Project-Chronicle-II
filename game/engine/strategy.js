function secondsTo(w,date){
 if(/^\d{4}$/.test(date))date+='-12-31';
 const t=epochAt(date)+43199;
 check(/^\d{4}-\d\d-\d\d$/.test(date)&&Number.isSafeInteger(t)&&day(t)===date&&t>w.t&&t<=horizon,'Choose a later date through 31 December 1990.');
 return t-w.t
}
function contactable(w,p){
 return !!p&&birthYear(w.t)>=p.year&&lifetime(w.arc||blankArc(),p,w.t)
}
function worldAction(w,a){
 const x=w.arc,s=text(a.detail,480);
 check(w.t<horizon,'The dated simulation ends in December 1990.');
 if(a.kind==='mandate'){
  const k=a.subject,b=a.value;
  check(typeof k==='string'&&typeof b==='boolean','Select a consequence.');
  let line;
  if(a.actor){
   check(Object.hasOwn(roster,k),'Select a participant.');
   const p=roster[k];
   check(birthYear(w.t)>=p.year&&lifetime({...x,out:{...x.out,[k]:false}},p,w.t),'This participant is outside the current period.');
   x.out[k]=!b;if(x.withdrawn)delete x.withdrawn[k];line=p.name+(b?' returns to public affairs.':' leaves public affairs.');
   const presentActor=registered(w,k);
   if(presentActor)presentActor.absent=!b;
   if(k==='hitler'&&b&&x.flags.release&&w.people.h.at==='cell')w.people.h.at='munich';
   const state=office(x,k);state.position=line;state.asOf=w.t
  }else{
   check(Object.hasOwn(special,k),'Choose a historical condition.');
   x.facts[k]={value:b,detail:s,t:w.t};line=special[k]+' · '+(b?'established':'ruled out')
  }
  addRow(x,w.t,'B',line,'Intervention',a.actor?k:'',s,0);
  return [line,s+' Only subsequent decisions are affected.',0]
 }
 const field=a.field,k=a.actor||'';
 check(typeof field==='string'&&Object.hasOwn(fields,field),'Choose an undertaking.');
 check(!k||(typeof k==='string'&&Object.hasOwn(roster,k)&&contactable(w,roster[k])),'Choose a correspondent active in this period.');
 const tag=day(w.t).slice(0,7);
 check(x.acted[field]!==tag,'This group has already taken on a proposal this month.');
 const [name,,venues]=initiatives[field],local=venues.split(' ').includes(w.at);
 const evidence=w.papers.some(p=>p.kind==='Reference')||w.evidence.length>0;
 const weight=2+Number(local)+Number(evidence);
 const due=w.t+DAY*((k?18:12)-(local?4:0)+(x.policies.censor&&field==='liberty'?6:0));
 check(due<=horizon,'There is too little time for a response before the end of 1990.');
 x.jobs.push({field,detail:s,actor:k,weight,due,private:!!k});x.acted[field]=tag;
 return [name+(k?' · '+roster[k].name:''),s+'\n'+(k?'Private reply expected':'District decision due')+' around '+day(due)+'.'+(local?' Local partners can help.':'')+(evidence?' Documentation strengthens the proposal.':''),DAY]
}
function initiativeField(t){
 if(/research|scient|laborator|electric|engineer|energy/.test(t))return 'research';
 if(/libert|press|election|rights|refuge|witness/.test(t))return 'liberty';
 if(/peace|mediat|agreement|diploma|treaty/.test(t))return 'diplomacy';
 if(/central|polic|restriction|authority/.test(t))return 'control';
 if(/boycott|rival|embargo|tariff/.test(t))return 'friction';
 return 'welfare'
}
function nextReport(w){
 const tmp=copy(w);prepareWorld(tmp);
 const step=['cell','infirmary'].includes(w.at)?5:['press','ministry'].includes(w.at)?-1:0;
 const jobs=tmp.arc.jobs.map(j=>j.due);
 let start=w.t;
 while(start<horizon){
  const until=Math.min(start+200*DAY,horizon);
  tickArc(tmp,until);
  const dates=publicEvents(tmp,until).map(e=>Math.max(e.t,e.due+step*DAY,e.key==='wannsee'?epochAt('1947-12-31'):0));
  const t=Math.min(...dates.concat(jobs).filter(v=>v>w.t&&v<=until));
  if(Number.isFinite(t))return t-w.t;
  start=until
 }
 throw Error('No further reports are due through December 1990.')
}
function paperNews(w,t){
 const a=publicEvents(w,t,'market').filter(e=>!w.arc.policies.censor||e.zone==='B'||e.zone==='G'||e.zone==='S');
 return (w.arc.policies.censor?'Censored edition\n':'')+a.slice(-4).map(e=>day(e.t)+' · '+districts[e.zone]+' / '+printLine(e)).join('\n\n')+'\n\n'+climate(w.arc,t)
}
function reports(w,start,news){
 const a=publicEvents(w).filter(e=>e.due+DAY*(['cell','infirmary'].includes(w.at)?5:['press','ministry'].includes(w.at)?-1:0)>start);
 const pending=w.papers.filter(p=>['Reply','Postcard','Letter'].includes(p.kind)&&p.t>start);
 if(pending.length)news.push('Desk · '+pending.map(p=>p.title).slice(-3).join(' / '));
 if(a.length){
  const top=a.filter(e=>e.kind!=='Initiative').slice(-2);
  if(!top.includes(a.at(-1)))top.push(a.at(-1));
  news.push('World · '+a.length+' new '+(a.length===1?'report':'reports')+'\n'+top.map(e=>day(e.t)+' · '+printLine(e)).join('\n'));
  if(w.t-start>90*DAY)news.push(regionSummary(w)+'. '+climate(w.arc,w.t))
 }
 if(w.t>horizon&&start<=horizon)news.push('Historical decisions end on 31 December 1990. Further time is free play.')
}
