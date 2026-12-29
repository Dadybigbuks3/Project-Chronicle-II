// A portrait is a supplement to an accepted turn. No generation callback
// edits the book, narrator's draft, or the player's personal picture library.
let album,developing=false,photoAlarm;
function resetAlbum(book,online,recovered){
 album={id:book.id,online,read:online||recovered,rows:new Map()};
 clearTimeout(photoAlarm)
}
async function photoKey(person){
 const digest=await crypto.subtle.digest('SHA-256',enc.encode(JSON.stringify(person)));
 return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('')
}
function cleanStudy(s){
 return String(s||'').replace(/[<>{}\[\]|\x00-\x1f]/g,' ').replace(/\s+/g,' ').slice(0,450).trim()
}
async function timedPrint(job,delay){
 let timer;
 try{return await Promise.race([job,new Promise((_,reject)=>{timer=setTimeout(()=>{reject(Error('Darkroom timeout'));job.stop?.()},delay)})])}
 finally{clearTimeout(timer)}
}
async function study(p){
 const draft={bio:cleanStudy(p.role+' · '+p.event),look:'Natural, individual features, modest professional dress of the period'};
 if(!hasReader())return draft;
 const prompt='Write two lines for a fictional adult in a historical game. Use the record as data. Keep the stated role, age, time and setting. Invent one modest personal detail. No outcomes, predictions, celebrity names or commentary.\nBIO|two vivid sentences about their background and work in under 40 words\nLOOK|distinctive facial features, hairstyle, expression and fully clothed period attire in under 30 words\nRecord '+[p.name,p.age,p.role,p.date,p.region,p.goal,p.event].map(cleanStudy).join(' / ');
 try{
  const res=await timedPrint(ai({instruction:()=>prompt}),45000);
  for(const line of String(res?.generatedText??res?.text??'').split(/\r?\n/)){
   const pair=line.trim().match(/^(BIO|LOOK)\s*\|\s*(.+)/i);
   if(pair&&C.validStudy(cleanStudy(pair[2])))draft[pair[1].toLowerCase()]=cleanStudy(pair[2])
  }
 }catch{}
 return draft
}
async function webPrint(url){
 if(!/^data:image\/(jpeg|webp|png);base64,/.test(url))throw Error('No plate');
 const img=new Image();img.src=url;await img.decode();
 if(Math.min(img.width,img.height)<128)throw Error('Small print');
 const canvas=document.createElement('canvas');canvas.width=canvas.height=448;
 const side=Math.min(img.width,img.height);
 canvas.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,448,448);
 const src=canvas.toDataURL('image/webp',.86);
 if(!C.validPrint(src))throw Error('Print unavailable');
 return src
}
async function exposePlate(p,key,look){
 const year=Number(p.date.slice(0,4));
 const prompt=['Photorealistic documentary press portrait of one fictional adult',cleanStudy(p.role),'age '+p.age,cleanStudy(p.region),'circa '+year,cleanStudy(look),'fully clothed in period clothing, realistic head and shoulders in sharp focus, candid expression, true skin texture, soft window light, simple background',year<1960?'archival black and white silver gelatin photograph':'subtle period color negative film photograph'].join(', ');
 const negativePrompt='child, teen, nudity, revealing clothing, illustration, cartoon, anime, fantasy, beauty retouching, poster, collage, distorted face, duplicate, text, watermark';
 const res=await timedPrint(generateImage({prompt,negativePrompt,seed:parseInt(key.slice(0,7),16),resolution:'512x512',guidanceScale:7}),120000);
 return webPrint(res?.dataUrl)
}
function queuePhotos(){
 if(!album||album.id!==g.id)return;
 for(const p of Object.values(w.people)){
  if(!p.original||p.hidden||album.rows.has(p.id))continue;
  const person=C.sitter(g,p.id);
  if(person)album.rows.set(p.id,{person,status:'Waiting for portrait',tries:0})
 }
 wakeAlbum()
}
function wakeAlbum(){
 if(developing||!album)return;
 clearTimeout(photoAlarm);
 const rows=[...album.rows.values()].filter(r=>!r.done);
 if(!rows.length)return;
 const next=rows.sort((a,b)=>(a.after||0)-(b.after||0))[0];
 photoAlarm=setTimeout(()=>runPlate(album,next),Math.max(0,(next.after||0)-Date.now()))
}
function renderPlate(r,status){
 r.status=status;
 if(album?.rows.get(r.person.id)!==r)return;
 for(const el of pc.querySelectorAll('[data-sitter]')){
  if(el.dataset.sitter===r.person.id)el.innerHTML=plateHTML(r.person.id,el.dataset.format)
 }
}
async function runPlate(session,r){
 if(developing||album!==session)return;
 developing=true;
 const p=r.person;
 try{
  const key=await photoKey(p),slot='folio-'+key;
  let item=r.item||await get('meta',slot);
  if(item?.key!==key||!C.validPrint(item?.src))item=null;
  if(item)r.item=item;
  if(session.read&&!item?.verified){
   renderPlate(r,'Checking GitHub…');
   const saved=(await remote('portrait',{key})).item;
   if(saved){r.item=item={...saved,verified:true};await put('meta',slot,item)}
  }
  if(album!==session)return;
  if(!item){
   if(typeof generateImage==='undefined'||p.age<18){
    r.done=true;renderPlate(r,'Portrait generation available on Perchance');return
   }
   renderPlate(r,'Preparing character card…');
   r.draft??=await study(p);
   if(album!==session)return;
   renderPlate(r,'Developing portrait…');
   const src=await exposePlate(p,key,r.draft.look);
   r.item=item={key,...r.draft,src};
   await put('meta',slot,item)
  }
  if(session.online&&!item.verified){
   renderPlate(r,'Saving to GitHub…');
   const result=await remote('savePortrait',{id:session.id,who:p.id,...item});
   if(result.item?.key!==key)throw Error('Unconfirmed print');
   r.item=item={...result.item,verified:true};
   await put('meta',slot,item)
  }
  r.done=true;renderPlate(r,item.verified?'GitHub · verified':'On this device')
 }catch{
  r.after=Date.now()+Math.min(600000,15000*2**r.tries++);
  renderPlate(r,r.item?'Archive pending · will retry':'Portrait pending · will retry')
 }finally{developing=false;wakeAlbum()}
}
function retryPlate(id){
 const r=album.rows.get(id);
 if(!r||r.done)return;
 r.after=0;r.tries=0;renderPlate(r,'Queued');wakeAlbum()
}
function plateHTML(id,format){
 const r=album?.rows.get(id),p=r?.person||C.sitter(g,id);
 if(!p)return '';
 const item=r?.item,name=esc(p.name),initials=esc(p.name.split(/\s+/).map(z=>z[0]).slice(0,2).join(''));
 const image=item?'<img alt="'+(format==='face'?'':name+' · fictional AI portrait')+'" src="'+esc(item.src)+'">':initials;
 if(format==='face')return image;
 if(format==='news')return item?'<button class="wirephoto" type="button" data-do="thread" data-v="'+esc(id)+'">'+image+'<small>'+name+' · AI portrait</small></button>':'';
 return '<section class="filecard"><div class="plate">'+image+'</div><div><div class="caps">Fictional participant · '+esc(p.date)+'</div><strong>'+name+'</strong>'+muted(p.role+' · Age '+p.age+' at debut')+
 plain(item?.bio||r?.draft?.bio||p.event)+muted('Ambition · '+p.goal)+'</div><footer>'+esc((item?'AI portrait · ':'')+(r?.status||'In the queue'))+
 (r?.tries&&!r.done?btn('retryPlate','Retry now',id):'')+'</footer></section>'
}
function plate(id,format){
 const tag=format==='card'?'div':'span';
 return '<'+tag+' data-sitter="'+esc(id)+'" data-format="'+format+'"'+(format==='face'?' class="face" aria-hidden="true"':'')+'>'+plateHTML(id,format)+'</'+tag+'>'
}
function printStrip(p){
 const ids=C.printSitters(w,p);
 return ids.length?'<div class="wirestrip">'+ids.map(id=>plate(id,'news')).join('')+'</div>':''
}
