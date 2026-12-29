function init(){
 const w={t:0,at:'cell',visited:['cell'],met:['h'],rule:startRule,self:'',alias:'',door:false,access:false,div:{},objects:[],people:{},tasks:[],mail:[],papers:[],press:[],cash:'0',stock:{},facts:[],links:[],evidence:[],promises:[],cup:0,spilled:0,round:900,watch:false,lastPaper:'',issue:0,custom:{},corrections:[],receipts:[],scrolls:3};
 for(let [id,[name,at,voice,role,age]] of Object.entries(cast))w.people[id]={id,name,at,role,voice,age,known:[],ties:[],visits:0};
 w.promises.push({who:'k',term:'Green clock reserved for Herr Wolff. Do not sell it before noon.',end:54000,private:true});
 w.people.h.known.push({t:0,claim:'An unfamiliar person appeared in the locked cell.',basis:'sight'});
 return w
}
function fresh(id='main',name='First night'){check(cleanId(id),'Invalid timeline');return {edition:EDITION,id,name:text(name,80),w:init(),log:[],parent:null}}
function place(w,id=w.at){const v=Object.hasOwn(places,id)?places[id]:w.custom[id];check(Array.isArray(v),'Unknown place');return v}
function links(w){return roads.concat(w.links).filter(x=>x.includes(w.at)).map(([from,to,min])=>[from===w.at?to:from,min])}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const isOld=(w,p)=>!p.design&&(p.age+Math.floor((w.t-(p.since||0))/(365.25*DAY))>98 || (p.until&&dateOf(w.t).getUTCFullYear()>p.until) || (w.arc?figures.some(q=>p.name===q.name&&!lifetime(w.arc.withdrawn?.[q.key]?{...w.arc,out:{}}:w.arc,q,w.t)):(p.id==='h'&&!w.div.custody&&day(w.t)>'1945-04-30')));
const label=(w,p)=>p.hidden||((p.id==='h'||p.design||p.intro)?p.name:p.role);
const present=w=>Object.values(w.people).filter(p=>p.at===w.at&&!isOld(w,p)&&!p.absent);
const observe=(w,p,claim,basis='sight',source='',t=w.t)=>{p.known.push({claim,basis,source,t})}
function record(w,kind,title,body,source='Campaign reconstruction',t=w.t){w.papers.push({id:'p'+w.papers.length,t,kind,title,body,source,held:true,at:w.at})}
function price(w,cents){
 const idx=day(w.div.money?.t??w.t);return BigInt(cents)*BigInt(idx<'1923-11-15'? 2000000000+Math.min(3,Math.floor(((w.div.money?.t??w.t)+75600)/DAY))*2000000000 :10000000000)*BigInt(prices(w))/100n
}
const money=(w,n)=>BigInt(n).toLocaleString('en-US')+' M'+(w.div.money?' · divergent quote':day(w.t)>='1923-11-15'?' · '+(Number(n)/1e12).toFixed(3)+' RM (1923 rate)':'');
function duration(s){return s<60?s+'s':s<3600?Math.floor(s/60)+'m '+s%60+'s':s<DAY?(s/3600).toFixed(1)+'h':(s/DAY).toFixed(1)+' days'}
function objectState(o){
 return o.mat+' · '+o.detail+(o.rate?' · '+o.rate+' mL/s · '+o.status:'')+' · '+o.qty.toLocaleString('en-US')+' mL produced'+(o.changed?' · exposed material now '+o.changed:'')+(o.fit?' · '+o.fit.width+' × '+o.fit.height+' × '+o.fit.depth+' mm · '+(o.fit.fits?'clears opening':'outside opening'):'')+(o.trait?' · '+o.trait:'')
}
function advance(w,dt,news,stop=true,ceiling=Infinity,living=true){
 const before=w.t;let end=before+num(dt,0,200*366*DAY);
 if(stop){
  const due=w.tasks.filter(q=>q.status==='away'&&q.home===w.at&&q.due>before&&q.due<end&&q.urgent).sort((a,b)=>a.due-b.due)[0];
  if(due){end=due.due;news.push('The wait ends at the agreed reporting time.')}
  if(w.at==='cell'&&w.watch&&w.round<end){end=w.round;news.push('The scheduled round reaches the door.')}
 }
 if(end>ceiling&&w.arc){w.arc.unspentUntil=end;end=ceiling}
 check(dateOf(end).getUTCFullYear()<=2500,'End of supported calendar');
 const delta=end-before;
 let spill0=w.spilled;
 for(const o of w.objects){
   if(!o.rate||o.status!=='flowing')continue;
   let n=(end-o.last)*o.rate;
   check(Number.isSafeInteger(o.qty+n),'This interval exceeds the volume ledger. Use smaller steps.');
   o.qty+=n;o.last=end;
   if(o.cup){let inCup=Math.min(n,250-w.cup);w.cup+=inCup;w.spilled+=n-inCup}
 }
 if(w.at==='cell'&&w.spilled>spill0)news.push((w.spilled-spill0).toLocaleString('en-US')+' mL runs over the lip of the cup.');
 w.t=end;
 if(w.round<=end){
   let tick=w.round;
   if(w.at==='cell'&&w.watch){news.push('The sight cover slides sideways. There is a pause, then the turn of a key. A warder opens the door a hand’s breadth.');w.watch=false;w.door=true}
   if(w.door&&w.people.e.at==='hall'){
    if(w.at==='cell')observe(w,w.people.e,'A second person in the cell.','sight','',tick);
    if(w.spilled>0)observe(w,w.people.e,'Water on the cell floor.','sight','',tick);
   }
   w.round+=900*(1+Math.floor((end-w.round)/900));
 }
 for(const q of w.tasks){
   if(q.status!=='away'||end<q.due)continue;
   const p=w.people[q.who];q.status='returned';p.at=q.home;p.absent=false;
   q.result=q.kind==='room'?'A room was offered at the Stag. No signature or payment.':q.kind==='price'?'A merchant quoted '+money(w,price(w,85))+' for cloth. No purchase.':living?visitReport(w,q,p):'The visit is complete. The outcome beyond the authorized visit remains to be established.';
   observe(w,p,q.result,'errand',q.id,q.due);
   if(q.kind==='room'&&!isOld(w,w.people.m))observe(w,w.people.m,p.name+' asked about rooms. No agreement was signed.','visitor','',q.due);
   if(q.home===w.at)news.push(label(w,p)+' returns with a report.');
 }
 if(living)independentWork(w,before);
 for(const m of w.mail){
   if(m.status!=='sent'||m.due>end)continue;
   m.status='delivered';
   if(m.to==='press'){
    if(w.arc&&m.due<=horizon){tickArc(w,m.due);const tag=day(m.due).slice(0,7);if(w.arc.monthly.tips!==tag){
     shift(w.arc,'liberty',1);w.arc.monthly.tips=tag;addRow(w.arc,m.due,'B','A reader’s submission prompts the press office to seek independent accounts.','Local','','The claim remains unverified.',2)
    }}
    w.press.push({t:m.due,claim:m.body,by:m.by});continue}
   if(m.to==='me'){record(w,'Letter','Delivered note',m.body,m.by,m.due);news.push('A folded note arrives.');continue}
   let p=w.people[m.to];if(!p||isOld(w,p)){m.status='returned';continue}
   m.read=m.due+300;
 }
 for(const m of w.mail)if(m.status==='delivered'&&m.read&&m.read<=end){
   m.status='read';const p=w.people[m.to];observe(w,p,m.body,'letter',m.by,m.read);
   if(m.to==='l'&&/report|record|water|cell/i.test(m.body))w.evidence.push({t:m.read,claim:m.body,by:m.by,source:'Received by clerk'});
 }
 goingsOn(w,news,before,end);
 if(w.arc){tickArc(w,end);if(stop||delta>=DAY)reports(w,before,news)}
 if(w.roomUntil&&before<w.roomUntil&&w.roomUntil<=end)news.push('The paid period at the inn has expired.');
 if(day(before)!==day(end)){
  const d=day(end);
  if(d>='1923-11-14'&&!w.div.fast&&!w.div.custody&&day(before)<'1923-11-14')w.people.h.duty='Refusing meals, unless that choice changes.';
  if(d>='1923-11-24')w.people.h.duty='';
  if(!w.arc&&d>='1924-12-20'&&!w.div.custody&&w.people.h.at==='cell')w.people.h.at='munich';
  w.people.v.duty='Check today’s chalk prices before selling anything.';
  w.people.l.duty='Reconcile the morning register. '+w.evidence.length+' filed observations.';
  if(delta>DAY*365){news.push('Years have passed. The face you wear is unchanged.');personForEra(w);arrival(w)}
 }
 return delta
}
function issuePaper(w){
 const cutoff=Math.floor((w.t+75600-6*3600)/DAY)*DAY-75600+6*3600;
 check(cutoff>=0,'The next local edition comes out after six in the morning.');
 check(day(cutoff)!==w.lastPaper,'That edition is already on your desk.');
 const tips=w.press.filter(x=>x.t<cutoff&&x.t>cutoff-DAY);
 const facts=history.filter(([d,claim,s,cond])=>d<=day(cutoff)&&(!cond||!w.div[cond])&&!['fast','custody'].includes(cond)&&s!==0);
 const lead=day(cutoff)<'1923-11-26'?'Lech • Morning Sheet':'Lech • Daily Sheet';
 const extra=['A watch in a green case awaits collection at the square.','A bookbinder seeks clean cotton offcuts. Apply at the press.','A porter is holding a brown hatbox at the station.'];
 w.lastPaper=day(cutoff);record(w,'Newspaper',lead,day(cutoff)+'  /  Local edition\n\n'+(w.arc&&day(cutoff)>='1924-01-01'?paperNews(w,cutoff):day(cutoff)>'1924-12-31'?'Regional affairs · No verified dispatch in this edition.':facts.at(-1)?.[1]||'News from Munich is delayed.')+'\n\n'+(tips.length?'Unconfirmed correspondence\n'+tips.map(x=>x.claim).join('\n')+'\n\n':'')+'Small notices\n'+extra[w.issue++%3],'Fictional edition · reports before 06:00',cutoff)
}
function remembered(w,p,input){return recallFor(w,p,input)}
function arrival(w){personForEra(w);for(const p of present(w)){if(!w.met.includes(p.id))w.met.push(p.id);p.visits++}}
function agenda(w,p){
 if(p.design)return p.voice;
 const year=dateOf(w.t).getUTCFullYear();
 return p.voice+' '+(p.duty||'')+' Age about '+(p.age+year-dateOf(p.since||0).getUTCFullYear())+'. '+(Number(clock(w.t).slice(0,2))>20?'Late evening.':'On ordinary business.')
}
function witness(w,claim,basis,except=''){
 for(const p of present(w))if(p.id!==except)observe(w,p,claim,basis)
}
function companion(w,id){const p=w.people[id];check(p?.design&&present(w).includes(p),'Choose a present companion.');return p}
const actionTypes='act look say wait call door pass travel create clone source design task report letter recall work trade paper item photo show note change pact disguise identity rule divergence correction check follow person escort lodging organize mandate participate'.split(' ');
function basePlan(g,a,id,legacy=false,living=!legacy){
 if(!legacy&&a?.kind==='assessment'&&cleanId(id))return receiptPlan(g,a);
 check(a&&actionTypes.includes(a.kind)&&cleanId(id),'Unknown action');
 let w=copy(g.w),start=w.t,news=[],dt=0,ask=false,review=false,who=a.who||'',summary='',mark=false,focus='';
 if(!legacy)prepareWorld(w);
 const p=Object.hasOwn(w.people,who)?w.people[who]:null,near=present(w),here=w.at;
 const say=s=>news.push(s),local=()=>check(p&&near.includes(p),'That person is not here.');
 const entered=()=>text(a.input,1800);
 const privateTo=living?spokenTo(w,a,near):'';
 switch(a.kind){
 case 'participate':case 'mandate':case 'organize':{
   check(!legacy,'Edition mismatch');let msg;[summary,msg,dt]=a.kind==='participate'?participate(w,a):worldAction(w,a);say(msg);review=mark=true;break}
 case 'look':summary='Look around';say(inspectSite(w));if(living){for(const line of sceneObjects(w).split('\n').filter(Boolean))say(line)}else for(const o of w.objects.filter(x=>x.at===here&&!x.concealed))say(objectState(o));
   if(here==='cell'&&w.spilled)say(w.spilled+' mL has spilled.');
   if(here==='office'&&w.access&&w.evidence.length)say('Filed notes\n'+w.evidence.map(x=>x.claim+' — '+x.by).join('\n'));break;
 case 'act':case 'say':{
   let input=entered();summary=input;ask=true;dt=a.kind==='say'?Math.min(90,Math.ceil(input.length/14)):8;
   if(who)local();
   if(a.kind==='act'&&(!living||!a.thought)&&/^(?:i )?(?:wave|bow|knock|clap)(?:[.!]|$)/i.test(input))witness(w,'Observed gesture · '+input,'action');
   if(!living&&a.kind==='say'){witness(w,input,'heard');if(w.door&&here==='cell')observe(w,w.people.e,input,'overheard')}
   if(p&&a.kind==='say'&&/^(?:what is|what’s|may i (?:have|ask)) your name/i.test(input)&&!p.hidden){p.intro=true;say('The name given is '+p.name+'.')}
   const locked=here==='cell'&&!w.door;
   if(a.kind==='act'&&(!living||!a.thought)&&locked&&/\b(walk out|open the door|leave the cell)\b/i.test(input)){ask=false;say('There is no handle on this side. You could call to the warder or arrange another way out.')}
   if(a.kind==='act'&&(!living||!a.thought)&&/\b(spend|use|activate|read)\b.{0,15}\bscroll\b/i.test(input))throw Error('Open Gifts → Scrolls to design and explicitly create a person. No scroll spent.');
   break}
 case 'check':{
   summary=entered();let target=num(a.odds,1,99);
   const roll=parseInt(id.replace(/[^a-f0-9]/gi,'').slice(0,8)||'0',16)%100+1;
   say('Attempt '+(roll<=target?'succeeds':'fails')+'.');w.receipts.push({id,roll,target,summary});dt=10;review=true;ask=true;break}
 case 'wait':{
   dt=num(a.seconds,1,200*366*DAY);summary='Wait · '+duration(dt);
   if(a.round&&here==='cell'){w.watch=true;dt=Math.min(dt,w.round-w.t)}
   break}
 case 'call':check(here==='cell','You have left the cell.');summary='Call through the door';dt=15;w.watch=true;
   observe(w,w.people.e,'A voice calls for attention.','heard');say('Footsteps slow outside. The warder will check the door on his round.');break;
 case 'door':check(here==='cell'||here==='hall','The cell door is elsewhere.');summary=text(a.reason,480);
   w.door=!!a.open;say('The cell door is now '+(w.door?'open.':'closed.'));w.facts.push({t:start,claim:summary,at:here});review=true;break;
 case 'escort':{
   check(['hall','gate','office'].includes(here),'Speak to an officer inside the prison.');
   const official=near.find(x=>['e','g','l'].includes(x.id));
   check(official,'There is no officer here to authorize your departure.');
   check(!w.evidence.length||w.alias,'With a report on file, an officer insists on a name. Record an identity at the Desk.');
   summary='Ask to be escorted out';dt=180;
   const s='Escort to gate · '+(w.alias||'Unregistered caller')+' · '+official.name;
   w.evidence.push({t:start,claim:s,by:official.name,source:'Departure register'});w.access=true;
   observe(w,official,s,'register');record(w,'Gate slip','Exit under escort',s,official.name);
   say('The officer consults the register twice. No order admits another prisoner. He tears a narrow slip from the counterfoil and marks it for the gate.');break}
 case 'pass':summary=text(a.reason,480);w.access=!!a.access;review=true;say(w.access?'Passage through the gate established.':'Passage no longer established.');break;
 case 'travel':{
   let route=links(w).find(x=>x[0]===a.to);
   if(a.to==='new'){
     const key='x'+id;const name=text(a.name,60);w.custom[key]=[name,name,text(a.detail,400),'Local landmark'];w.links.push([here,key,num(a.min,1,1000000)]);route=[key,a.min];review=true
   }
   check(route,'Choose a route from your present location.');
   if([here,route[0]].includes('cell'))check(w.door,'The cell is locked. Call the warder or record how you open it.');
   if([here,route[0]].includes('gate')&&[here,route[0]].includes('market'))check(w.access,'Establish permission or another way past the gate.');
   dt=route[1]*60;
   if(w.arc&&dt>=1200){if(activeWar(w.arc)){dt*=2;say('Military traffic delays the connection.')}else if(w.arc.policies.transport){dt=Math.ceil(dt*0.8);say('A joint timetable shortens the journey.')}}summary='Travel to '+place(w,route[0])[1];
   advance(w,dt,news,false,a.calendar===1?decadeBarrier(w):Infinity,living);dt=0;w.at=route[0];if(!w.visited.includes(w.at))w.visited.push(w.at);
   for(const person of near)if(person.follows)person.at=w.at;
   arrival(w);say(inspectSite(w));break}
 case 'create':case 'clone':{
   let mat=text(a.mat,70),detail=text(a.detail,360),rate=a.kind==='clone'?num(a.rate,1,1000000):0;
   let o={id,at:here,mat,detail,rate,qty:rate?0:num(a.qty),cup:!!a.cup,last:start,status:rate?'flowing':'solid',concealed:!!a.hidden,trait:a.trait?text(a.trait,250):'',held:!!a.held};
   if(living&&rate)o.outputVisible=a.output!==false;
   if(a.fit){
     const {width,height,depth,gapW,gapH}=a.fit;
     for(let v of [width,height,depth,gapW,gapH])num(v,1,100000);
     check(!rate&&o.qty===Math.ceil(width*height*depth/1000),'Check panel dimensions and volume.');
     o.fit={...a.fit,fits:width<=gapW&&height<=gapH};
     say((o.fit.fits?'The panel clears the opening.':'Too large for the opening. It takes form beside it.')+' Straight fit only. Support and load capacity are untested.');
   }
   if(o.cup){check(here==='cell'&&mat.toLowerCase()==='water','The tin cup is in the cell and this volume meter is for water.');let n=Math.min(250-w.cup,o.qty);w.cup+=n;w.spilled+=o.qty-n}
   w.objects.push(o);summary=(rate?'Place a fixed source of ':'Create ')+mat+' · '+detail;
   say(rate?mat+' begins to flow at '+rate+' mL/s. Its output cannot be changed by contact.':o.qty.toLocaleString('en-US')+' mL of '+mat+' takes form. '+(o.trait||materials[mat]||''));
   if(!o.concealed)witness(w,'Saw '+mat+' appear at '+detail+'.','sight');
   else if(o.cup)witness(w,'Water falling into the cup. The origin was screened.','sight');
   if(o.cup&&w.at==='cell')observe(w,w.people.e,'A metallic sound from inside the cell.','heard');
   if(!rate&&mat==='Ice'&&/warm|heat/i.test(o.trait)){o.changed='Water';say('The ice melts in the heat.')}
   review=true;break}
 case 'source':{
   const o=w.objects.find(x=>x.id===a.obj&&x.at===here);check(o,'Object out of reach.');
   check(['flowing','blocked','removed','carry','leave','show','mix','heat','cool'].includes(a.mode),'Invalid interaction');
   summary=a.mode+' · '+(living&&!o.rate&&o.changed||o.mat);
   if(['flowing','blocked','removed'].includes(a.mode)){
    check(o.rate&&o.status!=='removed','Source is inactive.');o.status=a.mode;o.last=w.t;
    say(o.mat+' source · '+o.status+'. No missed output accumulates.')
   }else if(a.mode==='carry'||a.mode==='leave'){o.held=a.mode==='carry';o.cup=false;say(o.held?'Taken into your custody.':'Left in place.')}
   else if(a.mode==='show'){o.concealed=false;witness(w,'Saw '+(living&&o.changed||o.mat)+' at '+o.detail,'demonstration');say('Visible to those present.')}
   else{
    const m=o.changed||o.mat;
    if(a.mode==='mix')o.trait='In contact with '+text(a.other,80)+'. '+(m==='Salt'&&/water/i.test(a.other)?'Dissolves in water.':'No change to the original source.');
    else{const change=(a.mode==='heat'?{Ice:'Water',Water:'Steam'}:{Steam:'Water',Water:'Ice'})[m];o.trait=change?'Output becomes '+change+'.':a.mode==='heat'?'Warmed.':'Cooled.';if(change)o.changed=change}
    say(o.trait+(o.rate?' The source still produces '+o.mat+'.':''))
   }break}
 case 'design':{
   check(w.scrolls>0,'All three scrolls have been used.');check(!/^(?:none|no|never|impossible|cannot be harmed|absolutely invulnerable)[.!]?$/i.test(String(a.harm).trim()),'The design must allow harm. Effective invincibility is permitted.');let name=text(a.name,60),level=num(a.level,0,9999),design=text(a.detail,2400),harm=text(a.harm,300);
   check(!Object.values(w.people).some(x=>x.name.toLowerCase()===name.toLowerCase()),'Give this being a unique name.');
   let key='c'+(4-w.scrolls);w.scrolls--;
   w.people[key]={id:key,name,at:here,level,design,harm,role:name,voice:design,known:[],ties:[],age:0,visits:1,follows:true};if(living){
    const f=appearance(design);
    Object.assign(w.people[key],{since:start,portraitAge:num(a.portraitAge??f.age,0,9999),ageless:typeof a.ageless==='boolean'?a.ageless:f.ageless})
   }
   w.met.push(key);summary='Use scroll '+key.slice(1)+' · '+name;
   witness(w,name+' appeared.','sight',key);say(name+' is present. '+w.scrolls+' unused scrolls remain.');mark=review=true;break}
 case 'follow':{let c=companion(w,who);c.follows=!c.follows;summary=c.name; say(c.follows?'Travels with you.':'Will remain here.');break}
 case 'task':{
   let c=companion(w,who);c.absent=true;let order=text(a.detail,700);
   w.tasks.push({id,who,home:here,start,order,due:start+num(a.seconds,1,10*366*DAY),urgent:!!a.urgent,kind:a.job,status:'away'});
   summary='Delegate to '+c.name+' · '+order;say(c.name+' leaves on the agreed errand.');break}
 case 'report':{
   let c=companion(w,who),q=w.tasks.find(x=>x.status==='returned'&&x.who===who&&(!living||!a.obj||x.id===a.obj));
   check(q,'There is no report waiting.');q.status='reported';summary='Hear '+c.name+'’s report';record(w,'Report',c.name,q.result,c.name);say(q.result);dt=25;break}
 case 'letter':{
   check(p||who==='press'||who==='me','Choose the recipient.');let body=text(a.detail,900),time=num(a.seconds,1,365*DAY);
   const by=w.alias||'An unnamed correspondent';w.mail.push({id,by,body,to:who,sent:start,due:start+time,status:'sent'});
   summary='Send a note · '+(p?label(w,p):who==='me'?'return post':'editor');record(w,'Copy',summary,body,by);say('Dispatched. No reply is assumed.');dt=30;break}
 case 'recall':{
   const m=w.mail.find(x=>x.id===a.obj&&x.status==='sent');check(m,'Mail has already arrived.');m.status='returned';summary='Recall note';say('The runner returns it before delivery.');break}
 case 'work':{
   check(!['cell','hall','office','gate','yard','infirmary'].includes(here),'No public work available here.');
   const craft=patrons[here]?.[1]||'Unload a handcart';
   let pay=price(w,55);w.cash=String(BigInt(w.cash)+pay);summary=craft;dt=7200;
   earn(w,here,say,craft);record(w,'Wage slip',craft,money(w,pay)+' for two hours of work.','Fictional wage');say('Payment received · '+money(w,pay));break}
 case 'lodging':{
   check(here==='inn','Go to the Stag to claim a room.');
   check(w.stock['Room night']>0,'Buy a room night at the market or the inn.');
   w.stock['Room night']--;summary='Take a room at the Stag';w.roomUntil=Math.max(start,w.roomUntil||0)+DAY;
   record(w,'Room key','Room 6','Paid through '+when(w.roomUntil),'The Stag');say('A key on a strip of linen. Room 6 is yours until '+when(w.roomUntil));dt=120;break}
 case 'trade':{
   check(['market','inn','workshop','print','munich','augsburg'].includes(here),'Find a shop or market.');
   const [name,cost]=goods[num(a.idx,0,goods.length-1)],sell=!!a.sell;
   let n=num(a.n,1,100),v=price(w,cost)*BigInt(n)*(sell?7n:10n)/10n,b=BigInt(w.cash);
   if(sell)check((w.stock[name]||0)>=n,'Not in your possession.');else check(b>=v,'Insufficient funds. Try paid work.');
   w.cash=String(b+(sell?v:-v));w.stock[name]=(w.stock[name]||0)+(sell?-n:n);summary=(sell?'Sell ':'Buy ')+n+' × '+name;dt=45;
   record(w,'Receipt',summary,money(w,v),place(w)[1]+' · sample transaction');say('Receipt · '+money(w,v));break}
 case 'paper':check(['press','munich','market','station','inn','post','print'].includes(here),'Find a newsstand.');issuePaper(w);summary='Pick up today’s paper';say(w.papers.at(-1).body);break;
 case 'photo':summary='Sit for a photograph';record(w,'Photograph',w.alias||'Unidentified sitter',text(a.detail,320),'Campaign likeness');dt=600;break;
 case 'show':case 'item':{
   let it=w.papers.find(x=>x.id===a.obj);check(it,'Missing document');summary=it.title;
   if(a.kind==='show'){
    local();check(it.held,'You only have a memory of this paper.');
    let old=p.known.find(x=>x.basis==='Photograph'&&it.kind==='Photograph'&&Math.abs(x.t-it.t)>25*365*DAY);
    observe(w,p,it.body,it.kind,it.id,it.t);
    say(old?'The two images invite comparison. A resemblance, or something else?':'The document is studied in silence.');if(old)observe(w,p,'The sitters look remarkably alike.','comparison')
   }else if(a.mode==='copy'){check(it.held,'You need the original.');record(w,'Copy',it.title,it.body,it.id);say('A copy is in your pocket.');dt=45}
   else{check(it.held||it.at===here,'The original is elsewhere.');it.held=!it.held;it.at=here;say(it.held?'Retrieved.':'Left here. Your notes remain.')}
   break}
 case 'note':case 'correction':case 'identity':case 'rule':case 'divergence':{
   let s=text(a.detail,1400);summary={identity:'Record identity',correction:'Correction',note:'Notebook',rule:'Rule agreed',divergence:'History diverges'}[a.kind];
   if(a.kind==='identity'){w.self=s;w.alias=text(a.name,60)}
   if(a.kind==='rule'){w.rule=s;mark=true}
   if(a.kind==='correction')w.corrections.push({t:start,claim:s});
   if(a.kind==='divergence'){
    check(['custody','fast','money','press','other'].includes(a.mode),'Choose a cause.');w.div[a.mode]={t:start,claim:s};mark=review=true;
    if(a.mode==='custody'){w.div.fast=w.div.custody;w.people.h.duty='';if(a.absent)w.people.h.absent=true}
    if(a.mode==='fast')w.people.h.duty='';
   }
   if(a.kind==='note')w.facts.push({t:start,at:here,claim:s});
   say(s);break}
 case 'disguise':local();p.hidden=a.detail?text(a.detail,60):'';summary='Update visible identity';say(label(w,p));break;
 case 'person':{
   const key='x'+id;let name=text(a.name,60);
   check(!Object.values(w.people).some(x=>x.name.toLowerCase()===name.toLowerCase()),'That person is already in this world.');
   review=true;
   w.people[key]={id:key,name,role:name,intro:true,age:num(a.age,18,98),since:w.t,until:a.until?num(a.until,dateOf(w.t).getUTCFullYear(),2500):0,at:here,known:[],ties:[],visits:1,voice:text(a.detail,800)};w.met.push(key);summary='Remember '+name;say('Added to the notebook.');break}
 case 'change':case 'pact':{
   local();let s=text(a.detail,450);summary=label(w,p);
   if(a.kind==='pact')w.promises.push({who,term:s,end:w.t+num(a.seconds,1,100*366*DAY)});
   else{p.ties.push(s);observe(w,p,s,'shared experience');p.intro=true}
   say(s);break}
 default:throw Error('Unsupported turn')
 }
 for(let o of w.objects)if(o.held)o.at=w.at;
 const trace=living?recordEffects(w,a,g.w,near):'';
 if(living&&a.kind==='act'&&p&&near.includes(p)&&!a.thought&&/^(?:i )?(?:ask|tell|implore|trust|entrust|confide)\b/i.test(a.input)&&themes(a.input).length)observe(w,p,'Request · '+a.input,'confidence');
 if(living&&a.narrative)summary=text(a.narrative,1800);
 if(living&&a.kind==='source'&&a.mode==='blocked'&&visibleOutput(w.objects.find(o=>o.id===a.obj)))say(visibleMatter(w.objects.find(o=>o.id===a.obj)));
 if(living&&a.kind==='task')say('Due back in '+duration(a.seconds)+'. No spending, signatures or disclosures authorized.');
 if(!legacy)passive(w,a,living);
 if(dt>0)advance(w,dt,news,a.kind==='wait',a.calendar===1?decadeBarrier(w):Infinity,living);
 if(a.kind==='wait'&&!news.length)say('The interval passes quietly.');
 return {w,news,ask,summary,mark,review,who,focus,trace,privateTo,elapsed:w.t-start}
}

