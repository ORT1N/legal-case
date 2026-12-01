// Server-only adapter; no credentials or tokens persisted.
export function config(env){
 const ref=env.LEGAL_TEST_PROJECT_REF,key=env.LEGAL_TEST_PUBLISHABLE_KEY;
 if(env.LEGAL_TEST_BACKEND!=='enabled'||!/^[a-z]{20}$/.test(ref||'')||ref==='vcnawbobdwnjltwuonmq'||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key||''))return null;
 return {url:'https://'+ref+'.supabase.co',key};
}
export function progressInput(x){
 if(!x||typeof x!=='object'||Object.keys(x).some(k=>!['module','item','position'].includes(k)))return null;
 if(!['academy','cases','simulator','exam','study'].includes(x.module)||typeof x.item!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(x.item)||!Number.isInteger(x.position)||x.position<0||x.position>100000)return null;
 return {module:x.module,item:x.item,position:x.position};
}
export async function handle(request,env,transport=fetch){
 const reply=(status,data)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'private, no-store'}});
 const c=config(env);if(!c)return reply(503,{error:'backend_disabled'});
 const token=request.headers.get('authorization');if(!token||!/^Bearer [A-Za-z0-9_.-]{20,8192}$/.test(token))return reply(401,{error:'unauthorized'});
 const headers={apikey:c.key,Authorization:token};
 try{
 const auth=await transport(c.url+'/auth/v1/user',{headers,cache:'no-store',redirect:'error'});
 if(!auth.ok)return reply(401,{error:'unauthorized'});
 const u=await auth.json();if(!/^[0-9a-f-]{36}$/i.test(u.id||'')||u.is_anonymous!==false||!u.email_confirmed_at)return reply(403,{error:'verified_account_required'});
 const endpoint=c.url+'/rest/v1/v1_learning_position';
 if(request.method==='GET'){
 const response=await transport(endpoint+'?select=module,item,position&user_id=eq.'+u.id,{headers,cache:'no-store',redirect:'error'});
 return response.ok?reply(200,await response.json()):reply(502,{error:'storage_error'});
 }
 if(request.method!=='POST')return reply(405,{error:'method'});
 const raw=await request.text();if(raw.length>2048)return reply(413,{error:'too_large'});
 let input;try{input=progressInput(JSON.parse(raw))}catch{return reply(400,{error:'invalid_input'})}
 if(!input)return reply(400,{error:'invalid_input'});
 const response=await transport(endpoint+'?on_conflict=user_id,module,item',{method:'POST',headers:{...headers,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({...input,user_id:u.id}),cache:'no-store',redirect:'error'});
 return response.ok?reply(200,{saved:true}):reply(502,{error:'storage_error'});
 }catch{return reply(503,{error:'backend_unavailable'})}
}
