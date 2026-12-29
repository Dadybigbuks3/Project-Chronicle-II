import {gzipSync,gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const json=JSON.stringify,sha=x=>createHash('sha256').update(x).digest('hex');
class Problem extends Error{constructor(status,message){super(message);this.status=status}}
function requireOK(test,message='Invalid request.',status=400){if(!test)throw new Problem(status,message)}
function pack(g){
 const value=gzipSync(json(g),{level:3}).toString('base64');
 requireOK(value.length<1820000,'The timeline has reached the hosted size limit. Export and continue in a local fork.',413);return value
}
const unpack=s=>JSON.parse(gunzipSync(Buffer.from(s,'base64')).toString('utf8'));
const stmt=(db,sql,...p)=>db.prepare(sql).bind(...p);
const first=(db,sql,...p)=>stmt(db,sql,...p).first();
const rows=async(db,sql,...p)=>(await stmt(db,sql,...p).all()).results;
const fingerprint=async(req,raw)=>{
 try{
   const pub=Buffer.from(req.headers.get('X-Device')||'','base64'),sig=Buffer.from(req.headers.get('X-Sign')||'','base64');
   const key=await crypto.subtle.importKey('spki',pub,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
   if(await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,sig,Buffer.from(raw)))return sha(pub).slice(0,32)
 }catch{}
 throw new Problem(401,'Browser signature failed.')
};
const root=tier=>tier==='qa'?'qa/game':'saves/landsberg-1923/timelines';
const number=rev=>'r'+String(rev).padStart(8,'0');
const folder=(tier,id,rev)=>root(tier)+'/'+id+'/checkpoints/'+number(rev);
const content=async(token,file,ref='main',optional=false)=>{
 const obj=await api('read',path+'/contents/'+file+'?ref='+ref,token,'GET',undefined,optional);
 if(!obj)return null;
 if(!obj.content||obj.encoding!=='base64')throw new Stage('empty-file');
 return Buffer.from(obj.content,'base64').toString('utf8')
};
async function readGame(token,tier,id,rev,ref='main'){
 const dir=folder(tier,id,rev),manifest=JSON.parse(await content(token,dir+'/manifest.json',ref));
 const m=manifest;
 if(m.id!==id||m.rev!==rev||m.edition!==C.EDITION||m.schema!==1||m.tier!==tier||m.campaign!=='landsberg-1923'||!Array.isArray(m.parts)||m.parts.length>5)throw new Stage('manifest');
 let s='';
 for(let i=0;i<m.parts.length;i++){
   const part=await content(token,dir+'/state-'+i+'.json',ref);
   if(sha(part)!==m.parts[i])throw new Stage('part-digest');
   s+=JSON.parse(part).gzipBase64
 }
 if(sha(s)!==m.digest)throw new Stage('state-digest');
 const g=unpack(s);
 if(g.id!==id||g.log.length!==rev||g.w.t!==m.seconds||g.edition!==m.edition||json(m.parent)!==json(g.parent))throw new Stage('timeline');
 return {g,s,manifest}
}
async function publishJob(env,job,token){
 const {tier,id,rev,payload,label}=job;
 const dir=folder(tier,id,rev),latest=root(tier)+'/'+id+'/current/manifest.json';
 const head=(await api('head',path+'/git/ref/heads/main',token)).object.sha;
 const there=await content(token,dir+'/manifest.json',head,true);
 if(there){
   const v=await readGame(token,tier,id,rev,head);
   if(v.s!==payload)throw new Stage('checkpoint-conflict');return head
 }
 const curr=JSON.parse(await content(token,latest,head,true));
 const g=unpack(payload),files={},parts=[];
 for(let n=0;n<payload.length;n+=500000){
  let body=json({gzipBase64:payload.slice(n,n+500000)})+'\n';
  files[dir+'/state-'+parts.length+'.json']=body;parts.push(sha(body))
 }
 const m={schema:1,characters:albumFor(g,tier),campaign:'landsberg-1923',edition:C.EDITION,build:C.BUILD,portraits:'f5adf286b8765b70e7c253c811e707c2be674594',tier,id,rev,name:g.name,label,parent:g.parent,turn:g.log.at(-1)?.id||null,seconds:g.w.t,scene:C.when(g.w.t),rules:sha(g.w.rule),digest:sha(payload),parts};
 const body=json(m,null,2)+'\n';
 files[dir+'/manifest.json']=body;
 if(!curr||curr.rev<rev)files[latest]=body;
 const base_tree=(await api('base-tree',path+'/git/commits/'+head,token)).tree.sha;
 const tree=Object.entries(files).map(([path,content])=>({path,mode:'100644',type:'blob',content}));
 const created=await api('tree',path+'/git/trees',token,'POST',{base_tree,tree});
 const commit=(await api('commit',path+'/git/commits',token,'POST',{message:'Chronicle II · '+tier+' · '+id+' · '+number(rev),tree:created.sha,parents:[head]})).sha;
 await api('advance',path+'/git/refs/heads/main',token,'PATCH',{sha:commit,force:false});
 const v=await readGame(token,tier,id,rev,commit);
 if(v.s!==payload||json(v.manifest)!==json(m))throw new Stage('readback');
 if(files[latest]&&await content(token,latest,commit)!==body)throw new Stage('pointer');
 return commit
}
function queue(db,tier,id,rev,label,payload){
 return stmt(db,'INSERT OR IGNORE INTO jobs(tier,id,rev,label,payload) VALUES(?,?,?,?,?)',tier,id,rev,label,payload)
}
async function pump(env){
 const db=env.PLAY;
 let token;
 for(let i=0;i<3;i++){
  const now=Date.now(),stamp=crypto.randomUUID();
  const job=await first(db,"UPDATE jobs SET lease=?,stamp=?,attempts=attempts+1,last_error=NULL WHERE rowid=(SELECT rowid FROM jobs WHERE state='pending' AND lease<=? ORDER BY rowid LIMIT 1) AND NOT EXISTS (SELECT 1 FROM jobs WHERE state='pending' AND last_error IS NULL AND lease>?) RETURNING *",now+105000,stamp,now,now);
  if(!job)return;
  try{
   token=token||await credentials(env);
   const commit=await publishJob(env,job,token);
   await db.batch([stmt(db,"UPDATE jobs SET state='verified',verified=?,commit_id=?,payload=NULL,last_error=NULL WHERE stamp=?",Date.now(),commit,stamp),
    stmt(db,'UPDATE books SET backed=max(backed,?) WHERE tier=? AND id=? AND EXISTS(SELECT 1 FROM jobs WHERE stamp=? AND state=?)',job.rev,job.tier,job.id,stamp,'verified')])
  }catch(e){
   const msg=e instanceof Stage?e.message+' '+e.http+' '+e.kind:'transport';
   await stmt(db,'UPDATE jobs SET lease=?,last_error=? WHERE stamp=?',Date.now()+Math.min(3600000,10000*2**Math.min(job.attempts-1,9)),msg,stamp).run();return
  }
 }
}
function validated(fn){try{return fn()}catch{throw new Problem(422,'The edition or turn did not pass replay checks. Your previous save is intact.')}}
const receipt=async(db,tier,id,turn,digest)=>{
 const r=await first(db,'SELECT turn,rev,digest FROM receipts WHERE tier=? AND id=? AND turn=?',tier,id,turn);
 if(!r)return {found:false};
 requireOK(!digest||r.digest===digest,'That turn ID was used with different input.',409);return {found:true,rev:r.rev,turn:r.turn}
};
async function serve(req,env,ctx,origin){
 const db=env.PLAY,raw=await req.text();
 requireOK(raw.length<15000000,'Request too large.',413);
 const ownerKey=await fingerprint(req,raw);
 const {op,data,nonce,time,build}=validated(()=>JSON.parse(raw));
 const now=Date.now();
 requireOK(Number.isSafeInteger(time)&&Math.abs(time-now)<300000&&C.cleanId(nonce),'Check your device clock and try again.',401);
 const user=await first(db,'SELECT tier FROM devices WHERE id=?',ownerKey);
 if(!user&&op==='list')return {id:ownerKey,allowed:false};
 requireOK(user,'This browser has not been paired.',403);
 const tier=user.tier;
 requireOK(origin===(tier==='live'?env.ORIGIN:env.TEST),'Wrong game edition.',403);
 let wrote=await db.batch([stmt(db,'DELETE FROM nonces WHERE issued<?',now-610000),stmt(db,'INSERT OR IGNORE INTO nonces VALUES(?,?,?)',ownerKey,nonce,time)]);
 requireOK(wrote[1].meta.changes===1,'Request expired. Retry using the same turn.',409);
 if(op==='turn'||op==='create')requireOK(build===C.BUILD,'This page and server have different rules. Reload the game before continuing.',426);
 const kick=()=>ctx.waitUntil(pump(env));
 const {id,rev,target}=data;
 if(op==='list'){
  const books=await rows(db,"SELECT b.id,b.name,b.rev,b.backed,count(j.id) AS pending,max(j.last_error IS NOT NULL) AS failed FROM books b LEFT JOIN jobs j ON b.tier=j.tier AND b.id=j.id AND j.state='pending' WHERE b.tier=? GROUP BY b.id ORDER BY b.updated DESC",tier);
  const devices=await rows(db,'SELECT id FROM devices WHERE tier=? ORDER BY added',tier);
  if(books.some(x=>x.pending))kick();
  return {id:ownerKey,tier,allowed:true,devices,books}
 }
 if(op==='approve'||op==='revoke'){
   requireOK(/^[a-f0-9]{32}$/.test(target)&&target!==ownerKey,'Check that browser ID.');
   if(op==='approve')await stmt(db,'INSERT OR IGNORE INTO devices VALUES(?,?,?)',target,tier,now).run();
   else await stmt(db,'DELETE FROM devices WHERE id=? AND tier=?',target,tier).run();
   return {ok:true}
 }
 if(op==='create'){
   const g=validated(()=>C.validate(data.g)),value=pack(g);
   const existing=await first(db,'SELECT payload FROM books WHERE tier=? AND id=?',tier,g.id);
   if(existing){requireOK(value===existing.payload,'Timeline ID already used.',409);return {id:g.id,rev:g.log.length}}
   await db.batch([stmt(db,'INSERT INTO books(tier,id,name,rev,payload,updated) VALUES(?,?,?,?,?,?)',tier,g.id,g.name,g.log.length,value,now),queue(db,tier,g.id,g.log.length,'First cloud copy',value)]);
   kick();return {id:g.id,rev:g.log.length}
 }
 if(op==='folders'||op==='archives'){
   requireOK(op==='folders'||C.cleanId(id));
   const dir=root(tier)+(op==='archives'?'/'+id+'/checkpoints':'');
   const files=await api('folders',path+'/contents/'+dir,await credentials(env),'GET',undefined,true)||[];
   let names=files.filter(v=>v.type==='dir'&&C.cleanId(v.name)).map(v=>v.name);
   if(op==='folders')return {items:names};
   const known=await rows(db,"SELECT rev,label,commit_id FROM jobs WHERE tier=? AND id=? AND state='verified'",tier,id);
   const items=new Map(known.map(x=>[x.rev,{rev:x.rev,label:x.label}]));
   for(const n of names.filter(x=>/^r\d{8}$/.test(x)))if(!items.has(+n.slice(1)))items.set(+n.slice(1),{rev:+n.slice(1)});
   return {items:[...items.values()].sort((a,b)=>b.rev-a.rev)}
 }
 if(op==='portrait'){
  requireOK(/^[0-9a-f]{64}$/.test(data.key));
  return {item:await readPortrait(await credentials(env),tier,data.key)}
 }
 requireOK(C.cleanId(id));
 if(op==='receipt')return receipt(db,tier,id,data.turn,data.event?sha(json({rev:data.rev,t:data.event})):data.digest);
 if(op==='restore'){
   requireOK(Number.isSafeInteger(rev)&&rev>=0);
   const saved=await first(db,"SELECT commit_id FROM jobs WHERE tier=? AND id=? AND rev=? AND state='verified'",tier,id,rev);
   const {g}=await readGame(await credentials(env),tier,id,rev,saved?.commit_id||'main');
   return {g:validated(()=>C.validate(g))}
 }
 const b=await first(db,'SELECT * FROM books WHERE tier=? AND id=?',tier,id);
 requireOK(b,'No such timeline.',404);
 if(op==='savePortrait'){
  const item=await storePortrait(env,tier,unpack(b.payload),data);
  await queue(db,tier,id,b.rev,'Illustrated character card',b.payload).run();kick();return {item}
 }
 if(op==='open'){kick();return {g:unpack(b.payload)}}
 const current=()=>requireOK(b.rev===rev,'A newer turn exists. Reopen from Saves.',409);
 if(op==='backup'){
   current();
   const title=String(data.label||'Named checkpoint').trim().slice(0,72);
   await db.batch([queue(db,tier,id,rev,title,b.payload),
    stmt(db,"UPDATE jobs SET lease=0 WHERE tier=? AND id=? AND rev=? AND state='pending' AND last_error IS NOT NULL AND lease<?",tier,id,rev,now)]);
   kick();return {queued:true}
 }
 requireOK(op==='turn'&&C.cleanId(data.turn?.id)&&Number.isSafeInteger(rev));
 const t=data.turn,digest=sha(json({rev,t}));
 const prior=await receipt(db,tier,id,t.id,digest);
 if(prior.found)return prior;
 current();
 const g=unpack(b.payload);
 requireOK(!g.log.some(e=>e.id===t.id),'This turn already belongs to the imported history.',409);
 const next=validated(()=>C.enact(g,t)),after=pack(next),event=next.log.at(-1);
 if(data.outcome)requireOK(sha(json(event))===data.outcome,'The outcome changed. Reopen your last confirmed turn.',409);
 const writes=[
  stmt(db,'INSERT INTO receipts(tier,id,turn,rev,digest) VALUES(?,?,?,(SELECT rev+1 FROM books WHERE tier=? AND id=? AND rev=?),?)',tier,id,t.id,tier,id,rev,digest),
  stmt(db,'UPDATE books SET rev=?,payload=?,updated=? WHERE tier=? AND id=? AND rev=?',rev+1,after,now,tier,id,rev)];
 if(event.mark)writes.push(queue(db,tier,id,rev,'Before '+event.a.kind,b.payload));
 if(event.mark||(rev+1)%10===0)writes.push(queue(db,tier,id,rev+1,event.mark?event.summary.slice(0,72):'Automatic',after));
 try{await db.batch(writes)}
 catch(e){
   const won=await receipt(db,tier,id,t.id,digest);
   if(won.found)return won;
   const v=await first(db,'SELECT rev FROM books WHERE tier=? AND id=?',tier,id);
   if(v?.rev!==rev)throw new Problem(409,'Another turn landed. Reopen the timeline.');
   throw e
 }
 kick();return {rev:rev+1,turn:t.id}
}
export default {
 async fetch(req,env,ctx){
  const origin=req.headers.get('Origin');
  if(!origin||(origin!==env.ORIGIN&&origin!==env.TEST)||new URL(req.url).pathname!=='/play')return new Response('Not found',{status:404,headers});
  const h={...headers,'Vary':'Origin','Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type,X-Device,X-Sign','Access-Control-Max-Age':'3600'};
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers:h});
  try{
   requireOK(req.method==='POST','Only signed posts are supported.',405);
   return Response.json(await serve(req,env,ctx,origin),{headers:h})
  }catch(e){
   const known=e instanceof Problem;
   return Response.json({error:known?e.message:e instanceof Stage?'GitHub could not verify this checkpoint. Retry or use another revision.':'Service temporarily unavailable. Please retry.'},{status:known?e.status:503,headers:h})
  }
 },
 async scheduled(_event,env,ctx){ctx.waitUntil(pump(env))}
};

