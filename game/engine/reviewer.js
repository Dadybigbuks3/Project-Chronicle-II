// One reader for the selected book. Unsigned, in-flight replies never modify a save.
// After a reload, the journal itself identifies everything still needing analysis.
function makeReader(io){
 let version=0,timer,task=null,ready=null,attempts=0,paused=false,writing=false,held=null,reason='';
 const schedule=(ms=0)=>{clearTimeout(timer);timer=setTimeout(step,ms)};
 const show=()=>io.show({running:!!task,ready:!!ready,writing,reason,attempts,held:!!held,paused});
 function reset(saved=null,block=false){
  version++;clearTimeout(timer);task?.stop?.();task=null;ready=saved;attempts=0;paused=block;held=null;reason='';writing=false
 }
 function kick(){
  if(!task&&!writing&&!paused&&!attempts)schedule();
  show()
 }
 function retry(){if(!writing&&!task&&!paused){attempts=0;reason='';schedule();show()}}
 function hold(fn){held=fn;kick()}
 function cancel(){held=null;show()}
 async function step(){
  if(task||writing||paused)return;
  const book=io.book(),v=version;
  if(!book)return;
  const rows=C.inbox(book,attempts?1:3);
  if(!rows.length){
   const f=held;held=null;ready=null;show();if(f)io.resume(f);return
  }
  if(io.blocked()){schedule(350);return}
  if(!ready&&!io.available()){show();return}
  let timeout;
  try{
   if(!ready){
    const call=io.read(C.observerPrompt(book,rows,attempts>0));
    task=call;show();
    const response=await Promise.race([call,new Promise((_,fail)=>{timeout=setTimeout(()=>{fail(Error('History review timed out.'));call.stop?.()},95000)})]);
    if(v!==version)return;
    task=null;clearTimeout(timeout);
    const results=C.decodeFindings(String(response?.generatedText??response?.text??'').trim(),rows);
    let t={id:io.id(),a:{kind:'assessment',rows:results}};
    if(io.enrich&&results.some(r=>r.findings.length)){
     task=io.enrich(book,t);show();
     try{t=await task}catch{}
     if(v!==version)return;
     task=null
    }
    ready=t;
    attempts=0;reason='';show()
   }
   if(v!==version||io.book().id!==book.id)return;
   if(io.blocked()){schedule(250);return}
   const current=io.book();
   const due=C.inbox(current,ready.a.rows.length);
   if(due.length!==ready.a.rows.length||!due.every(({e},n)=>e.id===ready.a.rows[n].id)){
    ready=null;schedule();return
   }
   writing=true;show();
   await io.save(current,ready);
   if(v!==version)return;
   writing=false;ready=null;attempts=0;reason='';show();schedule(70)
  }catch(e){
   if(v!==version)return;
   task=null;writing=false;attempts++;
   reason=ready?'Waiting to confirm the review save.':'Waiting for a complete historical reading.';
   if(ready&&/another tab|changed|reopen|reload|receipt mismatch/i.test(e.message)){paused=true;reason='The saved timeline changed. Reopen the confirmed copy.'}
   show();if(!paused)schedule(Math.min(60000,2000*2**Math.min(5,attempts-1)))
  }finally{clearTimeout(timeout)}
 }
 return {kick,reset,retry,hold,cancel,step}
}
let reviewInfo={},historyReader,historySaving=false,historySwitch=false,clickDepth=0;
const hasReader=()=>typeof ai==='function';
function reviewBadge(){
 const badge=$('reading');if(!badge||!g)return;
 const n=C.inbox(g).length,r=reviewInfo;
 const state=n?(r.paused?'Paused':!hasReader()?'Needs Perchance':r.reason?'Retrying':r.writing?'Saving':r.running?'Reading':'Queued'):'Caught up';
 badge.textContent='History · '+state+(n?' '+n:'');
 badge.title=n+' unchecked exchanges. Open the reading log.';
 badge.classList.toggle('working',n>0);
 if(dialog.open&&$('watchHistory'))$('watchHistory').textContent=r.reason||badge.textContent
}
function readingLog(){
 const last=g.log.map((e,i)=>({e,i})).filter(v=>v.e.a.kind==='assessment').reverse(),count=C.inbox(g).length;
 const reviewed=last.reduce((n,{e})=>n+e.a.rows.length,0);
 pop('Historical review','<div id="watchHistory" class="caps"></div>'+
 muted(reviewed+' checked · '+count+' waiting · '+last.filter(v=>v.e.blocks.length).length+' reviews with changes')+
 plain('After you play, a separate Perchance reader checks the accepted action and the reply together. A claim or an attempt alone is insufficient. Findings take effect automatically and cost no game time.')+
 (!hasReader()?muted('AI review runs in the Perchance edition. This local journal keeps the waiting scenes for later.'):muted('You can keep playing during analysis. Before a major time jump or scheduled decision, the reader catches up. A closed tab resumes on reopening.'))+
 (count&&hasReader()?row(reviewInfo.paused?btn('reopen','Reopen confirmed copy'):btn('readAgain','Retry now')):'')+
 h('Latest readings')+last.slice(0,12).map(({e,i})=>{
  const at=e.a.rows.map(r=>g.log.findIndex(t=>t.id===r.id));
  return card(muted('Sources · '+at.map(n=>'№ '+(n+1)).join(', '))+(e.blocks.length?e.blocks.map(b=>plain(b.line)).join(''):muted('No supported change.'))+
   row(at.map(n=>btn('entry','Read № '+(n+1),n)).join('')+(e.blocks.length?btn('fork','Branch before exchange',at[0]):'')))
 }).join('')+row(btn('world','World')+btn('comparePaths','Changes & causes')));
 reviewBadge()
}
function initReader(){
 historyReader=makeReader({
  book:()=>g,available:hasReader,id:uuid,enrich:expandReview,
  read:instruction=>ai({instruction:()=>instruction}),
  blocked:()=>busy||printing||historySwitch||clickDepth>0||!!(dialog.open&&proposal&&$('prose'))||!!(dialog.open&&$('sheetTitle').textContent==='Review turn'),
  show:r=>{reviewInfo=r;reviewBadge()},
  resume:fn=>{if(dialog.open&&($('holdingHistory')||$('pressLock'))){close();fn().catch(onError)}},
  save:async(current,t)=>{
   const next=C.enact(current,t);
   historySaving=true;$('send').disabled=true;
   try{
    await persist(current,t,next,cloud);
    if(g!==current)return;
    const scroll=$('pages').scrollTop,atEnd=scroll+$('pages').clientHeight>=$('pages').scrollHeight-30;
    g=next;w=g.w;paint();
    if(!atEnd)requestAnimationFrame(()=>{$('pages').scrollTop=scroll});
    const entry=g.log.at(-1);
    if(dialog.open&&$('sheetTitle').textContent==='World')worldDesk();
    if(dialog.open&&$('sheetTitle').textContent==='Historical review')readingLog();
    if(entry.blocks.length&&!dialog.open)flash(entry.blocks[0].line)
   }finally{historySaving=false;$('send').disabled=busy}
  }
 })
}
function finishReading(a,id){
 pop('Before time advances','<div id="holdingHistory"></div><div id="watchHistory" class="caps"></div>'+
 plain('Checking earlier exchanges before the next decision. Your requested action will resume automatically.')+
 row(btn('close','Return to scene')+btn('readAgain','Retry now')+btn('reading','Review log')));
 historyReader.hold(()=>act(a,id))
}

