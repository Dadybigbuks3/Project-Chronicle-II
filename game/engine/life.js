// New work and personal ties are earned locally, never by reading a dossier.
const patrons={
 print:['b','Bind the sample book','A set of folded proofs is ready. The binding thread must survive a hard pull.','A label printed twice, once in the margin.','The last binding held. Will discuss the press at cost, but not Jakob’s family.'],
 workshop:['k','Sort the small fittings','Blued screws in one saucer. Brass pins in another. One of the screws has no slot.','A brass disc, stamped with a tiny K.','The fittings came back sorted. A personal reference is possible. The green clock still has its own terms.'],
 inn:['m','Help with the rooms','A crate of cut apples has to come up from the cellar. There is only one good handle.','A chalk tally for the kitchen.','Recognizes a reliable pair of hands. May suggest a room when one is free.'],
 market:['v','Unload a handcart','The cart leans into one wheel. A leaking sack leaves a white line from the curb to the scale.','A folded list of goods due at the junction.','Has worked with the stranger. Useful, but no credit on a first purchase.'],
 station:['t','Sort left luggage','A brown hatbox, two pencilled names. One matches a claim docket from last Thursday.','A carbon copy of a claim check.','Trusts the stranger with a small delivery. The address is still confidential.']
}
function earn(w,where,say,summary){
 const job=patrons[where];if(!job)return;
 const p=w.people['era-next-'+job[0]]||w.people[job[0]];if(!present(w).includes(p))return;
 const n=p.known.filter(m=>m.basis==='work').length+1;
 observe(w,p,summary,'work');say(job[2]);
 if(n===1){p.ties.push(job[4]);say('At the end of the shift you are handed a keepsake. '+job[3]);record(w,'Keepsake',summary,job[3],label(w,p))}
 if(n===2){
  p.intro=true;
  const s='Two shifts completed. I can vouch for the work. Signed, '+p.name+'.';
  record(w,'Reference','A written reference',s,p.name);observe(w,p,s,'signature');say('A signature fills the bottom of a narrow sheet. '+s);
 }
}
function goingsOn(w,news,from,to){
 const events=[
  [9*3600,'b','A paper supplier declined yesterday’s price. The next run will use half the paper.','price notice'],
  [13*3600,'e','The morning man has agreed to take the next late shift in exchange.','conversation at handover'],
  [15*3600,'k','Wolff has sent a boy for the repaired clock. Its fee is still outstanding.','collection'],
  [27*3600,'j','A second address in Munich came with a request for a stamped envelope.','letter'],
  [54*3600,'r','A colleague with no source offered a story about the prison. Seek independent verification.','newsroom conversation'],
  [84*3600,'v','Customers ask about the new money. No small notes have reached this stall.','market conversation']
 ];
 for(const [time,key,claim,basis] of events)if(from<time&&to>=time&&!(key==='v'&&w.div.money)){
   let p=w.people[key];observe(w,p,claim,basis,'',time);
   if(w.at===p.at&&to-time<86400&&w.met.includes(key))news.push(label(w,p)+' · '+claim)
 }
}
function personForEra(w){
 if(present(w).length||dateOf(w.t).getUTCFullYear()<1946)return;
 const site={market:'stallholder',inn:'hotel clerk',workshop:'repairer',print:'printer',press:'copy editor',station:'station attendant',post:'counter clerk',augsburg:'weaver',munich:'ticket clerk',river:'pedestrian',gate:'gate attendant',ministry:'secretary'}[w.at];
 if(!site)return;
 const era=Math.floor(dateOf(w.t).getUTCFullYear()/20),id='era-'+w.at+'-'+era;
 if(w.people[id])return;
 const a=Object.keys(places).indexOf(w.at)+era;
 const name=['Agnes','Johann','Henriette','Hubert','Matthias','Elsa','Josef','Anna'][a%8]+' '+['Seitz','Reiter','Schmid','Wirth','Baum','Mayer','Brock','Vogel','Held'][(a*5+era)%9];
 const focus=['Working to a deadline. Checks the time without announcing it.','Tries to avoid disturbing a sick relative. Precise about addresses.','Saving enough to move. Has no time for a stranger’s speculation.','Proud of local knowledge. Describes roads by landmarks.'][a%4];
 w.people[id]={id,name,at:w.at,role:'A '+site,age:25+a%26,since:w.t,until:20*(era+1)-1,voice:'Local '+site+'. '+focus+' Only knows the current locality, no memory of 1923.',known:[],ties:[],visits:0}
}
function inspectSite(w){
 const spot=place(w),detail=[spot[2]];
 if(w.at==='cell')detail.push('The cup holds '+w.cup+' mL. '+(w.door?'A little light comes through the open door.':'The bolt is on the far side.'));
 if(w.at==='inn'&&w.roomUntil>w.t)detail.push('You have a room here until '+when(w.roomUntil)+'.');
 if(w.at==='workshop'&&w.t>15*3600)detail.push('An empty rectangle in the dust marks the old place of the green clock.');
 if(w.arc&&w.t>=epochAt('1925-01-01')){detail.push(climate(w.arc,w.t));if(w.at==='market')detail.push('The current price index stands at '+prices(w)+'.')}
 else if(w.at==='market'&&w.t>=84*3600&&!w.div.money)detail.push('Two different chalk columns now occupy the board.');
 return detail.join(' ')
}
function pressure(w,p,input){
 if(!p||p.hidden)return '';
 const notes=[];
 if(p.id==='e'&&p.known.some(k=>k.basis==='heard'&&/metallic/.test(k.claim))&&!p.known.some(k=>/Water/.test(k.claim)))notes.push('You heard a sound. Its cause was out of sight.');
 if(p.id==='k'&&w.t>=15*3600)notes.push('The green clock is no longer for sale. The boy collected it.');
 if(p.id==='m'&&w.roomUntil>w.t)notes.push('A room is paid for until '+when(w.roomUntil)+'.');
 if(p.id==='h'&&w.div.fast)notes.push('Personal decision · '+w.div.fast.claim);
 if(p.id==='l'&&w.evidence.length)notes.push('The ledger holds '+w.evidence.length+' entries relating to this case.');
 if(p.id==='r'&&w.press.length)notes.push('Unverified letter from a reader · '+w.press.at(-1).claim);
 if(p.design)notes.push('Authored level '+p.level+' of 9999. Limits · '+p.harm+'. Never invent competing loyalties.');
 if(p.visits>1)notes.push('Previously in one another’s presence. Do not assume personal recognition without a reason.');
 if(w.div.money&&/price|money|pay|mark|rent/i.test(input))notes.push('Changed market conditions · '+w.div.money.claim);
 return notes.join(' ')
}
