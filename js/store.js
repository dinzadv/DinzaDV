/* Conexión de DinzaDV con Supabase.
   - Pedidos, panel, cupones y comprobantes: pasan por la Edge Function «dz» (las tablas están cerradas con RLS,
     el navegador nunca las toca directamente).
   - Reseñas: se leen y se escriben con RLS (solo sesión de Google/Discord + compra verificada).
   La clave de abajo es la clave PÚBLICA (anon) de Supabase: está hecha para ir en el navegador. Lo que protege
   los datos es el RLS, no esconder la clave. NUNCA pegues aquí la clave service_role. */
(function(){
'use strict';
const SUPABASE_URL='https://yndkvqgkcbatfilakquw.supabase.co';
const SUPABASE_ANON_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InluZGt2cWdrY2JhdGZpbGFrcXV3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3OTkwOTYsImV4cCI6MjExMzM3NTA5Nn0.Y9qpinYOSZVZExFoge1g4POt-f3T7GEVz45aZ2R8Vrk';
const FN_URL=SUPABASE_URL+'/functions/v1/dz';

/* Solo para mostrar en la web (el precio real lo calcula el servidor). */
const CFG={
  warrantyDays:10, extraPer100:60, extraMax:600, maxNegotiationTries:2,
  types:{
    addons:{name:'Add-On',full:'Comisión de Add-Ons',base:350},
    web:{name:'Web',full:'Comisión de Web',base:500},
    modelo3d:{name:'Modelo 3D',full:'Comisión de Modelo 3D',base:250},
    discordbot:{name:'Bot de Discord',full:'Comisión de Bots De Discord',base:400}
  }
};

const mkErr=(status,msg)=>Object.assign(new Error(msg),{status});

async function call(body){
  let r;
  try{r=await fetch(FN_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(body),cache:'no-store'})}
  catch(e){throw mkErr(0,'Sin conexión. Revisa tu internet e inténtalo de nuevo.')}
  let j={};try{j=await r.json()}catch(e){}
  if(!r.ok)throw mkErr(r.status,j.error||'Error del servidor. Inténtalo de nuevo.');
  return j;
}

/* ---- pedidos (público) y panel ---- */
const orders=(method,path,body)=>call({s:'o',m:method,p:path||'',b:body||null});
const admin=(method,path,body,token)=>call({s:'a',m:method,p:path||'',b:body||null,t:token||null});
async function adminProof(id,token){
  const r=await admin('GET','/proof/'+encodeURIComponent(id),null,token);
  return r.url||null;
}

/* ---- sesión (Google / Discord) ---- */
let sb=null;
try{
  if(window.supabase&&window.supabase.createClient){
    sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY,{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:'dz_sb_auth'}});
  }
}catch(e){sb=null}

/* Inicio de sesión de Google SIN pasar por la URL de Supabase:
   si pegas aquí tu ID de cliente de Google (es público, no es el secreto), Google muestra
   «para continuar en dinzadv.ryzn.pro» en vez de la dirección de Supabase.
   Si lo dejas vacío, se usa el método normal (redirección). */
const GOOGLE_CLIENT_ID='';
let gisLoad=null;
const loadGis=()=>gisLoad||(gisLoad=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=()=>window.google&&window.google.accounts?ok(window.google):no(new Error('gis'));s.onerror=()=>{gisLoad=null;no(new Error('gis'))};document.head.appendChild(s)}));
const toHex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const PROVIDERS=['google','discord'];
const okAvatar=u=>typeof u==='string'&&u.length<=300&&/^https:\/\/(cdn\.discordapp\.com|lh[3-6]\.googleusercontent\.com)\/[A-Za-z0-9_.\/=?&%-]+$/.test(u);
function profileOf(session){
  const u=session&&session.user;if(!u)return null;
  const provider=u.app_metadata&&u.app_metadata.provider;
  if(!PROVIDERS.includes(provider))return null;
  const m=u.user_metadata||{};
  const raw=(m.custom_claims&&m.custom_claims.global_name)||m.full_name||m.name||m.user_name||'Usuario';
  const name=String(raw).replace(/[<>&"']/g,'').trim().slice(0,32)||'Usuario';
  const av=String(m.avatar_url||m.picture||'');
  return{provider,name,avatar:okAvatar(av)?av:''};
}
let current=null;const listeners=new Set();
const ready=(async()=>{
  if(!sb)return;
  try{const{data}=await sb.auth.getSession();current=profileOf(data.session)}catch(e){current=null}
  sb.auth.onAuthStateChange((_ev,session)=>{current=profileOf(session);listeners.forEach(f=>{try{f(current)}catch(e){}})});
})();
const auth={
  ready,
  available:()=>!!sb,
  profile:()=>current,
  onChange:f=>{listeners.add(f);return()=>listeners.delete(f)},
  async signIn(provider){
    if(!sb)throw mkErr(0,'No se pudo cargar el inicio de sesión. Recarga la página.');
    if(!PROVIDERS.includes(provider))throw mkErr(400,'Proveedor no válido.');
    const redirectTo=location.origin+location.pathname;
    const{error}=await sb.auth.signInWithOAuth({provider,options:{redirectTo}});
    if(error)throw mkErr(400,'No se pudo iniciar sesión con '+(provider==='google'?'Google':'Discord')+'.');
  },
  googleDirect:()=>!!GOOGLE_CLIENT_ID&&!!sb,
  async renderGoogleButton(el,onError){
    const g=await loadGis();
    const raw=toHex(crypto.getRandomValues(new Uint8Array(16)));
    const hashed=toHex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw)));
    g.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,nonce:hashed,ux_mode:'popup',auto_select:false,cancel_on_tap_outside:true,
      callback:async r=>{
        try{const{error}=await sb.auth.signInWithIdToken({provider:'google',token:r.credential,nonce:raw});if(error)throw error}
        catch(e){onError&&onError('No se pudo iniciar sesión con Google. Inténtalo de nuevo.')}
      }});
    g.accounts.id.renderButton(el,{type:'standard',theme:'filled_black',size:'large',text:'continue_with',shape:'pill',logo_alignment:'center',locale:'es',width:Math.max(200,Math.min(400,el.clientWidth||300))});
  },
  async signOut(){if(sb){try{await sb.auth.signOut()}catch(e){}}current=null;listeners.forEach(f=>f(null))}
};

/* ---- reseñas (RLS en la base de datos) ---- */
const reviewView=r=>({id:r.id,name:r.name,provider:r.provider,rating:r.rating,text:r.text,createdAt:r.created_at,avatar:okAvatar(r.avatar_url)?r.avatar_url:''});
async function reviews(method,path,body){
  if(!sb)throw mkErr(0,'No se pudo conectar con la base de datos.');
  const parts=String(path||'').split('/').filter(Boolean);
  if(method==='GET'&&!parts.length){
    const{data,error}=await sb.from('reviews').select('id,name,provider,rating,text,created_at,avatar_url').order('created_at',{ascending:false}).limit(100);
    if(error)throw mkErr(500,'No se pudieron cargar las reseñas.');
    return{reviews:(data||[]).map(reviewView)};
  }
  if(method==='GET'&&parts.length===1&&parts[0]==='mine'){
    if(!current)return{has:false};
    const{data,error}=await sb.rpc('my_review_exists');
    if(error)throw mkErr(500,'No se pudo comprobar tu reseña.');
    return{has:data===true};
  }
  if(method==='GET'&&parts.length===2&&parts[1]==='has'){
    const{data,error}=await sb.from('reviews').select('id').eq('order_id',parts[0]).limit(1);
    if(error)throw mkErr(500,'No se pudo comprobar la reseña.');
    return{has:!!(data&&data.length)};
  }
  if(method==='POST'&&!parts.length){
    const b=body||{};
    if(!current)throw mkErr(401,'Inicia sesión con Discord o Google para reseñar.');
    const rating=Math.round(Number(b.rating)),text=String(b.text||'').trim();
    if(!(rating>=1&&rating<=5))throw mkErr(400,'Elige de 1 a 5 estrellas.');
    if(text.length<5)throw mkErr(400,'Cuéntanos tu experiencia: escribe al menos 5 caracteres.');
    const{data,error}=await sb.from('reviews').insert({order_id:String(b.orderId||''),order_key:String(b.key||''),rating,text:text.slice(0,500)}).select('id,name,provider,rating,text,created_at,avatar_url').single();
    if(error){
      if(error.code==='23505'){if(/one_per_user/.test(error.message||''))throw mkErr(409,'Ya dejaste tu reseña. Solo se permite una por persona.');throw mkErr(409,'Ya dejaste una reseña de esta compra.')}
      if(error.code==='42501'||/row-level security/i.test(error.message||''))throw mkErr(403,'Necesitas una compra con el pago aprobado y haber iniciado sesión con Discord o Google.');
      throw mkErr(500,'No se pudo publicar tu reseña. Inténtalo de nuevo.');
    }
    return{review:reviewView(data)};
  }
  throw mkErr(404,'No encontrado');
}

window.DZ={orders,admin,adminProof,reviews,auth,config:CFG};
})();
