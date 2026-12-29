import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import C from './dist/engine.mjs'
const files=readFileSync(new URL('local.js',import.meta.url),'utf8')
const api=new Function('C','document','put', files.replace('const put=', 'const dbPut=')+'\nreturn {download,restoreFile}')
test('Real file export and reimport with 1000 turns, independent copy and damage check',async()=>{
 let original=C.fresh('testcase','Record')
 for(let i=0;i<1000;i++)original=C.enact(original,{a:{kind:'wait',seconds:10},id:'turn'+i})
 let link,blob
 const local=api(C,{createElement:()=>link={click:()=>{blob=fetch(link.href).then(r=>r.blob())}}},async()=>{})
 // Avoid waiting for the minute-long object-URL cleanup timer in the test runner.
 const delay=globalThis.setTimeout
 try{
  globalThis.setTimeout=(fn,ms)=>delay(fn,ms).unref()
  await local.download(original)
 }finally{globalThis.setTimeout=delay}
 const raw=await blob,copy=await local.restoreFile(raw)
 assert.notEqual(copy.id,original.id);assert.deepEqual(copy.log,original.log);assert.deepEqual(copy.w,original.w)
 const bad=new Blob([(await raw.text()).replace('Record','Damage')]);await assert.rejects(()=>local.restoreFile(bad),/integrity check/)
})
test('OOC controls and the visible meter read the same state',()=>{
 const app=readFileSync(new URL('app.js',import.meta.url),'utf8')
 const identify=new Function('w','nice',app.slice(app.indexOf('function measuredAnswer'),app.indexOf('async function narrate'))+'\nreturn measuredAnswer')
 const g=C.fresh();assert.match(identify(g.w,String)('How much water is in the tin cup?'),/0 mL out of 250 mL/)
 assert.equal(identify(g.w,String)('How much would spill if I waited?'),'')
 assert.match(identify(g.w,String)('How many scrolls do I have left?'),/3 unused/)
 assert.ok(app.includes("a.kind==='ooc'?{w,ask:true,news:[]}"))
})
if(process.argv[2]){
 const backup=new Blob([readFileSync(process.argv[2])])
 const restored=await api(C,null,null).restoreFile(backup)
 console.log('Browser export verified ·',restored.log.length,'turns ·',restored.w.cup,'mL in cup ·',restored.w.spilled,'mL spilled ·',restored.w.scrolls,'scrolls')
}
