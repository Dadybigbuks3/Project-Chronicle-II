// Supplemental portraits are immutable. Images are kept outside the compressed turn journal.
const portraitDir=(tier,key)=>(tier==='qa'?'qa/people/':'saves/landsberg-1923/people/')+key;
function albumFor(g,tier){
 return Object.values(g.w.people).filter(p=>p.original||p.design).map(p=>{
  const portraits=C.sittings(g,p.id).map(({person})=>({date:person.date,age:person.age,folder:portraitDir(tier,sha(json(person)))}));
  return {id:p.id,folder:portraits[0]?.folder,portraits}
 })
}
function photoBytes(src){
 requireOK(C.validPrint(src),'Invalid print.');
 const b=Buffer.from(src.split(',')[1],'base64');
 requireOK(b.toString('ascii',8,12)==='WEBP'&&b.readUInt32LE(4)+8===b.length,'Invalid WebP.');
 return b
}
async function readPortrait(token,tier,key,ref='main'){
 const dir=portraitDir(tier,key);
 const raw=await content(token,dir+'/card.json',ref,true);
 if(!raw)return null;
 const c=JSON.parse(raw);
 if(sha(json(c.person))!==key||!C.validStudy(c.bio)||!C.validStudy(c.look))throw new Stage('portrait-descriptor');
 const file=await api('portrait-image',path+'/contents/'+dir+'/portrait.webp?ref='+ref,token);
 const src='data:image/webp;base64,'+file.content.replace(/\s/g,'');
 if(sha(photoBytes(src))!==c.digest)throw new Stage('portrait-digest');
 return {bio:c.bio,look:c.look,src,key}
}
function albumBlurb(c){
 const p=c.person;
 const plain=s=>String(s).replace(/[<>\[\]*_\x60\\]/g,'');
 if(p.companion)return ['# '+plain(p.name),'![AI character portrait](portrait.webp)','**Fictional companion · AI portrait**',plain(p.role)+' · Apparent age '+p.age+(p.ageless?' · Ageless':'')+' · '+p.date+' · '+plain(p.location),plain(c.bio),...(c.original?['[First portrait · '+p.debut+'](../'+c.original+'/README.md)']:[]),'## Scroll design',plain(p.design),'Project Chronicle II'].join('\n\n')+'\n';
 return ['# '+plain(p.name),'![Fictional press portrait](portrait.webp)','**Fictional participant · AI portrait**',plain(p.role)+' · '+p.age+' · '+p.date+' · '+plain(p.location),plain(c.bio),...(c.original?['[First portrait · '+p.debut+'](../'+c.original+'/README.md)']:[]),'## In the news',plain(p.event),'## Ambition',plain(p.goal),'Project Chronicle II · '+plain(p.interest)].join('\n\n')+'\n'
}
async function storePortrait(env,tier,book,data){
 const series=C.sittings(book,data.who);
 const person=series.find(x=>x.person.date===(data.date??series[0]?.person.date))?.person;
 requireOK(person&&data.key===sha(json(person))&&C.validStudy(data.bio)&&C.validStudy(data.look),'This card does not match the timeline.');
 const bytes=photoBytes(data.src),key=data.key,dir=portraitDir(tier,key);
 const token=await credentials(env);
 const c={person,bio:data.bio,look:data.look,image:'portrait.webp',credit:'Fictional portrait generated in Perchance',digest:sha(bytes)};
 if(person.format===2){
  const original=sha(json(series[0].person));
  const record=await content(token,portraitDir(tier,original)+'/card.json','main',true);
  const base=record&&JSON.parse(record);
  requireOK(base&&sha(json(base.person))===original&&base.look===c.look&&base.bio===c.bio&&base.digest!==c.digest,'Check the original portrait before saving this sitting.');
  c.original=original
 }
 const blob=await api('portrait-blob',path+'/git/blobs',token,'POST',{encoding:'base64',content:bytes.toString('base64')});
 for(let i=0;i<3;i++){
  const head=(await api('head',path+'/git/ref/heads/main',token)).object.sha;
  const existing=await readPortrait(token,tier,key,head);
  if(existing)return existing;
  const base_tree=(await api('portrait-base',path+'/git/commits/'+head,token)).tree.sha;
  const item=(file,props)=>({path:dir+'/'+file,mode:'100644',type:'blob',...props});
  const tree=[item('portrait.webp',{sha:blob.sha}),item('card.json',{content:json(c,null,2)+'\n'}),item('README.md',{content:albumBlurb(c)})];
  const created=await api('portrait-tree',path+'/git/trees',token,'POST',{base_tree,tree});
  const commit=(await api('portrait-commit',path+'/git/commits',token,'POST',{message:'Chronicle II · '+tier+' · fictional participant '+key.slice(0,10),tree:created.sha,parents:[head]})).sha;
  try{await api('portrait-advance',path+'/git/refs/heads/main',token,'PATCH',{sha:commit,force:false})}
  catch(e){if([409,422].includes(e.http))continue;throw e}
  const saved=await readPortrait(token,tier,key,commit);
  if(!saved||saved.src!==data.src)throw new Stage('portrait-verification');
  return saved
 }
 throw new Stage('portrait-busy')
}
