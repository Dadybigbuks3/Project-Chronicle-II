// Decision dates are evaluated at local noon for play. File order settles ties.
// Rows: date | key | route | principal | prerequisites | record | alternative | reference
const epochAt=s=>(Date.parse(s+'T12:00:00Z')-EPOCH)/1000;
const LAST_DAY='1990-12-31',horizon=epochAt(LAST_DAY)+43199;
const figures=__ACTORS__.map(([key,id,name,year,born,died])=>({key,id,name,year,born,died}));
const roster=Object.fromEntries(figures.map(p=>[p.key,p]));
const districts={B:'Bavaria',G:'Germany',W:'Western Europe',E:'Eastern Europe',A:'Americas',P:'Asia & Africa',S:'Science & space'};
const routeDelay={B:1,G:2,W:3,E:4,A:5,P:6,S:3};
const chronology=__TIMELINE__.trim().split('\n').map(s=>{
 const [date,key,zone,lead,terms,original,alternative='',source='']=s.split('|');
 return {date,t:epochAt(date),key,zone,lead,terms:terms.split(' ').filter(Boolean),original,alternative,source}
});
const decision=Object.fromEntries(chronology.map(d=>[d.key,d]));
const us='https://history.state.gov/milestones/',museum='https://encyclopedia.ushmm.org/content/en/article/';
const refs={
 prison:sources[0][1],post:sources[2][1],cash:'https://www.bundesbank.de/en/tasks/topics/dates-of-the-german-monetary-policy-detailed-version--626908',
 war:museum+'world-war-ii-key-dates',shoah:museum+'the-holocaust-and-world-war-ii-key-dates',rose:museum+'white-rose',rise:museum+'the-nazi-rise-to-power',nazi:'https://encyclopedia.ushmm.org/content/en/timeline-group/holocaust/1933-1938',
 bund:'https://www.bundestag.de/en/parliament/history/parliamentarism/frg_parliamentarism',eu:'https://european-union.europa.eu/principles-countries-history/history-eu_en',
 space:'https://www.nasa.gov/specials/60counting/spaceflight.html',palestine:'https://www.un.org/unispal/en/history2',
 dawn:'https://www.nasa.gov/history/dawn-of-the-space-age/',un:'https://www.un.org/en/about-us/history-of-the-un/',
 europe:'https://germanhistorydocs.org/en/two-germanies-1961-1989/introduction'
};
for(const [k,path] of Object.entries({dawes:'1921-1936/dawes',mukden:'1921-1936/mukden-incident',pearl:'1937-1945/pearl-harbor',japan:'1945-1952/japan-reconstruction',nato:'1945-1952/nato',airlift:'1945-1952/berlin-airlift',china:'1945-1952/chinese-rev',korea:'1945-1952/korean-war',bandung:'1953-1960/bandung-conf',suez:'1953-1960/suez',oil:'1969-1976/oil-embargo',contain:'1945-1952/truman-doctrine',beijing:'1969-1976/rapprochement-china',afghan:'1977-1980/soviet-invasion-afghanistan',beijing89:'1989-1992/tiananmen-square',mandela:'1989-1992/apartheid',missiles:'1961-1968/cuban-missile-crisis',spring:'1961-1968/soviet-invasion-czechoslavkia'}))refs[k]=us+path;
function reference(d){
 if(!d||d.source==='fiction')return '';
 const y=d.date.slice(0,4);
 return refs[d.source]||refs[d.key]||({charter:refs.un,anticolonial:refs.un,sputnik:refs.dawn,withdraw:refs.missiles,ireland:'https://www.president.ie/en/the-president/mary-robinson'})[d.key]||'https://www.'+(+y<=1945?'dhm':'hdg')+'.de/lemo/jahreschronik/'+y
}
const fields={welfare:'Food & employment',liberty:'Civil rights & reporting',diplomacy:'Mediation & trade',research:'Research & energy',control:'Central authority',friction:'International rivalry'};
const initiatives={
 welfare:['Mutual aid','Organize supplies, lodging and work for families.','market inn station augsburg workshop'],
 liberty:['Independent press','Get a verified account into more than one pair of hands.','print press post munich office'],
 diplomacy:['Negotiating table','Bring competing interests into talks.','ministry gate post munich inn'],
 research:['Open laboratory','Share a demonstration or underwrite civilian research.','workshop infirmary augsburg print'],
 control:['Central commission','Transfer power from local bodies to a central office.','office ministry gate'],
 friction:['Break off talks','Press institutions to withdraw from cooperation.','ministry press munich']
};
const special={
 presidency:'Hindenburg remains in office',summit:'The two leaders can still meet',channel:'Kennedy remains in contact',negotiators:'Both German negotiators remain in office',inCustody:'Landsberg retains custody',refusal:'The prisoner refuses food',issue:'Currency issue goes ahead',paperFree:'The existing press ban expires',credit:'Foreign lending is available',available:'Hitler can organize nationally',speculation:'Speculative credit is unchecked',strain:'The jobs crisis splits the coalition',polar:'Extremists dominate the opposition',fragile:'Banks lack emergency reserves',expansion:'Japan’s army has latitude to expand',invite:'Presidential advisers back the appointment',captured:'Parliament cannot block executive rule',appease:'Mediation excludes Prague',mobilize:'Berlin chooses invasion',oilConflict:'Pacific oil talks fail',defeat:'A major front breaks German resistance',international:'Wartime allies back a world organization',bomb:'The US nuclear program is ready',rivalry:'The major powers form hostile camps',independence:'Britain transfers power',divide:'Occupation hardens into division',spaceRace:'Rival launch programs compete',sealed:'The SED orders the border closed',ambition:'Washington funds a lunar landing',oilDepend:'Fuel import dependence is high',opening:'Soviet reformers can win the succession',reactors:'The Soviet reactor program follows its original course',liberal:'Moscow tolerates political change',protest:'Civil opposition can mobilize',transition:'A political opening permits elections',freePress:'Independent publishers can organize'
};
function blankArc(){return {i:0,nextCouncil:epochAt('1924-01-05'),flags:{},entries:[],scores:Object.fromEntries(Object.keys(fields).map(k=>[k,0])),net:{},people:{},out:{},facts:{},jobs:[],bonds:{},monthly:{},policies:{},town:{},acted:{},exposure:0}}
const score=(x,k)=>x.scores[k]+(x.net[k]||0);
function shift(x,key,v){x.scores[key]=Math.max(0,Math.min(18,x.scores[key]+v))}
const activeWar=x=>x.flags.war&&!x.flags.surrender&&!x.flags.reckoning;
const regime=x=>x.flags.dictatorship&&!x.flags.surrender&&!x.flags.reckoning&&!x.flags.settlement;
const divided=x=>x.flags.gdr&&!x.flags.unity;
function government(x){
 const f=x.flags;
 if(f.unity)return 'Reunified Federal Republic';
 if(divided(x))return 'Federal Republic and GDR';
 if(f.neutral)return 'Interzonal council';
 if(f.frg)return 'Federal Republic';
 if(f.zones)return 'Four occupation zones';
 if(f.eastOnly)return 'Soviet administration';
 if(f.surrender)return 'Military government';
 if(f.federation)return 'Federation of the Länder';
 if(f.settlement)return 'Regional convention';
 if(f.reckoning)return 'Armistice government';
 if(regime(x))return x.out.hitler||x.flags.bunker?'Authoritarian succession council':'Nazi dictatorship';
 if(f.conference)return 'Parliamentary compact';
 if(f.chancellor)return 'Presidential cabinet under pressure';
 return f.cabinet?'Presidential government':'Weimar Republic'
}
function conditions(x,w){
 const f=x.flags,c=score(x,'control'),p=score(x,'liberty')-c,r=score(x,'welfare'),s=score(x,'research'),m=score(x,'diplomacy')-score(x,'friction');
 return {
  presidency:!x.out.hindenburg,summit:!x.out.gorbachev,channel:!x.out.kennedy,negotiators:!x.out.kohl&&!x.out.maiziere,
  inCustody:!w.div.custody,refusal:!w.div.fast,issue:!w.div.money,paperFree:!w.div.press,credit:f.renten||r>=5,
  available:f.release||(!w.people.h.absent&&!!w.div.custody&&w.people.h.at!=='cell'),
  speculation:r+s<22, strain:f.crash&&r<8, polar:p+r<10,fragile:r<10,expansion:m<12,
  invite:p<7&&r<9,captured:p<9,appease:m<8,mobilize:m<10&&!x.out.hitler,
  oilConflict:m+s<16,defeat:f.east||f.normandy,international:f.war||f.pacific||m>=5,bomb:f.usWar||s>=8,
  rivalry:m<9&&(f.zones||f.pacEnd||score(x,'friction')>=7),independence:c<12||p>=4,
  divide:m<10,spaceRace:f.contain||s>=6, sealed:m+p<11,ambition:s>=4||f.contain,oilDepend:s<9,
  opening:c<9||p>=4,reactors:s<12,liberal:(f.glasnost&&!x.out.gorbachev)||p+m>=12,protest:p>-6,transition:f.fall||f.roundTable,freePress:p>=3
 }
}
const birthYear=t=>dateOf(t).getUTCFullYear();
const knownEnd={hitler:'bunker',stresemann:'minister',scholl:'rose',kennedy:'dallas',king:'memphis',mao:'maoEnd',indira:'rajiv',stalin:'thaw'};
function lifetime(x,p,t){
 if(!p||x.out[p.key])return false;
 const y=birthYear(t),end=knownEnd[p.key],effect=end&&x.flags[end];
 if(effect)return false;
 if(y<p.born+18||y>p.born+98)return false;
 // In a branch with a prevented violent death, survival is possible past the baseline date.
 return !p.died||y<=p.died||(['hitler','scholl','kennedy','king','indira'].includes(p.key)&&x.flags[end]===false)
}
const registered=(w,k)=>Object.values(w.people).find(p=>!p.design&&p.name===roster[k]?.name);
const office=(x,k)=>x.people[k]||(x.people[k]={last:'',attitude:0,record:[]});
function addRow(x,t,zone,line,kind,person='',detail='',lag=1){
 x.entries.push({t,zone,line,kind,person,detail,due:t+lag*DAY})
}
function season(x,y){
 const f=x.flags;
 if(activeWar(x))return 'War economy';
 if(regime(x))return 'Political repression';
 if(f.surrender&&y<=1949)return 'Reconstruction';
 if(f.crash&&y<1936)return 'Depression';
 if(f.oil&&y<1977)return 'Oil shock';
 if(divided(x))return f.fall?'Open crossings':f.wall?'Closed crossings':'Two German states';
 if(f.unity)return 'Union';
 if(f.federation)return 'Regional autonomy';
 return y<1925?'Currency transition':y<1929?'Credit expansion':'Civilian trade'
}
function prices(w){
 const x=w.arc;if(!x||w.t<epochAt('1925-01-01'))return 100;
 const y=birthYear(w.t),f=x.flags;
 const crisis=activeWar(x)?95:f.surrender&&y<=1949?55:f.crash&&y<=1935?27:f.oil&&y<1977?45:0;
 return Math.max(65,100+crisis+(regime(x)?9:0)+(x.policies.ration||0)-Math.min(26,score(x,'welfare')*2)-(f.electrical?9:0)-(f.workers?5:0))
}
function climate(x,t){
 const f=x.flags;
 if(activeWar(x))return 'Coal is rationed. Passenger trains give way to military traffic.';
 if(regime(x))return 'Public speech is policed. Printing a dissenting account can endanger the people named in it.';
 if(f.surrender&&birthYear(t)<=1949)return 'Housing offices are matching displaced families with spare rooms.';
 if(f.crash&&birthYear(t)<1936)return 'A queue for work runs along the station wall.';
 if(f.oil&&birthYear(t)<1977)return 'Deliveries have been combined to save fuel.';
 if(f.unity)return 'The first forms with a common postal heading have arrived.';
 if(divided(x)&&f.wall&&!f.fall)return 'Mail across the German border is slow. A visit requires papers.';
 if(f.electrical)return 'The municipal electricity exchange has cut workshop overheads.';
 if(f.conference)return 'The municipal boards publish each new relief appropriation.';
 if(score(x,'welfare')>=4)return 'A local distribution society is taking orders for the next delivery.';
 return ''
}
function failReason(x,d,c,w){
 let missing=[];
 if(d.lead&&!(x.withdrawn?.hitler&&['fast','trial','sentence','release'].includes(d.key))&&!lifetime(x,roster[d.lead],d.t))missing.push('out:'+d.lead);
 for(let req of d.terms){
  const invert=req[0]==='!',key=invert?req.slice(1):req;
  const value=Object.hasOwn(x.facts,key)?x.facts[key].value:(Object.hasOwn(c,key)?c[key]:x.flags[key]);
  if(Boolean(value)===invert)missing.push(req)
 }
 return missing
}
function wording(m){
 if(m.startsWith('out:'))return roster[m.slice(4)].name+' is unavailable';
 if(m[0]==='!')return 'A competing development took place';
 return special[m]||decision[m]?.original||m
}
function outcome(w,x,d){
 let c=conditions(x,w),miss=failReason(x,d,c,w),ok=!miss.length,fiction=d.source==='fiction';
 x.flags[d.key]=ok;
 if(fiction&&!ok)return;
 const status=fiction?'New course':ok?'Held':miss.some(k=>['credit','issue','opening','freePress','transition'].includes(k))?'Deferred':miss.some(k=>decision[k])?'Lost cause':'Changed';
 let lag=routeDelay[d.zone]+(regime(x)&&d.zone!=='G'?2:0);
 if(d.key==='wannsee')lag=365*6; // Internal meeting, absent from contemporary local reporting.
 const row={t:d.t,key:d.key,kind:status,zone:d.zone,miss,due:d.t+lag*DAY};
 x.entries.push(row);
 if(d.lead&&lifetime(x,roster[d.lead],d.t)||d.lead&&knownEnd[d.lead]===d.key&&ok){
  let s=office(x,d.lead);s.last=d.key;s.record.push(d.key);
  const p=registered(w,d.lead);
  if(p&&p.since!==undefined&&p.since<=d.t)observe(w,p,ok?d.original:d.alternative,'personal experience','',d.t)
 }
 const f=x.flags;
 if(d.key==='party'&&!ok&&w.people.h.at==='cell'&&!w.people.h.absent&&!w.div.custody){w.people.h.at='further-custody'}
 if(ok&&d.key==='release'&&w.people.h.at==='cell')w.people.h.at='munich';
 if(d.key==='party'&&!x.withdrawn?.hitler&&w.people.h.at==='munich')w.people.h.at='political-circuit';
 if(d.key==='chancellor'&&ok&&!w.people.h.absent)w.people.h.at='berlin-office';
 if(ok&&d.key==='bunker')w.people.h.absent=true;
 if(d.key==='june')x.policies.ration=ok?5:0;
 if(d.key==='unity'&&ok)x.policies.ration=0;
 if(d.key==='dictatorship'&&ok){x.policies.censor=true;x.policies.ration=8}
 if((d.key==='surrender'||d.key==='reckoning')&&ok){x.policies.censor=false;x.policies.ration=0}
 if(ok&&['conference','pressAct','rights','civilRights','charter77','leipzig'].includes(d.key))x.net.liberty=Math.min(2,(x.net.liberty||0)+1);
 if(ok&&['decree','purge','laws','martial'].includes(d.key))x.net.control=Math.min(2,(x.net.control||0)+1);
 if(ok&&['locarno','basic','helsinki','inf'].includes(d.key))x.net.diplomacy=Math.min(2,(x.net.diplomacy||0)+1);
 if(ok&&['surge','east','afghan'].includes(d.key))x.net.friction=Math.min(2,(x.net.friction||0)+1);
 if(ok&&d.key==='laws'){
  let j=w.people.j;
  if(x.town.shelter||score(x,'liberty')>=6){j.at='press';j.duty='Maintains a protected address through a printers’ network. He decides who can learn it.'}
  else{j.at='print';j.duty='Pursuing permission to leave. Do not discuss names with strangers.'}
 }
}

// Half-yearly decisions are fictional. Local initiatives can outlast their founders.
const circles={
 welfare:'Relief trustees',liberty:'Editors’ association',diplomacy:'Chambers of trade',
 research:'Technical college',control:'Interior office',friction:'Border commission'
};
const affinity={
 liberty:'zetkin kollwitz mann eleanor parks scholl sendler king mandela havel walesa robinson schindler baker',
 control:'hitler drexler hindenburg hess stalin himmler goebbels goring ulbricht mao mussolini kahr',
 research:'einstein curie meitner armstrong gagarin tereshkova earhart lindbergh',
 welfare:'ebert fdr nehru nkrumah brandt schmidt schacht lumumba',
 diplomacy:'stresemann chamberlain gandhi adenauer carter gorbachev johnPaul bush kohl maiziere',
 friction:'ludendorff shek churchill castro reagan'
};
const leaning=k=>Object.keys(affinity).find(a=>affinity[a].split(' ').includes(k))||'diplomacy';
const opponents={liberty:'control',control:'liberty',diplomacy:'friction',friction:'diplomacy'};
const candidates=[
 ['1924-01-05','stresemann','diplomacy'],['1924-07-05','schacht','welfare'],['1927-07-05','einstein','research'],
 ['1930-07-05','zetkin','liberty'],['1932-07-05','hindenburg','control'],['1934-07-05','mann','liberty'],
 ['1936-01-05','goebbels','control'],['1938-07-05','chamberlain','diplomacy'],['1940-07-05','churchill','friction'],
 ['1942-07-05','scholl','liberty'],['1943-01-05','sendler','liberty'],['1946-07-05','eleanor','liberty'],
 ['1948-01-05','adenauer','diplomacy'],['1953-01-05','ulbricht','control'],['1956-07-05','parks','liberty'],
 ['1960-07-05','brandt','diplomacy'],['1964-01-05','king','liberty'],['1967-01-05','indira','welfare'],
 ['1971-07-05','brandt','diplomacy'],['1974-07-05','schmidt','welfare'],['1979-07-05','carter','diplomacy'],
 ['1980-07-05','walesa','liberty'],['1983-01-05','kohl','diplomacy'],['1985-07-05','gorbachev','diplomacy'],
 ['1987-07-05','reagan','friction'],['1989-07-05','havel','liberty'],['1990-07-05','maiziere','diplomacy']
];
const chair=Object.fromEntries(candidates.map(([t,k,a])=>[epochAt(t),[k,a]]));
const response={
 welfare:['opens a repair depot in empty shop premises','buys food stocks for families losing their wages','turns an empty school into emergency lodging','links the relief kitchens by a common purchasing agreement'],
 liberty:['prints a ledger of contested expenses','keeps duplicate witness statements outside the district','arranges safe addresses for threatened families','starts a cross-border reporting exchange'],
 research:['opens a mechanics class after the evening shift','shares low-cost tools with small workshops','diverts the laboratory to medical supplies','pools licenses for civilian power equipment'],
 diplomacy:['sets up a desk to settle freight disputes','asks creditors to accept longer terms','opens a neutral channel for lists of missing people','convenes a joint board to keep passenger routes open'],
 control:['demands a central register of associations','makes relief depend on an official stamp','requires advance approval for printed matter','challenges the autonomy of the municipal boards'],
 friction:['calls for an inquiry into foreign suppliers','asks banks to retain capital at home','objects to shared control of transport','demands tighter inspection of cross-border cargo']
};
function localCouncil(w,x,t){
 const y=birthYear(t),f=x.flags,jan=dateOf(t).getUTCMonth()===0;
 const need=activeWar(x)||regime(x)?2:(f.crash&&y<1936||f.oil&&y<1977||f.surrender&&y<1950)?1:0;
 const base=need===2?['control','liberty','welfare','research','diplomacy']:need?['welfare','liberty','control','diplomacy']:['research','welfare','liberty','diplomacy','control','friction'];
 const n=(y-1924)*2+Number(!jan);
 const nominated=chair[t];
 let [k,a]=nominated||['',base[n%base.length]];
 if(k&&(!lifetime(x,roster[k],t)||(k==='goebbels'&&!regime(x))||(k==='ulbricht'&&!f.gdr)||(k==='maiziere'&&!f.vote)))k='';
 const prominent=Object.keys(fields).sort((u,v)=>x.scores[v]-x.scores[u])[0];
 if(!k&&x.scores[prominent]>=4&&n%3===0)a=n%2===0?prominent:(opponents[prominent]||a);
 const ally=k&&x.bonds[k],rival=opponents[a],strength=score(x,a)-(rival?score(x,rival):0);
 const push=ally?.support||0,blocked=strength+push<=-5;
 const mode=strength+push>=5?3:need;
 let line=blocked?'withdraws a proposal after the local committees refuse to cooperate':response[a][mode];
 const mult=blocked?-1:1;
 x.net[a]=Math.max(-2,Math.min(2,(x.net[a]||0)+mult));
 if(push>=2&&!blocked)shift(x,a,1);
 if(!blocked&&x.scores[a]>=3&&x.scores[a]<7&&n%4===0)shift(x,a,1);
 // When a movement can rally allies, its decisions keep changing the balance without player turns.
 if(n%3===0&&x.scores[a]>=4&&!blocked&&rival&&x.scores[rival]>0)shift(x,rival,-1);
 if(!blocked&&mode===3&&a==='research')x.policies.transport=true;
 const name=k?roster[k].name:circles[a];
 if(k){const p=office(x,k);p.position=line;p.attitude+=mult;p.asOf=t}
 if(a==='welfare'&&!blocked)x.policies.ration=Math.max(-6,(x.policies.ration||0)-2);
 if(a==='control'&&!blocked)x.policies.ration=Math.min(12,(x.policies.ration||0)+2);
 if(a==='research'&&!blocked)x.town.tools=true;
 if(a==='liberty'&&!blocked&&mode===2&&score(x,'liberty')>=4)x.town.shelter=true;
 if(a==='diplomacy')x.policies.transport=!blocked&&mode===3;
 const why=blocked?'A stronger rival coalition intervened.':push?'Prior correspondence furnished support.':mode===3?'An established network supplied partners.':need===2?'Repression or war changed the priorities.':need?'Shortages redirected available resources.':'The sponsor pursued an existing interest.';
 addRow(x,t,k?'W':'B',name+' '+line+'.','Initiative',k,why,k?4:1);
 // Townspeople have their own reasons to act. They learn only their part of a specific undertaking.
 const localId={liberty:'b',welfare:'m',diplomacy:'t',research:'k',control:'l',friction:'v'}[a],p=w.people[localId];
 if(p&&p.age+y-1923<76&&!p.absent){
  const task=blocked?'Has seen a committee turn down a request for help.':'Asked to assist when '+name+' '+line+'.';
  observe(w,p,task,'local work','',t);p.duty=task
 }
 if(y===1933&&jan===false&&regime(x)){
   const j=w.people.j;
   observe(w,j,'A cousin offers a room outside Germany. Proof of employment could help.','private letter','',t);
   j.duty='Wants to secure the papers to leave. Still needs to settle the workshop accounts.'
 }
 if(y===1938&&!jan&&f.laws){
  const j=w.people.j,safe=x.town.shelter||score(x,'liberty')>=5||j.ties.length>1;
  j.at=safe?'outside-region':'post';j.duty=safe?'Left for a protected address.':'Pursuing papers in person. Distrusts anyone asking for the address.';
  if(safe&&w.met.includes('j'))record(w,'Postcard','An unfamiliar postmark','The type arrived intact. Please look after the blue case.','J. · fictional correspondence',t);
  if(!safe&&w.met.includes('j'))record(w,'Letter','A request for papers','Would you send proof of my work? Do not put the family address on it.','J. · fictional correspondence',t)
 }
 if(y===1939&&jan&&f.laws&&w.people.j.at==='post'){
  w.people.j.at='outside-region';if(w.people.j.ties.length||x.town.shelter)w.people.j.duty='A reference secured a route out.';else w.people.j.duty='Contact lost. Fate unknown.'
 }
 if(y===1945&&jan===false&&f.surrender)w.people.r.duty='Seeking confirmation from survivors before publishing names.';
 if(y>=1946)personnel(w,x,y);
 x.nextCouncil=epochAt(jan?y+'-07-05':(y+1)+'-01-05')
}
function personnel(w,x,y){
 for(const key of ['v','m','k','b','l','e','t','n','g','r','f','j']){
  const p=w.people[key];if(p.age+y-1923<73||p.retired)continue;
  p.retired=true;
  if(p.at==='outside-region')continue;
  p.at='retired';
  const site=cast[key][1],fname=['Luise','Max','Elise','Karl','Anne','Viktor','Ruth','Hans'][y%8],id='era-next-'+key;
  const memory=p.known.filter(a=>a.basis==='work'||a.basis==='signature').length;
  const notes=memory?'An earlier work ledger has a reference to a former helper. A name or receipt might establish a connection.':'No inherited personal memories.';
  w.people[id]={id,name:fname+' '+p.name.split(' ').at(-1),role:p.role,at:site,age:27,since:epochAt(y+'-01-05'),visits:0,until:y+37,known:[],ties:[],voice:'Next generation in a local trade. Wants to build an independent reputation. '+notes};
  if(memory)observe(w,w.people[id],'An older ledger refers to work at this address.','inherited ledger','',epochAt(y+'-01-05'))
 }
}
function settle(w,x,j,t){
 const a=j.field,k=j.actor,person=roster[k],respondent=person?person.name:circles[a],enemy=opponents[a];
 let v=j.weight,situation='Local partners join the effort.';
 if(k&&!lifetime(x,person,t)){
   v=0;situation='The correspondence is returned without reaching the intended recipient.'
 }else if(k){
   const p=office(x,k),sympathy=leaning(k),trust=x.bonds[k]?.support||0;
   const willing=(sympathy===a?2:opponents[sympathy]===a?-3:0)+trust+j.weight+(score(x,a)>=5?1:0);
   if(willing<=0){v=0;shift(x,sympathy,1);situation='The recipient opposes the petition and strengthens a rival effort.'}
   else if(willing<3){v=1;situation='The recipient asks for evidence and circulates a limited inquiry.'}
   else{v=Math.min(4,j.weight+1);situation='The recipient takes up the case and gives it a wider audience.'}
   x.bonds[k]={support:Math.max(-2,Math.min(3,trust+(willing>0?1:-1))),last:j.detail.slice(0,240),t};
   p.position=situation;p.asOf=t;
   const nearby=registered(w,k);if(nearby)observe(w,nearby,j.detail,'addressed correspondence','',t)
 }else if(enemy&&score(x,enemy)>score(x,a)+3){v=Math.max(1,v-1);situation='Resistance from '+circles[enemy].toLowerCase()+' limits the reach of the effort.'}
 if(v)shift(x,a,v);
 if(v&&a==='liberty'&&score(x,a)>=4)x.town.shelter=true;
 if(j.private){
  record(w,'Reply',respondent+' · '+initiatives[a][0],situation+'\n\nRegarding “'+j.detail+'”','Fictional reply · '+respondent,t);
 }else addRow(x,t,'B',respondent+' · '+situation+' '+initiatives[a][0]+' gains support.','Local',k,'A public effort reached the district.',1);
 j.done=true
}
function printLine(e){
 const d=decision[e.key];if(!d)return e.line;
 return e.miss.length?d.alternative:d.original
}
function publicEvents(w,t=w.t,where=w.at){
 const a=w.arc;if(!a)return [];
 const delay=(['cell','infirmary'].includes(where)?5:['press','ministry'].includes(where)?-1:0)*DAY;
 return a.entries.filter(e=>e.t<=t&&e.due+delay<=t&&e.kind!=='Intervention'&&e.kind!=='Lost cause'&&(!e.miss?.length||e.miss.every(k=>!decision[k]))&&!(e.key==='wannsee'&&t<epochAt('1947-12-31')))
}
function knowWorld(w,lead,topic){
 if(!w.arc||!lead||lead.hidden)return '';
 const pool=publicEvents(w,w.t,lead.at);
 const tokens=topic.toLowerCase().match(/[\p{L}]{5,}/gu)||[];
 const relevant=pool.slice().reverse().find(e=>tokens.some(a=>printLine(e).toLowerCase().includes(a)));
 const news=[...new Set([relevant,...pool.slice(-2)])].filter(Boolean);
 const key=figures.find(q=>q.name===lead.name)?.key,s=key&&w.arc.people[key],contact=w.arc.bonds[key];
 let facts=news.map(e=>day(e.t)+' · '+printLine(e)).join(' ');
 if(s?.position)facts+=' Personal course · '+s.position;
 if(contact?.last)facts+=' Private correspondence received · '+contact.last;
 if(w.t>=epochAt('1925-01-01'))facts+=' Civic setting · '+government(w.arc)+'. '+climate(w.arc,w.t);
 const context=pool.filter(e=>e.kind==='New course'||e.kind==='Changed').slice(-2);
 const invented=pool.filter(e=>e.kind==='Emergent'&&!news.includes(e)).slice(-1);
 if(invented.length)facts+=' Local developments · '+printLine(invented[0]);
 if(context.length)facts+=' Lasting changes · '+context.map(printLine).join(' ');
 return facts?'This altered timeline supersedes later textbook history. Public reports may be mistaken. No foreknowledge. '+facts:''
}
function tickArc(w,end){
 const x=w.arc,until=Math.min(end,horizon);
 if(!x||until<0)return;
 for(;;){
  const d=chronology[x.i],job=x.jobs.filter(j=>!j.done).sort((a,b)=>a.due-b.due)[0];
  const path=pendingPath(x),t=Math.min(d?.t??Infinity,x.nextCouncil,job?.due??Infinity,path?.due??Infinity);
  if(t>until)break;
  if(job?.due===t){settle(w,x,job,t);continue}
  if(path?.due===t){pathDecision(w,x,path,t);continue}
  if(d?.t===t){x.i++;outcome(w,x,d);continue}
  localCouncil(w,x,t)
 }
 x.jobs=x.jobs.filter(j=>!j.done)
}
function prepareWorld(w){
 if(!w.arc){w.arc=blankArc();if(w.div.custody&&w.people.h.absent)w.arc.out.hitler=true;tickArc(w,w.t)}
 return w.arc
}
function passive(w,a,living=false){
 const x=w.arc;if(!x||w.t>horizon)return;
 const tag=day(w.t).slice(0,7),publicSite=!['cell','hall','infirmary','yard','office'].includes(w.at);
 function effect(key,field,v,msg){
  if(x.monthly[key]===tag)return;
  x.monthly[key]=tag;shift(x,field,v);
  addRow(x,w.t,'B',msg,'Local','','Word spreads through witnesses.',2)
 }
 if(a.kind==='work'&&publicSite&&['market','workshop','print','inn','station'].includes(w.at)){
   x.acted.work=(x.acted.work||0)+1;
   if(x.acted.work%3===0)effect('work','welfare',1,'Repeat work supports the formation of a local hiring circle.')
 }
 if(a.kind==='divergence'&&a.mode==='custody'&&a.absent)x.out.hitler=true;
 if(a.kind==='change'&&a.who==='j')x.town.shelter=true;
 if(a.kind==='change'){
  const person=w.people[a.who],q=figures.find(f=>!person.design&&f.name===person.name);
  if(q&&x.monthly['bond-'+q.key]!==tag){
   const b=x.bonds[q.key]||{support:0,last:''};
   x.bonds[q.key]={...b,support:Math.min(3,b.support+1),t:w.t};x.monthly['bond-'+q.key]=tag
  }
 }
 if(a.kind==='show'&&['b','r','l'].includes(a.who)&&w.papers.find(p=>p.id===a.obj)?.kind==='Reference')effect('record','liberty',1,'A signed employment reference circulates among local advocates.');
 if(publicSite&&present(w).some(p=>!living||!p.design&&!p.follows)&&['create','clone','source'].includes(a.kind)){
  const o=a.kind==='source'?w.objects.find(o=>o.id===a.obj):w.objects.at(-1);
  if(!o||o.concealed||o.announced||a.kind==='source'&&a.mode!=='show')return;
  if(o.rate>=10||o.qty>=10000){
   o.announced=true;x.exposure++;
   const supply=/water|bread|food|grain|coal|cloth|ice/i.test(o.mat);
   effect('supply',supply?'welfare':'research',2,supply?'A demonstration of unusual supplies brings the relief trustees to the market.':'A technical demonstration draws mechanics from neighboring towns.');
   if(x.exposure===3){shift(x,'control',2);addRow(x,w.t,'B','Officials open a register of unexplained public demonstrations.','Response','','Repeated witness statements drew official interest.',3)}
  }
 }
}
function regionSummary(w){
 const x=w.arc||blankArc();return government(x)+' · '+season(x,birthYear(w.t))
}

