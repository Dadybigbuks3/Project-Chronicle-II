import {Buffer} from 'node:buffer';
import {createPrivateKey, sign} from 'node:crypto';
const owner='Dadybigbuks3', ownerID=152246330, repo='Project-Chronicle-II-Saves', repoID=1516100503;
const base='https://api.github.com';
const headers={'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'; form-action https://github.com"};
function gs(token){const h={'User-Agent':'Project-Chronicle-II-Archive','Accept':'application/vnd.github+json','Content-Type':'application/json','X-GitHub-Api-Version':'2022-11-28'};if(token)h.Authorization='Bearer '+token;return h}
async function wrap(env){return crypto.subtle.importKey('raw',Buffer.from(env.WRAP,'base64'),{name:'AES-GCM'},false,['encrypt','decrypt'])}
function params(app,iv){return {name:'AES-GCM',iv,additionalData:Buffer.from(owner+':'+app+':'+repoID)}}
const path='/repos/'+owner+'/'+repo;
class Stage extends Error{constructor(stage,http=0,kind=''){super(stage);this.http=http;this.kind=kind}}
async function api(stage,endpoint,token,method='GET',body,allow404=false){
  let r=await fetch(base+endpoint,{method,headers:gs(token),redirect:'manual',body:body?JSON.stringify(body):undefined});
  if(allow404&&r.status===404)return null;
  if(!r.ok){
    const msg=(await r.json().catch(()=>({}))).message||'';
    throw new Stage(stage,r.status,/rate limit/i.test(msg)?'rate':/time|iat|expir|issued|expiration/i.test(msg)?'clock':/integrat|permission/i.test(msg)?'permission':'');
  }
  return r.json();
}
async function credentials(env){
  const c=await env.CONFIG.prepare('SELECT * FROM archive_config WHERE id=1').first();
  if(!c)throw new Stage('config');
  const plain=await crypto.subtle.decrypt(params(c.appid,Buffer.from(c.iv,'base64')),await wrap(env),Buffer.from(c.sealed,'base64'));
  const pk=createPrivateKey({key:Buffer.from(plain),format:'pem'});
  const now=Math.floor(Date.now()/1000);
  const enc=x=>Buffer.from(JSON.stringify(x)).toString('base64url');
  const pre=enc({alg:'RS256',typ:'JWT'})+'.'+enc({iat:now-60,exp:now+480,iss:c.client});
  const jwt=pre+'.'+sign('RSA-SHA256',Buffer.from(pre),pk).toString('base64url');
  const inst=await api('installation',path+'/installation',jwt);
  if(inst.account.id!==ownerID || inst.app_id!==c.appid || inst.repository_selection!=='selected')throw new Stage('scope');
  const session=await api('session','/app/installations/'+inst.id+'/access_tokens',jwt,'POST',{repository_ids:[repoID],permissions:{contents:'write'}});
  const meta=await api('metadata',path,session.token);
  if(meta.id!==repoID || !meta.private || meta.default_branch!=='main')throw new Stage('repository');
  return session.token;
}
// Automated integration test ONLY. Every data field and path is fixed.
const fixture={"schema":2,"synthetic":true,"branch":"qa-automatic-cup","revision":2,"turnId":"qa-automatic-cup-v2","seconds":75,"flowMlPerSecond":10,"cupMl":250,"outsideMl":500,"scrolls":3};
const id=fixture.turnId;
const raw=JSON.stringify(fixture);
const file='qa/automatic-cup/checkpoints/r000002.json';
const contentPath=path+'/contents/'+file;
const packed=JSON.stringify(fixture,null,2)+'\n';
const isSha=s=>typeof s==='string' && /^[a-f0-9]{40}$/.test(s);
async function readRemote(token,commit,missing=false){
  if(!isSha(commit))throw new Stage('bad-reference');
  const data=await api('read-checkpoint',contentPath+'?ref='+commit,token,'GET',undefined,missing);
  if(!data && missing)return null;
  if(data.path!==file||data.type!=='file'||data.encoding!=='base64'||!isSha(data.sha))throw new Stage('bad-file');
  const decoded=Buffer.from(data.content,'base64').toString();
  if(decoded!==packed)throw new Stage('mismatched-contents');
  return {blob:data.sha,value:JSON.parse(decoded)};
}
async function save(env,input){
  if(!input||input.turnId!==id)return {error:'invalid fixture',status:422};
  if(JSON.stringify(input)!==raw)return {error:'changed retry',status:409};
  await env.QA.prepare('INSERT OR IGNORE INTO archive_probe(id,payload) VALUES (?,?)').bind(id,raw).run();
  const prior=await env.QA.prepare('SELECT payload,commit_id,verified FROM archive_probe WHERE id=?').bind(id).first();
  if(prior?.payload!==raw)throw new Stage('payload-conflict');
  if(prior.verified===1)return {result:'replay',commit:prior.commit_id};
  const token=await credentials(env);
  let head=(await api('main',path+'/git/ref/heads/main',token)).object.sha;
  let checked=await readRemote(token,head,true);
  const existing=!!checked;
  if(!existing){
    const wr=await api('commit',contentPath,token,'PUT',{message:'Archive synthetic cup checkpoint 2 from Perchance via the Chronicle II GitHub App',branch:'main',content:Buffer.from(packed).toString('base64')});
    head=wr.commit.sha;
    checked=await readRemote(token,head);
    if(checked.blob!==wr.content.sha)throw new Stage('blob-mismatch');
  }
  await env.QA.prepare('UPDATE archive_probe SET commit_id=?,source_blob=?,verified=1 WHERE id=? AND payload=? AND verified=0').bind(head,checked.blob,id,raw).run();
  const confirmed=await env.QA.prepare('SELECT commit_id FROM archive_probe WHERE id=? AND verified=1').bind(id).first();
  if(confirmed?.commit_id!==head)throw new Stage('receipt-mismatch');
  return {result:existing?'recovered':'archived',commit:head};
}
async function restore(env){
  // Read only the reference and blob ID. The payload must come from private GitHub.
  const receipt=await env.QA.prepare('SELECT commit_id,source_blob FROM archive_probe WHERE id=? AND verified=1').bind(id).first();
  if(!receipt)return {error:'no verified checkpoint',status:404};
  const remote=await readRemote(await credentials(env),receipt.commit_id);
  if(remote.blob!==receipt.source_blob)throw new Stage('remote-mismatch');
  const restored=JSON.stringify(remote.value);
  const r=await env.QA.prepare('INSERT OR IGNORE INTO archive_probe(id,payload,commit_id,source_blob,verified) VALUES (?,?,?,?,1)').bind(id+'-restore',restored,receipt.commit_id,remote.blob).run();
  const row=await env.QA.prepare('SELECT payload,commit_id FROM archive_probe WHERE id=? AND verified=1').bind(id+'-restore').first();
  if(row?.payload!==restored||row.commit_id!==receipt.commit_id)throw new Stage('slot-conflict');
  return {result:r.meta.changes?'restored':'reverified',from:'github',commit:receipt.commit_id,value:JSON.parse(row.payload)};
}
// No payload, receipt or commit ID is read from the live table.
async function cold(env){
  const token=await credentials(env);
  const commits=await api('locate',path+'/commits?sha=main&per_page=1&path='+encodeURIComponent(file),token);
  if(!isSha(commits?.[0]?.sha))throw new Stage('missing-archive');
  const ref=commits[0].sha;
  const got=await readRemote(token,ref);
  const value=JSON.stringify(got.value);
  const ack=await env.QA.prepare('INSERT OR IGNORE INTO archive_recovery(slot,payload,commit_id,source_blob) VALUES (?,?,?,?)').bind(id,value,ref,got.blob).run();
  const record=await env.QA.prepare('SELECT payload,commit_id,source_blob FROM archive_recovery WHERE slot=?').bind(id).first();
  if(record?.payload!==value||record.commit_id!==ref||record.source_blob!==got.blob)throw new Stage('recovery-conflict');
  return {result:ack.meta.changes?'cold-restored':'cold-reverified',from:'github-history',commit:ref,value:JSON.parse(record.payload)};
}
export default {
  async fetch(req,env){
    const u=new URL(req.url);
    if(!env.UNTIL||Date.now()>=Number(env.UNTIL)||!['/qa/save','/qa/restore','/qa/cold'].includes(u.pathname)||u.search)return new Response(null,{status:404});
    if(!env.ORIGIN||req.headers.get('Origin')!==env.ORIGIN)return new Response(null,{status:403});
    const cors={...headers,'Access-Control-Allow-Origin':env.ORIGIN,'Vary':'Origin','Access-Control-Allow-Methods':'POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type'};
    const send=(data,status=200)=>Response.json(data,{status,headers:cors});
    if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
    if(req.method!=='POST'||req.headers.get('Content-Type')!=='application/json'||!(Number(req.headers.get('Content-Length'))<=512)||!Number(req.headers.get('Content-Length')))return send({error:'invalid request'},400);
    try{
      const input=await req.json().catch(()=>null);
      const data=u.pathname==='/qa/save'?await save(env,input):JSON.stringify(input)===JSON.stringify({turnId:id})?(u.pathname==='/qa/cold'?await cold(env):await restore(env)):{error:'invalid id',status:422};
      return send(data,data.status||200);
    }catch(e){
      return e instanceof Stage?send({error:e.message,upstream:e.http,kind:e.kind},502):send({error:'internal',kind:e.name||'unknown'},500);
    }
  }
};

