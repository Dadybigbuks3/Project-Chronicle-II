import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import C from './dist/engine.mjs'
const album=readFileSync('album.js','utf8')
const fresh=()=>{
 const g=C.fresh(crypto.randomUUID(),'Illustrated test')
 return C.enact(g,{id:crypto.randomUUID(),a:{kind:'wait',seconds:C.january(1930),calendar:1,opening:C.localWeave(g.w,2)}})
}
const id='story-1',fork=g=>C.fork(g,1,crypto.randomUUID(),'Another life')
test('The introduction fixes a face through replay and forks despite reused character numbers',()=>{
 const g=fresh(),p=C.sitter(g,id)
 assert.ok(p.fictional&&p.age>=18&&p.origin===g.log[0].id)
 assert.deepEqual(p,C.sitter(fork(C.validate(C.copy(g))),id))
 assert.notDeepEqual(p,C.sitter(fresh(),id))
 assert.equal(C.sitter(g,'unknown'),null)
 assert.equal('known' in p||'voice' in p||'ties' in p,false)
})
test('Illustrations match the actual edition and exclude hidden and unrelated subjects',()=>{
 let g=fresh()
 g=C.enact(g,{id:crypto.randomUUID(),a:{kind:'pressRun',year:1930,plan:C.localWeave(g.w,3)}})
 const w=g.w,paper=w.papers.at(-1)
 const ids=C.printSitters(w,paper)
 assert.ok(ids.length>0&&ids.every(k=>w.arc.volumes[0].items.some(x=>x.who===k)))
 assert.equal(C.sitter(g,'story-3'),null)
 const e=C.publicEvents(w,w.t,'market').find(q=>q.who===id)
 const issue={kind:'Newspaper',t:w.t,body:C.printLine(e)}
 assert.deepEqual(C.printSitters(w,issue),[id])
 assert.deepEqual(C.printSitters(w,{...issue,kind:'Letter'}),[])
 assert.deepEqual(C.printSitters(w,{...issue,body:'Other news'}),[])
 w.people[id].hidden=true
 assert.deepEqual(C.printSitters(w,issue),[])
})
const src='data:image/webp;base64,'+readFileSync('portraits.webp').toString('base64')
function client(g,online,remote,cache=new Map(),recovered=false){
 const images=[]
 const generateImage=async opts=>{images.push(opts);return {dataUrl:src}}
 const ai=async()=>({generatedText:'BIO|She learned the trade from her aunt.\nLOOK|Dark curls and a high collar.'})
 const logic=new Function('C','g','ai','generateImage','remote','get','put','online','recovered','src',album+`
 const w=g.w,pc={querySelectorAll:()=>[]},hasReader=()=>true,enc=new TextEncoder()
 const document={createElement:()=>({getContext:()=>({drawImage(){}}),toDataURL:()=>src})}
 class Image{width=512;height=512;async decode(){}}
 resetAlbum(g,online,recovered)
 const r={person:C.sitter(g,'story-1'),tries:0}
 return {r,run:async()=>{await runPlate(album,r)}}
 `)
 return {...logic(C,g,ai,generateImage,remote,async(s,k)=>cache.get(k),async(s,k,v)=>cache.set(k,v),online,recovered,src),images}
}
test('Local generation stays local. A cloud copy uploads the cached portrait and restores without rendering again',async()=>{
 const g=fresh(),before=JSON.stringify(g),cache=new Map(),ops=[]
 let stored
 const remote=async(op,data)=>{
  ops.push(op)
  if(op==='savePortrait'){assert.equal(data.id,g.id);stored=data}
  return {item:stored}
 }
 const local=client(g,false,remote,cache)
 await local.run()
 assert.equal(local.images.length,1)
 assert.match(local.images[0].prompt,/Dark curls.*silver gelatin/)
 assert.equal(local.r.item.bio,'She learned the trade from her aunt.')
 assert.deepEqual(ops,[])
 const cloud=client(g,true,remote,cache)
 await cloud.run()
 assert.ok(cloud.r.item.verified&&cloud.images.length===0)
 const recovery=client(fork(g),false,remote,new Map(),true)
 await recovery.run()
 assert.equal(recovery.images.length,0)
 assert.equal(recovery.r.item.src,src)
 assert.deepEqual(ops,['portrait','savePortrait','portrait'])
 assert.equal(JSON.stringify(g),before)
})
test('No extra generation on upload retry or failed archive lookup',async()=>{
 let up=0,down=0
 const cloud=client(fresh(),true,async(op,data)=>{
  if(op==='portrait'){if(!down++)throw Error('offline');return {item:null}}
  if(!up++)throw Error('retry')
  return {item:data}
 })
 await cloud.run()
 assert.equal(cloud.images.length,0)
 await cloud.run()
 assert.equal(cloud.r.tries,2)
 await cloud.run()
 assert.ok(cloud.r.done&&cloud.r.item.verified)
 assert.equal(cloud.images.length,1)
 assert.equal(C.validStudy('<b>Untrusted input</b>'),false)
 assert.equal(C.validPrint('data:image/png;base64,example'),false)
})
const internals=new Function('C',album+';return {datedRow,frameMatch,rowKey,exposePlate,ageNote}')(C)
test('A file retains the immutable original and one eligible portrait per decade through retirement',()=>{
 let g=fresh()
 const initial=C.sitter(g,id)
 const first=C.sittings(g,id)
 assert.deepEqual(first[0].person,initial)
 assert.deepEqual(first.map(s=>[s.person.date,s.person.age]),[['1923-12-25',31],['1930-01-01',37]])
 for(let y=1930;y<1990;y+=10){
  g=C.enact(g,{id:crypto.randomUUID(),a:{kind:'pressRun',year:y,plan:C.localWeave(g.w,3)}})
  g=C.enact(g,{id:crypto.randomUUID(),a:{kind:'wait',seconds:C.january(y+10)-g.w.t,calendar:1}})
 }
 const series=C.sittings(g,id)
 assert.deepEqual(series.map(s=>s.person.age),[31,37,47,57,67])
 assert.equal(new Set(series.map(s=>internals.rowKey(s.person))).size,series.length)
 assert.deepEqual(C.sittings(C.fork(g,1,crypto.randomUUID(),'1930'),id),first)
 assert.deepEqual(C.sittings(C.validate(C.copy(g)),id),series)
 assert.deepEqual(C.sittings(g,'unknown'),[])
})
test('News uses the sitting on or before the event, including while another print develops',()=>{
 const g=fresh(),w=g.w,rows=C.sittings(g,id)
 const [early,later]=rows
 early.item={src:'earlier'}
 assert.equal(internals.datedRow(rows,early.t-1).shown,undefined)
 assert.equal(internals.datedRow(rows,w.t).shown,early)
 later.item={src:'later'}
 const e=C.publicEvents(w,w.t,'market').find(q=>q.who===id)
 const paper={kind:'Newspaper',t:w.t,body:C.printLine(e)}
 assert.equal(C.printDate(w,paper,id),e.t)
 assert.equal(internals.datedRow(rows,e.t).shown,early)
 assert.equal(internals.datedRow(rows,w.t).shown,later)
 const next=C.enact(g,{id:crypto.randomUUID(),a:{kind:'pressRun',year:1930,plan:C.localWeave(w,3)}})
 const issue=next.w.papers.at(-1)
 for(const k of C.printSitters(next.w,issue)){
  const t=C.printDate(next.w,issue,k)
  assert.ok(t<C.january(1930))
  assert.equal(internals.datedRow(C.sittings(next,k),t).target.person.format,1)
 }
})
test('The composition check allows small shifts and rejects blank or unrelated prints',()=>{
 const signal=n=>Float32Array.from({length:48*48},(_,i)=>128+100*Math.cos(n*(i%48)**2+(i/48)**2))
 const a=signal(.56)
 const shifted=Float32Array.from(a,(_,i)=>a[i-49]||0)
 assert.ok(internals.frameMatch(a,shifted)>.98)
 assert.ok(internals.frameMatch(a,signal(1.24))<.51)
 assert.ok(internals.frameMatch(a,new Float32Array(a.length))<.51)
})
test('Later portraits use the original seed and look, with a new age and year',async()=>{
 const g=fresh(),rows=C.sittings(g,id),calls=[]
 const make=new Function('C','generateImage',album+';webPrint=async u=>u;return exposePlate')(C,async args=>{calls.push(args);return {dataUrl:'test'}})
 for(const r of rows)await make(r.person,'12345abcdef','Deep set eyes, angular chin')
 assert.equal(calls[0].seed,calls[1].seed)
 assert.match(calls[0].prompt,/age 31.*1923.*angular chin/)
 assert.match(calls[1].prompt,/age 37.*1930.*angular chin/)
 assert.match(internals.ageNote(67),/silver/)
})
