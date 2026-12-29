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

