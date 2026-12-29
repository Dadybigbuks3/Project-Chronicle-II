// Run on Node 24+ using "node --test integration/probe.test.mjs".
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import worker from './probe.mjs'
const file = name => readFileSync(new URL(name,import.meta.url),'utf8')
const cup = JSON.parse(file('fixture.json'))
const db = new DatabaseSync(':memory:')
db.exec(file('schema.sql'))
const env={ORIGIN:'https://example.invalid',EXPIRES:String(Date.now()+60000),
  DB:{prepare(sql){return {bind(...args){
    const s=db.prepare(sql)
    return {run:()=>({meta:s.run(...args)}),first:()=>s.get(...args)}
  }}}}}
function send(method,data,origin=env.ORIGIN) {
  const body=data===undefined?undefined:JSON.stringify(data)
  const headers={Origin:origin,'Content-Type':'application/json'}
  if(body)headers['Content-Length']=String(Buffer.byteLength(body))
  return worker.fetch(new Request('https://qa.invalid/qa',{method,headers,body}),env)
}
test('QA only, mocked GitHub status and real in-memory SQLite',async t=>{
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    assert.equal(url,'https://api.github.com/repos/Dadybigbuks3/Project-Chronicle-II-Saves')
    assert.equal(new Headers(options.headers).has('Authorization'),false)
    return new Response('{}',{status:404})
  })
  assert.equal((await send('GET',undefined,'https://unrelated.invalid')).status,403)
  assert.equal((await send('OPTIONS')).status,204)
  assert.equal((await send('GET')).status,200)
  assert.equal((await (await send('POST',cup)).json()).status,'created')
  assert.equal((await (await send('POST',cup)).json()).status,'replayed')
  assert.equal((await send('POST',{...cup,scrolls:2})).status,409)
  assert.equal((await send('POST',{turnId:'wrong'})).status,422)
  assert.equal((await (await send('GET')).json()).status,'pending')
  const write=db.prepare('UPDATE probe SET archived=?,archive_revision=? WHERE id=? AND payload=? AND archived IS NULL')
  const raw=JSON.stringify(cup)
  assert.equal(write.run(raw,1,cup.turnId,raw).changes,1)
  assert.equal(write.run(raw,1,cup.turnId,raw).changes,0)
  const restore=await (await send('GET')).json()
  assert.equal(restore.status,'restored')
  assert.deepEqual(restore.checkpoint,cup)
  assert.equal(cup.flowMlPerSecond*cup.seconds,cup.outsideMl+cup.cupMl)
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM probe').get().n,1)
  env.EXPIRES='1'
  assert.equal((await send('GET')).status,404)
  db.close()
})
