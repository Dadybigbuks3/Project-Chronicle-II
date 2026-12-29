// Disposable integration probe. No user data, credentials, arbitrary paths or live bindings.
const fixture = {"schema":1,"synthetic":true,"branch":"qa-cup","revision":1,"turnId":"qa-cup-v1","seconds":60,"flowMlPerSecond":10,"cupMl":250,"outsideMl":350,"scrolls":3};
const canon = JSON.stringify(fixture);
export default {
  async fetch(request, env) {
    const u = new URL(request.url);
    if (!env.EXPIRES || Date.now() >= Number(env.EXPIRES) || u.pathname !== "/qa" || u.search)
      return new Response(null,{status:404});
    if (!env.ORIGIN || request.headers.get("Origin") !== env.ORIGIN)
      return new Response(null,{status:403});
    const headers = {"Access-Control-Allow-Origin":env.ORIGIN,"Vary":"Origin",
      "Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type",
      "Cache-Control":"no-store","Content-Type":"application/json"};
    const send=(x,status=200)=>new Response(JSON.stringify(x),{status,headers});
    if(request.method==="OPTIONS")return new Response(null,{status:204,headers});
    if(request.method==="POST"){
      if(request.headers.get("content-type")!=="application/json" ||
        !Number(request.headers.get("content-length")) || Number(request.headers.get("content-length"))>512)
        return send({error:"body"},400);
      const data = await request.json().catch(()=>null);
      if(!data || data.turnId!==fixture.turnId)return send({error:"unknown"},422);
      if(JSON.stringify(data)!==canon)return send({error:"fixture conflict"},409);
      const r=await env.DB.prepare("INSERT OR IGNORE INTO probe(id,payload) VALUES (?,?)")
        .bind(fixture.turnId,canon).run();
      return send({status:r.meta.changes===1?"created":"replayed",revision:1});
    }
    if(request.method!=="GET")return send({error:"method"},405);
    const row=await env.DB.prepare("SELECT payload,archived,archive_revision FROM probe WHERE id=?")
      .bind(fixture.turnId).first();
    if(!row)return send({status:"empty"});
    if(row.payload!==canon || (row.archived && row.archived!==canon))return send({error:"mismatch"},409);
    // Negative access check only. No authentication material is forwarded to GitHub.
    const gh=await fetch("https://api.github.com/repos/Dadybigbuks3/Project-Chronicle-II-Saves",
      {headers:{"User-Agent":"Chronicle-II-QA","Accept":"application/vnd.github+json"},redirect:"manual"});
    const reason = gh.status===403 ? (await gh.json().catch(()=>({}))).message || "" : "";
    const denial = gh.status!==403 ? "n/a" : gh.headers.get("x-ratelimit-remaining")==="0" || /rate limit/i.test(reason) ?
      "rate limit" : /user.agent/i.test(reason) ? "client header" : "unclassified";
    if (!gh.bodyUsed) await gh.body?.cancel();
    return send({status:row.archive_revision===1 && row.archived===canon?"restored":"pending",
      githubAnonymous:gh.status,denial,checkpoint:JSON.parse(row.archived||row.payload)});
  }
};