function loadFavorites(){try{const v=JSON.parse(localStorage.getItem('mji_favorites'));return Array.isArray(v)?v:[]}catch{return []}}
let favorites=loadFavorites();let activeFilter='Tous';
function card(b){return `<article class="business-card" style="cursor:pointer" onclick="openDetail(${b.id})"><div class="photo ${b.color||''}">${pic(b)}<button class="heart" onclick="event.stopPropagation();toggleFav(${b.id},this)">${favorites.includes(b.id)?'♥':'♡'}</button></div><div class="cardbody"><h3>${b.name}</h3><div class="meta"><span>📍 ${b.area}</span></div><div class="cardfoot"><span class="pill">${b.cat}</span><button class="linkbtn" onclick="openDetail(${b.id})">Voir le profil →</button></div></div></article>`}
function render(){document.getElementById('homeCats').innerHTML=categories.slice(0,6).map(c=>`<button class="cat" onclick="categorySearch('${c[1]}')"><span class="emoji">${c[0]}</span><b>${c[1]}</b></button>`).join('');document.getElementById('allCats').innerHTML=categories.map(c=>`<button class="cat" onclick="categorySearch('${c[1]}')"><span class="emoji">${c[0]}</span><b>${c[1]}</b></button>`).join('');document.getElementById('homeCards').innerHTML=businesses.slice(0,3).map(card).join('');document.getElementById('exploreCards').innerHTML=businesses.map(card).join('');document.getElementById('serviceCards').innerHTML=professionals.map(card).join('');let near=businesses.slice(0,3).map(b=>`<div class="nearitem" style="cursor:pointer" onclick="openDetail(${b.id})"><div class="nearicon">${b.emoji}</div><div><b>${b.name}</b><small>${b.area} · ${b.cat}</small></div><span style="margin-left:auto;color:#079c81;font-size:12px">À découvrir</span></div>`).join('');document.getElementById('nearPreview').innerHTML=near;renderNear('');renderFav()}
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===id));document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===id));window.scrollTo({top:0,behavior:'smooth'});if(id==='favorites')renderFav()}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
function toggleFav(id,btn){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];try{localStorage.setItem('mji_favorites',JSON.stringify(favorites))}catch{}if(btn)btn.textContent=favorites.includes(id)?'♥':'♡';renderFav();toast(favorites.includes(id)?'Ajouté aux favoris':'Retiré des favoris')}
function renderFav(){let list=businesses.concat(professionals).filter(b=>favorites.includes(b.id));document.getElementById('favoriteCards').innerHTML=list.length?list.map(card).join(''):'<div class="empty" style="grid-column:1/-1"><div style="font-size:35px">♡</div><h3>Aucun favori pour le moment</h3><p>Appuyez sur le cœur d’un établissement pour le retrouver ici.</p><button class="btn" onclick="showPage(\'explore\')">Explorer les adresses</button></div>'}
function openDetail(id){let b=businesses.concat(professionals).find(x=>x.id===id);if(!b)return;document.getElementById('detailContent').innerHTML=`<div class="detail-layout"><div><div class="detail-hero">${pic(b)}</div>${b.lat!=null?`<p><a class="btn light" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}">🧭 Itinéraire</a></p>`:''}<h1>${b.name}</h1><div class="meta">📍 ${b.area}　 ·　${b.cat}</div><p>${b.desc}</p>${gallery(b)}<div class="notice">Les informations de cette fiche sont des exemples de démonstration. Les établissements devront confirmer leurs coordonnées et informations.</div><button class="btn" onclick="toggleFav(${b.id});toast('Favoris mis à jour')">♡ Ajouter aux favoris</button></div><aside class="detail-panel"><h3>Contacter</h3><p>📍 ${b.area}</p>${b.phone?`<p>☎ ${b.phone}</p><a class="btn dark" style="display:block;text-align:center;text-decoration:none" href="https://wa.me/${b.phone}">Contacter sur WhatsApp</a>`:'<p style="color:var(--muted)">Contact non renseigné.</p>'}<hr style="border:0;border-top:1px solid var(--line);margin:20px 0"><b>Horaires</b><p style="color:var(--muted)">À confirmer par l’établissement.</p></aside></div>`;showPage('detail')}
function filterCards(cat,el){document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));el.classList.add('active');document.getElementById('exploreCards').innerHTML=businesses.filter(b=>cat==='Tous'||b.cat===cat).map(card).join('')||'<div class="empty">Aucun résultat dans cette catégorie.</div>'}
function categorySearch(cat){let map={'Restaurants':'Restaurant','Boutiques':'Boutique','Beauté':'Beauté','Technologie':'Technologie','Artisans':'Artisans'};let target=map[cat]||cat;let list=businesses.filter(b=>b.cat===target).concat(professionals.filter(b=>b.cat===target));document.getElementById('searchLabel').textContent='Catégorie : '+cat;document.getElementById('searchCards').innerHTML=list.length?list.map(card).join(''):'<div class="empty">Aucun résultat disponible pour le moment.</div>';showPage('search')}
function doSearch(){let q=document.getElementById('homeSearch').value.trim().toLowerCase();let list=businesses.concat(professionals).filter(b=>(b.name+' '+b.cat+' '+b.area+' '+b.desc).toLowerCase().includes(q));document.getElementById('searchLabel').textContent=q?'Recherche : « '+q+' »':'Tous les résultats';document.getElementById('searchCards').innerHTML=list.length?list.map(card).join(''):'<div class="empty">Aucun résultat trouvé. Essayez un autre mot-clé.</div>';showPage('search')}
function setTheme(v){document.documentElement.dataset.theme=v;try{localStorage.setItem('mji_theme',v)}catch{}}
function renderNear(zone){const list=businesses.filter(b=>b.area.includes(zone));document.getElementById('nearList').innerHTML=list.length?list.map(b=>`<button class="nearitem" onclick="openDetail(${b.id})"><span class="nearicon">${b.emoji}</span><span><b>${b.name}</b><small>${b.area} · ${b.cat}</small></span></button>`).join(''):'<div class="empty">Aucune adresse dans cette zone pour le moment.</div>'}
function sendRequest(form){const f=new FormData(form);const labels={name:'Activité',cat:'Catégorie',phone:'Téléphone',area:'Quartier',desc:'Description',hours:'Horaires'};const text='Demande MJI CONNECT\n'+Object.entries(labels).map(([k,l])=>l+' : '+(f.get(k)||'-')).join('\n');location.href='https://wa.me/'+ADMIN_WHATSAPP+'?text='+encodeURIComponent(text)}
let toastTimer;function toast(msg){let t=document.getElementById('toast');t.textContent=msg;t.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.style.display='none',2600)}
document.getElementById('year').textContent=new Date().getFullYear();render();

try{const t=localStorage.getItem('mji_theme');if(t){setTheme(t);document.getElementById('darkToggle').checked=t==='dark'}}catch{}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');

const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
async function loadData(){
  try{
    const r=await fetch(SUPABASE_URL+'/rest/v1/businesses?select=*&published=eq.true&order=name',{headers:{apikey:SUPABASE_KEY}});
    if(!r.ok)throw new Error(r.status);
    const rows=(await r.json()).map(x=>({id:x.id,kind:x.kind,name:esc(x.name),cat:esc(x.cat),emoji:esc(x.emoji),area:esc(x.area),desc:esc(x.description),phone:esc(x.phone),color:'',photo:esc(x.photo||(x.photos||[])[0]||''),photos:(x.photos||[]).map(esc),lat:x.lat,lng:x.lng}));
    businesses=rows.filter(x=>x.kind==='business');
    professionals=rows.filter(x=>x.kind==='service');
    render();
  }catch{toast('Connexion impossible : liste enregistrée affichée.')}
}
loadData();

function pic(b){return b.photo?`<img src="${SUPABASE_URL}/storage/v1/object/public/photos/${b.photo}" alt="${b.name}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit">`:`<span>${b.emoji}</span>`}
let map,layer,me=null;
const km=b=>me&&b.lat!=null?Math.hypot(b.lat-me[0],(b.lng-me[1])*Math.cos(me[0]*Math.PI/180))*111:Infinity;
function pin(b){
  const inner=b.photo?`<img src="${SUPABASE_URL}/storage/v1/object/public/photos/${b.photo}" alt="">`:b.emoji;
  return L.divIcon({className:'',html:`<div class="pin">${inner}</div>`,iconSize:[46,54],iconAnchor:[23,54],popupAnchor:[0,-50]});
}
function popup(b){
  return `<div class="pop"><b>${b.name}</b><small>${b.cat} · ${b.area}${km(b)<Infinity?' · '+km(b).toFixed(1)+' km':''}</small>
  <button class="btn" onclick="openDetail(${b.id})">Voir la fiche</button>
  <a class="btn light" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}">Itinéraire</a>
  ${b.phone?`<a class="btn light" target="_blank" rel="noopener" href="https://wa.me/${b.phone}">WhatsApp</a>`:''}</div>`;
}
function drawMap(list){
  if(!window.L)return;
  if(!map){map=L.map('map').setView([-11.70,43.26],12);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);layer=L.layerGroup().addTo(map)}
  layer.clearLayers();
  const located=list.filter(b=>b.lat!=null);
  located.forEach(b=>L.marker([b.lat,b.lng],{icon:pin(b),title:b.name}).bindPopup(popup(b)).addTo(layer));
  if(me)L.circleMarker(me,{radius:9,color:'#fff',weight:3,fillColor:'#1a73e8',fillOpacity:1}).addTo(layer);
  setTimeout(()=>{
    map.invalidateSize();
    const points=located.map(b=>[b.lat,b.lng]);
    if(me)map.setView(me,14);else if(points.length)map.fitBounds(points,{padding:[50,50],maxZoom:15});
  },120);
}
let nearCat='';
renderNear=function(zone){
  const all=businesses.concat(professionals);
  let select=document.getElementById('catSelect');
  if(!select){
    select=Object.assign(document.createElement('select'),{id:'catSelect',className:'filter',ariaLabel:'Catégorie'});
    select.onchange=()=>{nearCat=select.value;renderNear(document.getElementById('citySelect').value)};
    document.getElementById('citySelect').after(select);
  }
  select.replaceChildren(new Option('Toutes les catégories',''),...[...new Set(all.map(b=>b.cat))].map(c=>{const o=new Option('',c);o.innerHTML=c;o.value=o.textContent;return o}));
  select.value=nearCat;
  const list=all.filter(b=>b.area.includes(zone)&&(!nearCat||b.cat===select.value)).sort((a,b)=>km(a)-km(b));
  document.getElementById('nearList').innerHTML=list.map(b=>`<button class="nearitem" onclick="openDetail(${b.id})"><span class="nearicon">${b.emoji}</span><span><b>${b.name}</b><small>${b.area}${b.lat==null?' · position non renseignée':km(b)<Infinity?' · '+km(b).toFixed(1)+' km':''}</small></span></button>`).join('')||'<div class="empty">Aucune adresse pour ce choix.</div>';
  drawMap(list);
};
function locateMe(){navigator.geolocation.getCurrentPosition(p=>{me=[p.coords.latitude,p.coords.longitude];renderNear(document.getElementById('citySelect').value)},()=>toast('Position non disponible.'))}
const basePage=showPage;
showPage=function(id){
  if(id==='professional'){location.href='inscription.html';return}
  basePage(id);
  if(id==='nearby'){renderNear(document.getElementById('citySelect').value);setTimeout(()=>map&&map.invalidateSize(),100)}
};

let installPrompt=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
function installApp(){
  if(installPrompt){installPrompt.prompt();installPrompt=null;return}
  toast('Menu du navigateur → « Ajouter à l’écran d’accueil »');
}
async function shareApp(){
  const url=location.origin+location.pathname;
  try{
    if(navigator.share)await navigator.share({title:'MJI CONNECT',url});
    else{await navigator.clipboard.writeText(url);toast('Lien copié')}
  }catch{}
}

function gallery(b){return (b.photos||[]).length?`<div class="gallery">${b.photos.map(p=>{const u=SUPABASE_URL+'/storage/v1/object/public/photos/'+p;return `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="Photo de ${b.name}" loading="lazy"></a>`}).join('')}</div>`:''}

// Welcome screens, shown on first launch only
function showIntro(){
  const slides=[
    ['📍','Trouvez près de vous','Commerces, services et bonnes adresses des Comores, réunis au même endroit.'],
    ['💬','Contactez en un geste','Consultez les photos, écrivez sur WhatsApp ou suivez l’itinéraire.'],
    ['🚀','Faites connaître votre activité','Inscrivez-la : après validation, elle est visible dans l’application.']
  ];
  let i=0;
  const d=document.createElement('dialog');d.className='intro';d.setAttribute('aria-label','Présentation');
  const done=()=>{try{localStorage.setItem('mji_intro','1')}catch{}d.close();d.remove()};
  const draw=()=>{
    const [icon,title,text]=slides[i],last=i===slides.length-1;
    d.innerHTML=`<button class="skip">Passer</button><div class="slide"><img src="icon-192.png" alt="MJI CONNECT" width="88" height="88"><span>${icon}</span><h2>${title}</h2><p>${text}</p></div><div class="dots">${slides.map((_,n)=>`<i class="${n===i?'on':''}"></i>`).join('')}</div><button class="btn next">${last?'Commencer':'Suivant'}</button>`;
    d.querySelector('.skip').onclick=done;
    d.querySelector('.next').onclick=()=>{if(last)return done();i++;draw()};
  };
  d.addEventListener('cancel',e=>{e.preventDefault();done()});
  draw();document.body.append(d);d.showModal();
}
try{if(!localStorage.getItem('mji_intro'))showIntro()}catch{showIntro()}
document.querySelector('#settings .menu:last-of-type')?.insertAdjacentHTML('beforeend','<button class="row" onclick="showIntro()"><span>👋</span>Revoir la présentation<i>›</i></button>');
