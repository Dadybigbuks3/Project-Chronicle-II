// The edition and its conditional developments are saved together. Reloading a
// completed checkpoint opens its paper without making a second generation call.
let printing=false;
function progressSheet(year,step,opening=false){
 const prev=year-1;
 const stages=opening?['Read the current balance of power','Find new people and causes','Set events in motion']:
 ['Gather the record through '+prev,'Assess the consequences for '+year,'Save the checkpoint and print the edition'];
 pop(opening?'Setting the scene':'The decade turns',
 '<div id="pressLock" class="pressload" role="status"><div class="imprint">THE LECH CHRONICLE</div>'+
 '<div class="pressdate">'+(opening?year:prev+' <i>→</i> '+year)+'</div><div class="typeset"><i></i></div>'+
 '<div class="presssteps">'+stages.map((s,i)=>'<p class="'+(i===step?'active':i<step?'set':'')+'">'+(i<step?'✓':String(i+1).padStart(2,'0'))+' &nbsp; '+esc(s)+'</p>').join('')+'</div>'+
 '<div id="pressStatus" class="muted">'+(opening?'Preparing the first developments.':'The clock is paused while the new edition is prepared.')+'</div></div>')
}
async function imagine(w,n,issue=false,progress=null){
 if(hasReader())for(let attempt=0;attempt<2;attempt++){
  let job,alarm;
  try{
   const instruction=C.inventionPrompt(w,n,issue)+(attempt?'\nRetry with exact column counts. No punctuation outside the lines.':'');
   job=ai({instruction:()=>instruction,onChunk:()=>{if(progress)progress('Setting type…')}});
   const result=await Promise.race([job,new Promise((_,no)=>{alarm=setTimeout(()=>{no(Error('Generation timed out.'));job.stop?.()},60000)})]);
   const plan=C.readWeave(w,String(result?.generatedText??result?.text??''),n);
   if(plan)return plan
  }catch{}finally{clearTimeout(alarm)}
  if(progress)progress('The first draft was incomplete. Requesting a fresh draft…')
 }
 return C.localWeave(w,n)
}
async function openingWeave(t){
 printing=true;disable(true);$('cancel').hidden=true;
 try{
  const y=Number(C.day(w.t).slice(0,4));
  progressSheet(y,0,true);await new Promise(r=>setTimeout(r,160));progressSheet(y,1,true);
  const plan=await imagine(w,w.arc?.seedYear?1:2,false,pressMessage);
  progressSheet(y,2,true);
  t.a={...t.a,opening:plan}
 }finally{printing=false;disable(false);close()}
}
function pressMessage(msg){if($('pressStatus'))$('pressStatus').textContent=msg}
async function expandReview(book,t){
 const result=C.plan(book,t.a,t.id);
 if(!result.news.length||!C.canWeave(result.w))return t;
 // A single fresh strand per consequential batch. The private scene itself
 // stays out of the invention prompt.
 const followup=await imagine(result.w,1);
 return {...t,a:{...t.a,followup}}
}
async function beginPrinting(){
 const b=w.arc?.transition;
 if(!b||printing||busy||historySaving)return;
 const {year}=b;
 progressSheet(year,0);
 if(C.inbox(g,1).length&&hasReader()){
  pressMessage('Finishing the last exchange before evaluating the decade…');
  historyReader.hold(beginPrinting);return
 }
 printing=true;disable(true);$('cancel').hidden=true;
 let t;
 try{
  await new Promise(r=>setTimeout(r,280));
  progressSheet(year,1);
  const plan=await imagine(w,3,true,pressMessage);
  t={id:uuid(),a:{kind:'pressRun',year,plan}};
  progressSheet(year,2);
  const next=C.enact(g,t);await persist(g,t,next,cloud);
  g=next;w=g.w;proposal=null;paint();
  await new Promise(r=>setTimeout(r,240));showEdition(year,true)
 }catch(e){
  proposal=t;
  pop('Checkpoint waiting',plain(e.message)+muted('Time remains at the new decade. Resume the confirmed copy to recover this edition.')+
   row((t?button('retry','Retry identical edition'):button('printNow','Prepare edition'))+btn('reopen','Reopen confirmed')))
 }finally{printing=false;disable(false);historyReader.kick()}
}
function afterChapter(){
 if(w.arc?.transition){setTimeout(()=>beginPrinting().catch(onError),0);return}
 if(g.log.at(-1)?.a.kind==='pressRun')showEdition(g.log.at(-1).a.year,true)
}
function editionLink(y){
 return btn('edition',C.rangeLabel(y)+' · Decade in Review',y)
}
function showEditions(){
 const a=(w.arc?.volumes||[]).slice().reverse();
 pop('Decade papers',muted('Special editions are printed at the turn of each decade. Each is a snapshot of this timeline.')+
 (a.length?a.map(v=>card(row(editionLink(v.year))+muted('1 January '+v.year+' · checkpoint '+v.at)+btn('fork','Branch at checkpoint',v.at))).join(''):plain('The first edition will cover the opening years from 1923 to 1929.'))+
 row(btn('outlook','Developments & people')+btn('world','World')))
}
function showEdition(year,arrived=false){
 const v=w.arc?.volumes?.find(q=>q.year===+year);if(!v)throw Error('Edition unavailable on this branch.');
 const [cover,...reports]=v.items;
 const article=(a,lead=false)=>{
  if(!a)return '';
  const ref=C.decision[a.key],p=C.roster[ref?.lead],photo=!lead||a.kind!=='Held'||!p||p.year>=year?null:lookup(p.id);
  return '<article class="'+(lead?'leadstory':'columnstory')+'">'+
   '<div class="dateline">'+esc(C.day(a.t))+' &nbsp; / &nbsp; '+esc(C.districts[a.zone])+'</div>'+
   (photo?.photo?'<button type="button" class="engraving" data-do="bio" data-v="'+esc(photo.id)+'"><img referrerpolicy="no-referrer" src="'+esc(cardURL(photo))+'" alt="'+esc(p.name)+'"><small>'+esc(p.name)+'</small></button>':'')+
   (a.who&&(w.people[a.who]?.original||w.people[a.who]?.design)&&!w.people[a.who].hidden?plate(a.who,'news',a.t):'')+
   '<div class="newsline">'+esc(a.line)+'</div>'+(a.context?'<div class="substory">'+esc(a.context)+'</div>':'')+
   (a.who&&w.people[a.who]?'<button class="inklink" type="button" data-do="datedCard" data-v="'+esc(a.who+'|'+a.t)+'">'+esc(w.people[a.who].name)+' ↗</button>':'')+
   '<small>'+esc(a.kind==='Held'?'Historical dispatch':a.kind==='Emergent'?'Original development':'This timeline')+'</small></article>'
 };
 const later=arrived&&v.until>w.t;
 pop('Decade in Review',
  '<div class="broadsheet"><div class="ribbon"><span>LANDSBERG AM LECH</span><span>1 JANUARY '+year+'</span></div>'+
  '<div class="mast">The Lech Chronicle</div><div class="bannerline">◆ &nbsp; '+esc(v.range)+' &nbsp; · &nbsp; DECADE IN REVIEW &nbsp; ◆</div>'+
  (cover?article(cover,true):'<div class="newsline">No confirmed dispatches reached the press.</div>')+
  '<div class="newscolumns">'+reports.map(a=>article(a)).join('')+'</div>'+
  '<div class="paperfoot">SPECIAL EDITION &nbsp; · &nbsp; '+esc(v.government)+' &nbsp; · &nbsp; MARKET INDEX '+v.index+'</div></div>'+
  '<div class="nextcast"><div class="caps">Looking ahead · '+year+(+year===1990?'':'s')+' · conjecture</div>'+plain(v.theme)+
  muted(v.created+' possible developments · '+(v.source==='model'?'AI forecast':v.source==='mixed'?'AI and local forecast':'Local forecast · AI unavailable or draft incomplete')+' · Checkpoint '+v.at)+'</div>'+
  row(button('close',arrived?'Play from here':'Close edition')+(later?btn('resumeDate','Continue to '+(v.until-w.t<C.DAY?C.when(v.until):C.day(v.until)),v.until):'')+btn('outlook','Explore the outlook')+btn('editions','All editions')))
}
function knownPaths(){
 const publicIds=new Set(C.publicEvents(w).map(e=>e.who));
 return (w.arc?.paths||[]).filter(v=>v.stage&&(publicIds.has(v.id)||w.met.includes(v.id)||w.people[v.id].at===w.at))
}
function outlook(){
 const x=w.arc,known=knownPaths().reverse(),plans=x?.paths||[];
 const pending=plans.filter(v=>!v.stage).length,delta=C.outlookChanges(w);
 pop('Developments & people', '<div class="caps">Divergent conjecture · '+C.day(w.t)+'</div>'+
 plain(x?.outlook||'A longer wait, a consequential exchange or the next decade can bring new people and events into the story.')+
 muted('This is a possibility. Support, resistance, political shocks and the people you deal with can change how it unfolds.')+
 (delta.length?card(h('Since the forecast')+delta.map(muted).join('')):'')+
 (pending?muted(pending+' potential developments have yet to surface.'):'')+
 row((C.nextDevelopment(w)?button('nextDevelopment','Follow next development'):'')+btn('nextReport','Next report')+btn('editions','Decade papers')+btn('world','World'))+
 h('People in the news')+(known.map(v=>card(row(face(v.id,v.name)+btn('thread',v.name,v.id))+muted(v.role+' · '+C.districts[v.zone]+' · '+(v.stage===1?'Unresolved':'Reported'))+plain(v.outcome||v.spark))).join('')||muted('No new participants have reached you yet.')))
}
function pathProfile(id,t=w.t){
 const v=w.arc?.paths?.find(p=>p.id===id),p=w.people[id];if(!v||!p)throw Error('This development has not surfaced.');
 const contact=people().includes(p)||w.met.includes(p.id);
 pop(v.name,'<div class="caps">Fictional participant · '+esc(C.districts[v.zone])+'</div>'+
 plate(id,'card',t)+muted('Based at '+C.place(w,p.at)[1]+' · '+C.fields[v.field])+
 h('Origins')+plain(v.cause)+plain(v.spark)+
 (v.stage===2?h('What followed')+plain(v.outcome)+muted(v.why):
  v.appeal?muted('Your position is on record. Other developments may still change the outcome.'):
  section('Take a position',muted('Send a personal appeal. This takes one hour. Your choice affects the decision.')+
   area('appeal','What do you say to '+v.name+'?','',3,380)+row(button('endorse','Support',id)+btn('resist','Oppose',id)),true))+
 row((contact?btn('profile','Contact',id):btn('ways','Travel'))+btn('outlook','All developments')+btn('world','World')))
}
