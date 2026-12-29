const $=s=>document.getElementById(s),pc=$('pc'),dialog=$('sheet'),inner=$('inner');
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const esc=escape,btn=(key,label,value='',cls='')=>'<button type="button" data-do="'+esc(key)+'" data-v="'+esc(value)+'" class="'+cls+'">'+esc(label)+'</button>';
const opt=(v,l)=>'<option value="'+esc(v)+'">'+esc(l)+'</option>';
const pick=(id,l,body)=>'<label>'+esc(l)+'<select id="'+id+'">'+body+'</select></label>';
const field=(id,l,v='',type='text',attr='')=>'<label>'+esc(l)+'<input id="'+id+'" type="'+type+'" value="'+esc(v)+'" '+attr+'></label>';
const area=(id,l,v='',n=3,max=1200)=>'<label>'+esc(l)+'<textarea id="'+id+'" rows="'+n+'" maxlength="'+max+'">'+esc(v)+'</textarea></label>';
const ck=(id,l,v=false)=>'<label class="check"><input type="checkbox" '+(v?'checked':'')+' id="'+id+'">'+esc(l)+'</label>';
const section=(title,body,open=false)=>'<details '+(open?'open':'')+'><summary>'+esc(title)+'</summary>'+body+'</details>';
const muted=s=>'<div class="muted">'+esc(s)+'</div>',h=s=>'<h3>'+esc(s)+'</h3>',row=html=>'<div class="row">'+html+'</div>',card=html=>'<div class="card">'+html+'</div>';
const val=id=>$(id)?.value?.trim()||'',num=id=>Number(val(id)),yes=id=>!!$(id)?.checked,button=(code,label,v)=>btn(code,label,v,'gold');
const nice=n=>Number(n).toLocaleString('en-US'),plain=s=>'<p class="noBreak">'+esc(s)+'</p>';
let previewBook,g,w,cloud=false,prefs={},pictures={},busy=false,task=0,proposal,earlier=30,prevMode='',drafts=[],netinfo,seedAction,transient='',scrollMessage=false,lastStatus='',trial,waiting=false;
const atlas='__ATLAS__',icons=[
 ['home','Scene','M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3zM12 6v15'],
 ['ways','Places','M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15M15 6v15'],
 ['gifts','Powers','M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z'],
 ['people','People','M12 3a4 4 0 1 0 .01 8A4 4 0 0 0 12 3M4 21v-3q8-9 16 0v3Z'],
 ['desk','Desk','M3 7h18v14H3zM7 7V3h10v4M3 9l9 6 9-6'],
 ['chron','Saves','M4 6v5h5M4 11a8.5 8.5 0 1 1 2 7M12 7v6l4 2']
];
$('nav').innerHTML=icons.map(([k,l,d])=>'<button data-do="'+k+'"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>'+l+'</button>').join('');
$('stars').innerHTML=Array.from({length:70},(_,i)=>'<circle cx="'+(i*137%800)+'" cy="'+(i*27%115)+'" r="'+(i%3===0?1:.55)+'"/>').join('');
$('town').innerHTML=Array.from({length:28},(_,i)=>{let x=i*30,y=165-(i*53%35);return '<path d="M'+x+' '+y+'l15 -14 16 14v45h-31Z" fill="'+(i%2?'#263941':'#1b3537')+'"/><path d="M'+(x+8)+' '+(y+6)+'h4v8h-4Z" fill="'+(i%3?'#c8a670':'#14262a')+'"/>'}).join('');
const pop=(title,body)=>{
 inner.oninput=null;$('sheetTitle').textContent=title;inner.innerHTML='<div id="alert" role="alert" class="alert"></div>'+body;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0
};
const close=()=>{if($('holdingHistory'))historyReader?.cancel();dialog.close()};
function flash(s){if(dialog.open){$('alert').textContent=s;dialog.scrollTop=0;return}
 const t=$('toast');t.hidden=false;t.textContent=s;clearTimeout(t.timer);t.timer=setTimeout(()=>t.hidden=true,6500)}
const status=s=>{$('status').textContent=s||lastStatus};
const onError=e=>{console.warn('Chronicle · '+e.message);flash(e.message?.startsWith('Open Gifts')?'Use /scroll in Action to design a companion. No scroll spent.':e.message||'Unable to complete that action.');status()};
const people=()=>C.active(w),labels=p=>C.label(w,p),onstage=()=>people().map(p=>opt(p.id,labels(p))).join('');
/*BANK*/
function face(id,name,t){
 if((w?.people[id]?.original||w?.people[id]?.design)&&(t!==undefined||!pictures[id]))return plate(id,'face',t);
 let idx=['e','l','n','g','v','m','k','b','j','f','t','r'].indexOf(id);
 const ref=id==='unknown'?null:findCard(name);
 const image=pictures[id]||(ref&&(pictures[keyFor(ref)]||(ref.photo?cardURL(ref):'')));
 let src=image?'<img alt="" loading="lazy" referrerpolicy="no-referrer" src="'+esc(image)+'">':idx>=0&&atlas.startsWith('data:')?'<span style="width:100%;height:100%;background:url('+atlas+') '+(idx%4*100/3)+'% '+(Math.floor(idx/4)*50)+'% / 400% 300%"></span>':esc(name.split(' ').map(x=>x[0]).join('').slice(0,2));
 return '<span class="face" aria-hidden="true">'+src+'</span>'
}
function turnPaper(e){
 return e.a.kind==='paper'?w.papers.find(p=>p.kind==='Newspaper'&&e.blocks.some(b=>b.line===p.body)):null
}
function turnHTML(e,i){
 if(e.a.kind==='pressRun')return '<aside class="finding">'+editionLink(e.a.year)+btn('entry','№ '+(i+1),i,'plain')+'</aside>';
 if(e.a.kind==='assessment')return e.blocks.length?'<aside class="finding">'+btn('reading','History changed')+e.blocks.map(b=>muted(b.line)).join('')+'</aside>':'';
 let lines=e.blocks.map(b=>b.name?'<div class="speak">'+(b.speaker!=='unknown'&&w.people[b.speaker]&&!w.people[b.speaker].hidden?'<button type="button" class="profileTap" aria-label="View '+esc(b.name)+'" data-do="'+((w.people[b.speaker].original||w.people[b.speaker].design)?'datedCard':'profile')+'" data-v="'+esc(b.speaker+((w.people[b.speaker].original||w.people[b.speaker].design)?'|'+e.t:''))+'">'+face(b.speaker,b.name,e.t)+'</button>':face('unknown',b.name))+'<div><b>'+esc(b.name)+(pictures['made-'+b.speaker]||pictures[keyFor(findCard(b.name)||{})]?' · AI reconstruction':'')+'</b>“'+esc(b.line)+'”</div></div>':plain(b.line)).join('');
 if(e.a.kind==='design')lines=plain('The last line of ink sinks into the parchment. Where the words ended, '+e.a.name+' takes shape.')+lines.replace('1 unused scrolls remain.','1 unused scroll remains.');
 const issue=turnPaper(e);
 if(issue)lines=printStrip(issue)+lines
 return '<article class="turn"><div class="date">'+esc(C.when(e.t))+' · '+esc(C.place(w,e.at)[1])+btn('entry','№ '+(i+1),i,'plain')+'</div><div class="mine">'+esc(e.a.kind==='say'?'“'+e.summary+'”':e.summary)+'</div><div class="scene">'+lines+references(e.blocks.filter(b=>!b.name).map(b=>b.line).join(' '),e.t,issue)+'</div></article>'
}
function paint(top=false){
 w=g.w;queuePhotos();const location=C.place(w);
 pc.style.setProperty('--size',(prefs.size||19)+'px');
 $('zone').textContent=location[0];$('place').textContent=location[1];$('time').textContent=C.when(w.t).replace(' · ','\n');
 $('bookname').textContent=g.name;$('sync').textContent=cloud?'Cloud · confirmed':'On this device';
 $('opening').innerHTML=C.opening.split('\n\n').map(plain).join('')+references(C.opening,0);
 let start=Math.max(0,g.log.length-earlier);
 $('front').hidden=$('opening').hidden=!!start;
 $('entries').innerHTML=(start?btn('older','Read earlier turns · '+start):'')+g.log.slice(start).map((e,i)=>turnHTML(e,i+start)).join('');
 $('latest').innerHTML=(asideReply&&asideReply!==transient?card('<span class="caps">Out of character</span>'+plain(asideReply)+btn('dismissAside','Dismiss')):'')+(transient?card('<span class="caps">'+(scrollMessage?'Private scroll draft':pendingMatter?'Creation draft':'Out of character')+' · no time passed</span>'+plain(transient)+btn('clear','Dismiss')):'');
 $('quick').innerHTML=[...(!g.log.length?[['premise','Your arrival']]:[]),['look','Look around'],...(w.at==='cell'&&!w.door?[[w.watch?'round':'call',w.watch?'Wait for round':'Call warder']]:[]),['time','Wait'],['world','World'],['ways','Travel'],['workshop','Create']].map(x=>btn(...x)).join('');
 let prev=val('address');$('address').innerHTML=onstage()||opt('','Alone');if(people().some(p=>p.id===prev))$('address').value=prev;
 lastStatus=(cloud?'Cloud confirmed':'Local')+(g.w.arc?.readThrough?' · Revision ':' · Turn ')+g.log.length+' · '+w.scrolls+' scroll'+(w.scrolls===1?'':'s');
 status();reviewBadge();$('move').placeholder=val('mode')==='scroll'?'Describe a trait, or /awaken to review…':val('mode')==='say'?'Your exact words…':val('mode')==='ooc'?'Ask outside the scene…':'Act or think, “speak”, (ask out of character)…';
 requestAnimationFrame(()=>{$('pages').scrollTop=top?0:$('pages').scrollHeight})
}
function disable(v){
 busy=v;$('send').disabled=$('move').disabled=v;$('send').textContent=v?'…':'Send ↑';
 $('cancel').hidden=!v
}
function checkOutcome(t){return C.enact(g,t)}
function review(t,explanation=''){
 proposal=t;
 let d=C.plan(g,t.a,t.id);
 if(t.a.kind==='wait'&&C.needOpening(g,t.a))d.news=['New developments will be created from the conditions in your timeline. The actual reports will appear after you accept.'];
 if(d.w.arc?.transition)d.news=['This wait pauses at the start of '+d.w.arc.transition.year+' for a newspaper and a checkpoint. You can continue the journey from that edition.'];
 let title=t.a.kind==='design'?'Use one scroll?':t.a.kind==='divergence'?'Change history?':'Review turn';
 const preview=t.a.kind==='design'?['After confirmation, '+t.a.name+' will appear here. Scrolls remaining · '+d.w.scrolls]:d.news;
 pop(title,plain(d.summary)+(['create','clone'].includes(t.a.kind)?plain(matterCaution(t.a)):'')+(d.elapsed>=C.DAY?muted('Through '+C.when(d.w.t)):'')+preview.map(x=>'<div class="paper">'+esc(x)+'</div>').join('')+
 (t.a.kind==='design'?muted(C.place(w)[1]+' · Witnesses nearby · '+(people().map(labels).join(', ')||'none'))+plain(t.a.detail+'\nLevel '+t.a.level+' · Harm · '+t.a.harm)+field('portraitAge','Apparent age',t.a.portraitAge??C.appearance(t.a.detail).age,'number','min="0" max="9999"')+ck('ageless','Ageless · keep the first portrait',t.a.ageless??C.appearance(t.a.detail).ageless)+muted('Discard closes this preview and keeps your draft.'):'')+
 (d.ask?muted('N| narration · '+(people().find(x=>x.id===t.a.who)||people()[0])?.id+'| dialogue')+area('prose','Proposed scene',t.story||'',8,4550)+area('fact','Shared memory, if significant',t.note||'',2,330):'')+
 row(button('accept',t.a.kind==='design'?'Create and spend':'Accept turn')+(d.ask?btn('again','Rewrite'):'')+btn('discard','Discard')));
 $('alert').textContent=explanation
}
function readings(){
 return [C.when(w.t),C.inspectSite(w),'Tin cup in cell · '+w.cup+' mL of 250 mL, '+w.spilled+' mL outside.',
 'Scrolls remaining · '+w.scrolls,'Money · '+C.money(w,w.cash),
 'Present · '+(people().map(labels).join(', ')||'no visible company'),
 'Possessions · '+Object.entries(w.stock).map(([s,n])=>s+' × '+n).join(', '),
 'Creations · '+w.objects.slice(-6).map(C.objectState).join(' · '),
 'Visible commitments · '+w.promises.filter(x=>!x.private&&x.end>w.t).map(x=>x.term).slice(-4).join(' · '),
 'Local history changes · '+Object.values(w.div).map(x=>x.claim).slice(-3).join(' · ')].join('\n')
}
function measuredAnswer(s){
 if(/\b(would|if|might|could|will|suppose|should|instead|why)\b/i.test(s))return '';
 if(/\b(cup|spilled|spill|floor)\b/i.test(s)&&/how much|how full|millilit|amount|empty|capacity/i.test(s))return 'The tin cup in the cell holds '+w.cup+' mL out of 250 mL. '+(w.spilled?nice(w.spilled)+' mL has spilled.':'No water has spilled.');
 if(/how many (unused )?scrolls (are|do|have|remain|left)/i.test(s))return w.scrolls+' unused scroll'+(w.scrolls===1?' remains.':'s remain.');
 if(/^(?:\/ooc\s+)?(?:status|readings|state)[?.]?$/i.test(s.trim()))return readings();
 return ''
}
async function narrate(a,d,seq){
 if(a.kind!=='ooc'&&typeof ai==='undefined')throw Error('Open the Perchance edition for AI dialogue. You can write a scene by hand here.');
 let instruction=powersFor(d.w,a.thought?a.speech||'':a.input||d.summary,a.kind==='ooc'?'':d.who||C.active(d.w)[0]?.id||'none')+'\n'+C.brief(g,a,d,a.kind==='ooc');
 if(a.kind==='ooc'){
  const facts=readings(),answer=measuredAnswer(a.input);
  if(answer)return answer;
  instruction='Current verified readings, for the player only. Use them exactly.\n'+facts+'\n'+instruction;
  if(typeof ai==='undefined')return facts
 }
 let ticket=ai({instruction:()=>instruction.replaceAll('[','(').replaceAll(']',')').replaceAll('{','(').replaceAll('}',')'),onChunk:()=>{if(seq===task&&busy)status('Writing…')}});
 trial=ticket;let timer;
 try{let result=await Promise.race([ticket,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('The reply timed out. No turn was spent.')),95000)})]);
   return String(result?.generatedText??result?.text??'').trim()
 }finally{clearTimeout(timer)}
}
async function submit(t){
 if(C.needOpening(g,t.a))await openingWeave(t);
 const next=checkOutcome(t);
 disable(true);$('cancel').hidden=true;status('Saving…');close();
 try{
  await persist(g,t,next,cloud);if(reviewInfo.paused)historyReader.reset();g=next;proposal=null;transient='';$('move').value='';$('move').style.height='';seedAction=null;paint();
  if(t.a.kind==='design'){scrollMessage=false;$('mode').value='act';$('move').placeholder='Act or think, “speak”, (ask out of character)…'}
  if(cloud&&(g.log.at(-1).mark||g.log.length%10===0))status('Turn confirmed · archive queued')
  if(w.arc?.transition||t.a.kind==='pressRun')afterChapter()
 }catch(e){proposal=t;pop('Save needs attention',plain(e.message)+row(button('retry','Retry same turn')+btn('reopen','Resume confirmed')+btn('close','Later')))}
 finally{disable(false);historyReader.kick()}
}
async function act(a,forcedId,confirmed=false){
 if(busy||historySaving)return;
 if(reviewInfo.paused||reviewInfo.ready&&reviewInfo.reason)return readingLog();
 if(w.arc?.transition)return beginPrinting();
 if(a.kind!=='ooc')a={...a,calendar:1};
 if(a.prefill&&a.kind==='organize')return effort(a);
 if(a.prefill)return promptMatter(a);
 const id=forcedId||uuid(),d=a.kind==='ooc'?{w,ask:true,news:[]}:C.plan(g,a,id);
 if(a.kind!=='ooc'&&hasReader()&&C.reviewTime(g,a,d))return finishReading(a,id);
 let t={a,id,story:'',note:''};
 if(d.ask){
   close();const seq=++task;disable(true);status('Waiting for the narrator…');
   try{
    if(a.kind!=='ooc')await put('meta','draft-turn-'+g.id,{a,id,rev:g.log.length});
    if(task!==seq)return;
    let story=await narrate(a,d,seq);if(task!==seq)return;
    if(!story)throw Error('Empty response. Try again.');
    if(a.kind==='ooc'){scrollMessage=false;transient=story;$('move').value='';paint();return}
    t.story=story;checkOutcome(t)
   }catch(e){
    if(task!==seq)return;
    if(a.kind==='ooc')throw e;
    return review(t,e.message)
   }finally{if(task===seq){disable(false);status()}}
 }
 if((d.review&&!confirmed)||prefs.review||a.kind==='check'||d.elapsed>=C.DAY)return review(t);
 await submit(t)
}
function premise(){pop('The last witness',plain(C.origin)+h('Landsberg · 11 November 1923')+plain('The Munich putsch has failed. The man on the bed has just been taken into custody. Nothing requires you to stay with him or to intervene. This is a fictional encounter. The time of night, cell and staff are reconstructions.')+row(btn('help','How to play')+button('close','Return to the cell')))}
function guide(){
 pop('Field guide',plain('Write actions and thoughts normally. Put speech in quotes and OOC questions in parentheses. Mix them in one turn. Name your listener, or choose a focus. Only audible words reach witnesses.')+
 h('A few things to try')+['“What is the last thing you remember?”','I examine the cup. “Did you hear that?” (How full is the cup?)','I create an ageless homunculus named Mira, a level 80 archivist who looks 28, has dark curls and can feel pain.','Create a water clone above the cup at 10 mL/s','Wait 25 seconds','Call the warder'].map(x=>row(btn('example',x))).join('')+
 h('What changes the world')+plain('Prose carries conversation. Places moves you and records access. Powers lists abilities and companions. Create manages matter. In Action, type /scroll and describe a life. Continue in Scroll mode, then type /awaken for review. Switch back to Action to pause. Use /scroll to resume. Describe who should run an errand and when they should return. Ask them for their report in dialogue. People also records promises and contacts. A second AI checks accepted scenes for consequences automatically. History shows its findings. New people, competing interests and original events appear under World → Developments & people. At each new decade, a special newspaper opens. Find it later under Desk → Decade papers. Desk holds papers and replies. Use the quick actions for changes of state. A remark alone does not spend anything.')+
 plain('Call the warder, wait for the round and step into the corridor. Under Places, request an escort and take the office route to the gate. If a negotiation or use of your powers changes access, record how under Places. To resolve a genuinely uncertain attempt, use a check below.')+
 row(btn('odds','Uncertain attempt')+btn('rules','Rules & identity')+btn('chron','Save and recover'))+
 h('Privacy')+plain('AI replies send the current input, selected scene details and relevant memories to Perchance. Hosted play sends your timeline to your private server and archive. Do not use real secrets. Scroll drafts use Perchance for conversation and stay on this device until confirmed. Personal photos stay local. Generated press portraits follow cloud saves.')+
 muted('Archival portraits have credits in the register. Other portraits are artistic interpretations. Travel, hours, sample prices, invented dialogue and incidents are fiction. Desk → History gives documentary references.'))
}
function times(){
 pop('Let time pass',plain(C.when(w.t))+(w.at==='cell'?muted('A regular round is due in '+C.duration(w.round-w.t)+'. A passing round need not enter.'):'')+
 row(btn('wait','20 sec',20)+btn('wait','1 min',60)+btn('wait','1 hour',3600)+btn('wait','Next morning',(C.DAY+7*3600-(w.t+75600)%C.DAY)%C.DAY||C.DAY))+
 (Number.isFinite(C.decadeBarrier(w))?row(btn('boundary','Next decade · '+C.nextDecade(w.t))):'')+untilPanel()+field('amount','Duration',1,'number','min="1" step="1"')+pick('units','Unit',[['Seconds',1],['Minutes',60],['Hours',3600],['Days',86400],['Years (365 days)',31536000]].map(([l,v])=>opt(v,l)).join(''))+
 muted('Active sources continue. Agreed interruptions can stop a wait. Major jumps allow review.')+button('advance','Advance'))
}
function ways(){
 let routes=C.links(w).map(([id,min])=>{
  let dest=C.place(w,id),visited=w.visited.includes(id);
  return '<div class="route"><div><b>'+esc(dest[1])+'</b>'+muted((visited?'Visited':'Connected route')+' · about '+C.duration(min*60))+'</div>'+btn('go','Go',id)+'</div>'
 }).join('');
 pop('Places',plain(C.inspectSite(w))+routes+(['hall','gate','office'].includes(w.at)&&!w.access?row(button('escort','Request an escort out')):'')+
 (['hall','cell','market','gate'].includes(w.at)?section('Passage & the door',
  (w.at==='cell'?row(btn('call','Call warder')+btn('round','Wait for the round')):'')+
  muted('Record a change already earned through action or negotiation. Explain how it happened.')+area('why','Reason','',2,480)+row((['cell','hall'].includes(w.at)?btn('door',w.door?'Shut door':'Record open door'):'')+btn('pass',w.access?'Withdraw access':'Record gate access')),true):'')+
 section('Travel farther',muted('Establish a connected location beyond the surveyed routes.')+field('dest','Place name')+field('mins','Journey in minutes',45,'number')+area('desc','What is established about the place?','',3,400)+button('extend','Add route and travel'))+
 section('Travel notebook',w.visited.map(k=>plain(C.place(w,k).slice(0,2).join(' · '))).join(''))+
 row(btn('time','Wait')+btn('odds','Uncertain attempt')))
}
function panel(detail='A pane of glass for the opening'){
 pop('Fit a glass panel',muted('Estimate in millimetres. Adjust the proposed opening and pane before creating it. Straight clearance only. No fastening or structural rating is assumed.')+area('detail','Shape and position',detail,2,360)+
 row(field('gw','Opening width',400,'number')+field('gh','Opening height',600,'number'))+
 row(field('pw','Pane width',396,'number')+field('ph','Pane height',596,'number'))+
 field('pd','Thickness',4,'number')+'<div id="result" class="paper"></div>'+button('fit','Review panel'));
 const show=()=>{const {width,height,depth,gapW,gapH}=dimensions();$('result').textContent=nice(Math.ceil(width*height*depth/1000))+' mL · '+(width<=gapW&&height<=gapH?'Clears the opening':'Too large to pass straight through')};
 inner.oninput=show;show()
}
const dimensions=()=>({width:num('pw'),height:num('ph'),depth:num('pd'),gapW:num('gw'),gapH:num('gh')});
/*POWERS*/
function workshop(){
 let os=w.objects.filter(o=>o.at===w.at&&o.status!=='removed').map(o=>section(o.mat+' · '+o.detail,plain(C.objectState(o))+row((o.rate?btn('process',o.status==='blocked'?'Resume':'Block',o.id)+btn('remove','Remove source',o.id):'')+btn('carry',o.held?'Set down':'Take',o.id)+btn('reveal','Demonstrate',o.id)+btn('heat','Heat',o.id)+btn('cool','Cool',o.id)+btn('mix','Contact',o.id)))).join('');
 pop('Create',muted('Matter and fixed sources')+
 row(button('matter','Create matter')+btn('clone','Place a clone')+btn('panel','Fit glass'))+
 (w.at==='cell'?card('Tin cup · '+w.cup+' / 250 mL<meter max="250" value="'+w.cup+'"></meter>'+muted(nice(w.spilled)+' mL outside the cup')):'')+
 (os?h('Within reach')+os:'')+section('Creation register',w.objects.map(o=>card(esc(C.place(w,o.at)[1])+' · '+esc(C.objectState(o)))).join('')||muted('No recorded creations.'))+
 section('Agreed rules',plain(w.rule)+btn('rules','Edit rulings'))+muted('Material interactions are simplified. Use the notebook to record special effects.'))
}
function matter(a={}){
 let clone=a.kind==='clone';seedAction=null;
 pop(clone?'Fixed source':'Create matter',(clone?muted(sourceRule)+pick('variant','Clone type',cloneKinds.map(k=>opt(k,sourceType(k).name)).join('')):'')+field('mat',clone?'Fixed output material':'Substance',a.mat||(clone?'':'Water'),'text','list="materials" maxlength="70"')+'<datalist id="materials">'+[...new Set([...Object.keys(C.materials),...powerBook.filter(isMaterial).map(p=>p.name)])].sort().map(m=>opt(m,m)).join('')+'</datalist>'+
 '<div class="muted" id="substance"></div><div id="powerWarning"></div>'+field('qty',clone?'Millilitres per second':'Volume in mL',clone?(a.rate||10):(a.qty||250),'number','min="1"')+
 area('detail','Form and position',a.detail||(w.at==='cell'?'Just above the cup':'In the open space before me'),2,360)+field('trait','Conditions or special properties',a.trait||'','text','maxlength="250"')+
 (w.at==='cell'?ck('cup','Direct water into the tin cup',a.cup??true):'')+ck('hidden','The source is out of sight',a.hidden)+(clone?ck('output','Output remains visible',a.output??true):'')+
 '<div id="projection" class="paper"></div>'+button(clone?'makeclone':'make','Review creation')+' '+btn('workshop','Back'));
 function calc(){const v=num('qty'),m=val('mat');const selected=materialEntry(m);
  $('substance').textContent=selected?selected.what+'.':C.materials[m]||(m?'Custom substance · specify behavior below.':'Choose a material or enter your own.');
  $('powerWarning').textContent=matterCaution({kind:clone?'clone':'create',variant:val('variant'),mat:m},false);
  if($('cup')){$('cup').disabled=m.toLowerCase()!=='water'}
  $('projection').textContent=(clone?'At one minute · '+nice(v*60)+' mL produced. '+(yes('cup')&&!$('cup').disabled&&v?'The cup reaches the rim in '+((250-w.cup)/v).toFixed(2)+' s. ':'')+'Obstruction pauses flow with no catch-up.':'A single creation of '+nice(v)+' mL.')}
 inner.oninput=calc;calc()
}
function characters(){
 const residents=people().map(p=>p.id);
 pop('People',row(button('bank','Portrait register · 1923–1990'))+muted('Open a profile to speak, record an understanding or manage an assignment.')+
 w.met.map(k=>w.people[k]).sort((a,b)=>Number(residents.includes(b.id))-Number(residents.includes(a.id))).map(p=>{
 const here=residents.includes(p.id);
 return '<div class="route">'+face(p.hidden?'unknown':p.id,labels(p))+'<div style="flex:1"><b>'+esc(labels(p))+'</b>'+muted(here?'Here':p.design&&p.absent?'On assignment':'Last seen · '+p.role)+'</div>'+btn('profile','View',p.id)+'</div>'}).join('')+
 section('Remember another person',muted('Record a person present in an established scene.')+field('newname','Known name')+field('age','Approximate age',35,'number')+area('desc','Background, manner and concerns')+btn('person','Add to scene'))+row(btn('letter','Correspondence')+btn('rules','Your identity')))
}
function profile(id,t=w.t){
 const p=w.people[id],near=people().includes(p);
 const tasks=w.tasks.filter(q=>q.who===id).map(q=>card(esc(q.order)+muted(q.status==='away'?'Expected '+C.when(q.due):q.status==='reported'?q.result:'Report waiting at '+C.place(w,q.home)[1])+(q.status==='returned'&&near?btn('report','Hear report',id+'|'+q.id):''))).join('');
 pop(labels(p),row(face(p.hidden?'unknown':id,labels(p))+(near?button('speak','Speak',id):'')+btn('to','Write a letter',id))+
 ((p.original||p.design)&&!p.hidden?plate(id,'card',t)+(p.original?btn('thread','View development',id):''):'')+
 (p.design?section('Original design',plain(p.design)+muted('Level '+p.level+' · Can be harmed · '+p.harm)):muted(p.role))+
 (p.original||p.design?'':!p.hidden&&findCard(labels(p))?row(btn('bio','View historical card',findCard(labels(p)).id)):(!p.hidden&&labels(p)===p.name?row(btn('pose','Generate likeness',id)):'') )+
 (pictures['made-'+id]?muted('AI reconstruction'):'')+
 (!p.hidden?muted('Personal portrait · choose a local picture for this person on this device.')+field('portrait','Portrait file','','file','accept="image/png,image/jpeg,image/webp" data-id="'+esc(id)+'"'):'')+
 (p.design&&near?row(btn('follow',p.follows?'Stay here':'Follow me',id)+btn('task','Assign errand',id)):'')+tasks+
 (p.design?muted('Appears '+C.portraitAge(p,w.t,g)+((p.ageless??C.appearance(p.design).ageless)?' · ageless':' · ages naturally'))+p.known.filter(x=>x.basis==='initiative').slice(-1).map(x=>plain('Personal initiative · '+x.claim)).join(''):'')+
 p.ties.map(x=>plain(x)).join('')+w.promises.filter(q=>q.who===id&&!q.private).map(q=>plain(q.term+' · until '+C.when(q.end))).join('')+
 (near?section('Shared history',area('bond','Confirmed experience or promise','',2,450)+field('hours','Commitment in hours',24,'number')+row(btn('bond','Record experience',id)+btn('promise','Record promise',id)))+
 section('Visible identity',field('mask','Disguise label · blank to reveal',p.hidden||'')+btn('mask','Update',id)):'')+btn('people','People'))
}
function letter(to=''){
 const list=w.met.map(k=>opt(k,labels(w.people[k]))).join('')+opt('press','Newspaper desk')+opt('me','Return to me');
 pop('Correspondence',pick('who','Recipient',list)+area('detail','Your words','',4,900)+field('mins','Agreed delivery time in minutes',60,'number')+
 muted('Transit is a scenario estimate. Delivery and reading are separate events. A news tip must arrive before the 06:00 edition.')+
 button('dispatch','Send in the story')+h('Dispatch book')+w.mail.map(m=>card(esc(m.body)+muted('Expected '+C.when(m.due))+(m.status==='sent'?btn('recall','Recall',m.id):muted('Dispatched · receipt unconfirmed')))).join(''));
 if(to)$('who').value=to
}
function desk(){
 pop('Writing desk',row(btn('editions','Decade papers')+button('letter','Write a letter')+btn('paper','Today’s paper')+btn('market','Trade & work')+btn('world','World')+btn('history','History'))+
 section('Notebook',area('notes','Private observation','',3,1200)+btn('note','Record observation')+w.facts.slice().reverse().map(x=>card(C.when(x.t)+plain(x.claim))).join(''))+
 section('Sit for a portrait',muted('Record a dated likeness to show another person. It takes ten minutes.')+field('appearance','Dress, setting and visible age')+btn('photo','Sit for portrait'))+
 h('Documents')+(w.papers.length?w.papers.slice().reverse().map(p=>section(p.title+' · '+p.kind,
 '<div class="paper"><strong>'+esc(p.title)+'</strong>'+esc(C.when(p.t))+printStrip(p)+'\n\n'+esc(p.body)+'</div>'+references(p.body,p.t,p)+muted(p.source+' · '+(p.held?'Carried':'Left at '+C.place(w,p.at)[1]))+
 row(btn('item',p.held?'Leave here':'Retrieve',p.id)+(p.held?btn('copy','Make copy',p.id)+people().map(q=>btn('show','Show '+labels(q),p.id+'|'+q.id)).join(''):'')))).join(''):muted('Letters, receipts, likenesses and acquired editions will collect here.'))+
 h('Search the record')+field('find','Name or phrase')+btn('find','Search')+'<div id="found"></div>'+row(btn('rules','Rules & identity')+btn('fix','Correct the record')))
}
function market(){
 pop('Market ledger',h(C.money(w,w.cash))+muted('M · paper marks. RM · Rentenmark equivalent at reform. These transactions use fictional quotes for play, not archival local prices. The ledger keeps the 1923 unit in later years.')+
 (w.roomUntil>w.t?muted('Room 6 · '+C.when(w.roomUntil)):'')+row(button('work','Work two hours')+(w.at==='inn'?btn('lodging','Claim a room'):''))+field('number','Quantity',1,'number')+C.goods.map(([k,n],i)=>'<div class="route"><div>'+esc(k)+' · '+(w.stock[k]||0)+' held'+muted(C.money(w,C.price(w,n)))+'</div>'+row(btn('buy','Buy',i)+(w.stock[k]?btn('sell','Sell',i):''))+'</div>').join('')+muted('A buyer pays 70% of today’s quote. Use the market or a shop to trade.'))
}
function history(){
 pop('Historian’s view',row(button('comparePaths','Timeline & sources')+btn('bank','Portrait register · 1923–1990'))+muted('Outside the story. Documentary baseline through the current date. No character learns these facts by opening this view.')+
 C.history.filter(x=>x[0]<=C.day(w.t)&&x[0]<='1923-11-11').map(([date,s,i,k])=>card('<div class="caps">'+date+(w.div[k]?' · changed':'')+'</div>'+plain(s)+references(s,w.t)+(w.div[k]?muted('In this timeline · '+w.div[k].claim):'')+'<a href="'+C.sources[i][1]+'" target="_blank" rel="noopener noreferrer">'+esc(C.sources[i][0])+' ↗</a>')).join('')+
 section('Establish a divergence',pick('cause','Affected development',opt('custody','Custody and dependent events')+opt('fast','Personal decision about food')+opt('money','Currency reform')+opt('press','Press restrictions')+opt('other','Other events'))+area('why','What changed and why?')+ck('absent','Prisoner no longer present if custody changes')+btn('diverge','Review change')))
}
function rules(){
 pop('Identity & rules',plain(C.origin)+field('alias','What name do you use?',w.alias)+area('bio','Your background and foreknowledge',w.self,4)+btn('identity','Record identity')+
 h('Rulings')+muted('Describe agreed limits on placement, injury, survival, translation and special materials. Rulings inform narration. Explicit numerical controls still govern physical operations.')+area('rulings','Agreed rules',w.rule,5)+btn('rule','Save rulings'))
}
async function loadCurrent(book,online=false,top=false){
 historySwitch=true;historyReader.reset();
 if(val('mode')==='scroll'){$('mode').value='act';$('move').value=''}pendingMatter=null;asideReply='';scrollMessage=false;g=book;w=book.w;cloud=online;transient='';proposal=null;earlier=30;
 drafts=await get('meta','drafts-'+g.id)||[];pictures=await get('meta','faces-'+g.id)||{};
 resetAlbum(g,cloud,await get('meta','restore-portraits-'+g.id));
 let pending=await get('pending',g.id);
 if(!pending||pending.rev<g.log.length)await store(g,cloud);
 close();paint(top);
 const loose=await get('meta','draft-turn-'+g.id);
 if(loose?.rev===g.log.length&&!pending){
  $('move').value=loose.a.input||'';proposal={a:loose.a,id:loose.id};
  pop('Unfinished draft',plain(loose.a.input||'Interrupted turn')+muted('No turn was committed. Pick up the draft or discard it.')+row(btn('again','Resume writing')+btn('discard','Discard draft')))
 }
 if(pending&&pending.rev<g.log.length&&!g.log.some(e=>e.id===pending.t.id)){
  $('move').value=pending.t.a.input||'';
  await put('meta','conflict-'+g.id,pending);
  pop('Concurrent turn',muted('Another device advanced this story. Your unsaved proposal is retained here. Recheck the scene before using it.')+plain(pending.t.a.input||pending.t.a.kind)+plain(pending.t.story||'')+btn('close','Return to scene'))
 }
 const unfinished=pending?.rev===g.log.length,receipt=unfinished&&pending.t.a.kind==='assessment';
 if(unfinished&&!receipt){
  proposal=pending.t;pop('Unconfirmed turn',plain(proposal.a.input||proposal.a.kind)+muted('You can retry the identical request or reopen the latest confirmed scene.')+row(button('retry','Retry turn')+btn('reopen','Reopen confirmed')+btn('close','Dismiss')))
 }
 historySwitch=false;
 historyReader.reset(receipt?pending.t:null,!!(unfinished&&!receipt));historyReader.kick();
 if(!dialog.open&&(!unfinished||receipt))afterChapter()
}
async function chron(){
 const books=await all('book'),last=await get('meta','export-'+g.id);
 pop('Chronicle',h(g.name)+muted(lastStatus+' · '+C.when(w.t))+
 (g.log.length?section('Where I left off',plain(C.place(w)[1]+' · '+g.log.findLast(e=>e.a.kind!=='assessment').summary)+g.log.findLast(e=>e.a.kind!=='assessment').blocks.slice(-2).map(b=>plain((b.name?b.name+' · ':'')+b.line)).join('')+w.promises.filter(p=>!p.private&&p.end>w.t).map(p=>muted(p.term+' · '+C.when(p.end))).join('')+w.tasks.filter(p=>p.status!=='reported').map(p=>muted(p.order+' · due '+C.when(p.due))).join('')):'')+
 row(button('export','Export save')+btn('fork','Fork timeline',g.log.length)+btn('compare','Compare')+btn('new','New local story'))+
 (last?muted(last):'')+section('Import a backup',muted('A verified backup opens in a new local slot. Older timelines remain intact.')+field('import','Select a Chronicle II JSON backup','','file','accept=".json"'))+
 h('Cloud saves')+'<div id="network">'+muted('Checking this browser…')+'</div>'+
 h('This device')+books.map(({g:x,cloud:c})=>card(esc(x.name)+' · '+x.log.length+muted(C.when(x.w.t)+(c?' · cloud copy':' · local'))+row(btn('open','Resume',x.id)+(c?btn('offline','Local fork',x.id):'')))).join('')+
 section('Reading preferences',ck('review','Review ordinary turns before saving',prefs.review)+field('font','Story type size in pixels',prefs.size||19,'number','min="16" max="30"')+btn('prefs','Apply'))+
 row(btn('help','Field guide')+btn('premise','The premise')));
 await network()
}
async function network(){
 let el=$('network');if(!el)return;
 if(location.protocol==='file:'){el.innerHTML=muted('Open the Perchance edition to use a cloud timeline. Local play supports file imports and exports.');return}
 try{
  const r=await remote('list');netinfo=r;
  if(!r.allowed){el.innerHTML=muted('Local play available. Pair only on your own device. On an approved browser open Saves → Devices and enter this ID.')+'<div class="paper" style="font-family:monospace">'+esc(r.id)+'</div>'+muted(location.origin)+btn('refresh','Check pairing');return}
  el.innerHTML=muted('Paired browser · '+r.id.slice(0,10)+' · '+r.tier)+
    row((cloud?button('backup','Archive now')+btn('finish','End session'):button('upload','Copy to cloud'))+btn('devices','Devices')+btn('refresh','Refresh')+btn('recover','Find archive'))+
    r.books.map(x=>card('<b>'+esc(x.name)+'</b> · '+x.rev+muted((x.backed>=0?'Archived through turn '+x.backed:'No checkpoint yet')+(x.pending?' · archive pending':'')+(x.failed?' · retry queued':''))+
    row(btn('cloudopen','Open',x.id)+btn('archives','Checkpoints',x.id)))).join('')
 }catch(e){el.innerHTML=muted('Cloud unavailable · '+e.message)+btn('refresh','Try again')}
}
function connect(){
 pop('Paired browsers',muted('Approve only a browser in your possession. It will be able to open and change your private timelines.')+field('peer','ID shown in Saves on the other device')+button('approve','Approve device')+
 netinfo.devices.map(x=>card(esc(x.id)+(x.id===netinfo.id?' · this device':row(btn('revoke','Revoke',x.id))))).join('')+btn('chron','Back'))
}
async function compare(){
 const books=await all('book');
 pop('Timelines',books.map(({g:x})=>{
 let shared=0;while(shared<Math.min(x.log.length,g.log.length)&&x.log[shared].id===g.log[shared].id)shared++;
 return card('<b>'+esc(x.name)+'</b>'+muted(C.place(x.w)[1]+' · '+C.when(x.w.t)+' · '+x.w.scrolls+' scrolls')+plain(shared===x.log.length?'Shared through '+shared:'Different from turn '+(shared+1)+' · '+x.log[shared].summary)+muted(Object.values(x.w.div).map(y=>y.claim).join(' · ')))
 }).join('')+btn('chron','Back'))
}
async function syncBack(){
 await remote('backup',{id:g.id,rev:g.log.length,label:val('saveas')});await chron();flash('Archive requested. Refresh to see the last verified revision.')
}
async function archives(id){
 pop('Verified checkpoints',muted('Reading the private archive…'));
 const {items}=await remote('archives',{id});
 pop('Verified checkpoints',muted('Restore creates an independent local timeline. You can copy it to the cloud later.')+(items.length?items.map(x=>row(btn('fetch','Restore turn '+x.rev+(x.label?' · '+x.label:''),id+'|'+x.rev))).join(''):muted('No verified checkpoints.'))+btn('chron','Back'))
}
async function forkView(n){
 pop('Another history',muted('Branch from turn '+n+'. The original remains unchanged.')+field('branchname','Branch name','Branch at '+n)+button('makefork','Create local branch',n))
}
function uncertainty(){pop('Resolve uncertainty',area('attempt','Attempt',val('move'))+field('chance','Agreed chance of success · %',50,'number')+muted('For genuinely uncertain actions only. The roll stays fixed on retries of this attempt.')+button('roll','Resolve'))}
async function dispatch(k,v){
 if(!g||!w||historySwitch)return;
 if(k==='cancel'){if(busy&&!$('cancel').hidden){++task;disable(false);status('Cancelled · nothing changed');trial?.stop?.();await put('meta','draft-turn-'+g.id,null)}return}
 if(busy)return;
 const o=w?.objects.find(x=>x.id===v);
 switch(k){
 case 'discard':await put('meta','draft-turn-'+g.id,null);$('move').value='';proposal=null;close();return;
 case 'home':case 'close':close();return;
 case 'tail':$('pages').scrollTop=$('pages').scrollHeight;return;
 case 'older':earlier+=40;return paint(true);
 case 'premise':return premise();
 case 'help':return guide();
 case 'example':close();$('move').value=v;$('mode').value='act';$('move').focus();return;
 case 'dismissAside':asideReply='';return paint();
 case 'clear':pendingMatter=null;asideReply='';transient='';return paint();
 case 'accept':{
   const t={...proposal};if(t.a.kind==='design'&&$('portraitAge'))t.a={...t.a,portraitAge:num('portraitAge'),ageless:yes('ageless')};if($('prose')){t.story=val('prose');t.note=val('fact')}return submit(t)}
 case 'retry':return submit(proposal);
 case 'again':return act(proposal.a,proposal.id);
 case 'time':return times();
 case 'wait':return act({kind:'wait',seconds:Number(v)});
 case 'round':return act({kind:'wait',seconds:w.round-w.t,round:true});
 case 'advance':return act({kind:'wait',seconds:num('amount')*num('units')});
 case 'call':case 'look':case 'paper':case 'work':return act({kind:k});
 case 'ways':return ways();
 case 'go':return act({kind:'travel',to:v});
 case 'extend':return act({kind:'travel',to:'new',name:val('dest'),detail:val('desc'),min:num('mins')});
 case 'door':case 'pass':return act({kind:k,open:!w.door,access:!w.access,reason:val('why')});
 case 'odds':return uncertainty();
 case 'roll':{
  let a={kind:'check',input:val('attempt'),odds:num('chance')},name='roll-'+g.id+'-'+g.log.length+'-'+a.input;
  const id=await get('meta',name)||uuid();await put('meta',name,id);return act(a,id)}
 case 'gifts':return gifts();
 case 'workshop':return workshop();
 case 'panel':return panel();
 case 'fit':{const fit=dimensions();return act({kind:'create',mat:'Glass',detail:val('detail'),qty:Math.ceil(fit.width*fit.height*fit.depth/1000),fit})}
 case 'lodging':return act({kind:'lodging'});
 case 'matter':case 'clone':return matter({kind:k});
 case 'make':case 'makeclone':{
  const m=val('mat'),entry=materialEntry(m);
  if(k==='make'&&entry&&!isMaterial(entry))return flash(cloneKinds.includes(entry.code)?'Use Place a clone and choose its output first.':'Use this effect in the narrative.');
  return act(prepareSource({kind:k==='make'?'create':'clone',...(k==='makeclone'?{variant:val('variant')}:{}),mat:entry?.name||m,qty:num('qty'),rate:num('qty'),detail:val('detail'),trait:val('trait'),hidden:yes('hidden'),output:yes('output'),cup:yes('cup')&&!$('cup')?.disabled}))}
 case 'remove':case 'process':case 'carry':case 'reveal':case 'heat':case 'cool':
   return act({kind:'source',obj:v,mode:({remove:'removed',process:o.status==='flowing'?'blocked':'flowing',carry:o.held?'leave':'carry',reveal:'show'})[k]||k});
 case 'mix':return pop('Contact',field('material','Other substance','Ink')+button('mixing','Apply',v));
 case 'mixing':return act({kind:'source',obj:v,mode:'mix',other:val('material')});
 case 'people':return characters();
 case 'profile':return profile(v);
 case 'escort':return act({kind:'escort'});
 case 'bank':return bank();
 case 'bio':return bio(v);
 case 'pose':return likeness(v,false);
 case 'reconstruct':return likeness(v,true);
 case 'resetpic':delete pictures[keyFor(lookup(v))];await put('meta','faces-'+g.id,pictures);paint();return bio(v);
 case 'introduce':{const x=lookup(v);if(!val('meeting'))throw Error('Describe the established encounter first.');
 return act({kind:'person',name:x.name,age:seenYear()-x.born,until:0,detail:'Follow this timeline. Public role may differ from the reference record. Encounter · '+val('meeting')})}
 case 'person':return act({kind:'person',name:val('newname'),age:num('age'),detail:val('desc')});
 case 'speak':close();$('address').value=v;insertDelimiters('say');return;
 case 'mask':return act({kind:'disguise',who:v,detail:val('mask')});
 case 'bond':case 'promise':return act({kind:k==='bond'?'change':'pact',detail:val('bond'),who:v,seconds:num('hours')*3600});
 case 'follow':return act({kind:k,who:v});
 case 'report':{const [who,obj]=v.split('|');return act({kind:k,who,obj})}
 case 'task':return pop('Delegate',area('order','Objective, permitted means, limits and reporting arrangement','',4,700)+pick('job','Work authorized',opt('room','Look for a room · no signature')+opt('price','Request a cloth quote')+opt('visit','Visit and return'))+field('mins','Return here in minutes',120,'number')+ck('urgent','Stop a wait for this report',true)+button('give','Send on errand',v));
 case 'give':return act({kind:'task',who:v,job:val('job'),detail:val('order'),urgent:yes('urgent'),seconds:num('mins')*60});
 case 'desk':return desk();
 case 'nextDevelopment':return act({kind:'wait',seconds:C.nextDevelopment(w)});
 case 'boundary':return act({kind:'wait',seconds:C.decadeBarrier(w)-w.t});
 case 'resumeDate':return submit({id:uuid(),a:{kind:'wait',seconds:Number(v)-w.t,calendar:1}});
 case 'editions':return showEditions();
 case 'edition':return showEdition(+v,g.log.at(-1)?.a.kind==='pressRun'&&+v===g.log.at(-1).a.year);
 case 'printNow':return beginPrinting();
 case 'outlook':return outlook();
 case 'retryPlate':return retryPlate(v);
 case 'selectPlate':return selectPlate(v);
 case 'datedCard':{const [id,t]=v.split('|');return w.people[id]?.design?profile(id,Number(t)):pathProfile(id,Number(t))}
 case 'thread':return pathProfile(v);
 case 'endorse':case 'resist':return act({kind:'participate',path:v,support:k==='endorse',detail:val('appeal')});
 case 'reading':historyReader.cancel();return readingLog();
 case 'readAgain':historyReader.retry();return;
 case 'world':return worldDesk();
 case 'effort':return effort({actor:v});
 case 'beginEffort':return act({kind:'organize',actor:val('addressee'),field:val('initiative'),detail:val('petition')});
 case 'intervene':return consequence();
 case 'mandate':return act({kind:'mandate',actor:val('subject')[0]==='p',subject:val('subject').slice(1),value:val('effect')==='yes',detail:val('basis')});
 case 'bulletin':case 'comparePaths':return bulletin(k==='comparePaths');
 case 'until':return act({kind:'wait',seconds:C.secondsTo(w,val('until'))});
 case 'nextReport':return act({kind:'wait',seconds:C.nextReport(w)});
 case 'history':return history();
 case 'diverge':return act({kind:'divergence',mode:val('cause'),detail:val('why'),absent:yes('absent')});
 case 'photo':return act({kind:'photo',detail:val('appearance')});
 case 'letter':case 'to':return letter(v);
 case 'dispatch':return act({kind:'letter',who:val('who'),detail:val('detail'),seconds:num('mins')*60});
 case 'recall':return act({kind:'recall',obj:v});
 case 'show':{let [obj,who]=v.split('|');return act({kind:'show',obj,who})}
 case 'item':case 'copy':return act({kind:'item',mode:k,obj:v});
 case 'market':return market();
 case 'buy':case 'sell':return act({kind:'trade',sell:k==='sell',idx:+v,n:num('number')});
 case 'note':return act({kind:k,detail:val('notes')});
 case 'find':{
   let term=val('find').toLowerCase();
   $('found').innerHTML=g.log.map((e,i)=>({i,str:e.summary+' · '+e.blocks.map(b=>b.name+' '+b.line).join(' ')+' '+e.note})).filter(x=>x.str.toLowerCase().includes(term)).slice(-40).map(x=>card(btn('entry','Turn '+(x.i+1),x.i)+muted(x.str.slice(0,230)))).join('')||muted('No matches.');return}
 case 'entry':{let e=g.log[+v];return pop('Turn '+(+v+1),plain(e.summary)+e.blocks.map(b=>plain((b.name?b.name+' · ':'')+b.line)).join('')+references(e.blocks.map(b=>(b.name||'')+' '+b.line).join(' '),e.t,turnPaper(e))+muted(e.note||'')+row(btn('fork','Branch before',v)+btn('fork','Branch after',+v+1)+btn('fix','Correct continuity')))}
 case 'fix':return pop('Continuity correction',muted('This adds a zero-time correction to the narrator’s context. For physical changes, branch from the affected turn instead.')+area('detail','Correction')+button('correct','Record correction'));
 case 'correct':return act({kind:'correction',detail:val('detail')});
 case 'rules':return rules();
 case 'rule':case 'identity':return act({kind:k,name:val('alias'),detail:val(k==='rule'?'rulings':'bio')});
 case 'chron':return chron();
 case 'refresh':return network();
 case 'export':await download(g);return flash('Export requested. Keep the file outside the browser.');
 case 'prefs':prefs={review:yes('review'),size:Math.min(30,Math.max(16,num('font')))};await put('meta','prefs',prefs);close();return paint();
 case 'new':return pop('New local story',field('title','Timeline name','The first night')+muted('Your other stories are preserved.')+button('create','Begin'));
 case 'create':return loadCurrent(C.fresh(uuid(),val('title')),false,true);
 case 'reopen':return loadCurrent(await loadBook(g.id,cloud),cloud);
 case 'open':case 'cloudopen':{const online=k==='cloudopen'||(await get('book',v))?.cloud;return loadCurrent(await loadBook(v,online),online)}
 case 'offline':{const cached=(await get('book',v)).g;return loadCurrent(C.fork(cached,cached.log.length,uuid(),'Local copy'))}
 case 'fork':return forkView(+v);
 case 'makefork':{const x=C.fork(g,+v,uuid(),val('branchname'));await put('meta','faces-'+x.id,Object.fromEntries(Object.entries(pictures).filter(([k])=>x.w.people[k]||k.startsWith('reference-')||k.startsWith('made-'))));return loadCurrent(x)}
 case 'compare':return compare();
 case 'devices':return connect();
 case 'approve':case 'revoke':await remote(k,{target:k==='approve'?val('peer'):v});return chron();
 case 'upload':{
   const x=C.fork(g,g.log.length,uuid(),g.name);
   await remote('create',{g:x});await put('meta','faces-'+x.id,pictures);await put('meta','drafts-'+x.id,drafts);return loadCurrent(x,true)}
 case 'backup':return pop('Archive this scene',muted('Each turn has one checkpoint. Repeated requests keep the original copy and label.')+field('saveas','Checkpoint label',C.place(w)[1]+' · '+C.when(w.t)) +row(button('checkpoint','Archive now')+btn('chron','Back')));
 case 'checkpoint':return syncBack();
 case 'finish':await remote('backup',{id:g.id,rev:g.log.length,label:'End of session'});return pop('Session ended',plain('Server confirmed through turn '+g.log.length+'. Checkpoint requested. You can close this tab or continue.')+row(btn('close','Continue')+btn('chron','Check archive')));
 case 'archives':return archives(v);
 case 'recover':{
   pop('Recover from GitHub',muted('Finding archived timelines…'));const r=await remote('folders');
   return pop('Recover from GitHub',r.items.map(i=>row(btn('archives',i,i))).join('')||muted('No archives yet.'))}
 case 'fetch':{
   const [id,n]=v.split('|');const v2=await remote('restore',{id,rev:+n});
   const src=C.validate(v2.g);previewBook=C.fork(src,src.log.length,uuid(),('Recovered · '+src.name).slice(0,80));
   return pop('Recovery preview',muted('Verified against GitHub and replayed · '+src.log.length+' turns · '+src.w.scrolls+' scrolls')+h(src.name)+plain(C.place(src.w)[1]+' · '+C.when(src.w.t))+plain(src.log.length?src.log.at(-1).blocks.map(b=>b.line).join(' '):C.opening.split('\n')[0])+muted('A new local timeline will be created. Your active save remains intact.')+row(button('usebackup','Restore in new slot')+btn('chron','Back')))}
 case 'usebackup':{const x=previewBook;await put('meta','restore-portraits-'+x.id,true);previewBook=null;return loadCurrent(x)}
 }
}
pc.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
 e.preventDefault();if(b.id!=='cancel')b.disabled=true;
 if(printing||dialog.open&&$('pressLock')){b.disabled=false;return}
 if(historySaving){b.disabled=false;flash('Confirming the historical reading. Your text is still here.');return}
 clickDepth++;
 try{await dispatch(b.dataset.do,b.dataset.v||'')}catch(err){onError(err)}finally{clickDepth--;b.disabled=false;historyReader?.kick()}
});
pc.addEventListener('change',async e=>{
 try{
 if(e.target.id==='mode'&&['say','ooc'].includes(val('mode')))insertDelimiters(val('mode'));
 if(e.target.id==='mode')$('move').placeholder=val('mode')==='scroll'?'Describe a trait, or /awaken to review…':val('mode')==='say'?'Your exact words…':val('mode')==='ooc'?'Ask outside the scene…':'Act or think, “speak”, (ask out of character)…';
 if(e.target.id==='import'&&e.target.files[0])return await loadCurrent(await restoreFile(e.target.files[0]));
 if(e.target.id==='portrait'&&e.target.files[0]){
  const f=e.target.files[0];C.check(/^image\/(jpeg|webp|png)$/.test(f.type)&&f.size<1500000,'Select a JPG, PNG or WebP smaller than 1.5 MB.');
  let id=e.target.dataset.id,reader=new FileReader();
  delete pictures['made-'+id];pictures[id]=await new Promise((y,n)=>{reader.onload=()=>y(reader.result);reader.onerror=n;reader.readAsDataURL(f)});
  await put('meta','faces-'+g.id,pictures);paint();profile(id)
 }
 }catch(err){onError(err)}
});
$('move').oninput=()=>{$('move').style.height='auto';$('move').style.height=$('move').scrollHeight+'px'};
$('move').onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){$('composer').requestSubmit();e.preventDefault()}};
function insertDelimiters(mode){
 const box=$('move'),a=box.selectionStart||0,b=box.selectionEnd||a,signs=mode==='say'?'“”':'()';
 box.setRangeText(signs[0]+box.value.slice(a,b)+signs[1],a,b,'end');$('mode').value='act';box.focus();box.setSelectionRange(a+1,b+1)
}
$('composer').onsubmit=async e=>{e.preventDefault();if(!busy&&w&&!historySwitch&&!historySaving&&!printing)try{await powerInput()}catch(err){onError(err)}finally{historyReader?.kick()}};
async function start(){
 pc.inert=true;
 initReader();dialog.addEventListener('cancel',e=>{if(printing||$('pressLock'))e.preventDefault();else historyReader.cancel()});
 await openDB();
 prefs=await get('meta','prefs')||{};
 const id=await get('meta','current'),b=id&&await get('book',id);
 let initial=b?.g||C.fresh(uuid());
 if(b?.cloud){
   try{initial=await loadBook(id,true)}catch(e){await loadCurrent(initial,true);status('Cached view · reconnect to save');return}
 }
 await loadCurrent(initial,b?.cloud||false,!initial.log.length);
 if(b&&initial.log.length&&!dialog.open)status(lastStatus+' · Resumed');
}
start().finally(()=>{pc.inert=false}).catch(e=>{onError(e);status('Storage unavailable. Allow site data to play.');$('send').disabled=true})

