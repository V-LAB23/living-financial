const paths={home:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',rka:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',rko:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 3h2"/>',guard:'<path d="M12 5c-3-2-7-2-10-1v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1v15"/>',wallet:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 8h18m-5 5h5"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',chart:'<path d="M3 3v18h18M7 16l5-6 4 3 5-7"/>',activity:'<path d="M2 12h5l3-7 4 14 3-7h5"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[k]}</svg>`;

const months=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const fmt=n=>n.toLocaleString('id-ID');
const modules=[
  {id:'rka',title:'RKA',subtitle:'Rencana Kerja dan Anggaran',status:'Persiapan master dan versi anggaran',color:'mint',desc:'Master pagu, rincian belanja, versi dan penetapan anggaran.'},
  {id:'rko',title:'RKO',subtitle:'Rencana Kegiatan Operasional',status:'Target 2027 belum disusun',color:'lav',desc:'Alokasi volume dan nominal per rekening Januari–Desember.'},
  {id:'guard',title:'Buku Penjagaan',subtitle:'Pengendalian penggunaan anggaran',status:'Matriks Januari–Desember',color:'peach',desc:'Matriks bulanan, input transaksi dan rincian SPJ.'}
];
const navs=[{id:'home',title:'Beranda'},...modules];
let groups=[];

function setupDashboard(){
  groups=LIFI_API.groups();
  const month=document.getElementById('month');
  month.innerHTML=months.map((m,i)=>`<option value="${i}">${m} 2027</option>`).join('');
  const now=new Date();
  const y=+new Intl.DateTimeFormat('en',{year:'numeric',timeZone:'Asia/Jakarta'}).format(now);
  month.value=y<2027?0:y>2027?11:+new Intl.DateTimeFormat('en',{month:'numeric',timeZone:'Asia/Jakarta'}).format(now)-1;
  document.getElementById('group').addEventListener('change',update);
  month.addEventListener('change',update);
  document.getElementById('modules').innerHTML=modules.map(a=>`
    <article class="module card" data-route="${a.id}">
      <div class="modhead">
        <div class="glyph ${a.color}">${icon(a.id)}</div>
        <div><h3>${a.title}</h3><p>${a.subtitle}</p></div>
      </div>
      <div class="modstatus">${a.status}</div>
      <button class="open ${a.color}" data-route="${a.id}">Buka modul ↗</button>
    </article>`).join('');
  update();
}

function update(){
  const g=document.getElementById('group').value;
  const m=+document.getElementById('month').value;
  const p=g==='all'?groups.reduce((s,a)=>s+a[1],0):groups[+g][1];
  document.getElementById('heropagu').textContent='Rp'+fmt(p);
  const selected=g==='all'?groups:[groups[+g]];
  document.getElementById('distribution').innerHTML=selected.map(a=>{
    const total=selected.reduce((s,b)=>s+b[1],0)||1;
    const pct=((a[1]/total)*100).toFixed(1).replace('.',',');
    return `<i style="flex:${a[1]};background:${a[2]}" title="${a[0]}: Rp${fmt(a[1])} (${pct}%)"></i>`;
  }).join('');
  document.getElementById('periodnote').textContent=`Kumulatif s.d. ${months[m]} 2027 · ${g==='all'?'Seluruh KPKP2':groups[+g][0]}`;
  const cards=[
    ['wallet','Pagu simulasi',fmt(p),'Rp · bukan pagu resmi','mint'],
    ['target','Target keuangan','—','RKO belum disusun','lav'],
    ['chart','Realisasi keuangan','—','Belum ada data','blue'],
    ['activity','Capaian fisik','—','Belum ada data','peach']
  ];
  document.getElementById('metrics').innerHTML=cards.map(a=>`<div class="metric card"><div class="glyph ${a[4]}">${icon(a[0])}</div><div><small>${a[1]}</small><strong>${a[2]}</strong><em>${a[3]}</em></div></div>`).join('');
  drawChart(m);
}

function drawChart(m=+document.getElementById('month').value){
  const svg=document.getElementById('chartsvg');
  const rect=svg.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  const w=Math.round(rect.width),h=Math.round(rect.height),small=w<560,left=small?38:54,right=w-16,span=right-left,top=14,bottom=h-34,font=small?11:14;
  svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
  svg.setAttribute('preserveAspectRatio','xMidYMid meet');
  svg.innerHTML=[0,25,50,75,100].map(v=>{
    const y=bottom-v*(bottom-top)/100;
    return `<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="var(--line)" stroke-dasharray="3 4"/><text x="${left-8}" y="${y+4}" text-anchor="end" font-size="${font}" fill="var(--muted)">${v}%</text>`;
  }).join('')+months.map((s,i)=>`<text x="${left+(i+.5)*span/12}" y="${h-9}" text-anchor="middle" font-size="${font}" fill="var(--muted)" font-weight="${m===i?'700':'400'}">${small?s.slice(0,3):s.slice(0,3)}</text>`).join('');
}
new ResizeObserver(()=>drawChart()).observe(document.getElementById('chartsvg'));
