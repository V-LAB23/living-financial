{const u=new URL(location.href);let changed=false;for(const k of [...u.searchParams.keys()])if(/^utm_/i.test(k)){u.searchParams.delete(k);changed=true;}if(changed)history.replaceState(history.state,'',u.pathname+u.search+u.hash);}
let active='home',selectedGroup=0;
const $=id=>document.getElementById(id);
function renderSkeleton(id){const heads=id==='rka'?['Rincian belanja','Volume','Satuan','Harga satuan','Pagu']:['Jenis belanja','Pagu',...months.map(x=>x.slice(0,3)),'Total','Sisa'];return `<div class="tablewrap" tabindex="0" aria-label="Contoh struktur tabel"><table><thead><tr>${heads.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${['ATK','Bahan Cetak','Makan Minum Rapat','Honorarium','Perjalanan Dinas'].map(s=>`<tr><td>${s}</td>${Array(heads.length-1).fill('<td>—</td>').join('')}</tr>`).join('')}</tbody></table></div>`;}
function nav(){for(const id of ['topnav','sidenav']){$(id).innerHTML=navs.map(a=>`<button class="${id==='topnav'?'':'nav'} ${active===a.id?'active':''}" data-route="${a.id}" ${active===a.id?'aria-current="page"':''}>${id==='topnav'?'':icon(a.id)}<span>${a.title}</span></button>`).join('');}}
function renderModule(){const a=modules.find(x=>x.id===active);if(!snapshot||!groups.length){$('detailcontent').innerHTML=`<h1 class="detail-title" tabindex="-1">${a.title}</h1><div class="notice locked-note">Data belum tersedia. Periksa koneksi database atau klik Sinkronkan Data di Beranda.</div>`;return;}if(active==='pok'){$('detailcontent').innerHTML=window.LIFI_POK.render();window.LIFI_POK.mount();return;}if(active==='guard'){$('detailcontent').innerHTML=window.LIFI_MODULES.guard();window.LIFI_GUARD.mount();return;}if(active==='rko'){$('detailcontent').innerHTML=window.LIFI_MODULES.rko();window.LIFI_RKO.mount();return;}if(active==='rka'){$('detailcontent').innerHTML=window.LIFI_MODULES.rka();window.LIFI_RKA.mount();return;}if(!groups[selectedGroup])selectedGroup=0;$('detailcontent').innerHTML=`<h1 class="detail-title" tabindex="-1">${a.title}</h1><p>${a.desc}</p><div class="subgrid" aria-label="Pilih unit kerja">${groups.map((g,i)=>`<button class="groupcard" data-group="${i}" aria-pressed="${selectedGroup===i}"><small>${g[0]}</small><b>Rp${fmt(g[1])}</b><p>${g[0]==='DBHCHT'?'Pekerjaan tambahan':'3 SSK'}</p></button>`).join('')}</div><div class="detail-summary"><b>${groups[selectedGroup][0]}</b> · <span class="muted">${groups[selectedGroup][0]==='DBHCHT'?'Pekerjaan tambahan':'Subbagian · 3 SSK'}</span></div>${window.LIFI_MODULES[active](groups[selectedGroup])}`;}
function go(id,focus=false){const previous=active;if(previous==='pok'&&id==='pok'&&document.querySelector('.pok-root'))return;if(previous==='pok'&&id!==previous&&!window.LIFI_POK.canLeave()){if(location.hash!=='#pok')history.replaceState(null,'','#pok');return;}if(previous==='guard'&&window.LIFI_GUARD?.hasOpenEditor()){if(window.LIFI_GUARD.isSaving()){if(location.hash!=='#guard')history.replaceState(null,'','#guard');return;}if(!confirm('Tinggalkan form SPJ yang belum disimpan?')){if(location.hash!=='#guard')history.replaceState(null,'','#guard');return;}}if(!navs.some(a=>a.id===id))id='home';active=id;document.querySelectorAll('.page').forEach(el=>el.classList.toggle('active',el.id===(id==='home'?'home':'detail')));nav();if(id!=='home')renderModule();document.title=(id==='home'?'Dashboard':modules.find(a=>a.id===id).title)+' · LIFI';$('main').scrollTo({top:0,left:0,behavior:'instant'});if(focus){const target=id==='home'?$('main'):$('detailcontent').querySelector('h1');target?.focus({preventScroll:true});}syncMotion();if(id==='home'&&previous!=='home')refreshDashboardOnly();}
function route(){go(location.hash.slice(1)||'home');}
const dateFmt=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',dateStyle:'medium'}),timeFmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function tick(){const d=new Date();if(!$('clock').firstElementChild)$('clock').innerHTML='<span class="clock-date"></span><span class="clock-time"></span>';$('clock').firstElementChild.textContent=dateFmt.format(d);$('clock').lastElementChild.textContent=timeFmt.format(d)+' WIB';}


document.addEventListener('click',e=>{
  if(e.target.closest('.skip')){e.preventDefault();$('main').focus();return;}
  const b=e.target.closest('button,.module');
  if(!b)return;
  if(b.dataset.route){
    const id=b.dataset.route;
    if(location.hash.slice(1)!==id)location.hash=id; else go(id);
    return;
  }
  if(b.dataset.group!==undefined){selectedGroup=+b.dataset.group;renderModule();document.querySelector(`[data-group="${selectedGroup}"]`).focus({preventScroll:true});}
});

document.addEventListener('keydown',e=>{
  const card=e.target.closest('.module');
  if(card&&e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();card.click();}
});

const motion=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(pointer:fine)');
const ambientLayers=[...document.querySelectorAll('.ambient-layer')], hero=document.querySelector('.hero');
let motionFrame=0,mx=0,my=0;
function motionAllowed(){return !motion.matches&&!document.hidden&&active==='home';}
function applyMotion(x,y){
  if(ambientLayers[0]) ambientLayers[0].style.transform=`translate3d(${x*1.1}px,${y*1.1}px,0)`;
  if(ambientLayers[1]) ambientLayers[1].style.transform=`translate3d(${x*.55}px,${y*.55}px,0)`;
  if(hero){hero.style.setProperty('--x',`${-x*.5}px`);hero.style.setProperty('--y',`${-y*.5}px`);} 
  
}
function scheduleMotion(x,y){if(!motionAllowed())return;mx=x;my=y;if(motionFrame)return;motionFrame=requestAnimationFrame(()=>{motionFrame=0;if(!motionAllowed())return;applyMotion(mx,my);});}
function syncMotion(){const allowed=motionAllowed();document.body.classList.toggle('motion-paused',!allowed);if(!allowed){if(motionFrame)cancelAnimationFrame(motionFrame);motionFrame=0;applyMotion(0,0);}}
document.addEventListener('pointermove',e=>{if(fine.matches&&e.pointerType==='mouse')scheduleMotion((e.clientX/innerWidth-.5)*44,(e.clientY/innerHeight-.5)*28);},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>scheduleMotion(0,0));

document.addEventListener('visibilitychange',syncMotion);motion.addEventListener('change',syncMotion);syncMotion();

setupDashboard();document.body.classList.remove('dark');try{localStorage.removeItem('lifi-theme')}catch{};tick();setInterval(tick,1000);route();window.addEventListener('hashchange',route);
// Public dashboard: load once on arrival, refresh on demand. No login or polling.
let refreshBusy=false,dashboardRefreshPending=false;
const errors={GATEWAY_NOT_SET:'Gateway belum dikonfigurasi pada js/config.js.',PUBLIC_DISABLED:'Akses publik belum diaktifkan pada Apps Script.',INVALID_RESPONSE:'Respons bukan JSON LIFI yang valid. Periksa deployment /exec.',NETWORK_ERROR:'Koneksi gagal. Periksa deployment GAS.',BUSY_RETRY:'Server sibuk melayani pengguna lain. Coba lagi sebentar.',SERVER_ERROR:'Gateway gagal membaca data. Periksa log Apps Script.'};
function errMsg(e){return errors[e.message]||(e.name==='AbortError'?'Koneksi terlalu lama. Coba lagi.':e instanceof TypeError?'Koneksi gagal (network/CORS). Periksa URL dan deployment.':String(e.message||'Gagal'));}
function connectionStatus(state,message){const el=$('connText');el.textContent=message;el.closest('.hero-connection').dataset.state=state;}
function syncButton(busy){const b=$('refreshData');b.disabled=busy;b.setAttribute('aria-busy',String(busy));$('syncLabel').textContent=busy?'Menyinkronkan…':'Sinkronkan Data';if(busy)connectionStatus('busy','Menyinkronkan spreadsheet…');}
function hideData(message){selectedGroup=0;setSnapshot(null);$('bannerText').textContent=message;connectionStatus('error',message);$('heroStatus').textContent='DATA BELUM TERSEDIA';$('sideStatus').textContent='Belum terhubung';$('versionText').textContent='Versi belum tersedia';if(active!=='home')renderModule();}
function applySnapshot(x,render=true){if(!x||!Array.isArray(x.units)||!['DRAFT','PENETAPAN','PERGESERAN','PERUBAHAN'].includes(x.status)||x.units.some(u=>!Object.hasOwn(unitColors,u.id)||!Number.isSafeInteger(u.pagu)||u.pagu<0))throw Error('INVALID_RESPONSE');setSnapshot(x);$('bannerText').textContent=x.status==='DRAFT'?'Akses publik · RKA masih DRAFT, belum penetapan.':'Akses publik · data versi RKA aktif.';$('userRole').textContent='KPKP2';$('userName').textContent='Publik';$('heroStatus').textContent=x.status;$('sideStatus').textContent=x.status;$('versionText').textContent=x.version;connectionStatus('connected','Terhubung Spreadsheet ('+dateFmt.format(new Date(x.at))+', '+timeFmt.format(new Date(x.at))+' WIB)');if(render&&active!=='home'&&!window.LIFI_GUARD?.hasOpenEditor()&&!(active==='pok'&&document.querySelector('.pok-root')))renderModule();}
async function refresh(){if(refreshBusy)return;refreshBusy=true;syncButton(true);try{applySnapshot(await LIFI_API.call('snapshot'));}catch(e){hideData(errMsg(e));}finally{refreshBusy=false;syncButton(false);if(dashboardRefreshPending){dashboardRefreshPending=false;refreshDashboardOnly();}}}
$('refreshData').addEventListener('click',refresh);refresh();

async function refreshDashboardOnly(){if(refreshBusy){dashboardRefreshPending=true;return;}refreshBusy=true;syncButton(true);try{applySnapshot(await LIFI_API.call('snapshot'),false);}catch(e){connectionStatus('error','Sinkronisasi Dashboard gagal · '+errMsg(e));}finally{refreshBusy=false;syncButton(false);if(dashboardRefreshPending){dashboardRefreshPending=false;refreshDashboardOnly();}}}
