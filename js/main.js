const BANNER="images/banner.gif";
const $=s=>document.querySelector(s);
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.i);toast.i=setTimeout(()=>t.classList.remove('show'),1800)}

const pop=$('#pop'),yrs=$('#yrs');
const showPop=v=>{pop.classList.toggle('show',v);yrs.setAttribute('aria-expanded',v)};
yrs.addEventListener('mouseenter',()=>showPop(true));yrs.addEventListener('mouseleave',()=>showPop(false));
yrs.addEventListener('click',e=>{e.stopPropagation();showPop(!pop.classList.contains('show'))});
document.addEventListener('click',()=>showPop(false));

const fmt=n=>n>=1000?(n/1000).toFixed(n>=10000?0:1).replace('.0','')+'k':String(n);
async function startCounter(){
  const el=$('#vis');let vid;
  try{vid=localStorage.getItem('dz_vid');if(!vid){vid=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('dz_vid',vid)}}catch(e){vid=Math.random().toString(36).slice(2)}
  try{
    const r=await fetch(SUPABASE_URL+'/rest/v1/rpc/count_visit',{method:'POST',headers:{'Content-Type':'application/json',apikey:SUPABASE_ANON_KEY,Authorization:'Bearer '+SUPABASE_ANON_KEY},body:JSON.stringify({p_vid:vid})});
    if(r.ok)el.textContent=fmt(Number(await r.json()));
  }catch(e){}
}

const ov=$('#ov'),SHARE_URL=location.href.split('#')[0],MAIL='dinzadv@gmail.com';
const showView=v=>document.querySelectorAll('.view').forEach(x=>x.hidden=x.dataset.v!==v);
const closeSheet=()=>{ov.classList.remove('open');document.body.style.overflow=''};
{const lb=$('#langBtn');if(lb){$('#langName').textContent=I18N.lang==='en'?'Español':'English';lb.onclick=()=>I18N.toggle()}}
$('#moreBtn').onclick=()=>{showView('main');ov.classList.add('open');document.body.style.overflow='hidden'};
ov.onclick=e=>{if(e.target===ov)closeSheet()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSheet();$('#lb').classList.remove('open')}});
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>showView(b.dataset.go));
async function copy(txt,btn){
  try{await navigator.clipboard.writeText(txt)}catch(e){const i=document.createElement('input');i.value=txt;document.body.appendChild(i);i.select();document.execCommand('copy');i.remove()}
  btn.classList.add('ok');btn.textContent='¡Copiado!';toast('Copiado');setTimeout(()=>{btn.classList.remove('ok');btn.textContent='Copiar'},1600)}
$('#shareUrl').value=SHARE_URL;
$('#copyUrl').onclick=e=>copy(SHARE_URL,e.currentTarget);
$('#copyMail').onclick=e=>copy(MAIL,e.currentTarget);
const q=encodeURIComponent,msg=q(I18N.t('Mira el perfil de DinzaDV')),u=q(SHARE_URL);
const sv=p=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const bi=p=>`<svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><path d="${p}"/></svg>`;
const NETS=[
 ['WhatsApp','#25D366',`https://wa.me/?text=${msg}%20${u}`,bi('M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z')],
 ['Telegram','#2AABEE',`https://t.me/share/url?url=${u}&text=${msg}`,bi('M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z')],
 ['X','#111',`https://twitter.com/intent/tweet?text=${msg}&url=${u}`,bi('M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z')],
 ['Facebook','#1877F2',`https://www.facebook.com/sharer/sharer.php?u=${u}`,bi('M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z')],
 ['Correo','#6b6b6b',`mailto:?subject=${msg}&body=${u}`,sv('<rect x="3.500" y="5.500" width="17" height="13" rx="3"/><path d="M4.500 7.500l7.500 6 7.500-6"/>')]];
const mk=(n,c,h,i,x)=>{const a=document.createElement('a');a.className='net'+(x?' xtra':'');a.href=h;a.target='_blank';a.rel='noopener';a.innerHTML=`<span style="background:${c}">${i}</span>${n}`;$('#nets').appendChild(a)};
const EXTRA=[
 ['Messenger','#0084ff',`fb-messenger://share/?link=${u}`,bi('M.001 11.639C.001 4.949 5.241 0 12.001 0S24 4.95 24 11.639c0 6.689-5.24 11.638-12 11.638-1.21 0-2.38-.16-3.47-.46a.96.96 0 00-.64.05l-2.39 1.05a.96.96 0 01-1.35-.85l-.07-2.14a.97.97 0 00-.32-.68A11.39 11.39 0 01.002 11.64zm8.32-2.19l-3.52 5.6c-.35.53.32 1.139.82.75l3.79-2.87c.26-.2.6-.2.87 0l2.8 2.1c.84.63 2.04.4 2.6-.48l3.52-5.6c.35-.53-.32-1.13-.82-.75l-3.79 2.87c-.25.2-.6.2-.86 0l-2.8-2.1a1.8 1.8 0 00-2.61.48z')],
 ['LinkedIn','#0a66c2',`https://www.linkedin.com/sharing/share-offsite/?url=${u}`,bi('M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z')],
 ['Pinterest','#e60023',`https://pinterest.com/pin/create/button/?url=${u}&description=${msg}`,bi('M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z')],
 ['Reddit','#ff4500',`https://www.reddit.com/submit?url=${u}&title=${msg}`,bi('M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.047-1.017-.723-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z')],
 ['SMS','#34c759',`sms:?&body=${msg}%20${u}`,sv('<path d="M5 5.500h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.500 3.500v-3.500H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/>')]];
NETS.forEach(n=>mk(...n));
const mb=document.createElement('button');mb.className='net';
mb.innerHTML=`<span style="background:#444">${sv('<circle cx="5" cy="12" r="1.300"/><circle cx="12" cy="12" r="1.300"/><circle cx="19" cy="12" r="1.300"/>')}</span><em>Más</em>`;
mb.onclick=()=>{const o=$('#nets').classList.toggle('open');mb.querySelector('em').textContent=o?'Menos':'Más'};
$('#nets').appendChild(mb);
EXTRA.forEach(n=>mk(...n,1));
if(navigator.share){const b=document.createElement('button');b.className='net xtra';b.innerHTML=`<span style="background:#4b4b4b">${sv('<circle cx="12" cy="8.500" r="3.500"/><path d="M5 20c.8-3.600 3.600-5.500 7-5.500s6.200 1.900 7 5.500"/>')}</span>Contactos`;b.onclick=()=>navigator.share({title:'DinzaDV',text:'Mira el perfil de DinzaDV',url:SHARE_URL}).catch(()=>{});$('#nets').appendChild(b)}
const IMGS=[
 "images/galeria/galeria-1.jpg",
 "images/galeria/galeria-2.jpg",
 "images/galeria/galeria-3.jpg",
 "images/galeria/galeria-4.jpg",
 "images/galeria/galeria-5.jpg",
 "images/galeria/galeria-6.jpg",
 "images/galeria/galeria-7.jpg",
 "images/galeria/galeria-8.jpg"
];
const g=$('#gallery');
IMGS.forEach((src,i)=>{
  const d=document.createElement('div');d.className='shot';
  d.style.backgroundImage=`url("${src}")`;if(i>=6)d.style.backgroundPosition='50% 30%';
  d.onclick=()=>{$('#lbImg').src=src;$('#lb').classList.add('open')};
  g.appendChild(d)});
$('#lb').onclick=()=>$('#lb').classList.remove('open');


const rEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rCut=(t,n)=>t.length>n?t.slice(0,n).trimEnd()+'…':t;
const star=(on,sz=16)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="${on?'#f5a623':'#4a4a4a'}" stroke="${on?'#f5a623':'#4a4a4a'}" stroke-width="2.6" stroke-linejoin="round"><path d="M12.00 4.40L14.47 9.20L19.80 10.07L15.99 13.90L16.82 19.23L12.00 16.80L7.18 19.23L8.01 13.90L4.20 10.07L9.53 9.20z"/></svg>`;
const AVA=['#7bd88f','#f6a6c1','#8ec5ff','#ffd479','#c9a6ff','#ffb08a'];
const avaOf=t=>{let h=0;for(const c of String(t))h=(h*31+c.charCodeAt(0))>>>0;return AVA[h%AVA.length]};
const CAR_MAX=90,ALL_MAX=160,RV_LABELS=['','Muy mala','Mala','Regular','Buena','Excelente'];
const PROV={
 discord:{name:'Discord',icon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7.200 5.200c1.400-.6 3-.9 4.800-.9s3.400.3 4.800.9c1.700 2.400 2.700 5.600 3 10-1.500 1.100-3.100 1.800-4.700 2.300l-1.100-1.800c.5-.2 1-.4 1.500-.7l-.3-.3c-3 1.400-6.200 1.400-9.200 0l-.3.300c.5.300 1 .5 1.500.7l-1.100 1.800c-1.600-.5-3.200-1.200-4.700-2.300.3-4.400 1.300-7.600 3-10z"/><circle cx="9" cy="12.200" r="1.500" fill="#5865f2"/><circle cx="15" cy="12.200" r="1.500" fill="#5865f2"/></svg>'},
 google:{name:'Google',icon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4285f4" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12.200H12.400M19.600 8A8.500 8.500 0 1 0 20.400 12.800"/></svg>'}
};
const getAuth=()=>window.DZ&&window.DZ.auth?window.DZ.auth.profile():null;
const signOutRv=()=>window.DZ.auth.signOut();

let REVIEWS=[];
const rv=$('#reviews'),rl=$('#rlist');
const avaHTML=(name,url)=>`<div class="ava" style="background:${avaOf(name)}">${rEsc([...name][0].toUpperCase())}${url?`<img src="${rEsc(url)}" alt="" referrerpolicy="no-referrer" loading="lazy" onerror="this.remove()">`:''}</div>`;
function reviewCard(r,mode){
  const el=document.createElement('div');el.className='review';
  const car=mode==='car',max=car?CAR_MAX:ALL_MAX,long=r.text.length>max,pv=PROV[r.provider];
  el.innerHTML=`<div class="rev-top"><div class="user">${avaHTML(r.name,r.avatar)}<span class="uname">${rEsc(r.name)}${pv?`<small>vía ${pv.name}</small>`:''}</span></div><div class="stars">${[1,2,3,4,5].map(k=>star(k<=r.rating)).join('')}</div></div><p>${rEsc(long?rCut(r.text,max):r.text)}</p>`;
  if(!car&&long){
    const b=document.createElement('button');b.className='rmore';b.textContent='Ver más';let open=false;
    b.onclick=()=>{open=!open;el.querySelector('p').textContent=open?r.text:rCut(r.text,max);b.textContent=open?'Ver menos':'Ver más'};
    el.appendChild(b)
  }
  return el
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let pos=0,paused=false,rt,last=0,loopOn=false,loopW=0;
function updateAvg(){
  const el=$('#avg');if(!el)return;
  el.textContent=REVIEWS.length?(Math.round(REVIEWS.reduce((a,r)=>a+r.rating,0)/REVIEWS.length*10)/10).toFixed(1):'0'
}
function renderReviews(){
  updateAvg();
  rv.innerHTML='';rl.innerHTML='';pos=0;rv.scrollLeft=0;loopOn=false;loopW=0;
  if(!REVIEWS.length){
    rv.classList.add('none');
    rv.innerHTML=`<div class="rv-none">${star(false,22)}<span>Aún no hay reseñas</span></div>`;
    rl.innerHTML=`<div class="empty">${star(false,36)}<b>Aún no hay reseñas</b><p>Sé el primero en contar tu experiencia.</p></div>`;
    return
  }
  rv.classList.remove('none');
  REVIEWS.forEach(r=>{rv.appendChild(reviewCard(r,'car'));rl.appendChild(reviewCard(r,'all'))});
  if(!reduced&&rv.scrollWidth>rv.clientWidth+4){
    loopW=REVIEWS.length*(rv.firstElementChild.offsetWidth+12);
    REVIEWS.forEach(r=>{const el=reviewCard(r,'car');el.setAttribute('aria-hidden','true');rv.appendChild(el)});
    loopOn=true
  }
}
async function loadReviews(){
  try{REVIEWS=(await window.DZ.reviews('GET','')).reviews}catch(e){REVIEWS=[]}
  renderReviews()
}
function tick(ts){const dt=Math.min(ts-last,50);last=ts;if(loopOn&&!paused){pos+=dt*.035;if(pos>=loopW)pos-=loopW;rv.scrollLeft=pos}requestAnimationFrame(tick)}
function pause(){paused=true;clearTimeout(rt)}
function resume(){clearTimeout(rt);rt=setTimeout(()=>{pos=rv.scrollLeft;paused=false},1800)}
['touchstart','pointerdown','mouseenter'].forEach(e=>rv.addEventListener(e,pause,{passive:true}));
['touchend','pointerup','pointercancel','mouseleave'].forEach(e=>rv.addEventListener(e,resume,{passive:true}));
rv.addEventListener('wheel',()=>{pause();resume()},{passive:true});
rv.addEventListener('scroll',()=>{if(loopOn&&paused&&rv.scrollLeft>=loopW)rv.scrollLeft-=loopW},{passive:true});
rv.addEventListener('click',e=>{if(e.target.closest('.review'))openReviews()});
requestAnimationFrame(tick);

const RV={pick:null,rating:0,text:'',err:'',busy:false,purch:null};
async function findPurchases(){
  const{store,call}=window.DZUI;
  const ids=store.get('dz_ids')||[];
  const res=await Promise.all(ids.map(x=>call('GET','/'+x.id+'?key='+encodeURIComponent(x.key)).then(r=>({o:r.order,key:x.key})).catch(()=>null)));
  const paid=res.filter(x=>x&&(x.o.status==='in_progress'||x.o.status==='delivered'));
  const has=await Promise.all(paid.map(x=>window.DZ.reviews('GET','/'+x.o.id+'/has').then(r=>r.has).catch(()=>false)));
  const mine=await window.DZ.reviews('GET','/mine').then(r=>r.has).catch(()=>false);
  return{paid:paid.length,open:paid.filter((x,i)=>!has[i]),mine}
}
function loginBox(box){
  const{ic,ICO}=window.DZUI;
  box.innerHTML=`<div class="rvbox"><h5>${star(true,20)}Deja tu reseña</h5>
   <p class="rvn">Cuéntanos cómo te fue. Para reseñar necesitas haber hecho al menos una compra e iniciar sesión con Discord o Google.</p>
   <p class="herr" id="rvErr">${rEsc(RV.err)}</p>
   <div class="duo oauths"><button class="oauth discord" data-p="discord">${PROV.discord.icon}Continuar con Discord</button>${window.DZ.auth.googleDirect()?'<div class="gbtn" id="gBtn"></div>':`<button class="oauth google" data-p="google">${PROV.google.icon}Continuar con Google</button>`}</div></div>`;
  if(window.DZ.auth.googleDirect()){const gb=box.querySelector('#gBtn');window.DZ.auth.renderGoogleButton(gb,m=>{RV.err=m;const r=$('#rvErr');if(r)r.textContent=m}).catch(()=>{gb.innerHTML='<button class="oauth google" data-p="google" style="width:100%">'+PROV.google.icon+'Continuar con Google</button>';gb.querySelector('button').onclick=()=>window.DZ.auth.signIn('google').catch(e=>{RV.err=e.message})})}
  box.querySelectorAll('.oauth').forEach(b=>b.onclick=async()=>{
    box.querySelectorAll('.oauth').forEach(x=>x.disabled=true);
    try{try{sessionStorage.setItem('dz_reopen_rv','1')}catch(e){}await window.DZ.auth.signIn(b.dataset.p)}
    catch(e){RV.err=e.message;box.querySelectorAll('.oauth').forEach(x=>x.disabled=false);const r=$('#rvErr');if(r)r.textContent=e.message}
  })
}
async function renderReviewForm(){
  const{ic,ICO,okc}=window.DZUI;
  const box=$('#rvForm'),a=getAuth();
  if(!box)return;
  if(!a){loginBox(box);return}
  const who=`<div class="rvwho">${avaHTML(a.name,a.avatar)}<div><b>${rEsc(a.name)}</b><small>Sesión con ${PROV[a.provider].name}</small></div><button class="blink" id="rvOut">Cerrar sesión</button></div>`;
  const out=()=>{const o=$('#rvOut');if(o)o.onclick=async()=>{await signOutRv();RV.purch=null;RV.rating=0;RV.text='';RV.err='';renderReviewForm()}};
  if(RV.purch===null){
    box.innerHTML=`<div class="rvbox">${who}<div class="empty" style="padding:18px 0 4px"><span class="spinbig"></span></div></div>`;out();
    try{RV.purch=await findPurchases()}catch(e){RV.purch={paid:0,open:[]}}
    if(!getAuth())return
  }
  const P=RV.purch;
  if(P.mine){
    box.innerHTML=`<div class="rvbox">${who}<div class="okrow">${okc(18)}<div><b>¡Gracias por tu reseña!</b><small>Solo se permite una reseña por persona.</small></div></div></div>`;out();return
  }
  if(!P.paid){
    box.innerHTML=`<div class="rvbox">${who}<div class="nbox warn">${ic(ICO.info,18)}<div><b>Necesitas al menos una compra</b><span>Cuando tu pago sea aprobado podrás dejar tu reseña aquí.</span></div></div></div>`;out();return
  }
  if(!P.open.length){
    box.innerHTML=`<div class="rvbox">${who}<div class="okrow">${okc(18)}<div><b>¡Gracias por tu reseña!</b><small>Ya reseñaste todas tus compras.</small></div></div></div>`;out();return
  }
  const target=P.open[0];
  box.innerHTML=`<div class="rvbox">${who}
   <p class="rvn" style="margin-top:14px">Compra: <b>${rEsc(rCut(target.o.title,40))}</b></p>
   <div class="rvstars" id="rvStars" role="radiogroup" aria-label="Calificación">${[1,2,3,4,5].map(k=>`<button type="button" data-k="${k}" role="radio" aria-label="${k} ${k===1?'estrella':'estrellas'}" class="${k<=RV.rating?'on':''}">${star(true,34)}</button>`).join('')}</div>
   <p class="rvlbl" id="rvLbl">${RV.rating?RV_LABELS[RV.rating]:'Toca las estrellas para calificar'}</p>
   <label class="fl2"><span>${ic(ICO.pen,18)}Tu comentario</span><div class="fw" id="fwR">${ic(ICO.doc,20)}<textarea id="rvText" rows="4" maxlength="500" placeholder="¿Cómo fue tu experiencia?">${rEsc(RV.text)}</textarea></div><em class="cnt" id="rvCnt"></em></label>
   <p class="herr" id="rvErr">${rEsc(RV.err)}</p>
   <button class="bbtn sm" id="rvSend" ${RV.busy?'disabled':''}>${ic(ICO.send,18,2.1)}Publicar reseña</button></div>`;
  out();
  const cnt=()=>{$('#rvCnt').textContent=$('#rvText').value.length+'/500'};cnt();
  const stars=$('#rvStars');
  stars.querySelectorAll('button').forEach(bt=>bt.onclick=()=>{
    RV.rating=+bt.dataset.k;
    stars.querySelectorAll('button').forEach(x=>x.classList.toggle('on',+x.dataset.k<=RV.rating));
    $('#rvLbl').textContent=RV_LABELS[RV.rating];RV.err='';$('#rvErr').textContent=''
  });
  $('#rvText').oninput=e=>{RV.text=e.target.value;cnt()};
  $('#rvSend').onclick=async()=>{
    const t=$('#rvText').value.trim(),fail=m=>{RV.err=m;$('#rvErr').textContent=m;const w=$('#fwR');w.classList.remove('err');void w.offsetWidth;w.classList.add('err')};
    if(!RV.rating)return fail('Elige de 1 a 5 estrellas.');
    if(t.length<5)return fail('Cuéntanos tu experiencia: escribe al menos 5 caracteres.');
    RV.busy=true;$('#rvSend').disabled=true;
    try{
      await window.DZ.reviews('POST','',{orderId:target.o.id,key:target.key,rating:RV.rating,text:t});
      RV.rating=0;RV.text='';RV.err='';RV.purch=null;toast('¡Gracias por tu reseña!');
      await loadReviews()
    }catch(e){RV.err=e.message;if(e.status===409||e.status===403)RV.purch=null}
    RV.busy=false;renderReviewForm()
  }
}
function openReviews(){
  RV.purch=null;RV.err='';RV.pick=null;
  showView('reviews');ov.classList.add('open');document.body.style.overflow='hidden';
  loadReviews();renderReviewForm()
}
$('#seeAll').onclick=openReviews;
if(window.DZ&&window.DZ.auth){
  window.DZ.auth.onChange(()=>{RV.purch=null;RV.err='';if($('#rvForm')&&ov.classList.contains('open'))renderReviewForm()});
  window.DZ.auth.ready.then(()=>{
    let re=false;try{re=sessionStorage.getItem('dz_reopen_rv')==='1';sessionStorage.removeItem('dz_reopen_rv')}catch(e){}
    if(re&&getAuth())openReviews()
  })
}
$('#rvClose').onclick=closeSheet;
loadReviews();

$('#yr').textContent=new Date().getFullYear();
const openView=v=>{showView(v);ov.classList.add('open');document.body.style.overflow='hidden'};
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openView(b.dataset.open));
$('#tClose').onclick=closeSheet;$('#cClose').onclick=closeSheet;
const CK='dz_cookies',ckEl=$('#ck'),bye=$('#bye');let ckv=null;
try{ckv=localStorage.getItem(CK)}catch(e){}
const askCookies=()=>{document.body.classList.remove('out');bye.classList.remove('show');ckEl.classList.add('show')};
const forget=()=>{try{localStorage.removeItem(CK)}catch(e){}};
$('#ckYes').onclick=()=>{try{localStorage.setItem(CK,'yes')}catch(e){}ckEl.classList.remove('show');startCounter()};
$('#ckNo').onclick=()=>{try{localStorage.setItem(CK,'no')}catch(e){}ckEl.classList.remove('show');closeSheet();document.body.classList.add('out');bye.classList.add('show')};
$('#byeBack').onclick=()=>{forget();askCookies()};
$('#ckChange').onclick=()=>{forget();closeSheet();askCookies()};
if(ckv==='yes')startCounter();else if(ckv==='no'){document.body.classList.add('out');bye.classList.add('show')}else askCookies();
const ICON_BASE='images/langs/';
const ls=p=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const LEVELS=[
 [80,'alto','Alto',ls('<path d="M20.500 3.500l-.7 4.800L9.500 18.600 5.400 14.500 15.700 4.200z"/><path d="M3.800 13.200l7.200 7.200M6.500 17.500l-3 3"/>')],
 [55,'medio','Medio',ls('<path d="M2.500 9.500L12 5l9.500 4.500L12 14z"/><path d="M6.500 11.800V16c0 1.400 2.500 2.800 5.500 2.800s5.500-1.400 5.500-2.800v-4.200M21.500 9.500V15"/>')],
 [0,'bajo','Bajo',ls('<path d="M12 21v-8"/><path d="M12 13c0-3.500-2.500-5.500-6.500-5.500 0 3.700 2.500 5.500 6.500 5.500z"/><path d="M12 11c0-3 2-5 5.500-5 0 3.200-2 5-5.500 5z"/><path d="M8 21h8"/>')]];
const LANGS=[
 ['HTML5',100,'html5.svg'],
 ['CSS3',100,'css3.svg'],
 ['JavaScript',100,'javascript.svg'],
 ['PHP',100,'php.svg'],
 ['Node.js',90,'nodejs.svg'],
 ['Rust',100,'rust.svg',1],
 ['React',100,'react.svg'],
 ['JSON',100,'json.svg',1],
 ['TypeScript',100,'typescript.svg'],
 ['Java',60,'java.svg'],
 ['C#',50,'csharp.svg'],
 ['MySQL',100,'mysql.svg'],
 ['SQLite',100,'sqlite.svg'],
 ['Git',100,'git.svg']];
const INLINE={
 html5:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><path d="M12 6h104l-9.500 96L64 120l-42.500-18z" fill="#e44d26"/><path d="M64 111V15h45l-8 87z" fill="#f16529"/><path d="M92 34H36l2.500 24h50l-2.500 28-22 6-22-6-1.600-17" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></svg>',
 css3:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><path d="M12 6h104l-9.500 96L64 120l-42.500-18z" fill="#1572b6"/><path d="M64 111V15h45l-8 87z" fill="#33a9dc"/><path d="M90 34H38M40 58h44l-2 26-18 6-18-6-1-8" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></svg>',
 javascript:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="116" height="116" rx="14" fill="#f7df1e"/><text x="118" y="112" text-anchor="end" font-size="54" fill="#323330" font-family="Arial,Helvetica,sans-serif" font-weight="700">JS</text></svg>',
 typescript:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="116" height="116" rx="14" fill="#3178c6"/><text x="118" y="112" text-anchor="end" font-size="54" fill="#fff" font-family="Arial,Helvetica,sans-serif" font-weight="700">TS</text></svg>',
 php:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><ellipse cx="64" cy="64" rx="60" ry="34" fill="#777bb3"/><text x="64" y="78" text-anchor="middle" font-size="42" fill="#fff" font-style="italic" font-family="Arial,Helvetica,sans-serif" font-weight="700">php</text></svg>',
 nodejs:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><path d="M64 6l50 29v58l-50 29-50-29V35z" fill="#539e43"/><text x="64" y="78" text-anchor="middle" font-size="40" fill="#fff" font-family="Arial,Helvetica,sans-serif" font-weight="700">JS</text></svg>',
 rust:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><circle cx="64" cy="64" r="50" fill="none" stroke="#f74c00" stroke-width="14" stroke-dasharray="9.800 9.800"/><circle cx="64" cy="64" r="40" fill="none" stroke="#f74c00" stroke-width="10"/><text x="64" y="80" text-anchor="middle" font-size="46" fill="#f74c00" font-family="Arial,Helvetica,sans-serif" font-weight="700">R</text></svg>',
 react:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#61dafb" stroke-width="6"><ellipse cx="64" cy="64" rx="56" ry="21"/><ellipse cx="64" cy="64" rx="56" ry="21" transform="rotate(60 64 64)"/><ellipse cx="64" cy="64" rx="56" ry="21" transform="rotate(120 64 64)"/></g><circle cx="64" cy="64" r="10" fill="#61dafb"/></svg>',
 json:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="116" height="116" rx="22" fill="#4b4b4b"/><text x="64" y="84" text-anchor="middle" font-size="62" fill="#fff" font-family="Arial,Helvetica,sans-serif" font-weight="700">{ }</text></svg>',
 java:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><path d="M28 68h58v12a24 24 0 0 1-24 24H52a24 24 0 0 1-24-24z" fill="#5382a1"/><path d="M86 74h6a11 11 0 0 1 0 22h-9" fill="none" stroke="#5382a1" stroke-width="7" stroke-linecap="round"/><path d="M22 116h72" stroke="#5382a1" stroke-width="7" stroke-linecap="round"/><path d="M50 24c9 9-9 15 0 25M68 16c11 11-11 18 0 30" fill="none" stroke="#e76f00" stroke-width="7" stroke-linecap="round"/></svg>',
 csharp:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><path d="M64 6l50 29v58l-50 29-50-29V35z" fill="#9b4993"/><text x="64" y="80" text-anchor="middle" font-size="46" fill="#fff" font-family="Arial,Helvetica,sans-serif" font-weight="700">C#</text></svg>',
 mysql:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><path d="M22 32v64c0 9 19 16 42 16s42-7 42-16V32z" fill="#00758f"/><ellipse cx="64" cy="32" rx="42" ry="16" fill="#f29111"/><path d="M22 64c0 9 19 16 42 16s42-7 42-16M22 48c0 9 19 16 42 16s42-7 42-16" fill="none" stroke="#fff" stroke-width="5" opacity=".55"/></svg>',
 sqlite:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="116" height="116" rx="22" fill="#0f80cc"/><path d="M36 44v42c0 7 12 12 28 12s28-5 28-12V44z" fill="#fff"/><ellipse cx="64" cy="44" rx="28" ry="12" fill="#bfe3f8"/><path d="M36 65c0 7 12 12 28 12s28-5 28-12" fill="none" stroke="#0f80cc" stroke-width="4"/></svg>',
 git:'<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg"><path d="M64 6l58 58-58 58L6 64z" fill="#f05133"/><path d="M52 44v40M52 62q0 6 12 6h20" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><g fill="#fff"><circle cx="52" cy="44" r="9"/><circle cx="52" cy="84" r="9"/><circle cx="84" cy="68" r="9"/></g></svg>'};
const levelOf=p=>LEVELS.find(x=>p>=x[0]);
const lmq=$('#lmq'),ltrack=$('#ltrack'),ltip=$('#ltip');
let tipOn=null;
function langIcon(l){
  const srcs=l[2].split('|'),wrap=document.createElement('span');wrap.className='li';
  const im=new Image();im.alt='';im.width=44;im.height=44;im.decoding='async';im.draggable=false;if(l[3])im.className='lw';
  let k=0;
  im.onerror=()=>{k++;if(k<srcs.length){im.src=ICON_BASE+srcs[k]}else{im.remove();wrap.innerHTML=INLINE[srcs[0].split('.')[0]]||''}};
  im.src=ICON_BASE+srcs[0];wrap.appendChild(im);return wrap}
function hideTip(){ltip.classList.remove('show');lmq.classList.remove('hold');tipOn=null}
function showTip(b,l){
  const lv=levelOf(l[1]);
  ltip.className='ltip lv-'+lv[1]+(tipOn?' show':'');
  ltip.innerHTML=`<div class="tph"></div><div class="tpb"><i style="width:${l[1]}%"></i></div><span class="tpt">${lv[3]}${lv[2]}</span>`;
  const hd=ltip.querySelector('.tph');hd.appendChild(langIcon(l));hd.insertAdjacentHTML('beforeend',`<b>${l[0]}</b><span class="tpp">${l[1]}%</span>`);
  const r=b.getBoundingClientRect(),w=ltip.offsetWidth,h=ltip.offsetHeight,vw=document.documentElement.clientWidth;
  const x=Math.min(Math.max(r.left+r.width/2-w/2,12),vw-w-12),below=r.top-h-14<8;
  ltip.style.left=x+'px';ltip.style.top=(below?r.bottom+14:r.top-h-14)+'px';
  ltip.style.setProperty('--ax',(r.left+r.width/2-x)+'px');
  ltip.classList.toggle('below',below);
  requestAnimationFrame(()=>ltip.classList.add('show'));
  lmq.classList.add('hold');tipOn=b}
function langItem(l,hidden){
  const b=document.createElement('button');b.type='button';b.className='lang';b.setAttribute('aria-label',`${l[0]}: ${levelOf(l[1])[2]} (${l[1]}%)`);
  if(hidden){b.setAttribute('aria-hidden','true');b.tabIndex=-1}
  b.appendChild(langIcon(l));b.insertAdjacentHTML('beforeend',`<span>${l[0]}</span>`);
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')showTip(b,l)});
  b.addEventListener('focus',()=>showTip(b,l));
  b.addEventListener('blur',hideTip);
  b.addEventListener('click',e=>{e.stopPropagation();if(tipOn===b&&e.pointerType!=='mouse')hideTip();else showTip(b,l)});
  return b}
[0,1].forEach(c=>LANGS.forEach(l=>ltrack.appendChild(langItem(l,c))));
lmq.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hideTip()});
document.addEventListener('click',hideTip);
window.addEventListener('scroll',hideTip,{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip()});
(()=>{
const INTL=[
 ['Global66 (Colombia)','https://www.global66.com/co/enviar-dinero/mexico/'],
 ['Global66 (otros países)','https://www.global66.com/'],
 ['Wise','https://wise.com/'],
 ['Remitly','https://www.remitly.com/'],
 ['Western Union','https://www.westernunion.com/']
];
const SHOP={
 nu:{titular:'JOSE D CONTRERAS',clabe:'638180010047163143',deposito:''},
 types:{
  addons:{name:'Add-On',art:'del Add-On',full:'Comisión de Add-Ons',color:'#7bd88f',icon:'<path d="M6.500 5H10V4a2 2 0 0 1 4 0v1h3.500A1.500 1.500 0 0 1 19 6.500V10h-1a2 2 0 0 0 0 4h1v3.500a1.500 1.500 0 0 1-1.500 1.500H14v-1a2 2 0 0 0-4 0v1H6.500A1.500 1.500 0 0 1 5 17.500V14h1a2 2 0 0 0 0-4H5V6.500A1.500 1.500 0 0 1 6.500 5z"/>'},
  web:{name:'Web',art:'de la Web',full:'Comisión de Web',color:'#8ec5ff',icon:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>'},
  modelo3d:{name:'Modelo 3D',art:'del Modelo 3D',full:'Comisión de Modelo 3D',color:'#ffd479',icon:'<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z"/><path d="M4 7.500l8 4.500 8-4.500M12 12v9"/>'},
  discordbot:{name:'Bot de Discord',art:'del Bot de Discord',full:'Comisión de Bots De Discord',color:'#8c9eff',icon:'<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13.500h.01M15 13.500h.01M9.500 16.500h5"/><circle cx="12" cy="3.500" r="1"/>'}}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cut=(s,n)=>s.length>n?s.slice(0,n).trimEnd()+'…':s;
const PAISES={MX:['México','MXN'],CO:['Colombia','COP'],US:['Estados Unidos','USD'],AR:['Argentina','ARS'],BO:['Bolivia','BOB'],BR:['Brasil','BRL'],CA:['Canadá','CAD'],CL:['Chile','CLP'],CR:['Costa Rica','CRC'],CU:['Cuba','CUP'],DO:['Rep. Dominicana','DOP'],EC:['Ecuador','USD'],SV:['El Salvador','USD'],ES:['España','EUR'],GT:['Guatemala','GTQ'],HN:['Honduras','HNL'],NI:['Nicaragua','NIO'],PA:['Panamá','USD'],PY:['Paraguay','PYG'],PE:['Perú','PEN'],PR:['Puerto Rico','USD'],UY:['Uruguay','UYU'],VE:['Venezuela','VES'],GB:['Reino Unido','GBP'],OT:['Otro país (dólares)','USD']};
function detectarPais(){
 let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
 const zonas=[[/Mexico_City|Cancun|Merida|Monterrey|Matamoros|Chihuahua|Ciudad_Juarez|Ojinaga|Mazatlan|Bahia_Banderas|Hermosillo|Tijuana/,'MX'],[/Bogota/,'CO'],[/Argentina|Buenos_Aires/,'AR'],[/La_Paz/,'BO'],[/Sao_Paulo|Bahia$|Fortaleza|Manaus|Recife|Belem/,'BR'],[/Santiago$/,'CL'],[/Costa_Rica/,'CR'],[/Havana/,'CU'],[/Santo_Domingo/,'DO'],[/Guayaquil/,'EC'],[/El_Salvador/,'SV'],[/Madrid|Canary/,'ES'],[/Guatemala/,'GT'],[/Tegucigalpa/,'HN'],[/Managua/,'NI'],[/Panama/,'PA'],[/Asuncion/,'PY'],[/Lima/,'PE'],[/Puerto_Rico/,'PR'],[/Montevideo/,'UY'],[/Caracas/,'VE'],[/London/,'GB'],[/Toronto|Vancouver|Edmonton|Winnipeg|Halifax/,'CA'],[/New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Anchorage|Honolulu/,'US']];
 const z=zonas.find(x=>x[0].test(tz));if(z)return z[1];
 const r=(navigator.language||'').split('-')[1];return PAISES[r]?r:'OT';
}
let pais,tasas=null;
try{pais=localStorage.getItem('dz_pais')}catch(e){}
if(!PAISES[pais])pais=detectarPais();
<<<<<<< 564739f0dc1a4e9f0fc7567738c78caf1459d78a
const local=v=>{const c=PAISES[pais][1],t=tasas&&tasas[c];if(c==='MXN'||!t)return'';return' (≈ '+c+' '+(Number(v)*t).toLocaleString('es-MX',{maximumFractionDigits:['COP','CLP','PYG','ARS','CRC'].includes(c)?0:2})+')'};
const money=v=>'$'+Number(v).toLocaleString('es-MX')+' MXN'+local(v);
const selPais=()=>`<label class="pais">Tu país<select id="selPais">${Object.entries(PAISES).map(([k,x])=>`<option value="${k}"${k===pais?' selected':''}>${x[0]} · ${x[1]}</option>`).join('')}</select></label><p class="hint">La conversión es aproximada; el pago debe llegar en MXN exactos. <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">Rates By Exchange Rate API</a></p>`;
document.addEventListener('change',e=>{if(e.target.id!=='selPais')return;pais=e.target.value;try{localStorage.setItem('dz_pais',pais)}catch(x){}renderPrice()});
fetch('https://open.er-api.com/v6/latest/MXN').then(r=>r.json()).then(j=>{if(j.result==='success'){tasas=j.rates;if($('#priceBox'))renderPrice()}}).catch(()=>{});
const fdate=d=>new Date(d).toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'});
=======
const NOFRAC=['COP','CLP','PYG','ARS','CRC'];
const fxTxt=v=>{const c=PAISES[pais][1],t=tasas&&tasas[c];if(c==='MXN'||!t)return'';return'≈ '+c+' '+(Number(v)*t).toLocaleString(I18N.loc,{maximumFractionDigits:NOFRAC.includes(c)?0:2})};
const local=v=>{const x=fxTxt(v);return x?' ('+x+')':''};
const mxn=v=>'$'+Number(v).toLocaleString(I18N.loc)+' MXN';
const money=v=>mxn(v)+local(v);
/* Para pantallas (HTML): monto en MXN y, debajo, la equivalencia en la moneda del país */
const moneyH=v=>{const x=fxTxt(v);return mxn(v)+(x?`<small class="fx">${x}</small>`:'')};
const selPais=()=>`<label class="pais">Tu país<select id="selPais">${Object.entries(PAISES).map(([k,x])=>`<option value="${k}"${k===pais?' selected':''}>${x[0]} · ${x[1]}</option>`).join('')}</select></label>
 <p class="hint">${ic(ICO.info,15)}<span>La conversión es aproximada; el pago debe llegar en MXN exactos.</span></p>
 <p class="credit">${ic(ICO.dollar,14)}<span>Tasas de cambio · <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">Rates By Exchange Rate API</a></span></p>`;
document.addEventListener('change',e=>{if(e.target.id!=='selPais')return;pais=e.target.value;try{localStorage.setItem('dz_pais',pais)}catch(x){}renderPrice()});
fetch('https://open.er-api.com/v6/latest/MXN').then(r=>r.json()).then(j=>{if(j.result==='success'){tasas=j.rates;if($('#priceBox'))renderPrice()}}).catch(()=>{});
const fdate=d=>new Date(d).toLocaleDateString(I18N.loc,{day:'numeric',month:'long',year:'numeric'});
>>>>>>> Update style.css, discord-bot.png and five other files
const ic=(p,s=20,w=1.9)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const CHK=(s=16)=>`<svg class="ckm" width="${s}" height="${s}" viewBox="0 0 24 24"><path class="ckp" pathLength="1" d="M5.500 12.500l4.200 4.200L18.500 8"/></svg>`;
const okc=(s=22)=>`<span class="okc" style="width:${s+14}px;height:${s+14}px">${CHK(s)}</span>`;
const tk=(s=15)=>`<span class="tk">${CHK(s)}</span>`;
const ICO={
 send:'<path d="M21 3L10.500 13.500M21 3l-6.500 18-4-7.500L3 9.500z"/>',
 receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9.500 8.500h5M9.500 12h5"/>',
 box:'<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z"/><path d="M4 7.500l8 4.500 8-4.500M12 12v9"/>',
 tag:'<path d="M3.500 3.500h8.200l8.800 8.800a1.800 1.800 0 0 1 0 2.500l-5.700 5.700a1.800 1.800 0 0 1-2.500 0L3.500 11.700z"/><circle cx="8" cy="8" r="1.300"/>',
 pen:'<path d="M12 20h9M16.500 3.500a2.100 2.100 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9.500 12h5M9.500 16h5"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3.500 6h.01M3.500 12h.01M3.500 18h.01"/>',
 coupon:'<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M15 7v10" stroke-dasharray="2 2.500"/>',
 bank:'<path d="M3 10l9-6 9 6M5 10v8M9.500 10v8M14.500 10v8M19 10v8M3 20h18"/>',
 store:'<path d="M4 9l1.500-5h13L20 9"/><path d="M4 9a2.670 2.670 0 0 0 5.330 0 2.670 2.670 0 0 0 5.340 0A2.670 2.670 0 0 0 20 9"/><path d="M5 12v8h14v-8M10 20v-4.500h4V20"/>',
 cash:'<rect x="2.500" y="6" width="19" height="12" rx="3"/><circle cx="12" cy="12" r="2.500"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 camera:'<path d="M4 8h3l1.500-2.500h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.500"/>',
 mail:'<rect x="3.500" y="5.500" width="17" height="13" rx="3"/><path d="M4.500 7.500l7.500 6 7.500-6"/>',
 shield:'<path d="M12 3l7 2.600v5.400c0 4.600-3 8-7 10-4-2-7-5.400-7-10V5.600z"/><path d="M9 12l2 2 4-4"/>',
 download:'<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14"/>',
 user:'<circle cx="12" cy="8" r="3.800"/><path d="M4.500 20c.9-3.800 3.700-6 7.500-6s6.600 2.200 7.500 6"/>',
 hash:'<path d="M9 4L7 20M17 4l-2 16M4 9h16M4 15h16"/>',
 dollar:'<path d="M12 3v18M16 7.500c-.8-1-2.200-1.500-4-1.500-2.200 0-3.800 1-3.800 2.800 0 4 8 2 8 6 0 1.800-1.700 2.800-4.200 2.800-1.800 0-3.300-.6-4.300-1.800"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7.500V12l3 2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 code:'<path d="M8.500 7L3.500 12l5 5M15.500 7l5 5-5 5"/>'
};
const BANKS=[['BBVA','#004481','B','bbva'],['Santander','#ec0000','S','santander'],['Banorte','#eb0029','N','banorte'],['Banamex','#0b4aa2','C','banamex'],['HSBC','#db0011','H','hsbc'],['Scotiabank','#ec111a','S','scotiabank'],['Mercado Pago','#009ee3','M','mercadopago'],['Spin by OXXO','#e30613','S','spin'],['Banco del Bienestar','#9f2241','B','bienestar']];
const bankLogo=(slug)=>`<img src="images/bancos/${slug}.svg" alt="" loading="lazy" onerror="if(!this.dataset.p){this.dataset.p=1;this.src='images/bancos/${slug}.png'}else{this.remove()}">`;
const STORES=['OXXO','Soriana','Chedraui','Kiosko','Systienda'];
const EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const XI='<path d="M6 6l12 12M18 6L6 18"/>';
const bov=$('#bov'),bBody=$('#bBody'),stepsEl=$('#steps'),bSub=$('#bSub');
let order=null,key='',draft=null,ui=null,curType='web',pollId=0,busy=false;
const memStore={};
const store={
 get(k){try{const r=localStorage.getItem(k);return r?JSON.parse(r):null}catch(e){return memStore[k]??null}},
 set(k,v){memStore[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
 del(k){delete memStore[k];try{localStorage.removeItem(k)}catch(e){}}
};
const remember=(id,k)=>{store.set('dz_order',{id,key:k});const ids=(store.get('dz_ids')||[]).filter(x=>x.id!==id);ids.unshift({id,key:k});store.set('dz_ids',ids.slice(0,30))};
const forgetOrder=()=>store.del('dz_order');
const newUI=oid=>({oid:oid||'',negOpen:false,negMsg:'',negInfo:false,negBusy:false,editOpen:false,eT:'',eD:'',eE:'',eErr:'',eBusy:false,file:null,url:'',name:'',err:'',up:'none',pct:0,sending:false,sent:false});
const newDraft=type=>({type,email:'',title:'',details:'',err:''});
const T=()=>SHOP.types[(order||{type:curType}).type];
const LIVE=['pending','approved','payment_review','in_progress'];

async function call(method,path,body){
 if(!window.DZ)throw new Error(I18N.t('No se cargó js/store.js. Revisa que la carpeta js/ esté completa.'));
 return window.DZ.orders(method,path,body)
}
const upload=(path,body,onp)=>new Promise((res,rej)=>{
 let p=0;const iv=setInterval(()=>{p=Math.min(90,p+15);onp(p)},60);
 call('POST',path,body).then(r=>{clearInterval(iv);onp(100);setTimeout(()=>res(r),120)},e=>{clearInterval(iv);rej(e)})
});
async function act(action,body){
 busy=true;
 try{const r=await call('POST','/'+order.id+'/'+action,Object.assign({key},body||{}));applyOrder(r.order);return r.order}
 finally{busy=false}
}

stepsEl.querySelectorAll('li').forEach((li,i)=>{li.querySelector('.sn').innerHTML=`<span class="i-ic">${ic([ICO.send,ICO.receipt,ICO.box][i],20)}</span><span class="i-ck">${CHK(20)}</span><span class="i-x">${ic(XI,20,2.6)}</span>`});
function setStepper(n,all,rej,warn){const rs=rej===true?1:rej||0;stepsEl.querySelectorAll('li').forEach(li=>{const s=+li.dataset.s;li.className=rs&&s===rs?'rej':all||s<n?'done':(s===n&&!rs)?'cur'+(warn?' warn':''):''})}
const statusHTML=(k,t,s)=>`<div class="stat">${k==='ok'?okc(40).replace('class="okc"','class="okc okbig"').replace(/style="[^"]*"/,''):'<span class="spinbig"></span>'}<h4>${t}</h4><p>${s}</p></div>`;
const supportHref=(extra)=>`mailto:${MAIL}?subject=${encodeURIComponent(I18N.t('Soporte - Pedido')+' '+order.id)}&body=${encodeURIComponent(`${I18N.t('Hola, escribo por mi pedido')} ${order.id}.\n\n${I18N.t('Tipo')}: ${I18N.t(T().full)}\n${I18N.t('Proyecto')}: ${order.title}\n${extra||''}\n`)}`;

function render(){
 if(!order){setStepper(1);viewForm();bBody.scrollTop=0;return}
 const st=order.status;
 if(st==='rejected'){setStepper(1,false,true);viewRejected()}
 else if(st==='pending'){setStepper(1);viewPending()}
 else if(st==='approved'||st==='payment_review'){setStepper(2);viewConfirm()}
 else if(st==='in_progress'){setStepper(3,false,0,!!order.delay);viewDelivery()}
 else if(st==='project_cancelled'){setStepper(3,false,3);viewCancelled()}
 else if(st==='delivered'){setStepper(3,true);viewDelivery()}
 else{forgetOrder();order=null;draft=newDraft(curType);ui=newUI();setStepper(1);viewForm()}
 bBody.scrollTop=0
}

function viewForm(){
 const t=T();bSub.textContent=t.full;
 if(ui.sending){bBody.innerHTML=statusHTML('spin','Enviando tu pedido…','Un momento, por favor.');return}
 bBody.innerHTML=`<div id="fmWrap"><div class="btype" style="--tc:${t.color}"><span class="bti">${ic(t.icon,22)}</span><div><b>${t.full}</b><small>Cuéntanos qué necesitas</small></div></div>
 <label class="fl2"><span>${ic(ICO.mail,18)}Correo electrónico</span><div class="fw" id="fwE">${ic(ICO.mail,20)}<input id="pE" type="email" maxlength="120" autocomplete="email" inputmode="email" placeholder="tucorreo@ejemplo.com" value="${esc(draft.email)}"></div></label>
 <label class="fl2"><span>${ic(ICO.tag,18)}Título del proyecto</span><div class="fw" id="fwT">${ic(ICO.pen,20)}<input id="pT" maxlength="60" autocomplete="off" placeholder="Ej. Espada de fuego para mi Add-On" value="${esc(draft.title)}"></div><em class="cnt" id="cT"></em></label>
 <label class="fl2"><span>${ic(ICO.doc,18)}Detalles del proyecto</span><div class="fw" id="fwD">${ic(ICO.list,20)}<textarea id="pD" rows="5" maxlength="600" placeholder="Describe lo que quieres: funciones, estilo, referencias, fechas…">${esc(draft.details)}</textarea></div><em class="cnt" id="cD"></em></label>
 <p class="herr" id="hErr"></p>
 <button class="bbtn" id="bSend">${ic(ICO.send,20,2.1)}Enviar pedido</button>
 <button class="blink" id="bCancel">Cancelar pedido</button></div>`;
 const pE=$('#pE'),pT=$('#pT'),pD=$('#pD');
 const cnt=()=>{$('#cT').textContent=pT.value.length+'/60';$('#cD').textContent=pD.value.length+'/600'};
 cnt();
 pE.oninput=()=>{draft.email=pE.value};
 pT.oninput=()=>{draft.title=pT.value;cnt()};
 pD.oninput=()=>{draft.details=pD.value;cnt()};
 const bad=(id,m)=>{const w=$(id);w.classList.remove('err');void w.offsetWidth;w.classList.add('err');$('#hErr').innerHTML=ic(ICO.info,16)+esc(m)};
 if(draft.err){$('#hErr').innerHTML=ic(ICO.info,16)+esc(draft.err);draft.err=''}
 $('#bSend').onclick=async()=>{
  const em=pE.value.trim(),ti=pT.value.trim(),de=pD.value.trim();
  if(!EMAIL_RE.test(em))return bad('#fwE','Escribe un correo electrónico válido.');
  if(ti.length<3)return bad('#fwT','Escribe un título de al menos 3 letras.');
  if(de.length<15)return bad('#fwD','Cuéntanos un poco más: mínimo 15 caracteres.');
  draft.email=em;draft.title=ti;draft.details=de;
  ui.sending=true;render();
  try{
   const r=await call('POST','',{type:draft.type,email:em,title:ti,details:de});
   order=r.order;key=r.key;remember(order.id,key);ui=newUI(order.id);ui.sent=true;draft=null;render();
   const o=order;setTimeout(()=>{if(order===o&&ui.sent){ui.sent=false;render();startPoll()}},1300)
  }catch(e){ui.sending=false;draft.err=e.message;render()}
 };
 $('#bCancel').onclick=cancelOrder
}
async function cancelOrder(){
 if(order){
  try{await call('POST','/'+order.id+'/cancel',{key})}catch(e){toast(e.message);return}
  forgetOrder();order=null
 }
 draft=null;ui=null;closeBuy();toast('Pedido cancelado')
}
function viewPending(){
 const t=T();bSub.textContent=t.full;
 if(ui.sent){bBody.innerHTML=statusHTML('ok','¡Pedido enviado!','Ahora espera la aprobación del pedido.');return}
 bBody.innerHTML=`${statusHTML('spin','Esperando aprobación','Tu pedido fue enviado. Cuando lo aprueben podrás continuar con el pago.')}
 <div class="bc ordc" style="--tc:${t.color}"><span class="bti">${ic(t.icon,22)}</span><div><b class="ot">${esc(order.title)}</b><p class="od">${esc(cut(order.details,120))}</p><small>${t.full} · ${order.id}</small></div></div>
 <div class="bc"><div class="kv"><span>${ic(ICO.hash,16)}Código</span><b class="mono">${order.id}</b><button class="cp" data-k="id">Copiar</button></div><div class="kv"><span>${ic(ICO.mail,16)}Correo</span><b>${esc(order.email)}</b></div>
 <p class="hint">${ic(ICO.info,15)}<span>Puedes cerrar esta ventana: tu pedido queda guardado en este dispositivo. Vuelve a abrir Comprar para ver cómo va.</span></p></div>
 <button class="blink" id="bCancel">Cancelar pedido</button>`;
 bBody.querySelector('.cp').onclick=e=>copy(order.id,e.currentTarget);
 $('#bCancel').onclick=cancelOrder
}
function viewRejected(){
 const t=T();bSub.textContent=t.full;
 bBody.innerHTML=`<div class="stat"><span class="xbig">${ic(XI,42,2.8)}</span><h4>Pedido rechazado</h4><p>Tu pedido fue rechazado.</p></div>
 ${order.rejectReason?`<p class="hint bad" style="justify-content:center">${ic(ICO.info,15)}<span>${esc(order.rejectReason)}</span></p>`:''}
 <div class="bc ordc" style="--tc:${t.color}"><span class="bti">${ic(t.icon,22)}</span><div><b class="ot">${esc(order.title)}</b><p class="od">${esc(cut(order.details,120))}</p><small>${t.full} · ${order.id}</small></div></div>
 <div class="bc"><div class="duo"><a class="b2" href="${supportHref()}">${ic(ICO.mail,20)}Contactar con el Soporte</a><button class="b2 alt" id="newOrd">${ic(ICO.plus,20,2.1)}Nuevo pedido</button></div></div>`;
 $('#newOrd').onclick=()=>{forgetOrder();order=null;draft=newDraft(curType);ui=newUI();render()}
}

function viewCancelled(){
 const t=T();bSub.textContent=t.full;const c=order.cancel||{};
 bBody.innerHTML=`<div class="stat"><span class="xbig">${ic(XI,42,2.8)}</span><h4>Comisión cancelada</h4><p>Tu comisión fue cancelada. Se te devolverá tu dinero.</p></div>
 <div class="nbox bad">${ic(ICO.info,18)}<div><b>Reembolso: ${money(c.amount!=null?c.amount:order.price.total)}</b>${c.reason?`<span>${esc(c.reason)}</span>`:''}<span>Escribe a Soporte con tu código <b class="mono">${order.id}</b> para coordinar la devolución.</span></div></div>
 <div class="bc ordc" style="--tc:${t.color}"><span class="bti">${ic(t.icon,22)}</span><div><b class="ot">${esc(order.title)}</b><p class="od">${esc(cut(order.details,120))}</p><small>${t.full} · ${order.id}</small></div></div>
 <div class="bc"><div class="duo"><a class="b2" href="${supportHref(I18N.t('Mi comisión fue cancelada y quiero coordinar mi reembolso de')+' '+money(c.amount!=null?c.amount:order.price.total)+'.\n')}">${ic(ICO.mail,20)}Contactar con el Soporte</a><button class="b2 alt" id="newOrd">${ic(ICO.plus,20,2.1)}Nuevo pedido</button></div></div>`;
 $('#newOrd').onclick=()=>{forgetOrder();order=null;draft=newDraft(curType);ui=newUI();render()}
}

function viewConfirm(){
 const t=T();bSub.textContent=t.full;
 const nu=SHOP.nu,clabe=nu.clabe.replace(/(\d{4})(?=\d)/g,'$1 ');
 bBody.innerHTML=`<div class="cgrid"><div class="ccol">
 <div class="bc ordc" style="--tc:${t.color}"><span class="bti">${ic(t.icon,22)}</span><div><b class="ot">${esc(order.title)}</b><p class="od">${esc(cut(order.details,120))}</p><small>${t.full} · ${order.id}</small></div></div>
 <div class="bc" id="editBox"></div>
 <div class="bc" id="priceBox"></div>
 <div class="bc"><h5>${ic(ICO.coupon,20)}Cupón de descuento</h5><div class="cpn"><div class="fw" id="fwC">${ic(ICO.coupon,20)}<input id="cpIn" autocomplete="off" maxlength="20" placeholder="Escribe tu cupón"></div><button id="cpBtn">Aplicar</button></div><p class="hint" id="cpMsg">${ic(ICO.info,15)}<span>Si tienes un cupón, escribe su código y toca Aplicar.</span></p></div>
 <div class="bc"><div class="duo"><a class="b2" id="supA" href="#">${ic(ICO.mail,20)}Contactar con el Soporte</a><button class="b2 alt" id="negBtn">${ic(ICO.tag,20)}Negociar Precio</button></div><div id="negBox"></div></div>
 </div><div class="ccol">
 <div class="bc"><div class="nuh"><span class="nul">nu<img src="images/bancos/nu.svg" alt="" onerror="if(!this.dataset.p){this.dataset.p=1;this.src='images/bancos/nu.png'}else{this.remove()}"></span><div><b>Transferencia a Nu</b><small>Nu México (Nubank)</small></div></div>
 <div class="kv"><span>${ic(ICO.user,16)}Titular</span><b>${esc(nu.titular)}</b></div>
 <div class="kv wrap"><span>${ic(ICO.hash,16)}CLABE</span><b class="mono">${clabe}</b><button class="cp" data-k="clabe">Copiar</button></div>
 <div class="kv"><span>${ic(ICO.doc,16)}Concepto</span><b>${order.id}</b><button class="cp" data-k="concept">Copiar</button></div>
 <div class="kv"><span>${ic(ICO.dollar,16)}Monto exacto</span><b id="nuAmt"></b><button class="cp" data-k="amount">Copiar</button></div>
 ${nu.deposito?`<div class="kv wrap"><span>${ic(ICO.cash,16)}Código de depósito</span><b class="mono">${esc(nu.deposito)}</b><button class="cp" data-k="dep">Copiar</button></div>`:''}
 <p class="hint">${ic(ICO.info,15)}<span>Los pagos se hacen fuera de esta web. Aquí solo te damos los datos para transferir.</span></p></div>
 <div class="bc"><h5>${ic(ICO.bank,20)}Dónde puedes pagar</h5>
 <p class="gh">${ic(ICO.bank,16)}Transferencia SPEI desde tu banco</p><div class="chs">${BANKS.map(b=>`<span class="pc"><i style="background:${b[1]}">${b[2]}${bankLogo(b[3])}</i>${b[0]}</span>`).join('')}</div>
 <p class="hint">${ic(ICO.info,15)}<span>Sirve cualquier banco o cartera con SPEI, a cualquier hora.</span></p>
 <p class="gh">${ic(ICO.store,16)}Depósito en efectivo en tiendas</p><div class="chs">${STORES.map(s=>`<span class="pc st">${ic(ICO.store,15)}${s}</span>`).join('')}</div>
 <p class="hint">${ic(ICO.info,15)}<span>Pide a Soporte el código de depósito. Hasta $5,000 MXN por operación y el comercio puede cobrar comisión. Para montos mayores usa SPEI.</span></p>
 <p class="gh">${ic(ICO.globe,16)}Desde Estados Unidos</p><div class="chs"><span class="pc st">${ic(ICO.send,15)}Félix Pago</span></div>
 <p class="gh">${ic(ICO.globe,16)}Desde Colombia y otros países</p><div class="chs">${INTL.map(x=>`<a class="pc st lk" href="${x[1]}" target="_blank" rel="noopener noreferrer">${ic(ICO.send,15)}${x[0]} ↗</a>`).join('')}</div>
 <div class="kv wrap"><span>${ic(ICO.user,16)}Teléfono (solo si te lo piden)</span><b class="mono">+52 833 189 6698</b><button class="cp" data-k="phone">Copiar</button></div>
 <p class="hint">${ic(ICO.info,15)}<span>Toca un servicio para pagar en su web. Envía a la CLABE y titular de arriba; deben llegar exactamente los pesos mexicanos (MXN) de tu pedido. Después sube aquí tu comprobante.</span></p></div>
 <div class="bc" id="proofBox"></div>
 </div></div>${order.status==='approved'?'<button class="blink" id="bCancel">Cancelar pedido</button>':''}`;
 const bc=$('#bCancel');if(bc)bc.onclick=cancelOrder;
 renderEdit();renderPrice();renderNeg();renderProof();bindConfirm()
}
function renderEdit(){
 const b=$('#editBox');if(!b)return;
 const can=order.status==='approved',nm=T().name;
 if(!ui.editOpen){
  b.innerHTML=`<h5>${ic(ICO.pen,20)}Descripción de tu ${nm}</h5>
   <div class="kv col"><span>${ic(ICO.tag,16)}Título</span><b>${esc(order.title)}</b></div>
   <div class="kv col"><span>${ic(ICO.doc,16)}Detalles</span><b class="pre">${esc(order.details)}</b></div>
   <div class="kv col"><span>${ic(ICO.mail,16)}Correo</span><b>${esc(order.email)}</b></div>
   ${can?`<button class="b2 alt" id="edOpen" style="width:100%;margin-top:12px">${ic(ICO.pen,18)}Editar descripción</button>
   <p class="hint">${ic(ICO.info,15)}<span>Puedes cambiar el título, los detalles o el correo hasta que envíes tu comprobante de pago.</span></p>`
   :`<p class="hint">${ic(ICO.info,15)}<span>Ya enviaste tu pago, así que la descripción quedó fija. Si necesitas un cambio, escribe a Soporte.</span></p>`}`;
  const o=$('#edOpen');if(o)o.onclick=()=>{ui.editOpen=true;ui.eT=order.title;ui.eD=order.details;ui.eE=order.email;ui.eErr='';renderEdit();const f=$('#eT');if(f)f.focus()};
  return
 }
 b.innerHTML=`<h5>${ic(ICO.pen,20)}Editar descripción</h5>
  <label class="fl2"><span>${ic(ICO.tag,18)}Título del proyecto</span><div class="fw" id="fwET">${ic(ICO.pen,20)}<input id="eT" maxlength="60" autocomplete="off" value="${esc(ui.eT)}"></div><em class="cnt" id="ecT"></em></label>
  <label class="fl2"><span>${ic(ICO.doc,18)}Detalles del proyecto</span><div class="fw" id="fwED">${ic(ICO.list,20)}<textarea id="eD" rows="5" maxlength="600">${esc(ui.eD)}</textarea></div><em class="cnt" id="ecD"></em></label>
  <label class="fl2"><span>${ic(ICO.mail,18)}Correo electrónico</span><div class="fw" id="fwEE">${ic(ICO.mail,20)}<input id="eE" type="email" maxlength="120" autocomplete="email" inputmode="email" value="${esc(ui.eE)}"></div></label>
  <p class="herr" id="eErr">${esc(ui.eErr)}</p>
  <div class="duo"><button class="b2" id="edSave" ${ui.eBusy?'disabled':''}>${ic(ICO.shield,18)}Guardar cambios</button><button class="b2 alt" id="edCancel">Cancelar</button></div>
  <p class="hint">${ic(ICO.info,15)}<span>El precio no cambia solo: si el cambio es grande, el desarrollador podría ajustarlo antes de que pagues.</span></p>`;
 const cnt=()=>{$('#ecT').textContent=$('#eT').value.length+'/60';$('#ecD').textContent=$('#eD').value.length+'/600'};cnt();
 $('#eT').oninput=e=>{ui.eT=e.target.value;cnt()};$('#eD').oninput=e=>{ui.eD=e.target.value;cnt()};$('#eE').oninput=e=>{ui.eE=e.target.value};
 $('#edCancel').onclick=()=>{ui.editOpen=false;ui.eErr='';renderEdit()};
 $('#edSave').onclick=async()=>{
  const bad=(id,m)=>{ui.eErr=m;$('#eErr').textContent=m;const w=$(id);w.classList.remove('err');void w.offsetWidth;w.classList.add('err')};
  const t=ui.eT.trim(),d=ui.eD.trim(),m=ui.eE.trim().toLowerCase();
  if(t.length<3)return bad('#fwET','Escribe un título de al menos 3 letras.');
  if(d.length<15)return bad('#fwED','Cuéntanos un poco más: mínimo 15 caracteres.');
  if(!EMAIL_RE.test(m))return bad('#fwEE','Escribe un correo electrónico válido.');
  ui.eBusy=true;$('#edSave').disabled=true;
  try{
   await act('edit',{title:t,details:d,email:m});
   ui.editOpen=false;ui.eErr='';toast('Cambios guardados');
   const ot=bBody.querySelector('.ordc .ot'),od=bBody.querySelector('.ordc .od');
   if(ot)ot.textContent=order.title;if(od)od.textContent=cut(order.details,120)
  }catch(e){ui.eErr=e.message}
  ui.eBusy=false;if(order&&order.status==='approved'){renderEdit()}else render()
 }
}
function renderPrice(){
 const p=order.price,r=(a,b,cl)=>`<div class="prow ${cl||''}"><span>${a}</span><b>${b}</b></div>`;
 let rows='';
<<<<<<< 564739f0dc1a4e9f0fc7567738c78caf1459d78a
 if(p.negotiated){rows=r('Precio evaluado',money(p.evalPrice),'was')+r(`${ic(ICO.tag,16)}Precio negociado ${tk(14)}`,money(p.total),'ok')}
 else{rows=p.custom?r('Precio asignado',money(p.evalPrice)):r('Precio base',money(p.base));if(!p.custom&&p.extra)rows+=r('Complejidad del pedido','+'+money(p.extra));if(order.coupon)rows+=r(`${ic(ICO.coupon,16)}Cupón ${esc(order.coupon.code)} (−${order.coupon.pct}%) ${tk(14)}`,'−'+money(p.disc),'ok')}
 $('#priceBox').innerHTML=`<h5>${ic(ICO.dollar,20)}Precio evaluado ${tk(18)}</h5>${rows}<div class="ptot"><span>Total a pagar</span><b id="totV">${money(p.total)}</b></div>`+selPais();
=======
 if(p.negotiated){rows=r('Precio evaluado',moneyH(p.evalPrice),'was')+r(`${ic(ICO.tag,16)}Precio negociado ${tk(14)}`,moneyH(p.total),'ok')}
 else{rows=p.custom?r('Precio asignado',moneyH(p.evalPrice)):r('Precio base',moneyH(p.base));if(!p.custom&&p.extra)rows+=r('Complejidad del pedido','+'+moneyH(p.extra));if(order.coupon)rows+=r(`${ic(ICO.coupon,16)}Cupón ${esc(order.coupon.code)} (−${order.coupon.pct}%) ${tk(14)}`,'−'+moneyH(p.disc),'ok')}
 $('#priceBox').innerHTML=`<h5>${ic(ICO.dollar,20)}Precio evaluado ${tk(18)}</h5>${rows}<div class="ptot"><span>Total a pagar</span><b id="totV">${moneyH(p.total)}</b></div>`+selPais();
>>>>>>> Update style.css, discord-bot.png and five other files
 const am=$('#nuAmt');if(am)am.textContent=money(p.total);
 const sa=$('#supA');if(sa)sa.href=supportHref(`Precio actual: ${money(p.total)}\n`)
}
function renderNeg(){
 const b=$('#negBox'),n=order.neg,btn=$('#negBtn'),s=n.state;
 if(!b)return;
 btn.disabled=s==='accepted'||s==='pending'||s==='counter'||order.status!=='approved'||ui.negBusy||(s==='rejected'&&n.tries>=2);
 const open=ui.negOpen&&(s==='none'||s==='rejected')&&order.status==='approved';
 if(open){
  b.innerHTML=`<div class="neg"><p>Dinos qué precio te parece justo y lo revisamos.</p><div class="fw" id="fwO">${ic(ICO.dollar,20)}<input id="offIn" inputmode="decimal" autocomplete="off" placeholder="Ej. 300"><span class="cur">MXN</span></div>${ui.negMsg?`<p class="hint ${ui.negInfo?'':'bad'}">${ic(ICO.info,15)}<span>${esc(ui.negMsg)}</span></p>`:''}<button class="bbtn sm" id="offSend" ${ui.negBusy?'disabled':''}>${ic(ICO.send,18,2.1)}Enviar oferta</button></div>`;
  const go=async()=>{
   const raw=$('#offIn').value.replace(/[^0-9.,]/g,'').replace(',','.');
   const v=Math.round(parseFloat(raw));
   const err=m=>{const w=$('#fwO');w.classList.remove('err');void w.offsetWidth;w.classList.add('err');ui.negMsg=m;ui.negInfo=false;renderNeg()};
   if(!isFinite(v)||v<1||v>1000000)return err('Escribe un precio válido en pesos.');
   if(v>=order.price.sub){ui.negMsg='Ese monto es igual o mayor al precio actual, así que lo dejamos como está.';ui.negInfo=true;renderNeg();return}
   ui.negBusy=true;ui.negMsg='';renderNeg();
   try{await act('negotiate',{offer:v});ui.negOpen=false}
   catch(e){ui.negMsg=e.message;ui.negInfo=false}
   ui.negBusy=false;renderNeg()
  };
  $('#offSend').onclick=go;$('#offIn').onkeydown=e=>{if(e.key==='Enter')go()};
  return
 }
 if(s==='none'){b.innerHTML='';return}
 if(s==='pending'){b.innerHTML=`<div class="neg"><div class="stat"><span class="spinbig"></span><h4>Revisando tu oferta…</h4><p>Pediste ${money(n.offer)}. Te responderemos aquí mismo.</p></div></div>`;return}
 if(s==='accepted'){b.innerHTML=`<div class="okrow">${okc(18)}<div><b>¡Oferta aceptada!</b><small>Tu nuevo precio es ${money(n.price)}.</small></div></div>`;return}
 if(s==='counter'){
  b.innerHTML=`<div class="neg"><p>No llegamos a ese precio, pero te proponemos:</p><div class="bigp">${money(n.counter)}</div><div class="duo"><button class="b2" id="cAcc">${ic(ICO.shield,18)}Aceptar</button><button class="b2 alt" id="cRej">Rechazar</button></div></div>`;
  const fx=async a=>{busy=true;$('#cAcc').disabled=$('#cRej').disabled=true;try{await act('counter',{accept:a})}catch(e){toast(e.message);renderNeg()}};
  $('#cAcc').onclick=()=>fx(true);$('#cRej').onclick=()=>fx(false);
  return
 }
 if(s==='rejected'){
  b.innerHTML=`<div class="okrow bad"><span class="okc">${ic(XI,18,2.6)}</span><div><b>No pudimos aceptar esa oferta</b><small>El precio se mantiene en ${money(order.price.total)}. ${n.tries<2?'Puedes intentar una vez más.':'Ya usaste tus intentos.'}</small></div></div>${n.tries<2&&order.status==='approved'?`<button class="b2 alt" id="again" style="margin-top:12px;width:100%">${ic(ICO.tag,18)}Intentar de nuevo</button>`:''}`;
  const a=$('#again');if(a)a.onclick=()=>{ui.negOpen=true;ui.negMsg='';renderNeg()}
 }
}
function syncCoupon(){
 const i=$('#cpIn'),b=$('#cpBtn'),m=$('#cpMsg');
 if(!i)return;
 const s=order.neg.state,locked=order.status!=='approved'||s==='pending'||s==='counter';
 if(order.neg.price!=null){i.value='';i.disabled=true;b.disabled=true;b.textContent='Aplicar';m.className='hint';m.innerHTML=`${ic(ICO.info,15)}<span>El cupón no se combina con un precio negociado.</span>`}
 else if(order.coupon){i.value=order.coupon.code;i.disabled=true;b.disabled=true;b.innerHTML=`${CHK(16)}Aplicado`;m.className='hint good';m.innerHTML=`${tk(15)}<span>Cupón aplicado: −${order.coupon.pct}% de descuento.</span>`}
 else{i.disabled=locked;b.disabled=locked;b.textContent='Aplicar'}
}
function bindConfirm(){
 syncCoupon();
 $('#cpBtn').onclick=async()=>{
  const i=$('#cpIn'),m=$('#cpMsg'),code=i.value.trim();
  const bad=t=>{const w=$('#fwC');w.classList.remove('err');void w.offsetWidth;w.classList.add('err');m.className='hint bad';m.innerHTML=`${ic(ICO.info,15)}<span>${esc(t)}</span>`};
  if(!code)return bad('Escribe un cupón primero.');
  $('#cpBtn').disabled=true;
  try{
   await act('coupon',{code});
   $('#fwC').classList.remove('err');
   const tv=$('#totV');if(tv)tv.animate([{transform:'scale(1.15)',color:'#3ad46a'},{transform:'none',color:'#fff'}],{duration:500})
  }catch(e){bad(e.message);$('#cpBtn').disabled=false}
 };
 $('#cpIn').onkeydown=e=>{if(e.key==='Enter')$('#cpBtn').click()};
 $('#negBtn').onclick=()=>{const s=order.neg.state;if(s==='none'||s==='rejected'){ui.negOpen=!ui.negOpen;ui.negMsg='';renderNeg();if(ui.negOpen){const f=$('#offIn');if(f)f.focus()}}};
 bBody.querySelectorAll('.cp').forEach(b=>b.onclick=()=>{
  const v={clabe:SHOP.nu.clabe,concept:order.id,amount:String(order.price.total),dep:SHOP.nu.deposito,phone:'+528331896698'}[b.dataset.k];
  copy(v,b)
 })
}
function readImage(file){
 const fail=()=>new Error('No pudimos leer bien la imagen. Sube una foto o captura más clara.');
 return new Promise((res,rej)=>{
  const fr=new FileReader();
  fr.onerror=()=>rej(fail());
  fr.onload=()=>{
   const im=new Image();
   im.onerror=()=>rej(fail());
   im.onload=()=>{
    const w=im.naturalWidth,h=im.naturalHeight;
    if(w<200||h<200)return rej(fail());
    const k=Math.min(1,1280/Math.max(w,h)),c=document.createElement('canvas');
    c.width=Math.round(w*k);c.height=Math.round(h*k);
    const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);
    res(c.toDataURL('image/jpeg',.7))
   };
   im.src=fr.result
  };
  fr.readAsDataURL(file)
 })
}
function renderProof(){
 const b=$('#proofBox');
 if(!b)return;
 const p=order.proof,head=`<h5>${ic(ICO.camera,20)}Comprobante de pago</h5>`;
 if(order.status==='payment_review'){
  b.innerHTML=head+`<div class="stat"><span class="spinbig"></span><h4>Esperando la aprobación del pago</h4><p>Esto puede tardar unos minutos o unas horas</p></div>`+
   (ui.url?`<div class="prev"><img src="${ui.url}" alt="Comprobante enviado"><div><b>Comprobante enviado</b><small>${esc(ui.name)}</small></div></div>`:`<div class="okrow">${okc(18)}<div><b>Comprobante enviado</b><small>Pago por ${money(order.price.total)}</small></div></div>`)+
   `<p class="hint">${ic(ICO.info,15)}<span>El Desarrollador confirma tu pago manualmente. Puedes cerrar esta ventana y volver más tarde.</span></p>`;
  return
 }
 if(ui.up==='uploading'){b.innerHTML=head+`<div class="prev"><img src="${ui.url}" alt=""><div><b>Subiendo comprobante…</b><small id="upPct">${ui.pct}%</small></div></div><div class="pbar"><i id="upBar" style="width:${ui.pct}%"></i></div>`;return}
 const blocked=order.neg.state==='pending'||order.neg.state==='counter';
 const rej=p.state==='resend'?`<div class="nbox warn">${ic(ICO.info,18)}<div><b>Vuelve a subir tu comprobante</b><span>No pudimos verificar tu comprobante o factura de pago. Sube de nuevo una foto o captura clara.</span>${p.note?`<span>${esc(p.note)}</span>`:''}</div></div>`
  :p.state==='rejected'?`<div class="nbox bad">${ic(ICO.info,18)}<div><b>Tu pago no llegó</b><span>Debes realizar el pago nuevamente o contactar con Soporte. Cuando pagues, sube aquí tu nuevo comprobante.</span>${p.note?`<span>${esc(p.note)}</span>`:''}</div></div>`:'';
 b.innerHTML=head+rej+(ui.up==='none'
  ?`<div class="up" id="upZone" ${blocked?'style="opacity:.5;pointer-events:none"':''}>${ic(ICO.camera,32)}<b>Subir foto de comprobante</b><small>Una captura o foto de tu transferencia o ticket</small></div>`
  :`<div class="prev"><img src="${ui.url}" alt="Vista previa del comprobante"><div><b>${esc(ui.name)}</b><small>Lista para enviar</small></div></div><div class="row2"><button class="b2 alt" id="chg">${ic(ICO.camera,18)}Cambiar foto</button><button class="b2" id="sendP" ${blocked?'disabled':''}>${ic(ICO.send,18)}Enviar</button></div>`)
  +(blocked?`<p class="hint">${ic(ICO.info,15)}<span>Primero se debe resolver la negociación del precio.</span></p>`:'')
  +(ui.err?`<p class="hint bad">${ic(ICO.info,15)}<span>${esc(ui.err)}</span></p>`:'')+`<input type="file" id="proofIn" accept="image/*" hidden>`;
 const inp=$('#proofIn'),pick=()=>inp.click();
 const z=$('#upZone');if(z)z.onclick=pick;
 const c=$('#chg');if(c)c.onclick=pick;
 const s=$('#sendP');if(s)s.onclick=submitProof;
 inp.onchange=()=>{
  const f=inp.files[0];if(!f)return;
  if(!/^image\//.test(f.type)){ui.err='Elige una imagen (JPG, PNG o similar).';renderProof();return}
  if(f.size>10*1024*1024){ui.err='La imagen pesa más de 10 MB.';renderProof();return}
  if(ui.url)URL.revokeObjectURL(ui.url);
  ui.file=f;ui.url=URL.createObjectURL(f);ui.name=f.name;ui.err='';ui.up='ready';renderProof()
 }
}
async function submitProof(){
 const o=order;
 ui.up='uploading';ui.pct=0;ui.err='';renderProof();busy=true;
 try{
  const data=await readImage(ui.file);
  const r=await upload('/'+o.id+'/proof',{key,name:ui.name,data},pct=>{ui.pct=pct;const bar=$('#upBar');if(bar){bar.style.width=pct+'%';$('#upPct').textContent=pct+'%'}});
  ui.up='none';busy=false;
  if(order===o)applyOrder(r.order)
 }catch(e){
  busy=false;ui.up='ready';ui.err=e.message;if(order===o)renderProof()
 }
}

const kv2=(i,k,v,c)=>`<div class="kv ${c||''}"><span>${ic(i,16)}${k}</span><b>${v}</b></div>`;
function invHTML(v,compact){
 const t=SHOP.types[v.type]||SHOP.types.web,until=new Date(new Date(v.date).getTime()+v.warranty*864e5);
 const pay=v.negotiated?kv2(ICO.dollar,'Precio evaluado',money(v.eval))+kv2(ICO.tag,'Precio negociado',money(v.total)):(v.assigned?kv2(ICO.dollar,'Precio asignado',money(v.eval)):kv2(ICO.dollar,'Precio base',money(v.base))+(v.extra?kv2(ICO.list,'Complejidad','+'+money(v.extra)):''))+(v.coupon?kv2(ICO.coupon,'Cupón '+esc(v.coupon)+' (−'+v.pct+'%)','−'+money(v.disc)):'');
 return `<div class="inv">${compact?'':`<div class="invh"><span class="bti">${ic(ICO.receipt,22)}</span><div><b>Factura ${esc(v.no)}</b><small>${fdate(v.date)}</small></div></div>`}
 <div class="garb">${ic(ICO.shield,18)}<b>${v.warranty} Días de Garantía</b><small>hasta el ${fdate(until)}</small></div>
 <h6>Datos ${t.art}</h6>${kv2(ICO.tag,'Tipo',t.name)}${kv2(ICO.pen,'Proyecto',esc(cut(v.title,60)),'col')}${kv2(ICO.doc,'Detalles',esc(cut(v.details,140)),'col')}${kv2(ICO.hash,'Pedido',esc(v.id))}
 <h6>Pago</h6>${pay}<div class="invt"><span>Gasto total</span><b>${money(v.total)}</b></div></div>`
}

const invData=o=>Object.assign({},o.invoice,{date:o.delivery.at,link:o.delivery.link});
function viewDelivery(){
 const t=T();bSub.textContent=t.full;
 if(order.status==='delivered'){
  const v=invData(order);
  bBody.innerHTML=`<div class="stat">${okc(40).replace('class="okc"','class="okc okbig"').replace(/style="[^"]*"/,'')}<h4>¡Proyecto entregado!</h4><p>Tu ${t.name} está listo para descargar.</p></div>
  <a class="bbtn" href="${esc(v.link)}" target="_blank" rel="noopener noreferrer">${ic(ICO.download,20,2.1)}Descargar proyecto</a>
  ${invHTML(v)}
  <button class="bbtn ghost" id="goRev">${star(true,20)}Dejar una reseña</button>
  <button class="bbtn ghost" id="newOrd" style="margin-top:10px">${ic(ICO.plus,20,2.1)}Nuevo Pedido</button>`;
  $('#goRev').onclick=()=>{closeBuy();openReviews()};
  $('#newOrd').onclick=()=>{forgetOrder();order=null;draft=newDraft(curType);ui=newUI();render()};
  return
 }
 const dl=order.delay;
 const items=[['Pedido enviado',1],['Pago aprobado',1],[dl?'Desarrollo pospuesto':'Desarrollo en curso',0],['Entrega y factura',-1]];
 bBody.innerHTML=`<div class="stat"><span class="build${dl?' warn':''}">${ic(t.icon,34)}</span><h4>${dl?'Tu proyecto tardará más de lo habitual':'Desarrollando tu proyecto…'}</h4><p>Esta pantalla se completará cuando tu proyecto esté terminado.</p></div>
 ${dl?`<div class="nbox warn">${ic(ICO.clock,18)}<div><b>Proyecto pospuesto${dl.days?` · +${dl.days} ${dl.days===1?'día':'días'}`:''}</b><span>Tu proyecto va a tardar más de lo habitual. Seguimos trabajando en él y no necesitas hacer nada.</span>${dl.note?`<span>${esc(dl.note)}</span>`:''}</div></div>`:''}
 ${order.due?`<div class="nbox">${ic(ICO.clock,18)}<div><b>Fecha de entrega: ${fdate(order.due)}</b><span>${dl&&dl.days?'Nueva fecha por el retraso.':'Esta es la fecha estimada en la que recibirás tu proyecto.'}</span></div></div>`:''}
 <div class="pbar ind${dl?' warn':''}"><i></i></div><p class="pct">Código del proyecto: <b class="mono">${order.id}</b></p>
 <ul class="tl">${items.map(i=>`<li class="${i[1]<0?'wait':''}">${i[1]>0?okc(14):i[1]===0?`<span class="ph${dl?' warn':''}"><span class="spin" style="width:16px;height:16px;border-width:2.5px"></span></span>`:`<span class="ph">${ic(ICO.clock,15)}</span>`}${i[0]}</li>`).join('')}</ul>`
}

async function renderInvoices(){
 const L=$('#invList'),ids=store.get('dz_ids')||[];
 const empty=()=>{L.innerHTML=`<div class="empty">${ic(ICO.receipt,36)}<b>Aún no tienes facturas</b><p>Cuando termine tu primer proyecto aparecerá aquí con todos sus datos.</p></div>`};
 if(!ids.length){empty();return}
 L.innerHTML=`<div class="empty"><span class="spinbig"></span><b>Cargando facturas…</b></div>`;
 const res=await Promise.all(ids.map(x=>call('GET','/'+x.id+'?key='+encodeURIComponent(x.key)).then(r=>r.order).catch(e=>e.status===404?'gone':null)));
 const gone=ids.filter((x,i)=>res[i]==='gone').map(x=>x.id);
 if(gone.length)store.set('dz_ids',ids.filter(x=>!gone.includes(x.id)));
 const a=res.filter(o=>o&&o!=='gone'&&o.status==='delivered'&&o.invoice).map(invData).sort((x,y)=>new Date(y.date)-new Date(x.date));
 if(!a.length){
  if(res.some(o=>o===null)){L.innerHTML=`<div class="empty">${ic(ICO.info,36)}<b>No se pudieron cargar</b><p>Revisa tu conexión e inténtalo de nuevo.</p></div>`}
  else empty();
  return
 }
 L.innerHTML=a.map(v=>{
  const t=SHOP.types[v.type]||SHOP.types.web,days=Math.ceil((new Date(v.date).getTime()+v.warranty*864e5-Date.now())/864e5);
  const g=days>0?`<span class="gp on">${ic(ICO.shield,13)}${days} ${days===1?'día':'días'} de garantía</span>`:'<span class="gp">Garantía vencida</span>';
  return `<details class="invc"><summary><span class="bti" style="--tc:${t.color}">${ic(t.icon,20)}</span><span class="sm"><b>${esc(cut(v.title,40))}</b><small>${esc(v.no)}</small>${g}</span><span class="sr"><b>${money(v.total)}</b></span><svg class="ch" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8d8d8d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></summary>${invHTML(v,true)}<div class="dl"><a class="bbtn sm" href="${esc(v.link)}" target="_blank" rel="noopener noreferrer">${ic(ICO.download,18,2.1)}Descargar proyecto</a></div></details>`
 }).join('')
}

function applyOrder(n){
 const o=order;order=n;
 if(!o||o.id!==n.id||!ui){render();return}
 if(o.neg.state!==n.neg.state)ui.negOpen=false;
 if(o.status!==n.status){
  if(o.status==='pending'&&n.status==='approved')toast('¡Pedido aprobado!');
  else if(o.status==='payment_review'&&n.status==='approved')toast(n.proof.state==='resend'?'Vuelve a subir tu comprobante':'Tu pago no llegó');
  else if(n.status==='project_cancelled')toast('Tu comisión fue cancelada');
  else if(n.status==='in_progress')toast('¡Pago aprobado!');
  else if(n.status==='delivered')toast('¡Tu proyecto está listo!');
  render();return
 }
 if(n.status==='in_progress'&&(JSON.stringify(o.delay)!==JSON.stringify(n.delay)||o.due!==n.due)){toast(n.delay?'Tu proyecto tardará más de lo habitual':'Tu proyecto sigue en desarrollo');render();return}
 if((n.status==='approved'||n.status==='payment_review')&&$('#priceBox')){
  if(o.price.total!==n.price.total&&o.neg.state===n.neg.state)toast('El precio de tu pedido se actualizó');
  const sg=x=>JSON.stringify([x.price,x.coupon,x.neg,x.proof]);
  if(sg(o)!==sg(n)){renderPrice();renderNeg();renderProof();syncCoupon()}
 }
}
function stopPoll(){clearInterval(pollId);pollId=0}
function startPoll(){stopPoll();if(order&&LIVE.includes(order.status))pollId=setInterval(poll,4000)}
async function poll(){
 if(!order||busy||(ui&&ui.sending)||!bov.classList.contains('open'))return;
 if(!LIVE.includes(order.status)){stopPoll();return}
 const o=order;
 try{
  const r=await call('GET','/'+o.id+'?key='+encodeURIComponent(key));
  if(!busy&&order===o)applyOrder(r.order)
 }catch(e){if(e.status===404){stopPoll();forgetOrder();order=null;draft=newDraft(curType);ui=newUI();render()}}
 if(order&&!LIVE.includes(order.status))stopPoll()
}

async function openBuy(type){
 curType=type;
 bov.classList.add('open');document.body.style.overflow='hidden';
 const saved=store.get('dz_order');
 if(saved){
  if(!order||order.id!==saved.id){
   bSub.textContent=SHOP.types[type].full;setStepper(1);
   bBody.innerHTML=statusHTML('spin','Cargando tu pedido…','Un momento, por favor.');
   try{
    const r=await call('GET','/'+saved.id+'?key='+encodeURIComponent(saved.key));
    if(!bov.classList.contains('open'))return;
    order=r.order;key=saved.key;ui=newUI(order.id);toast('Retomando tu pedido')
   }catch(e){
    if(!bov.classList.contains('open'))return;
    if(e.status===404){forgetOrder();order=null}
    else{
     bBody.innerHTML=`<div class="stat"><h4>Sin conexión</h4><p>${esc(e.message)}</p></div><button class="bbtn" id="retry">Reintentar</button>`;
     $('#retry').onclick=()=>openBuy(type);return
    }
   }
  }
 }else if(order){order=null}
 if(!order){
  if(!draft||!ui||ui.oid)ui=newUI();
  draft=draft||newDraft(type);draft.type=type
 }
 render();startPoll()
}
function closeBuy(){stopPoll();bov.classList.remove('open');document.body.style.overflow=''}
document.querySelectorAll('.buy[data-buy]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openBuy(a.dataset.buy)}));
$('#bClose').onclick=closeBuy;
bov.addEventListener('click',e=>{if(e.target===bov)closeBuy()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bov.classList.contains('open'))closeBuy()});
const invBtn=document.querySelector('[data-go="invoices"]');
if(invBtn)invBtn.addEventListener('click',renderInvoices);
window.DZUI={ic,ICO,okc,store,call};
})();
