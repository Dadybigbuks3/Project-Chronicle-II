// The reader's reference collection is separate from personal knowledge and world state.
const cards=__CARDS__;
const rawBank='https://raw.githubusercontent.com/Dadybigbuks3/Project-Chronicle-II/f5adf286b8765b70e7c253c811e707c2be674594/portraits/images/';
const cardURL=x=>rawBank+x.id+'.webp';
const fold=s=>(' '+s+' ').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/ł/g,'l').replace(/ß/g,'ss').replace(/[^\p{L}0-9]+/gu,' ');
const yearAt=t=>Number(C.day(t).slice(0,4)),seenYear=()=>yearAt(w.t);
const byName=new Map(cards.map(x=>[fold(x.name),x]));
const nameKey=x=>fold(x.name).trim().split(' ').at(-1);
const surname=new Map(cards.map(x=>[x.id,cards.filter(y=>nameKey(y)===nameKey(x)).length===1&&nameKey(x).length>=5?fold(nameKey(x)):null]));
const findCard=name=>byName.get(fold(name));
const lookup=id=>cards.find(x=>x.id===id);
const keyFor=x=>'reference-'+x.id;
function originalNames(s,t){
 const str=fold(s);
 return Object.values(w.people).filter(p=>(p.original||p.design)&&(p.since??(typeof album!=='undefined'&&album?.rows.get(p.id)?.t)??Infinity)<=t&&str.includes(fold(p.name)))
}
function hits(s,t){
 let str=fold(s);const date=yearAt(t);
 for(const p of originalNames(s,t))str=str.replaceAll(fold(p.name),' ');
 return cards.filter(x=>x.year<=date&&(str.includes(fold(x.name))||surname.get(x.id)&&str.includes(surname.get(x.id)))&&!Object.values(w.people).some(p=>p.hidden&&p.name===x.name)).slice(0,4)
}
function references(s,t,paper=null){
 const at=p=>paper&&['Newspaper','Special edition'].includes(paper.kind)?C.printDate(w,paper,p.id):t;
 const found=hits(s,t),locals=originalNames(s,t).filter(p=>!p.hidden).slice(0,4);
 if(!found.length&&!locals.length)return '';
 return '<div class="refs">'+locals.map(p=>'<button data-do="datedCard" data-v="'+esc(p.id+'|'+at(p))+'">'+face(p.id,p.name,at(p))+esc(p.name)+'</button>').join('')+found.map(x=>'<button data-do="bio" data-v="'+x.id+'">'+face(keyFor(x),x.name)+esc(x.name)+'</button>').join('')+'</div>'
}
const outlink=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(label)+'</a>';
function bank(){
 pop('Portrait register',muted('Reader’s reference · 1923–1990. A card dates a role. Its photograph may show another year. This index does not change what anyone knows.')+
 field('query','Search by name, year or role')+row(ck('future','Include later years',false))+'<div id="register"></div>');
 function filter(){
  const q=fold(val('query')).trim();
  const set=cards.filter(x=>(yes('future')||x.year<=seenYear())&&fold(x.name+' '+x.year+' '+x.role).includes(q));
  $('register').innerHTML=muted(set.length+' of '+cards.length+' cards')+set.map(x=>'<div class="route">'+face(keyFor(x),x.name)+'<div style="flex:1"><b>'+esc(x.name)+'</b>'+muted(x.year+' · '+x.role)+'</div>'+btn('bio','Card',x.id)+'</div>').join('')
 }
 inner.oninput=filter;filter()
}
function bio(id){
 const x=lookup(id),key=keyFor(x),pic=pictures[key],met=Object.values(w.people).find(p=>p.name===x.name);
 const can=!met&&C.contactable(eraWorld(),C.figures.find(p=>p.id===id));
 pop(x.name,'<div class="caps">Historical reference · '+x.year+'</div>'+
 (pic||x.photo?'<img class="study" alt="'+esc(x.name)+'" src="'+esc(pic||cardURL(x))+'">':'')+
 (pic?muted('AI reconstruction · generated for this timeline.'):muted('Archive portrait · reference only. The sitter’s age may differ from the scene.'))+
 eraProfile(id)+plain('Historical reference · '+x.role+'.')+row(outlink(x.bio,'Biography')+outlink(x.source,'Image source')+(x.url?outlink(x.url,x.license):esc(x.license)))+muted((x.credit||'See Commons file record')+' · resized to WebP')+
 (met&&w.met.includes(met.id)&&!met.hidden?row(btn('profile','Open contact',met.id)):'')+
 (can?section('Record an introduction',muted('Use only after a meeting has been established. You will review it before it becomes part of this timeline.')+area('meeting','Where and how did you meet?', '',2,320)+btn('introduce','Review meeting',x.id)):'')+
 section('Alternative likeness',muted('If a photo is unavailable or the age is wrong, ask Perchance for a reconstruction. Only the name, role and year are sent. It stays on this device.')+row(btn('reconstruct','Generate likeness',x.id)+(pic?btn('resetpic','Use photograph',x.id):'')))+
 row(btn('bank','Portrait register')+btn('people','People')))
}
async function likeness(id,reference){
 const p=reference?lookup(id):w.people[id];if(!p||p.hidden)throw Error('No known sitter.');
 if(typeof generateImage==='undefined')throw Error('Portrait generation is available on Perchance.');
 const key=reference?keyFor(p):p.id,year=reference?Math.max(p.year,Math.min(seenYear(),p.died||1990)):seenYear();
 const age=reference?year-p.born:p.age||35;
 if(age<18)throw Error('Use an adult reference.');
 const opts={prompt:['Historically accurate, realistic photographic portrait',p.name,'circa '+year,'adult age '+age,p.role,'one person, neutral expression, historically accurate clothing and hair, natural proportions, head and shoulders, subtle window light, documentary press photograph, true skin texture, no text, neutral background',year<1960?'archival black and white silver gelatin print':'natural period film color'].join(', '),negativePrompt:'cartoon, anime, fantasy, glamor, propaganda poster, illustration, nudity, child, collage, distorted face, lettering, watermark',seed:[...p.name].reduce((v,c)=>(v*31+c.charCodeAt(0))%100000000,year),resolution:'512x512',guidanceScale:7};
 const slot=g.id,cache=pictures;flash('Developing a reconstruction…');
 const result=await Promise.race([generateImage(opts),new Promise((_,reject)=>setTimeout(()=>reject(Error('Portrait timed out. Your earlier picture is unchanged.')),120000))]);
 if(!/^data:image\/(jpeg|webp|png);base64,/.test(result?.dataUrl))throw Error('No picture returned. Try the archive or select a local file.');
 cache[key]=result.dataUrl;cache['made-'+key]=true;await put('meta','faces-'+slot,cache);
 if(slot===g.id){paint();if(dialog.open)(reference?bio:profile)(id)}
}
pc.addEventListener('error',e=>{if(e.target?.tagName==='IMG'){e.target.hidden=true;if(e.target.parentElement.classList.contains('face'))e.target.parentElement.textContent='◇';else if(e.target.classList.contains('study'))e.target.replaceWith(document.createTextNode('Photograph unavailable. See Alternative likeness.'))}},true)

