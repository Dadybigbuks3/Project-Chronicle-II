const HOST='https://chronicle-ii-archive.bsodenkamp-gbit.workers.dev', uuid=()=>crypto.randomUUID();
let storeDB;
function openDB(){
 return new Promise((yes,no)=>{const q=indexedDB.open('witness-landsberg-release',1);
 q.onupgradeneeded=()=>{for(const s of ['book','meta','pending'])q.result.createObjectStore(s)};
 q.onsuccess=()=>{storeDB=q.result;yes()};q.onerror=()=>no(Error('Local storage is unavailable. Allow site data and reopen the game.'))})
}
function dbOp(names,fn,mode='readwrite'){
 return new Promise((yes,no)=>{let t=storeDB.transaction(names,mode),answer,why;
   t.oncomplete=()=>yes(answer);t.onabort=()=>no(why||t.error||Error('Storage did not confirm the write.'));
   fn(n=>t.objectStore(n),x=>answer=x,e=>{why=e;t.abort()})
 })
}
const get=(s,k)=>dbOp([s],(o,r)=>o(s).get(k).onsuccess=e=>r(e.target.result),'readonly')
const put=(s,k,v)=>dbOp([s],o=>o(s).put(v,k))
const all=s=>dbOp([s],(o,r)=>o(s).getAll().onsuccess=e=>r(e.target.result),'readonly')
function store(g,cloud=false,expected=null){
 return dbOp(['book','meta','pending'],(o,ok,fail)=>{
  const id=g.id;
  o('book').get(id).onsuccess=e=>{
   const prev=e.target.result?.g;
   if(expected!==null&&prev?.log.length!==expected&&prev?.log.at(-1)?.id!==g.log.at(-1)?.id)return fail(Error('Another tab advanced this timeline. Reopen it before continuing.'));
   o('book').put({g,cloud},id);o('meta').put(id,'current');o('pending').delete(id);ok(g)
  }
 })
}
let device;
const enc=new TextEncoder(), b64=a=>btoa(String.fromCharCode(...new Uint8Array(a)))
async function auth(){
 if(!device)device=await get('meta','device');
 if(!device){
   const keys=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify']);
   const pub=b64(await crypto.subtle.exportKey('spki',keys.publicKey));
   device={key:keys.privateKey,pub};await put('meta','device',device)
 }
 return device
}
async function remote(op,data={}){
 const k=await auth(),body=JSON.stringify({op,data,build:C.BUILD,nonce:uuid(),time:Date.now()});
 const signature=b64(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},k.key,enc.encode(body)));
 const r=await fetch(HOST+'/play',{method:'POST',credentials:'omit',cache:'no-store',headers:{'Content-Type':'application/json','X-Device':k.pub,'X-Sign':signature},body,signal:AbortSignal.timeout(35000)});
 const v=await r.json().catch(()=>({error:'Cloud returned an unreadable response.'}));if(!r.ok)throw Object.assign(Error(v.error||'Cloud refused this action.'),{status:r.status});return v
}
async function loadBook(id,cloud){
 if(!cloud)return (await get('book',id))?.g;
 const v=await remote('open',{id});return v.g
}
async function persist(g,t,next,cloud){
 await dbOp(['pending','book'],(o,ok,fail)=>{
  o('pending').get(g.id).onsuccess=e=>{
   const v=e.target.result;
   if(v&&v.rev===g.log.length&&v.t.id!==t.id)return fail(Error('Another turn is awaiting confirmation. Reopen this timeline.'));
   o('book').get(g.id).onsuccess=r=>{
    const b=r.target.result?.g;
    if(b&&b.log.length!==g.log.length&&b.log.at(-1)?.id!==t.id)return fail(Error('Another tab changed this timeline. Reopen it.'));
    o('pending').put({t,rev:g.log.length},g.id);ok(true)
   }
  }
 });
 if(cloud){
   let ack;
   const outcome=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(JSON.stringify(next.log.at(-1))))),n=>n.toString(16).padStart(2,'0')).join('');
   try{ack=await remote('turn',{id:g.id,rev:g.log.length,turn:t,outcome})}
   catch(e){
    if(e.status===426)throw Error('The game has been updated. Reload before retrying your turn.');
    if(e.status===409)throw Error('Timeline changed. Reopen it from Chronicle. Your text has been kept.');
    const r=await remote('receipt',{id:g.id,turn:t.id,rev:g.log.length,event:t}).catch(()=>null);
    if(!r?.found)throw Error('Save unconfirmed. Reconnect and use Retry. No new outcome is shown.');
    ack=r
   }
   if(ack.rev!==next.log.length||ack.turn!==t.id)throw Error('Receipt mismatch. Reopen this timeline.');
 }
 await store(next,cloud,g.log.length)
}
async function hash(s){return b64(await crypto.subtle.digest('SHA-256',enc.encode(s)))}
async function download(g){
 const payload=JSON.stringify(g),data=JSON.stringify({format:'Chronicle II',checksum:await hash(payload),payload});
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download='Chronicle-'+g.id.slice(0,8)+'-'+g.log.length+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 await put('meta','export-'+g.id,'Requested at turn '+g.log.length)
}
async function restoreFile(file){
 if(!file||file.size>16000000)throw Error('Select a Chronicle II backup under 16 MB.');
 const v=JSON.parse(await file.text());
 C.check(v.format==='Chronicle II'&&v.checksum===await hash(v.payload),'The file failed its integrity check.');
 const g=C.validate(JSON.parse(v.payload));return C.fork(g,g.log.length,uuid(),('Recovered · '+g.name).slice(0,80))
}

