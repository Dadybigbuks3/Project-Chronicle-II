// Split before routing gifts, orders or scene references. Parentheses win inside speech.
function splitProse(raw){
 let action='',line='',note='',play='',depth=0,end='',speech=[],outside=[];
 const push=c=>{play+=c;if(end)line+=c;else action+=c};
 for(let i=0;i<raw.length;i++){
  const c=raw[i];
  if(c==='('){if(depth++)note+=c;else push(' ');continue}
  if(c===')'&&depth){if(--depth)note+=c;else{if(note.trim())outside.push(note.trim());note=''}continue}
  if(depth){note+=c;continue}
  if(end){
   if((c===end||end==='”'&&c==='"'||end==='’'&&c==="'")&&(!/[’']/.test(c)||!/[\p{L}\d]/u.test(raw[i+1]||''))){
    if(line.trim())speech.push(line.trim());line='';end='';play+=c;action+=' ';continue
   }
  }else if(c==='"'||c==='“'||c==='‘'||c==="'"&&!/[\p{L}\d]/u.test(raw[i-1]||'')&&raw.indexOf("'",i+1)>i){
   end=c==='“'?'”':c==='‘'?'’':c;play+=c;action+=' ';continue
  }
  push(c)
 }
 check(!depth&&!end,'Finish the open quotation or parenthesis. Nothing happened.');
 return {action:action.replace(/\s+/g,' ').trim().replace(/^[,.:;!\s]+|[,:;\s]+$/g,''),speech:speech.join(' '),aside:outside.join('\n'),play:play.trim()}
}
function materialRequest(raw){
 const input=raw.replace(/[.!]+$/,'').trim();
 let part=input.replace(/^(?:i\s+)?(?:carefully\s+|quietly\s+|secretly\s+)?(?:place|make|create|conjure|summon|produce|form)\s+/i,'');
 if(part===input&&!/^(?:a )?(?:(?:sheet|pane|panel) of glass|glass (?:sheet|pane|panel))\b/i.test(input))return;
 if(/\?|^(?:a |an |the )?(?:decision|promise|plan|choice|request|mistake|fist|call|move|step|point|sound|way|note|speech|smile|gesture|deal|bed|noise)\b|\b(?:might|would|could|plan|scrolls?|homuncul\w*)\b/i.test(part))return;
 const v=part.match(/(\d+(?:\.\d+)?)\s*(ml|millilit(?:er|re)s?|litres?|liters?|l)\b(?:\s*(?:\/|per |each |a )\s*(?:seconds?|sec|s)\b)?/i);
 const n=v?Number(v[1])*(v[2].toLowerCase().startsWith('l')?1000:1):0;
 const clone=/\b(?:source|clone|spout)\b/i.test(part)||!!v&&/\/|second|sec\b/i.test(v[0]);
 const hidden=/\b(?:hidden|hide|conceal\w*|screened|secretly|out of sight|invisible)\b/i.test(input);
 const visible=!/\b(?:hide|hidden|conceal\w*|invisible|screen\w*) (?:the |its )?(?:flow|stream|output|everything)\b/i.test(input);
 const cup=/\b(?:in|above|over|into|inside) (?:my |a |the )?(?:tin )?cup\b/i.test(part);
 let phrase=part.replace(v?.[0]||'',' ').replace(/\s+/g,' ').trim()
  .replace(/^(?:a |an |the )?(?:(?:fixed(?:[- ]output)?|hidden|concealed|screened|permanent|continuous|invisible) )*(?:(?:clone|source|spout) (?:producing |of |for |that produces |that emits )?)?(?:of )?/i,'')
  .split(/\s+(?:for (?:this|the|an?) opening|on|over|above|in|inside|into|behind|beneath|below|beside|under|next to|at|by|near|onto|from|across|with|and then|so that|outside|against|through|between|to the)\b|[,;:]/i)[0]
  .replace(/\s+(?:fixed )?(?:clone|source|spout)\b.*$/i,'').replace(/\s+(?:flowing|running|producing|pouring|at|per second|each second|a second|of)$/i,'').trim();
 const vessel=/^glass of water$/i.test(phrase);
 if(!clone&&/^(?:(?:sheet|pane|panel) of glass|glass (?:sheet|pane|panel))$/i.test(phrase))return {kind:'panel',detail:raw.slice(0,360),phrase,prefill:true};
 let mat=vessel?'Water':phrase.replace(/\s+(ball|sphere|cube|disk|block|slab|pile)$/i,'').replace(/^(?:block|piece|lump|ball|pile|cube) of /i,'');
 mat=Object.keys(materials).find(k=>k.toLowerCase()===mat.toLowerCase())||mat;
 const detail=part.replace(v?.[0]||'','').replace(/\s+at\s*$/i,'').match(/\b(?:on|over|above|in|inside|into|behind|beneath|below|beside|under|next to|at the|by|near|onto|from|across|outside|against|through|between)\s+.+$/i)?.[0]||'Before me';
 return {kind:clone?'clone':'create',phrase,mat,request:raw,detail:detail.slice(0,360),[clone?'rate':'qty']:Number.isSafeInteger(n)?n:0,cup,hidden,output:visible,vessel,prefill:true}
}
const inThought=s=>/^(?:i\s+)?(?:think|imagine|ponder|wonder|consider|wish|hope|intend|plan|remember|suspect|realize|doubt|could|would|might|should|perhaps|if|suppose|maybe|mentally|silently think|debate|decide whether|want to|am thinking)\b/i.test(s)||/\b(?:to myself|in my (?:head|mind))\b/i.test(s);
const literalName=s=>s.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');
function namedListener(w,s,who){
 const matches=active(w).filter(p=>!p.hidden&&new RegExp('(?:^|[^\\p{L}])'+literalName(p.name)+'(?=$|[^\\p{L}])','iu').test(s));
 return matches.find(p=>p.design)?.id||matches[0]?.id||who
}
function delegation(w,s,who,direct){
 const p=w.people[who];
 if(!p?.design||p.absent||!active(w).includes(p)||p.hidden||!s)return;
 const n=literalName(p.name);
 let order=direct?s.replace(new RegExp('^(?:dear )?'+n+'[,!:. ]+','i'),'').replace(/^(?:(?:can|would|could|will) you |please )+/i,''):
  s.replace(new RegExp('^(?:i )?(?:ask|send|tell|instruct|direct|order|have|let) '+n+' (?:to |out to |on an errand to )?','i'),'');
 if(!direct&&order===s){
  if(!new RegExp('^(?:i )?(?:listen to|hear|read|take) '+n+"(?:'s|’s)? report",'i').test(s))return;
  order='report'
 }
 if(/^(?:report(?: back)?|what did you (?:learn|find|see)|what have you (?:learned|found)|tell me (?:what|about)|give me (?:your|the) report|any news|how did it go)\b/i.test(order)){
  const q=w.tasks.find(q=>q.who===who&&q.status==='returned');
  if(q)return {kind:'report',who,obj:q.id};
  return
 }
 if(/^(?:yes[, ]+)?(?:please )?(?:ask for|request) (?:the |a )?file number\b/i.test(order)&&w.tasks.some(q=>q.who===who&&q.status==='reported'&&/station/i.test(q.result)))order='Return to the station and ask for the file number. '+order;
 if(!/^(?:go to|go check|check|look for|look into|find|visit|investigate|inquire|scout|ask at|trace|search|stop by|head to|return to|go back to|go find|go and|see if|see whether|follow up|inspect)\s/i.test(order)||/\b(?:hypothetically|if I|imagine|suppose|would have)\b/i.test(order))return;
 if(/^(?:check|inspect|find|look for) (?:my |the |your )?(?:cup|water|source|ice|sand|door|window|floor|pocket|hand|room here)\b/i.test(order))return;
 const m=order.match(/\b(?:in|within|for|after) (\d+|an?|one|two|three|four|six|twelve) (minutes?|hours?|days?)\b/i);
 const seconds=m?(Number(m[1])||({an:1,a:1,one:1,two:2,three:3,four:4,six:6,twelve:12})[m[1].toLowerCase()])*({m:60,h:3600,d:DAY})[m[2][0].toLowerCase()]:3600;
 return {kind:'task',who,detail:text(order,700),job:/\b(?:find|look for|ask about) (?:a )?room\b/i.test(order)?'room':/cloth/i.test(order)&&/quote|price|cost/i.test(order)?'price':'visit',seconds,urgent:true}
}
function objectRequest(w,s){
 const m=s.match(/^(?:i )?(?:carefully )?(heat|warm|melt|cool|chill|freeze|block|plug|stop|turn off|shut off|unblock|unplug|restart|resume|turn on|remove|reveal|show|pick up|carry|put down|leave) (.+?)[.!]?$/i);
 if(!m)return;
 const mode={'turn off':'blocked',block:'blocked',stop:'blocked',plug:'blocked','shut off':'blocked',unblock:'flowing',unplug:'flowing',restart:'flowing',resume:'flowing','turn on':'flowing',remove:'removed',reveal:'show',show:'show',heat:'heat',warm:'heat',melt:'heat',chill:'cool',cool:'cool',freeze:'cool','pick up':'carry',carry:'carry','put down':'leave',leave:'leave'}[m[1].toLowerCase()];
 const source=['blocked','flowing','removed'].includes(mode),target=m[2].toLowerCase().replace(/^(?:the |my |that |this )/,'');
 const options=w.objects.filter(o=>o.at===w.at&&(!source||o.rate&&o.status!=='removed')&&
   (['it','source','clone','flow','stream','spout','fixed source'].includes(target)&&(target==='it'||o.rate)||[o.changed||o.mat,...(o.rate?[o.mat]:[])].some(x=>(' '+target+' ').includes(' '+x.toLowerCase()+' '))));
 if(options.length>1)throw Error('More than one creation fits. Name the material or choose the exact object under Create.');
 if(options.length)return {kind:'source',obj:options[0].id,mode}
}
function interpret(w,raw,mode='act',who=''){
 const input=text(raw,1800),{action,speech,aside,play}=splitProse(input);
 if(!play||mode==='ooc'&&!speech||/^\/ooc\b/i.test(action)&&!speech)return {kind:'ooc',input:play||aside};
 const spoken=speech||(mode==='say'?action:'');
 const move=mode==='say'&&!speech?'':action;
 const privateMind=inThought(move)||/^(?:what (?:if|would|could)|how (?:would|could)|can i|why would)\b/i.test(move);
 who=namedListener(w,(privateMind?'':move)+' '+spoken,who);
 let a=(!privateMind&&delegation(w,move,who,false))||delegation(w,spoken,who,true);
 if(!a&&move&&!privateMind)a=objectRequest(w,move)||materialRequest(move);
 if(a?.kind==='source')a.narrative=play;
 if(!a)a=move&&!privateMind?interpretAction(w,move,'act',who):move?{kind:'act',input:move,thought:true,who}:{kind:'say',input:spoken,who};
 if(spoken&&a.kind!=='say'){a.speech=spoken;a.who=who}
 if(move&&spoken||a.kind==='task'||a.kind==='report')a.narrative=play;
 if(aside)a.aside=aside;
 return a
}

// Only things available to a present observer belong in the current scene.
const visibleOutput=o=>!o.concealed||o.cup||o.rate&&o.outputVisible;
function visibleMatter(o){
 if(!visibleOutput(o))return '';
 const mat=o.changed||o.mat,n=o.qty.toLocaleString('en-US')+' mL';
 const at=o.held?'carried':o.cup?'at the tin cup':o.concealed?'origin out of sight':o.detail;
 if(!o.rate)return mat+' · '+n+' · '+at+(o.fit?' · '+(o.fit.fits?'fits the opening':'outside the opening'):'')+(o.trait&&!o.changed?' · '+o.trait.slice(0,150):'');
 const moving=o.status==='flowing';
 if(o.status==='removed'&&!o.qty)return '';
 const state=moving?o.mat+' flowing at '+o.rate+' mL/s':o.status==='removed'?'flow stopped, origin gone':o.concealed?'flow stopped':'blocked, no flow';
 return state+' · '+(o.qty?mat+' · '+n+' produced so far'+(!moving&&mat==='Sand'?', settled pile':''):'no output yet')+' · '+at
}
function sceneObjects(w,input=''){
 const all=w.objects.filter(o=>o.at===w.at&&visibleOutput(o)).map(visibleMatter).filter(Boolean);
 const topic=input.toLowerCase().match(/[\p{L}]{3,}/gu)||[];
 return all.reverse().sort((a,b)=>Number(topic.some(t=>b.toLowerCase().includes(t)))-Number(topic.some(t=>a.toLowerCase().includes(t)))).slice(0,6).map(s=>'Visible now · '+s).join('\n')
}
function recordEffects(w,a,old,near){
 if(!['create','clone','source','design'].includes(a.kind))return;
 const birth=a.kind==='design',o=birth?null:a.kind==='source'?w.objects.find(x=>x.id===a.obj):w.objects.at(-1);
 const was=old.objects.find(x=>x.id===o?.id),started=o?.status==='flowing',motion=o?.rate&&started!==(was?.status==='flowing');
 if(o){
  if(visibleOutput(o)&&(a.kind==='source'||o.concealed||o.changed||o.rate)){
   const sight=visibleMatter(o);
   witness(w,sight?'Observed then · '+sight:'The flow is gone.','sight')
  }
  if(motion&&w.at==='cell'&&w.people.e.at==='hall'&&!w.people.e.absent&&(o.rate>=10||o.cup)){
   observe(w,w.people.e,'A steady sound from inside the cell '+(started?'starts':'stops')+'. Its cause is out of sight.','heard')
  }
 }
 const x=w.arc;
 if(!x||w.t>horizon||['cell','hall','office','infirmary','yard'].includes(w.at)||!near.some(p=>!p.design&&!p.follows))return;
 if(!birth&&(!visibleOutput(o)||!(o.rate>=10||o.qty>=10000)||a.kind==='source'&&!motion&&a.mode!=='show'))return;
 const slot='local-'+w.at+'-'+(birth?'arrival':started?'flow':motion?'stop':'display'),month=day(w.t).slice(0,7);
 if(x.monthly[slot]===month)return;
 x.monthly[slot]=month;
 const site=place(w)[1],detail='Independent witnesses. No cause or identity established.';
 const trace=site+' · '+(birth?'Witnesses describe the sudden appearance of a stranger.':motion&&!started?'Witnesses report that an unusual flow stopped.':o.rate&&started?'An unexplained stream draws a crowd.':'Bystanders report a large, unexplained quantity of material.');
 addRow(x,w.t,'B',trace,'Local','',detail,2);
 if(birth)x.entries.at(-1).who=Object.values(w.people).find(p=>p.design&&p.name===a.name)?.id;
 x.catalyst=(x.catalyst||0)+1;
 return trace
}
const motifs={
 discretion:/\b(?:secrets?|confidences?|confidential|quiet|silent|silence|discre\w*|conceal\w*|hid|hide|tell no one|between us|say nothing|betray\w*|keep.*to yourself|protect.*identity)\b/i,
 debt:/\b(?:debt\w*|owe\w*|loan\w*|lend|money|borrow\w*|cash|paid|pay\w*|repay\w*|funds?)\b/i,
 danger:/\b(?:risk\w*|danger\w*|threat\w*|harm\w*|brav\w*|save[ds]?|rescue\w*|protect\w*|safe\w*|arrest\w*)\b/i,
 promise:/\b(?:promis\w*|pledge\w*|swore|vow\w*|word of honor|kept (?:my|your|their) word|betray\w*|broke\w*|lied|abandon\w*|refus\w*|commit\w*)\b/i
};
const themes=s=>Object.keys(motifs).filter(k=>motifs[k].test(s));
const reliance=/\b(?:trust\w*|count on|depend on|rely on|vouch|back me|stand by|again|loyal\w*|faith)\b/i;
function recallFor(w,p,input){
 const terms=new Set((input.toLowerCase().match(/[\p{L}]{4,}/gu)||[]).filter(t=>!['this','that','again','with','have','your','will','what','please'].includes(t)));
 const want=themes(input),trust=reliance.test(input);
 const candidates=p.known.map((x,i)=>{
  const keys=themes(x.claim),shared=['shared experience','shared episode','personal commitment','confidence','errand','undertaking'].includes(x.basis);
  const hit=keys.some(k=>want.includes(k)),echo=trust&&keys.length;
  const lexical=[...terms].filter(k=>x.claim.toLowerCase().includes(k)).length;
  return {x,i,score:lexical*4+(shared?2:0)+(hit?14:echo?8:0)+(shared&&(echo||hit)?6:0)}
 }).reverse();
 const chosen=[...candidates].sort((a,b)=>b.score-a.score).slice(0,3);
 const recent=candidates.filter(t=>!chosen.includes(t)).slice(0,2);
 return chosen.concat(recent).map(({x})=>day(x.t)+' · '+x.basis+(x.source?' via '+x.source:'')+' · '+x.claim)
}
function bondGuidance(p,input){
 const keys=themes(input);
 if(!keys.length&&!reliance.test(input))return '';
 return 'Show trust through a concrete choice, hesitation or boundary. Use only this speaker’s experiences. A request proves no agreement. Discretion does not establish credit, courage or an obligation. Respect a breach or refusal. '+(keys.includes('debt')?'Weigh repayment separately.':keys.includes('discretion')?'Consider who can overhear before answering.':'Let a relevant prior episode color the answer, without reciting a list.')
}
function spokenTo(w,a,near){
 const speech=a.kind==='say'?a.input:a.speech;
 const p=near.find(k=>k.id===a.who);
 if(!speech)return;
 text(speech,1800);
 const whisper=p&&/\b(?:whisper\w*|murmur\w*|privately|under my breath|in .{1,25} ear)\b/i.test(a.input&&a.kind==='act'?a.input:a.narrative?.split(/["“]/)[0]||'');
 for(const q of near)if(!whisper||p===q)observe(w,q,speech,'heard');
 if(!whisper&&w.door&&w.at==='cell'&&!near.includes(w.people.e))observe(w,w.people.e,speech,'overheard');
 if(p&&motifs.discretion.test(speech)&&/\b(?:please|keep|do not|don’t|don't|tell|promise|never|stay|say nothing)\b/i.test(speech))observe(w,p,'Asked in confidence · '+speech,'confidence');
 return whisper?p.id:''
}
function visitReport(w,q,p){
 const order=q.order,previous=w.tasks.filter(z=>z.who===p.id&&z!==q&&z.result&&z.due<=q.due);
 const careful=/archiv|record|librar|clerk|meticulous/i.test(p.design);
 const quiet=/discre|secret|quiet|silent|watch|observe|without|no contact|do not|don.t|covert|incognito/i.test(order)||/discre|cautious|secretive/i.test(p.design)||p.known.some(x=>x.basis==='confidence');
 if(q.due-q.start<300)return 'There was time to check the approach only. I could not verify anything about “'+order.slice(0,110)+'”. Shall I allow more time?';
 let finding;
 if(/\b(?:ledger|register|account book)\b/i.test(order)&&!/\bstation\b/i.test(order)){
  finding=previous.some(z=>/ledger/i.test(z.order))?'I compared the open lists again. The ledger is still unaccounted for. Do you have a date or a binding description?':
   'The public index lists books by date, not by owner. I could not identify the missing ledger. Which year should I check?'
 }else if(/\b(?:station|depot|platform|train)\b/i.test(order)){
  const again=previous.some(z=>/station|depot/i.test(z.order));
  finding=again&&/(?:ask for|request) (?:the |a )?file number/i.test(order)?
   (/no contact|observe only|do not speak|without asking/i.test(order)?'I stayed at the station entrance as instructed. The file number is not posted.':'I asked at the station for a file number. The clerk needed a date and a name to search. I gave neither. Can we narrow the date first?'):
   /file|report|complaint|notice|police/i.test(order)?
   (again?'I checked the station notice board again.':'At the station I checked the public notices.')+' No public notice answered the question. A report could still be on file behind the counter. May I ask for the file number?':
   (again?'The station counter still has a separate queue for inquiries.':'At the station the timetable is posted outside. Inquiries go to a separate counter.')+' Should I watch the platform or ask at the desk?'
 }else{
  const aim=order.replace(/^(?:go to|check|visit|find|look for|investigate|search|inspect)\s+/i,'').slice(0,140);
  finding='I checked the public listings for “'+aim+'”. I could not verify a match. Do you have a date or a contact I may approach?'
 }
 return (careful?'I made a private note. ':'')+(quiet&&!finding.includes('I asked at the station')?'I stayed out of the conversation and gave no names. ':'I made no commitments. ')+finding
}
function independentWork(w,before){
 if(w.t-before<30*DAY)return;
 for(const p of Object.values(w.people)){
  if(!p.design||p.absent||w.tasks.some(q=>q.who===p.id&&q.due>w.t-30*DAY)||p.known.some(x=>x.basis==='initiative'&&nextDecade(x.t)>birthYear(w.t))||/inactive|dormant|no initiative|only when ordered/i.test(p.design))continue;
  const claim=/archiv|librar|historian|records/i.test(p.design)?'I indexed my own notes by date and kept the names separate.':
   /medic|physician|nurse|healer/i.test(p.design)?'I made a list of the supplies I would need before taking a patient.':
   /mechanic|engineer|inventor/i.test(p.design)?'I sketched a repair checklist in my own notebook.':'';
  if(claim)observe(w,p,claim,'initiative')
 }
}
