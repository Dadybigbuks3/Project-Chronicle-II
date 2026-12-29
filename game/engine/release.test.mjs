import C from './dist/engine.mjs'
import {readFileSync,existsSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import test from 'node:test'
import worker from './dist/worker.mjs'
import {createHash} from 'node:crypto'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const start=()=>C.fresh('example','Example')
const apply=(g,a,story='')=>C.enact(g,{id:crypto.randomUUID(),a,story})
const wait=(g,seconds)=>apply(g,{kind:'wait',seconds})
const go=(g,to)=>apply(g,{kind:'travel',to})
function market(){
 let g=apply(start(),{kind:'call'});g=wait(g,g.w.round-g.w.t)
 g=apply(go(g,'hall'),{kind:'escort'});return go(go(go(g,'office'),'gate'),'market')
}
test('Hands-off escort, two jobs, signed reference, paid room and expiry',()=>{
 let g=market()
 for(let i=0;i<4;i++)g=apply(g,{kind:'work'})
 assert.ok(g.w.papers.some(p=>p.kind==='Reference'))
 g=apply(g,{kind:'trade',idx:9,n:1});g=apply(go(g,'inn'),{kind:'lodging'})
 assert.match(C.inspectSite(g.w),/room here/)
 g=wait(g,86400);assert.doesNotMatch(C.inspectSite(g.w),/room here/)
})
test('1923 calendar, private mail, newspaper cutoff and divergent currency',()=>{
 let g=market();g=apply(g,{kind:'letter',who:'press',detail:'A blue ledger at the gate',seconds:3600})
 g=apply(g,{kind:'divergence',mode:'money',detail:'Issuance postponed'})
 const quote=C.price(g.w,100)
 for(let i=0;i<4;i++)g=wait(g,C.DAY)
 assert.equal(C.day(g.w.t),'1923-11-15');g=apply(g,{kind:'paper'})
 assert.doesNotMatch(g.w.papers.at(-1).body,/Rentenmark|Münchener Post/)
 assert.equal(C.price(g.w,100),quote);assert.match(g.w.people.h.duty,/Refusing/)
 let other=apply(wait(market(),4*C.DAY),{kind:'paper'});assert.match(other.w.papers.at(-1).body,/Rentenmark/)
})
test('Glass and contact, blocking, no retargeting on reload',()=>{
 let t={kind:'create',mat:'Glass',qty:200,detail:'pane',fit:{width:200,height:500,depth:2,gapW:198,gapH:510}}
 const g=apply(start(),t);assert.equal(C.validate(g).w.objects[0].fit.fits,false)
 assert.throws(()=>apply(g,{...t,qty:1}));assert.equal(C.interpret(g.w,'a sheet of glass for this opening','act').kind,'panel')
})
test('Disguised identity, reservations and a private note do not leak',()=>{
 let g=go(market(),'workshop'),a={kind:'say',who:'k',input:'Is the clock for sale?'}
 assert.throws(()=>apply(g,a,'k|Take it.'))
 g=apply(g,{kind:'note',detail:'Private orphan ledger'})
 g=apply(g,{kind:'disguise',who:'k',detail:'Stranger'})
 assert.throws(()=>apply(g,a,'N|Klara looks up.'))
 for(let i=0;i<2;i++)g=apply(g,a,'k|Already reserved.')
 assert.ok(g.log.slice(-2).every(e=>e.blocks.at(-1).speaker==='unknown'))
 assert.doesNotMatch(C.brief(g,a,C.plan(g,a,'a')),/Klara|Private orphan ledger/)
})
test('Postwar generation and a contemporary introduced by card',()=>{
 let g=wait(market(),66*365*C.DAY);assert.ok(C.active(g.w).some(p=>p.id.startsWith('era-')))
 g=apply(g,{kind:'person',name:'New contact',detail:'local interlocutor',age:50})
 assert.ok(C.active(g.w).some(p=>p.name==='New contact'));assert.match(C.agenda(g.w,C.active(g.w).at(-1)),/Age about 50/)
})
test('12 voice contexts, three repeats per situation, player and notebook boundaries',()=>{
 let g=market()
 for(const [place,input] of [['market','I wait for a reply.'],['market','How much for cloth?'],['workshop','I know who paid you.'],['gate','Who can sign this?'],['inn','I heard a shot.'],['print','Do you recognize the label?'],['river','I lost someone.'],['inn','Can we speak in private?'],['workshop','What size spring?'],['post','Has water ever appeared here?'],['post','Send it at noon.'],['print','I have returned.']]){
  for(let i=0;i<3;i++){
   let b=apply(g,{kind:'note',detail:'Private ruby notebook'});if(place!=='market')b=go(b,place)
   let who=C.active(b.w)[0]?.id||'',a={kind:'say',input,who},d=C.plan(b,a,'fixture'),p=C.brief(b,a,d)
   assert.ok(p.includes(input));assert.doesNotMatch(p,/Private ruby notebook/);assert.equal(b.log.at(-1).spoken,false)
   const next=apply(b,a,who?who+'|Just a moment.':'N|Water runs over stone.')
   assert.equal(next.log.at(-1).summary,input)
  }
 }
})
test('72 complete licensed references and offline embed, unique file and card pairs',()=>{
 const data=JSON.parse(read('cards.json')),html=read('dist/play.html'),s=read('dist/html.txt')
 assert.equal(data.length,72);assert.equal(new Set(data.map(x=>x.id)).size,72)
 const dir=['../portraits','../../portraits','../source/portraits','portraits'].find(p=>existsSync(new URL(p+'/index.json',import.meta.url)))
 assert.deepEqual(JSON.parse(read(dir+'/index.json')),data)
 for(const row of data){
  assert.ok(row.photo&&row.license&&row.credit&&row.bio&&row.source)
  assert.ok(read(dir+'/cards/'+row.id+'.md').includes(row.name))
  const dataUrl=readFileSync(new URL(dir+'/images/'+row.id+'.webp',import.meta.url)).toString('base64')
  assert.ok(html.includes(dataUrl))
 }
 assert.ok(s.includes(C.BUILD)&&s.includes('generateImage(opts)')&&!s.includes('env.WRAP'))
 assert.ok(read('dist/worker.mjs').includes(C.BUILD));assert.ok(!s.includes('BEGIN PRIVATE KEY'))
})
test('Signed play with SQLite, pending job, lost reply, stale writer, exact replay and 426',async()=>{
 const sql=new DatabaseSync(':memory:');sql.exec(read('schema.sql'))
 const db={prepare:q=>({bind:(...a)=>({first:()=>sql.prepare(q).get(...a),all:()=>({results:sql.prepare(q).all(...a)}),run:()=>({meta:sql.prepare(q).run(...a)})})}),batch(items){
  sql.exec('BEGIN');try{const out=items.map(x=>x.run());sql.exec('COMMIT');return out}catch(e){sql.exec('ROLLBACK');throw e}
 }}
 const env={PLAY:db,ORIGIN:'https://sample.invalid'},jobs=[],ctx={waitUntil:v=>jobs.push(v.catch(()=>{}))}
 const keys=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify'])
 const pub=Buffer.from(await crypto.subtle.exportKey('spki',keys.publicKey)),fp=createHash('sha256').update(pub).digest('hex').slice(0,32)
 const send=async(op,data={},expected=200,build=C.BUILD)=>{
  const body=JSON.stringify({time:Date.now(),op,data,nonce:crypto.randomUUID(),build})
  const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},keys.privateKey,Buffer.from(body))
  const r=await worker.fetch(new Request('https://test.invalid/play',{method:'POST',headers:{origin:env.ORIGIN,'X-Sign':Buffer.from(sig).toString('base64'),'X-Device':pub.toString('base64')},body}),env,ctx)
  assert.equal(r.status,expected);return r.json()
 }
 assert.equal((await send('list')).allowed,false);await send('open',{id:'example'},403)
 sql.prepare('INSERT INTO devices VALUES(?,?,?)').run(fp,'live',1)
 const g=start();await send('create',{g},426,'old');await send('create',{g})
 const turn={a:{kind:'design',level:0,name:'Alex',detail:'Scholar',harm:'Can suffer harm.'},id:'one'},input={turn,rev:0,id:g.id}
 await send('turn',{...input,outcome:'wrong'},409)
 await send('turn',input);assert.equal((await send('receipt',{id:g.id,turn:turn.id,event:turn,rev:0})).rev,1)
 await send('turn',input);await send('turn',{...input,turn:{...turn,id:'two'}},409);await send('turn',{...input,turn:{...turn,note:'changed'}},409)
 const after=(await send('open',{id:g.id})).g;assert.equal(after.w.scrolls,2);assert.deepEqual(C.validate(after),after)
 const {books}=await send('list');assert.equal(books[0].backed,-1);assert.equal(books[0].pending,2)
 await Promise.allSettled(jobs);sql.close()
})

