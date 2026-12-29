import C from './dist/engine.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'
const exec=(g,a,story='',id=crypto.randomUUID())=>C.enact(g,{a,story,id})
const fresh=()=>C.fresh()
const go=(g,to)=>exec(g,{kind:'travel',to}), wait=(g,seconds)=>exec(g,{kind:'wait',seconds})
const exit=()=>{let g=go(exec(fresh(),{kind:'door',open:true,reason:'Bolt displaced by created matter'}),'hall');g=go(go(g,'office'),'gate');return go(exec(g,{kind:'pass',access:true,reason:'The guard grants passage.'}),'market')}
const design={kind:'design',name:'Ada',level:9999,detail:'Loyal physician, unfailingly direct. Immortal.',harm:'Can be hurt.'}
test('01 quiet, 02 OOC, 11 agency, 13 malformed text',()=>{
 let g=fresh();assert.equal(wait(g,20).w.door,false);assert.equal(C.interpret(g.w,'could I use a scroll?','ooc').kind,'ooc');assert.equal(g.w.t,0)
 assert.throws(()=>exec(g,{kind:'act',input:'I wait here'},'N|You decide to go.'))
 for(let line of ['META|Bad','Jan|no','N|<img>','N|A guard enters.'])assert.throws(()=>C.parse(g.w,line))
 assert.equal(C.interpret(g.w,'“What if?”','act').kind,'say')
 assert.equal(C.interpret(g.w,'I might tell him','act').kind,'act')
})
test('03 water at boundaries, 04 locked output, 06 different perceptions',()=>{
 let g=exec(fresh(),{kind:'clone',detail:'Above cup',mat:'Water',rate:10,cup:true,hidden:true});
 g=wait(g,24);assert.equal(g.w.cup,240);g=wait(C.validate(C.copy(g)),1);assert.equal(g.w.cup,250);g=wait(g,35);assert.equal(g.w.spilled,350)
 let obj=g.w.objects[0].id;g=exec(g,{kind:'source',mode:'mix',obj,other:'Ink'});g=wait(exec(g,{kind:'source',mode:'blocked',obj}),99);g=wait(exec(g,{kind:'source',mode:'flowing',obj}),1)
 assert.equal(g.w.objects[0].qty,610);assert.equal(g.w.objects[0].mat,'Water');assert.match(g.w.people.e.known[0].claim,/metallic/);assert.equal(g.w.people.l.known.length,0)
 g=exec(g,{kind:'letter',who:'l',detail:'Report water in the corridor',seconds:80});assert.equal(wait(g,100).w.people.l.known.length,0);g=wait(g,400);assert.equal(g.w.evidence.length,1)
})
test('05 creation and retry, 08 authority and report',()=>{
 let g=fresh(),t={id:'a100',a:design},f=C.enact(g,t);assert.equal(C.enact(f,t).w.scrolls,2);assert.throws(()=>C.enact(f,{...t,a:{...design,name:'changed'}}));
 f=exec(f,{kind:'task',who:'c1',detail:'Inquire only',job:'room',seconds:300});
 assert.equal(wait(f,500).w.tasks[0].status,'returned');f=exec(wait(f,600),{kind:'report',who:'c1'});assert.match(f.w.papers[0].body,/No signature/)
 for(const name of ['Bo','Cora'])f=exec(f,{...design,name});assert.throws(()=>exec(f,{...design,name:'Don'}))
})
test('07, 09, 10 obligations, divergent history and concealed identities',()=>{
 let g=go(exit(),'workshop');const a={kind:'say',input:'Sell me the green clock',who:'k'}
 for(let n=0;n<100;n++)g=wait(g,10)
 assert.match(C.brief(g,a,C.plan(g,a,'a')),/Refuse the sale/)
 g=exec(g,{kind:'disguise',who:'k',detail:'Customer'});assert.doesNotMatch(C.brief(g,a,C.plan(g,a,'a')),/Klara/)
 g=exec(g,{kind:'divergence',mode:'fast',detail:'A meal accepted'});g=wait(g,4*C.DAY);assert.doesNotMatch(C.brief(g,a,C.plan(g,a,'a')),/Refuse the sale/);assert.equal(g.w.people.h.duty,'');assert.match(C.money(g.w,'1000000000000'),/1.000 RM/)
})
test('14 replay and branch · 1,000 turns',()=>{
 let g=fresh();for(let i=0;i<1000;i++)g=wait(g,2)
 let f=C.fork(C.validate(g),500,'other','Second run');assert.equal(f.w.t,1000);f.w.cup=20;assert.throws(()=>C.validate(f));assert.equal(g.w.cup,0)
})
test('15 regional journey and work, 16 dated evidence and aging',()=>{
 let g=exec(exit(),{kind:'work'});g=exec(g,{kind:'trade',idx:0,n:1,sell:false});assert.equal(g.w.stock.Bread,1)
})
test('30 free actions, alternate journeys, 100+ turn regional play and generation jump',()=>{
 let g=exit();g=exec(g,{kind:'photo',detail:'My face'});g=wait(g,30*365*C.DAY);g=exec(g,{kind:'photo',detail:'My face again'});g=exec(g,{kind:'show',who:'v',obj:'p0'});g=exec(g,{kind:'show',who:'v',obj:'p1'});assert.match(g.log.at(-1).blocks[0].line,/resemblance/);
 for(let j=0;j<30;j++)g=exec(g,{kind:'say',input:'The cart?'},'v| It has gone.')
 for(let j=0;j<80;j++)g=wait(g,90)
 assert.equal(C.validate(g).log.length,g.log.length)
 let st=go(go(g,'river'),'station');assert.equal(go(st,'augsburg').w.at,'augsburg');assert.equal(go(go(st,'kaufering'),'munich').w.at,'munich')
})

