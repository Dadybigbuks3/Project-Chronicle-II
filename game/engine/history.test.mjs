import test from 'node:test'
import assert from 'node:assert/strict'
import C from './dist/engine.mjs'
const go=(g,a)=>C.enact(g,{a,id:'turn-'+g.log.length})
const jump=(g,at='1990')=>go(g,{kind:'wait',seconds:C.secondsTo(g.w,at)})
const run=(at='1990')=>jump(C.fresh(),at)
const remove=(g,subject)=>go(g,{kind:'mandate',actor:true,subject,detail:'An established withdrawal from public life',value:false})
const lobby=(g,field,actor='')=>go(g,{kind:'organize',field,actor,detail:'A private test phrase for the recipient.'})
const market=()=>{let g=go(C.fresh(),{kind:'door',open:true,reason:'Bolt displaced by created matter'});for(const to of ['hall','office','gate'])g=go(g,{kind:'travel',to});return go(go(g,{kind:'pass',access:true,reason:'Permission granted.'}),{kind:'travel',to:'market'})}
test('Every year has a dated decision, ordered and without dangling dependencies',()=>{
 const years=new Set(),seen=new Set();let t=0;
 for(const d of C.chronology){
  assert.ok(d.t>=t);t=d.t;years.add(d.date.slice(0,4));
  assert.ok(!seen.has(d.key));assert.ok(C.districts[d.zone]);
  if(d.lead)assert.ok(C.roster[d.lead],d.lead);
  for(const name of d.terms.map(s=>s.replace(/^!/,'')))assert.ok(seen.has(name)||C.special[name],d.key+' '+name);
  seen.add(d.key);
  if(d.source!=='fiction')assert.match(C.reference(d),/^https:/)
 }
 assert.equal(years.size,68);assert.equal(C.figures.length,72)
})
test('Independent world through December 1990, reproducible in one jump and in stages',()=>{
 const g=run(),x=g.w.arc;
 assert.equal(C.day(g.w.t),'1990-12-31');
 assert.equal(x.entries.filter(e=>e.miss?.length).length,0);
 for(const key of ['crash','laws','war','pacific','zones','wall','moon','oil','glasnost','fall','unity','federal'])assert.equal(x.flags[key],true,key);
 assert.equal(x.entries.filter(e=>e.kind==='Initiative').length,134);
 const split=['1924','1937','1941','1946','1962','1975','1989','1990'].reduce(jump,C.fresh());
 assert.deepEqual(x,split.w.arc);assert.deepEqual(C.validate(JSON.parse(JSON.stringify(g))),g)
})
test('Removing a principal prevents dependent events, independent events and fictional successor institutions continue',()=>{
 const g=jump(remove(C.fresh(),'hitler')),f=g.w.arc.flags;
 for(const k of ['party','chancellor','dictatorship','war','zones','wall','unity'])assert.equal(f[k],false,k);
 for(const k of ['crash','conference','federation','pacific','councils','electrical'])assert.equal(f[k],true,k);
 assert.equal(C.publicEvents(g.w).some(e=>e.key==='surrender'),false);
 assert.equal(C.contactable(g.w,C.roster.hitler),false);
 assert.deepEqual(C.validate(g),g);
 const alt=jump(C.fork(g,0,'other','Historical control'));
 assert.ok(alt.w.arc.flags.war);assert.equal(g.w.arc.flags.war,false)
})
test('Earlier custody system changes the world too',()=>{
 const g=jump(go(C.fresh(),{kind:'divergence',mode:'custody',detail:'Removed from public life',absent:true}));
 assert.equal(g.w.arc.flags.trial,false);assert.equal(g.w.arc.flags.chancellor,false)
})
test('A late intervention cannot erase earlier history and can change the 1990 settlement',()=>{
 const g=jump(remove(run('1988'),'gorbachev'));
 assert.equal(g.w.arc.flags.inf,true);assert.equal(g.w.arc.flags.wall,true);
 assert.equal(g.w.arc.flags.fall,false);assert.equal(g.w.arc.flags.unity,false);
 assert.match(C.regionSummary(g.w),/GDR/);
 const other=jump(go(run('1960'),{kind:'mandate',actor:false,subject:'sealed',value:false,detail:'A new travel agreement'}));
 assert.equal(other.w.arc.flags.wall,false);assert.equal(other.w.arc.flags.borderVote,true);
 assert.equal(other.w.arc.flags.roundTable,true);assert.equal(other.w.arc.flags.unity,true)
})
test('Sustained mutual aid changes the unemployment crisis without issuing a ruling',()=>{
 let g=C.fresh();for(let i=1;i<=5;i++)g=jump(lobby(g,'welfare'),'1924-0'+i+'-28');
 g=jump(g,'1933');assert.ok(g.w.arc.flags.crash);assert.ok(!g.w.arc.flags.cabinet);assert.ok(!g.w.arc.flags.dictatorship);
 assert.ok(C.prices(g.w)<C.prices(run('1933').w))
})
test('Correspondents respond differently. Private exchanges stay with their recipient',()=>{
 const p=lobby(C.fresh(),'liberty','hitler');assert.equal(p.w.arc.jobs.length,1);
 assert.throws(()=>lobby(p,'liberty'));
 const rival=jump(p,'1924-01-31'),friend=jump(lobby(C.fresh(),'liberty','zetkin'),'1924-01-31');
 assert.ok(friend.w.arc.bonds.zetkin.support>0);assert.ok(rival.w.arc.bonds.hitler.support<0);
 assert.match(friend.w.papers.at(-1).body,/private test phrase/);
 const a={kind:'say',who:'h',input:'Do you read the papers?'};
 assert.doesNotMatch(C.brief(friend,a,C.plan(friend,a,'qq')),/private test phrase|World War|reunification/);
 assert.match(C.brief(rival,a,C.plan(rival,a,'qq')),/private test phrase/);
 assert.throws(()=>lobby(C.fresh(),'research','armstrong'))
})
test('Newspapers and local life reflect wartime conditions, with regional reporting delays',()=>{
 const before=run('1939-09-06').w;
 assert.ok(!C.publicEvents(before).some(e=>e.key==='war'));
 assert.ok(C.publicEvents(before,before.t,'press').some(e=>e.key==='invasion'));
 const g=go(jump(market(),'1943'),{kind:'paper'});assert.match(g.w.papers.at(-1).body,/Censored edition/);
 assert.match(C.inspectSite(g.w),/rationed/);assert.ok(C.prices(g.w)>150);
 const alt=go(jump(remove(market(),'hitler'),'1943'),{kind:'paper'});
 assert.doesNotMatch(alt.w.papers.at(-1).body,/Censored|Stalingrad|No verified/);
 const later=go(jump(market()),{kind:'paper'});assert.match(later.w.papers.at(-1).body,/Bundestag/);
 assert.ok(C.active(later.w).some(p=>p.id.startsWith('era-')))
})
test('Letters to the editor, private notes and the next actual dispatch',()=>{
 const g=go(C.fresh(),{kind:'note',detail:'Start newspapers'});assert.equal(g.w.arc.scores.liberty,0);
 const m=go(g,{kind:'letter',who:'press',detail:'A report',seconds:600});
 assert.equal(m.w.arc.scores.liberty,0);const delivered=go(m,{kind:'wait',seconds:600});
 assert.equal(delivered.w.arc.scores.liberty,1);
 const start=C.fresh(),w=go(start,{kind:'wait',seconds:C.nextReport(start.w)}).w;
 assert.ok(C.publicEvents(w).length>0);
 assert.throws(()=>C.secondsTo(start.w,'1933-02-31'));
 assert.deepEqual(C.interpret(start.w,'Advance to 1990','act'),{kind:'wait',seconds:C.horizon});
 assert.equal(C.interpret(start.w,'Organize a petition for civil rights','act').field,'liberty')
})
test('Existing pre-expansion turns replay without rewriting the journal',()=>{
 const a={kind:'wait',seconds:40*C.DAY},before=C.enact(C.fresh(),{a,id:'old'},undefined,true);
 assert.ok(!before.w.arc);assert.deepEqual(C.validate(before),before);
 const g=jump(before);assert.equal(g.w.arc.flags.unity,true);assert.deepEqual(C.validate(g),g)
})
