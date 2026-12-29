import test from 'node:test'
import C from './dist/engine.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const app=fs.readFileSync('app.js','utf8').replace('/*POWERS*/',()=>fs.readFileSync('powers.js','utf8'))
const between=(a,b)=>app.slice(app.indexOf(a),app.indexOf(b,app.indexOf(a)))
function mock(){
const nodes={},db=new Map()
const $=k=>nodes[k]??={value:'',append(){},style:{}}
const document={createElement:()=>({}),getElementById:$}
const runtime=new Function('C','document','db',between('const $=','let previewBook')+
  between('const pop=', 'const close=')+
  'let g=C.fresh(),w=g.w,task=0,busy=false,drafts=[],trial,transient="",scrollMessage=false,calls=[];dialog.open=true;'+
  'const get=async(_,k)=>db.get(k),put=async(_,k,v)=>db.set(k,v),paint=()=>{},disable=v=>busy=v,status=()=>{},act=a=>calls.push(a);'+
  'let ai=async()=>({generatedText:"scene|A line glimmers.\\nname|Mira\\nlevel|0\\ndetail|Immortal archivist\\nharm|Pain"});'+
  between('// Chronicle powers v1','function workshop()')+
  'return {g,prepareSource,promptMatter,matterCaution,fixedTarget,refineScroll,scrollQuestion,legacy(d){drafts=[d]},powerBook,powersFor,gifts,powerInput,calls,readScrollReply,scrollAction,set(x){g=x;w=x.w}}')
const r=runtime(C,document,db)
const input=async(line,mode='act')=>{$('mode').value=mode;$('move').value=line;await r.powerInput()}
return {r,input,$,db}
}
test('Powers has 254 distinct searchable entries with consequences, and browsing is free',()=>{
 const {r,$}=mock()
 const initial=JSON.stringify(r.g)
 $('powerGroup').value='All';r.gifts()
 assert.equal($('powerCount').textContent,'254 entries')
 assert(!/data-do=/.test($('inner').innerHTML))
 $('powerQuery').value='WATR';$('inner').oninput()
 assert.match($('powerList').innerHTML,/Water · WATR/)
 assert.match($('powerList').innerHTML,/overflow onto live wires/)
 assert.equal(JSON.stringify(r.g),initial)
 for(const p of r.powerBook){
  assert(r.powersFor(r.g.w,p.code).includes(p.risk),p.code)
 }
 assert.match(r.powersFor(r.g.w,'powers'),/Universal translation/)
 assert.equal(new Set(r.powerBook.map(p=>p.code)).size,254)
 $('powerQuery').value=''
 for(const [k,n] of Object.entries({Elements:195,Forces:11,Walls:19,Life:24,Editing:5})){
  $('powerGroup').value=k;$('powerGroup').onchange()
  assert.equal($('powerCount').textContent,n+' entries')
 }
})

test('Common fixed-output descriptions preserve exactly the chosen substance',async()=>{
 for(const phrase of ['a clone that creates gold','a clone set to produce gold','a powered clone that will make gold','a breakable gold clone','a PBCN of gold']){
  const {input,r}=mock()
  await input('I create '+phrase+' at 10 mL/s')
  const a=r.calls.pop()
  assert.equal(a.mat,'Gold',phrase)
  assert.equal(a.rate,10,phrase)
 }
})
test('Proposals, dialogue and scroll drafting are distinct. Preview and repeat submission spend at most one scroll',async()=>{
 const {r,$,input}=mock(),initial=JSON.stringify(r.g)
 await input('Could I use a scroll?');assert.equal(r.calls.pop().thought,true)
 await input('(Could I use a scroll?)');assert.equal(r.calls.pop().kind,'ooc')
 await input('I use a scroll','say');assert.equal(r.calls.pop().kind,'say')
 await input('I create a homunculus named Mira')
 await input('She is an archivist','scroll')
 assert.equal(r.calls.length,0)
 assert.equal(JSON.stringify(r.g),initial)
 assert.throws(()=>r.readScrollReply('scene|bad'))
 assert.throws(()=>r.scrollAction({name:'A',level:'10000',detail:'B',harm:'Pain'}))
 await input('/awaken','scroll')
 const a=r.calls.pop(),t={a,id:'birth1'}
 assert.equal(a.level,0);assert.equal(C.plan(r.g,a,t.id).review,true)
 assert.equal(r.g.w.scrolls,3)
 const next=C.enact(r.g,t)
 assert.equal(C.enact(next,t).w.scrolls,2)
 r.set(next);r.gifts()
 assert.match($('inner').innerHTML,/Mira/)
 assert.match(r.powersFor(next.w,'who'),/Mira/)
 await assert.rejects(input('/awaken'))
 await input('/scroll exact Noor | 9999 | Physician | Pain')
 await input('/scroll cancel')
 await assert.rejects(input('/awaken'))
 await input('I create WATR')
 assert.equal(r.calls.pop().mat,'Water')
})
test('Explicit vulnerability, incomplete follow-up, legacy draft and level boundaries',async()=>{
 const {r,input}=mock()
 const prior={name:'Mira',level:'80',detail:'Archivist',harm:''}
 const d=r.refineScroll({scene:'Dust settles.',name:'',level:'',detail:'A perfect memory',harm:''},prior,'She is immortal but can still feel pain.')
 assert.equal(d.harm,'can still feel pain')
 assert.equal(r.scrollAction(d).level,80)
 assert.match(r.scrollQuestion(prior),/harmed/)
 assert.throws(()=>r.scrollAction({...d,harm:'impossible'}))
 assert.throws(()=>r.readScrollReply('scene|Light\nname|A\nname|B\nlevel|42\nharm|Pain\ndetail|Guide'))
 r.legacy({...prior,level:0,harm:'Pain'})
 await input('/scroll draft 1');await input('/awaken')
 assert.equal(r.calls.pop().level,0)
 await input('/scroll cancel')
 await input('/scroll draft 1');await input('/awaken')
 assert.equal(r.calls.pop().detail,'Archivist')
})
test('Three accepted companions replay and a fourth attempt fails without altering the journal',async()=>{
 const {r,input}=mock()
 let g=r.g
 for(const [i,name] of ['Mira','Noor','Ivo'].entries()){
  await input('/scroll exact '+name+' | 9999 | Archivist | Pain')
  await input('/awaken','scroll')
  const t={a:r.calls.pop(),id:'scroll-'+i}
  assert.equal(C.plan(g,t.a,t.id).review,true)
  assert.equal(g.w.scrolls,3-i)
  g=C.enact(g,t);r.set(g)
 }
 assert.equal(g.w.scrolls,0)
 await assert.rejects(input('/scroll exact Sol | 2 | Guide | Pain'),/spent/)
 assert.deepEqual(C.validate(C.copy(g)),g)
 assert.equal(g.log.length,3)
 const world=C.copy(g.w)
 world.people.c1.absent=true
 assert.doesNotMatch(r.powersFor(world,'test'),/Present independent companion Mira/)
})
test('Codes, source aliases and fixed clones choose the relevant material. Editing and forces stay narrative',async()=>{
 const {r,input}=mock()
 for(const [phrase,name] of [['WATR','Water'],['CBNW','Carbonated water'],['BHOL','Black hole'],['a glass ball','Glass'],['a water clone','Water'],['distilled water','Distilled water']]){
  await input('I create '+phrase)
  const action=r.calls.pop()
  assert.equal(action.mat,name)
  assert.equal(action.kind,phrase.includes('clone')?'clone':'create')
 }
 for(const x of ['a cyclone','a property edit','AIR']){
  await input('I create '+x)
  assert.equal(r.calls.pop().kind,'act')
 }
})

test('All entries have distinct concrete consequences, with original Life rules retained',()=>{
 const {r}=mock()
 assert.equal(new Set(r.powerBook.map(p=>p.risk)).size,254)
 assert.equal(r.powerBook.filter(p=>p.rule).length,24)
 for(const p of r.powerBook){
  assert(p.what.length>55&&p.risk.length>60,p.code)
  assert.match(r.powersFor(r.g.w,p.code),/Touching it never copies/)
 }
 assert.match(r.powersFor(r.g.w,'BHOL'),/event horizon/)
 assert.doesNotMatch(r.powersFor(r.g.w,'BHOL'),/local drain/)
 assert.match(r.matterCaution({mat:'Antimatter'}),/isolation/)
 assert.match(r.powersFor(r.g.w,'CFLM'),/frozen pipe/)
 assert.match(r.powersFor(r.g.w,'HEAT'),/thermal energy/)
})
test('Every clone type uses a preset target across contact, pause, restart and replay',async()=>{
 for(const [name,key] of [['clone','CLNE'],['powered clone','PCLN'],['breakable clone','BCLN'],['breakable powered clone','PBCN'],['PCLN','PCLN'],['BCLN','BCLN'],['CLNE','CLNE'],['PBCN','PBCN']]){
  const {r,input}=mock()
  await input('I place a '+name+' that produces sand at 10 mL/s beside the cup')
  const a=r.calls.pop()
  assert.equal(a.kind,'clone',name);assert.equal(a.variant,key);assert.equal(a.mat,'Sand');assert.equal(a.rate,10)
  assert.match(r.matterCaution(a),/Every clone keeps that target/)
  delete a.prefill
  let g=C.enact(r.g,{a:r.prepareSource(a),id:'factory'})
  for(const [i,action] of [{kind:'wait',seconds:10},{kind:'source',obj:'factory',mode:'mix',other:'Gold'},{kind:'source',obj:'factory',mode:'blocked'},{kind:'wait',seconds:60},{kind:'source',obj:'factory',mode:'flowing'},{kind:'wait',seconds:5}].entries()){
   g=C.enact(g,{a:action,id:'operation'+i})
  }
  const o=C.validate(C.copy(g)).w.objects[0]
  assert.equal(o.mat,'Sand');assert.equal(o.qty,150)
 }
})
test('No clone can take a contact pattern or confirm an empty target. The composer accepts a subsequent name and rate',async()=>{
 const {r,input}=mock()
 for(const mat of ['','PCLN','Clone','whatever it touches','copy the object','powered clone','HEAT']){
  assert.throws(()=>r.prepareSource({kind:'clone',mat}),/fixed output/)
 }
 await input('I create a clone that copies whatever it touches')
 const a=r.calls.pop()
 assert.equal(a.mat,'')
 r.promptMatter(a)
 await input('confirm')
 assert.equal(r.calls.length,0)
 await input('Water at 10 mL/s')
 await input('confirm')
 const ready=r.calls.pop()
 assert.equal(ready.mat,'Water');assert.equal(ready.rate,10)
 assert.equal(r.g.log.length,0)
})
