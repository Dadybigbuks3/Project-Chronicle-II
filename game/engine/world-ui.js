function eraWorld(){
 if(w.arc)return w;
 const tmp=C.copy(w);C.prepareWorld(tmp);return tmp
}
function worldDesk(){
 const world=eraWorld(),x=world.arc,pool=C.publicEvents(world),last=pool.at(-1);
 const bits=Object.entries(C.fields).map(([k,title])=>{
  const total=C.score(x,k);
  return '<div class="push"><div>'+esc(title)+' <b>'+total+'</b></div><meter min="-2" max="20" value="'+total+'"></meter></div>'
 }).join('');
 pop('World', '<div class="gazette"><div class="caps">The Lech register &nbsp; / &nbsp; '+C.day(w.t)+'</div>'+h(C.regionSummary(world))+
 plain(C.climate(x,w.t)||'News travels by letter, railway and wire. Even a public decision may take days to reach you.')+
 muted('Market index '+C.prices(world)+' · 100 at the opening'+(x.policies.censor?' · Censorship in force':''))+'</div>'+
 row(button('outlook','Developments & people')+btn('editions','Decade papers'))+
 row(button('effort','Start an initiative')+btn('time','Advance to date')+btn('nextReport','Next report'))+
 row(btn('bulletin','Dispatches')+btn('comparePaths','Changes & causes')+btn('reading','Review log')+btn('intervene','Optional ruling'))+
 (w.t>=C.horizon?muted('End of the dated simulation. Further time is free play.'):'')+
 (x.jobs.length?h('Waiting for answers')+x.jobs.map(j=>card(esc(C.initiatives[j.field][0])+' · '+esc(C.roster[j.actor]?.name||'District committee')+muted(C.day(j.due)+' · '+j.detail))).join(''):'')+
 (w.papers.some(p=>p.kind==='Reply')?row(btn('desk','Read private replies')):'')+
 section('Where influence is growing','<div class="currents">'+bits+'</div>'+muted('Larger numbers mean stronger networks. Relief can cushion a banking crisis. Rival factions can cancel one another out. Decisions already made stay on the record.'),true)+
 h('Latest dispatches')+(last?pool.slice(-3).reverse().map(e=>eventCard(e)).join(''):muted('Nothing has reached this address yet. Next report waits for incoming news.'))+
 row(btn('bank','Portrait register')+btn('history','Opening history')))
}
function eventCard(e,compare=false){
 const d=C.decision[e.key],line=C.printLine(e),k=e.person||d?.lead,subject=C.roster[k],source=C.reference(d);
 const alt=e.miss?.length>0,old=compare&&alt;
 const detail=e.kind==='Intervention'?e.detail:compare&&e.detail?e.detail:'';
 const title=e.kind==='Held'?'Historical':e.kind==='Lost cause'?'Displaced':e.kind==='Initiative'?'Simulated initiative':e.kind;
 const person=e.who&&(w.people[e.who]?.original||w.people[e.who]?.design)&&!w.people[e.who].hidden?row(face(e.who,w.people[e.who].name,e.t)+btn('datedCard',w.people[e.who].name,e.who+'|'+e.t)):subject&&subject.year<=seenYear()&&(!alt||compare)?'<div class="refs"><button data-do="bio" data-v="'+esc(subject.id)+'">'+face(keyFor(lookup(subject.id)),subject.name)+esc(subject.name)+'</button></div>':references(line,e.t);
 return '<article class="wire '+(e.kind==='Held'?'':'forked')+'"><div class="caps">'+C.day(e.t)+' · '+esc(C.districts[e.zone])+' · '+esc(title)+'</div>'+
 plain(line)+(detail?muted(detail):'')+(old?muted('Original record · '+d.original)+muted('Unmet conditions · '+e.miss.map(C.wording).join(' / ')):'')+
 (compare&&d&&!alt&&d.terms.length?muted('Depended on · '+d.terms.map(t=>t[0]==='!'?'Absence of '+C.wording(t.slice(1)):C.wording(t)).join(' / ')):'')+
 person+(source&&compare?outlink(source,'Historical context ↗'):'')+'</article>'
}
function bulletin(compare){
 const tmp=eraWorld(),pool=(compare?[...tmp.arc.entries]:C.publicEvents(tmp)).reverse();
 pop(compare?'Changes & causes':'Dispatches',row(btn('world','World')+btn(compare?'bulletin':'comparePaths',compare?'Dispatches':'Changes & causes'))+
 muted(compare?'Reader’s view. Compare the historical record with this branch, including decisions still in transit. Fictional initiatives and alternate outcomes belong only to the game.':'Reports that have reached your location. Fictional initiatives belong to this timeline.')+
 field('wireQuery','Find a year, name or subject')+pick('wireZone','Region',opt('','Everywhere')+Object.entries(C.districts).map(([k,v])=>opt(k,v)).join(''))+
 (compare?ck('changedOnly','Only changes and interventions',pool.some(e=>e.miss?.length||e.kind==='Intervention')):'')+'<div id="articles"></div>');
 function filter(){
  const query=fold(val('wireQuery')).trim(),zone=val('wireZone');
  const items=pool.filter(e=>{
   const d=C.decision[e.key],name=C.roster[e.person||d?.lead]?.name||'';
   return (!zone||e.zone===zone)&&(!yes('changedOnly')||e.miss?.length||['New course','Intervention','Local','Response'].includes(e.kind))&&fold([C.day(e.t),name,C.printLine(e),compare?d?.original:''].join(' ')).includes(query)
  });
  let pos=0;$('articles').innerHTML=muted(items.length+' matching entries');
  const render=()=>{
    $('articles').insertAdjacentHTML('beforeend',items.slice(pos,pos+12).map(e=>eventCard(e,compare)).join(''));pos+=12;
    if(items.length>pos){$('articles').insertAdjacentHTML('beforeend','<button type="button" id="moreWire">Earlier reports</button>');$('moreWire').onclick=e=>{e.target.remove();render()}}
  };render()
 }
 for(const id of ['wireQuery','wireZone','changedOnly'])if($(id))$(id).oninput=filter;
 filter()
}
function effort(a={}){
 const world=eraWorld();
 const pool=C.figures.filter(p=>C.contactable(world,p));
 const fields=Object.entries(C.initiatives);
 pop('Start an initiative',muted('One day of organizing. One proposal per field each calendar month. Public efforts reach the district. A named recipient answers privately and may oppose you.')+
 pick('initiative','Cause',fields.map(([k,[name]])=>opt(k,name)).join(''))+'<div id="venue"></div>'+
 pick('addressee','Who should take this up?',opt('','Local committee · public')+pool.map(p=>opt(p.key,p.name)).join(''))+
 area('petition','What are you asking for, and why?',a.detail||'',4,480)+
 row(button('beginEffort','Review proposal')+btn('world','World')));
 if(a.field)$('initiative').value=a.field;if(pool.some(p=>p.key===a.actor))$('addressee').value=a.actor;
 function hint(){const [,detail,venues]=C.initiatives[val('initiative')];$('venue').innerHTML=plain(detail)+muted('Useful connections · '+venues.split(' ').map(k=>C.places[k]?.[1]||k).join(', ')+'. Employment references help too.')}
 $('initiative').oninput=hint;hint()
}
function consequence(){
 const tmp=eraWorld(),x=tmp.arc;
 const pool=C.figures.filter(p=>seenYear()>=p.year&&C.lifetime({...x,out:{}},p,w.t));
 pop('Record a consequence',muted('Outside the story. Use this after you have established a change through play. It overrides a condition for future decisions. To change the past, branch from an earlier turn in Saves.')+
 pick('subject','Change',pool.map(p=>opt('p'+p.key,p.name+' · '+(x.out[p.key]?'withdrawn':'active'))).join('')+Object.entries(C.special).map(([k,v])=>opt('f'+k,v)).join(''))+
 pick('effect','Consequence',opt('no','Withdraw person / rule out condition')+opt('yes','Restore person / establish condition'))+
 area('basis','What happened to bring this about?','',3,480)+
 row(button('mandate','Review change')+btn('world','World'))+
 section('Existing interventions',x.entries.filter(e=>e.kind==='Intervention').reverse().map(e=>eventCard(e,true)).join('')||muted('None yet.')))
}
function eraProfile(id){
 const p=C.figures.find(v=>v.id===id);if(!p||p.year>seenYear())return '';
 const tmp=eraWorld(),x=tmp.arc,s=x.people[p.key],active=C.contactable(tmp,p);
 const lines=x.entries.filter(e=>e.person===p.key||C.decision[e.key]?.lead===p.key&&!e.miss?.length).slice(-4).map(e=>C.day(e.t)+' · '+C.printLine(e));
 return card('<div class="caps">In this timeline</div>'+muted(active?'Available for correspondence':'Unavailable for correspondence')+
 (s?.position?plain(s.position):'')+lines.map(muted).join('')+(x.bonds[p.key]?.last?muted('Last proposal · '+x.bonds[p.key].last):'')+
 row((active?btn('effort','Write a proposal',p.key):'')+btn('world','World')))
}
function untilPanel(){
 return w.t>=C.horizon?muted('Dated events ended in 1990. Further play is open-ended.'):
 field('until','Advance through date','','date','min="'+C.day(w.t)+'" max="1990-12-31"')+
 row(button('until','Review date')+btn('nextReport','Next report')+btn('world','World'))+
 muted('Up to 31 December 1990. Dated events and correspondence continue while time passes.')
}
