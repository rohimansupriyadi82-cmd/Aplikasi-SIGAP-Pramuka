/* pasang gambar ke halaman */
(()=>{const T={g24:'data:image/png;base64,',g25:'data:image/png;base64,',g26:'data:image/png;base64,',g27:'data:image/png;base64,',g28:'data:image/png;base64,',g29:'data:image/png;base64,',g30:'data:image/png;base64,',g31:'data:image/png;base64,',g32:'data:image/png;base64,',g33:'data:image/png;base64,',g34:'data:image/png;base64,',g35:'data:image/png;base64,',g36:'data:image/png;base64,',g37:'data:image/png;base64,',g38:'data:image/png;base64,',g39:'data:image/png;base64,',g40:'data:image/png;base64,',g41:'data:image/png;base64,',g42:'data:image/png;base64,',g43:'data:image/png;base64,',g44:'data:image/png;base64,',g45:'data:image/png;base64,',g46:'data:image/png;base64,',g47:'data:image/png;base64,',g48:'data:image/png;base64,',g49:'data:image/png;base64,',g50:'data:image/png;base64,'};
document.querySelectorAll('[data-aset]').forEach(e=>e.src=T[e.dataset.aset]+ASET[e.dataset.aset])})();
const IMG=URL.createObjectURL(new Blob([Uint8Array.from(atob(ASET.g05),c=>c.charCodeAt(0))],{type:"image/jpeg"}));
const $=id=>document.getElementById(id);let data=[],cur=0,pending=null,tanggal='';
const st=JSON.parse(localStorage.getItem('perjusa')||'{}');
if(st.data)data=st.data;['kaN','kaP','pbN','pbP','per','ori'].forEach(k=>{if(st[k]!==undefined)$(k).value=st[k]});tanggal=st.tanggal||'';
let ttd=st.ttd||{},pimg={};for(const k of['mab','pem','stp']){const v=ttd[k];ttd[k]=!v?null:typeof v==='string'?{src:v,ink:0,s:100,x:0,y:0,t:0}:v}
const DEF={gd:'0259-0260',nm:'SDN Muara Bakti 01',kc:'Babelan',kb:'Kabupaten Bekasi',lg:'',ld:'',hide:false};
let sek={...DEF,...(st.sek||{})};
const NOM0={on:false,mulai:1,digit:3,fmt:'{no}/PERJUSA/{gd}/{bln}/{thn}',qr:true,kegiatan:"Perkemahan Jum'at dan Sabtu (PERJUSA)",url:''};let nomor={...NOM0,...(st.nomor||{})};if(!st.v2)nomor.on=false;
const KEYS=['kaN','kaP','pbN','pbP'];
const D2={kaN:'ROHIMAH, S.Pd',kaP:'196808042006042004',pbN:'ARIE HIDAYAT, S.Pd., Gr',pbP:'199503252025211011'};
let desain=st.desain===2?2:1,sebagai=st.sebagai??'Peserta';
/* pejabat & tanda tangan disimpan terpisah untuk tiap desain */
let alt=st.alt||{...D2,ttd:{mab:null,pem:null,stp:null}};
const save=()=>{const o={data,tanggal,ttd,sek,desain,sebagai,alt,nomor,v2:1};['kaN','kaP','pbN','pbP','paper','per','ori','mar'].forEach(k=>o[k]=$(k).value);try{localStorage.setItem('perjusa',JSON.stringify(o))}catch(e){toast('Penyimpanan peramban penuh: perubahan tidak tersimpan')}};
const toast=m=>{const t=$('toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',2600)};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const fmtD=v=>{if(v instanceof Date&&!isNaN(v)){v=new Date(v.getTime()+432e5);return v.getDate()+' '+BLN[v.getMonth()]+' '+v.getFullYear()}
 v=String(v??'').trim();let m=v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return +m[3]+' '+BLN[m[2]-1]+' '+m[1];
 m=v.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);if(m&&m[2]<=12)return +m[1]+' '+BLN[m[2]-1]+' '+m[3];return v};
const PATCH={"hdr": [[515, 70, 1025, 172], ASET.g06], "body": [[390, 590, 1145, 650], ASET.g07], "mabs": [[430, 798, 668, 823], ASET.g08], "mab": [[438, 822, 652, 925], ASET.g09], "pem": [[966, 796, 1184, 920], ASET.g10], "stp": [[230, 778, 432, 976], ASET.g11], "nk": [[428, 923, 672, 983], ASET.g12], "np": [[930, 923, 1228, 983], ASET.g13], "lg": [[329, 15, 503, 180], ASET.g14], "ld": [[1209, 22, 1369, 198], ASET.g15]};
const blobURL=(b64,type)=>URL.createObjectURL(new Blob([Uint8Array.from(atob(b64),c=>c.charCodeAt(0))],{type}));
for(const k in PATCH)PATCH[k][1]=blobURL(PATCH[k][1],'image/jpeg');
const P=(a,b,c,d)=>`left:${(a/15.36).toFixed(3)}%;top:${(b/10.24).toFixed(3)}%;width:${((c-a)/15.36).toFixed(3)}%;height:${((d-b)/10.24).toFixed(3)}%`;
const G={stp:{cx:468,cy:872,w:124,h:124},mab:{cx:556,cy:872,w:170,h:96},pem:{cx:1075,cy:858,w:200,h:120}};
const box=k=>{const o=ttd[k],g=(desain===2?G2:G)[k],sc=o.s/100,w=g.w*sc,h=g.h*sc,cx=g.cx+o.x,cy=g.cy+o.y;return P(cx-w/2,cy-h/2,cx+w/2,cy+h/2)};
const fit=(t,max,w,k)=>Math.max(1.1,Math.min(max,w/(Math.max(String(t).length,1)*k))).toFixed(2);
const FONT='Cambria,"Noto Serif","Times New Roman",serif';
const mctx=document.createElement('canvas').getContext('2d');
/* ukuran huruf (px pada kanvas 1536) agar teks muat dalam lebar maksimal */
const fpx=(t,max,maxw)=>{mctx.font=`700 100px ${FONT}`;const w=mctx.measureText(t).width/100;return w*max>maxw?maxw/w:max};
const cq=v=>(v/15.36).toFixed(3)+'cqw';
const txt=(t,cx,cy,max,maxw)=>`<span class="t" style="left:${(cx/15.36).toFixed(3)}%;top:${((cy-18)/10.24).toFixed(3)}%;font-size:${cq(fpx(t,max,maxw))};line-height:${cq(36)}">${esc(t)}</span>`;
const who=(nama,nip,cx,maxw)=>{const n=String(nip).trim(),line='NIP. '+(n||'..............................'),z=fpx(line,20,maxw);
 return `<div class="who" style="left:${(cx/15.36).toFixed(3)}%;top:${(924/10.24).toFixed(3)}%"><span class="nm" style="font-size:${cq(fpx(nama,22,maxw))};line-height:${cq(29)}">${esc(nama)||'&nbsp;'}</span><span class="np" style="font-size:${cq(z)};line-height:${cq(27)}">${esc(line)}</span></div>`};
/* data sekolah */
const val=k=>String(sek[k]??'').trim();
const kec=()=>val('kc').replace(/^(kecamatan|kec\.?)\s+/i,'');
const beda=(...k)=>k.some(x=>val(x).toLowerCase()!==DEF[x].toLowerCase());
const lain=()=>beda('gd','nm','kc','kb');
/* ===== NOMOR PIAGAM, QR CODE, EDIT PESERTA, DASBOR, PDF ===== */
const ROM=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const PRE=['jan','feb','mar','apr','mei','jun','jul','agu','sep','okt','nov','des'];
/* bulan & tahun diambil dari tanggal kegiatan; jika kosong memakai tanggal hari ini */
function bulanTahun(){const t=String(tanggal||'').toLowerCase();let b=-1,best=1e9;
 PRE.forEach((x,i)=>{const k=t.search(new RegExp('(^|[^a-z])'+x));if(k>=0&&k<best){best=k;b=i}});
 if(b<0){const m=t.match(/\d{1,2}[\/.-](\d{1,2})[\/.-](\d{4})/);if(m&&m[1]>=1&&m[1]<=12)b=m[1]-1}
 const y=t.match(/(19|20)\d{2}/),d=new Date();
 return{bln:ROM[b<0?d.getMonth():b],thn:y?y[0]:String(d.getFullYear())}}
function noPiagam(p){const bt=bulanTahun(),g=(val('gd').split(/[^0-9A-Za-z]+/)[0]||'');
 return String(nomor.fmt||NOM0.fmt).replace(/\{no\}/gi,String(p.no||0).padStart(+nomor.digit||3,'0')).replace(/\{gd\}/gi,g).replace(/\{bln\}/gi,bt.bln).replace(/\{thn\}/gi,bt.thn)}
function ensureNo(){let mx=0;data.forEach(p=>{const v=parseInt(p.no);if(v>0){p.no=v;mx=Math.max(mx,v)}else p.no=0});
 let n=Math.max(mx,(+nomor.mulai||1)-1);data.forEach(p=>{if(!p.no)p.no=++n})}
function renumber(){data.forEach((p,i)=>p.no=(+nomor.mulai||1)+i)}
function qrText(p){const no=noPiagam(p),keg=String(nomor.kegiatan||'').trim(),u=String(nomor.url||'').trim();
 if(u)return u+(u.includes('?')?'&':'?')+'nomor='+encodeURIComponent(no)+'&nama='+encodeURIComponent(p.nama)+'&kegiatan='+encodeURIComponent(keg);
 return'Nama: '+p.nama+'\nNomor: '+no+'\nKegiatan: '+keg}
const qrCache=new Map();
function qrUri(text){if(qrCache.has(text))return qrCache.get(text);let uri='';
 try{qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];const q=qrcode(0,'M');q.addData(text,'Byte');q.make();
  const n=q.getModuleCount(),m=2,s=n+2*m;let d='';
  for(let r=0;r<n;r++){let c=0;while(c<n){if(q.isDark(r,c)){const a=c;while(c<n&&q.isDark(r,c))c++;d+=`M${a+m} ${r+m}h${c-a}v1h${a-c}z`}else c++}}
  uri='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" shape-rendering="crispEdges"><rect width="${s}" height="${s}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`)}catch(e){uri=''}
 if(qrCache.size>400)qrCache.clear();qrCache.set(text,uri);return uri}
/* nomor + QR di atas piagam (posisi disesuaikan untuk tiap desain) */
const NB1='data:image/jpeg;base64,'+ASET.g16,NB2='data:image/jpeg;base64,'+ASET.g17;
function extra(p){if(!p)return'';let h='';const d2=desain===2,ky=d2?1.0606:1;
 if(nomor.on){const s='Nomor : '+noPiagam(p);
  if(!d2)h+=`<img class="pt" alt="" src="${NB1}" style="${P(290,178,1250,290)}">`;
  if(d2)h+=`<span class="t2" style="left:50%;top:${(445/10.24).toFixed(3)}%;transform:translate(-50%,-50%);font-size:${cq(fpx(s,20,600))};color:#2b1206">${esc(s)}</span>`;
  else h+=`<span class="t" style="left:50%;top:${((278-12)/10.24).toFixed(3)}%;transform:translateX(-50%);font-size:${cq(fpx(s,19,600))};line-height:${cq(24)};height:${cq(24)};color:#2b1206">${esc(s)}</span>`}
 if(nomor.qr){const u=qrUri(qrText(p));if(u){const s=d2?82:96,x=d2?1230:1186,y=d2?864:846;
  h+=`<img class="qr" alt="" src="${u}" style="${P(x,y/ky,x+s,(y+s)/ky)}">`}}
 return h}
/* ---------- edit peserta ---------- */
function jkN(v){v=String(v||'').trim().toLowerCase();if(/^(l\b|lk|laki|putra|pria|male|m\b)/.test(v))return'L';if(/^(p\b|pr\b|perempuan|putri|wanita|female|f\b)/.test(v))return'P';return''}
let tmRender=0;
function ubah(i,k,v){const p=data[i];if(!p)return;if(k==='no')v=Math.max(1,parseInt(v)||1);p[k]=v;cur=i;clearTimeout(tmRender);tmRender=setTimeout(render,150)}
function tambah(){ensureNo();const mx=Math.max((+nomor.mulai||1)-1,...data.map(p=>+p.no||0)),last=data[data.length-1];
 data.push({nama:'',tempat:'',tgl:'',nisn:'',jk:'',rombel:last?last.rombel:'',sebagai:'',no:mx+1});cur=data.length-1;render();tabel();
 const b=$('mbox'),inp=b.querySelectorAll('#tb tr[data-s]'),l=inp[inp.length-1];if(l){l.scrollIntoView({block:'center'});l.querySelector('.nmi').focus()}}
function hapus(i){const p=data[i];if(!p)return;if(!confirm('Hapus peserta "'+(p.nama||'(tanpa nama)')+'" dari daftar?'))return;
 const y=$('mbox').scrollTop;data.splice(i,1);if(cur>=data.length)cur=Math.max(0,data.length-1);render();tabel();$('mbox').scrollTop=y}
function cariPeserta(q){q=q.trim().toLowerCase();document.querySelectorAll('#tb tr[data-s]').forEach(r=>r.style.display=!q||r.dataset.s.includes(q)?'':'none')}
function tabel(){ensureNo();
 const ks=[...new Set(data.map(p=>String(p.rombel||'').trim()).filter(Boolean))];
 const row=(p,i)=>{const j=jkN(p.jk);return`<tr data-s="${esc(String(p.nama||'').toLowerCase())}"><td>${i+1}</td>
 <td><input type="number" min="1" value="${p.no}" style="width:64px" onchange="ubah(${i},'no',this.value);this.value=data[${i}].no;this.nextElementSibling.textContent=noPiagam(data[${i}])"><small>${esc(noPiagam(p))}</small></td>
 <td><input class="nmi" value="${esc(p.nama)}" oninput="ubah(${i},'nama',this.value);this.closest('tr').dataset.s=this.value.toLowerCase()" onfocus="cur=${i};render()"></td>
 <td><select onchange="ubah(${i},'jk',this.value)"><option value=""></option><option value="L"${j==='L'?' selected':''}>L</option><option value="P"${j==='P'?' selected':''}>P</option></select></td>
 <td><input value="${esc(p.nisn)}" inputmode="numeric" oninput="ubah(${i},'nisn',this.value)"></td>
 <td><input value="${esc(p.tempat)}" oninput="ubah(${i},'tempat',this.value)"></td>
 <td><input value="${esc(p.tgl)}" placeholder="15 Maret 2015" onchange="ubah(${i},'tgl',fmtD(this.value));this.value=data[${i}].tgl"></td>
 <td><input list="dlK" value="${esc(p.rombel)}" oninput="ubah(${i},'rombel',this.value)"></td>
 <td><input value="${esc(p.sebagai)}" placeholder="${esc(sebagai)}" oninput="ubah(${i},'sebagai',this.value)"></td>
 <td style="white-space:nowrap"><a href="#" onclick="pdfPeserta(${i});return false">PDF</a><a href="#" class="del" onclick="hapus(${i});return false">Hapus</a></td></tr>`};
 modal(`<h3>Data Peserta Didik (${data.length})</h3><div class="tbar"><button class="btn g" onclick="tambah()">+ Tambah Peserta</button><input type="search" placeholder="Cari nama…" oninput="cariPeserta(this.value)"><small style="font-size:12px">Perubahan tersimpan otomatis dan langsung tampil di Preview Piagam.</small></div>`+
 (data.length?`<div style="overflow:auto"><table class="ed"><thead><tr><th style="width:34px">No</th><th style="width:150px">Nomor Piagam</th><th style="min-width:190px">Nama</th><th style="width:52px">JK</th><th style="width:110px">NISN</th><th style="width:110px">Tempat Lahir</th><th style="width:125px">Tanggal Lahir</th><th style="width:104px">Rombel</th><th style="width:92px">Sebagai</th><th></th></tr></thead><tbody id="tb">${data.map(row).join('')}</tbody></table></div><datalist id="dlK">${ks.map(k=>`<option value="${esc(k)}">`).join('')}</datalist>`:'<p>Belum ada data. Impor file Excel, atau klik “Tambah Peserta” untuk mengisi manual.</p>'));
 $('mbox').style.maxWidth='min(1180px,100%)'}
/* ---------- dasbor statistik ---------- */
function tingkat(k){let m=String(k).match(/\d+/);if(m)return'Kelas '+(+m[0]);m=String(k).match(/\b(VI|IV|V|III|II|I)\b/i);return m?'Kelas '+({I:1,II:2,III:3,IV:4,V:5,VI:6})[m[1].toUpperCase()]:''}
function statistik(){const n=data.length,CL='#1277ee',CP='#e8458f',CX='#9aa8c0';let L=0,Pp=0,X=0;const K=new Map(),T=new Map();
 const tambahKe=(M,k,j)=>{const o=M.get(k)||{l:0,p:0,x:0};o[j==='L'?'l':j==='P'?'p':'x']++;M.set(k,o)};
 data.forEach(p=>{const j=jkN(p.jk);if(j==='L')L++;else if(j==='P')Pp++;else X++;const k=String(p.rombel||'').trim()||'(Tanpa kelas)';tambahKe(K,k,j);const t=tingkat(k);if(t)tambahKe(T,t,j)});
 const srt=M=>[...M.keys()].sort((a,b)=>a.localeCompare(b,'id',{numeric:true}));
 const pc=(a,b)=>b?Math.round(a/b*100):0,tot=o=>o.l+o.p+o.x;
 const bar=(o,mx)=>`<div style="display:flex;height:18px;border-radius:9px;overflow:hidden;background:#e8eef9;width:${Math.max(6,tot(o)/mx*100)}%">${o.l?`<i style="flex:${o.l};background:${CL}"></i>`:''}${o.p?`<i style="flex:${o.p};background:${CP}"></i>`:''}${o.x?`<i style="flex:${o.x};background:${CX}"></i>`:''}</div>`;
 const tbl=(M,judul)=>{const ks=srt(M),mx=Math.max(1,...ks.map(k=>tot(M.get(k))));
  return`<h3 style="font-size:16px;margin:16px 0 6px">${judul}</h3><table class="st"><tr><th>Kelas</th><th style="width:40%">Sebaran</th><th>Putra</th><th>Putri</th>${X?'<th>Kosong</th>':''}<th>Jumlah</th></tr>${ks.map(k=>{const o=M.get(k);return`<tr><td><b>${esc(k)}</b></td><td>${bar(o,mx)}</td><td>${o.l}</td><td>${o.p}</td>${X?`<td>${o.x}</td>`:''}<td><b>${tot(o)}</b></td></tr>`}).join('')}<tr style="background:#eaf3ff"><td><b>Total</b></td><td></td><td><b>${L}</b></td><td><b>${Pp}</b></td>${X?`<td><b>${X}</b></td>`:''}<td><b>${n}</b></td></tr></table>`};
 const kosong=f=>data.filter(p=>!String(p[f]||'').trim()).length;
 const card=(a,b,c)=>`<div class="stc"><span>${a}</span><b>${b}</b><span>${c}</span></div>`;
 let h=`<h3>Dasbor Statistik Peserta</h3>`;
 if(!n)h+='<p>Belum ada data peserta. Impor file Excel atau tambahkan peserta lebih dulu.</p>';
 else{h+=`<div class="stg">${card('Jumlah Peserta',n,'orang')}${card('<span style="color:'+CL+'">&#9679;</span> Putra',L,pc(L,n)+'%')}${card('<span style="color:'+CP+'">&#9679;</span> Putri',Pp,pc(Pp,n)+'%')}${X?card('Jenis kelamin kosong',X,'perlu dilengkapi'):''}</div>
 <div style="display:flex;height:22px;border-radius:11px;overflow:hidden;background:#e8eef9;margin:4px 0"><i style="flex:${L};background:${CL}"></i><i style="flex:${Pp};background:${CP}"></i><i style="flex:${X};background:${CX}"></i></div>
 <div style="font-size:12px;display:flex;gap:14px"><span><b style="color:${CL}">&#9632;</b> Putra</span><span><b style="color:${CP}">&#9632;</b> Putri</span>${X?`<span><b style="color:${CX}">&#9632;</b> Belum diisi</span>`:''}</div>`;
  h+=tbl(K,'Jumlah per Kelas');if(T.size&&T.size<K.size)h+=tbl(T,'Rekap per Tingkat');
  const nk=kosong('nisn'),tk=kosong('tempat'),tg=kosong('tgl');
  h+=`<p style="font-size:13px;margin-top:14px;background:#eaf3ff;border-radius:8px;padding:8px 12px"><b>Kelengkapan data:</b> NISN kosong ${nk}, tempat lahir kosong ${tk}, tanggal lahir kosong ${tg}. ${nk+tk+tg+X?'Lengkapi lewat menu Data Peserta Didik.':'Semua data lengkap.'}</p>`}
 modal(h);$('mbox').style.maxWidth='860px'}
/* ---------- unduh PDF per peserta ---------- */
function gambar(root,SC){const rr=root.getBoundingClientRect(),cv=document.createElement('canvas');
 cv.width=Math.round(rr.width*SC);cv.height=Math.round(rr.height*SC);
 const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.scale(SC,SC);c.imageSmoothingQuality='high';
 for(const el of root.querySelectorAll('*')){const cs=getComputedStyle(el),r=el.getBoundingClientRect();
  if(el.tagName==='IMG'){let x=r.left-rr.left,y=r.top-rr.top,w=r.width,h=r.height;
   if(cs.objectFit==='contain'&&el.naturalWidth){const s=Math.min(w/el.naturalWidth,h/el.naturalHeight),dw=el.naturalWidth*s,dh=el.naturalHeight*s;x+=(w-dw)/2;y+=(h-dh)/2;w=dw;h=dh}
   c.save();if(cs.mixBlendMode==='multiply')c.globalCompositeOperation='multiply';c.drawImage(el,x,y,w,h);c.restore();continue}
  const t=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('');if(!t.replace(/[\s\u00a0]/g,''))continue;
  const m=new DOMMatrix(cs.transform==='none'?undefined:cs.transform),sx=m.a||1,sy=m.d||1,w=r.width/sx,fs=parseFloat(cs.fontSize);
  const bg=cs.backgroundColor,bw=parseFloat(cs.borderTopWidth)||0,x0=-w/2+(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.borderLeftWidth)||0);
  if(/pil/.test(el.className)){const hh=r.height/sy,rad=Math.min(hh/2,parseFloat(cs.borderTopLeftRadius)||hh/2),cx=r.left-rr.left+r.width/2,cy=r.top-rr.top+r.height/2;
   c.save();c.beginPath();c.roundRect(cx-w/2+bw/2,cy-hh/2+bw/2,w-bw,hh-bw,rad);c.fillStyle=bg;c.fill();if(bw){c.lineWidth=bw;c.strokeStyle=cs.borderTopColor;c.stroke()}c.restore()}
  c.save();c.translate(r.left-rr.left+r.width/2,r.top-rr.top+r.height/2);c.scale(sx,sy);
  c.font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;c.fillStyle=cs.color;c.textBaseline='alphabetic';c.textAlign='left';
  const mt=c.measureText(t),by=(mt.fontBoundingBoxAscent-mt.fontBoundingBoxDescent)/2;
  c.fillText(t,x0,by);
  const sw=parseFloat(cs.webkitTextStrokeWidth)||0;if(sw>0){c.lineWidth=sw;c.lineJoin='round';c.strokeStyle=cs.webkitTextStrokeColor;c.strokeText(t,x0,by)}
  if(/underline/.test(cs.textDecorationLine)){const th=parseFloat(cs.textDecorationThickness)||Math.max(1,fs/18),of=parseFloat(cs.textUnderlineOffset)||0;c.fillRect(x0,by+of+fs*.04,mt.width,th)}
  c.restore()}
 return cv}
function buatPDF(jpg,w,h,pw,ph){return buatPDFBanyak([{jpg,w,h}],pw,ph)}
function buatPDFBanyak(hal,pw,ph){const enc=new TextEncoder(),parts=[],off=[];let len=0;
 const add=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
 add('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
 const obj=(n,b)=>{off[n]=len;add(n+' 0 obj\n'+b+'\nendobj\n')};
 obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,`<</Type/Pages/Kids[${hal.map((_,i)=>(3+i*3)+' 0 R').join(' ')}]/Count ${hal.length}>>`);
 const mg=+$('mar').value*72/25.4;
 hal.forEach(({jpg,w,h},i)=>{const n=3+i*3;
  obj(n,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${pw.toFixed(2)} ${ph.toFixed(2)}]/Resources<</XObject<</Im0 ${n+1} 0 R>>>>/Contents ${n+2} 0 R>>`);
  off[n+1]=len;add(`${n+1} 0 obj\n<</Type/XObject/Subtype/Image/Width ${w}/Height ${h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>\nstream\n`);add(jpg);add('\nendstream\nendobj\n');
  const k=Math.min((pw-2*mg)/w,(ph-2*mg)/h),iw=mg?w*k:pw,ih=mg?h*k:ph,cs=`q ${iw.toFixed(2)} 0 0 ${ih.toFixed(2)} ${((pw-iw)/2).toFixed(2)} ${((ph-ih)/2).toFixed(2)} cm /Im0 Do Q`;
  obj(n+2,`<</Length ${cs.length}>>\nstream\n${cs}\nendstream`)});
 const x=len,N=3+hal.length*3;let t=`xref\n0 ${N}\n0000000000 65535 f \n`;for(let n=1;n<N;n++)t+=String(off[n]).padStart(10,'0')+' 00000 n \n';
 add(t+`trailer\n<</Size ${N}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF\n`);
 return new Blob(parts,{type:'application/pdf'})}
function unduh(blob,nama){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nama;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},5000)}
async function pdfPeserta(i){const p=data[i];if(!p)return toast('Belum ada data peserta');
 toast('Membuat PDF '+(p.nama||'')+'…');
 try{await document.fonts.ready;const host=document.createElement('div');
  host.style.cssText='position:fixed;left:-20000px;top:0;width:1536px;background:#fff;pointer-events:none';host.innerHTML=cert(p);document.body.appendChild(host);
  const root=host.firstElementChild;await Promise.all([...root.querySelectorAll('img')].map(im=>im.decode().catch(()=>{})));
  const z=document.body.style.zoom;let cv;document.body.style.zoom='1';
  try{cv=gambar(root,2)}finally{document.body.style.zoom=z;host.remove()}
  const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',.92)),jpg=new Uint8Array(await blob.arrayBuffer());
  const pw=841.89,ph=595.28,nm=String(p.nama||'Peserta').replace(/[^\p{L}\p{N}]+/gu,'_').replace(/^_+|_+$/g,'')||'Peserta';
  unduh(buatPDF(jpg,cv.width,cv.height,pw,ph),'Piagam_'+nm+'.pdf');toast('PDF piagam '+(p.nama||'')+' siap diunduh')}
 catch(e){console.error(e);toast('PDF gagal dibuat: '+(e&&e.message||e))}}
/* ---------- pengaturan nomor & QR ---------- */
function nomorContoh(){const e=$('nomorContoh');if(!e)return;e.textContent='Contoh hasil: '+noPiagam(data[cur]||{no:+nomor.mulai||1})}
function nomorUI(){
 const f=(l,inner)=>`<div class="fld" style="grid-template-columns:170px 14px 1fr"><label>${l}</label>:${inner}</div>`;
 const ck=(k,l)=>`<label style="display:flex;gap:8px;align-items:center;font-size:14px;margin:6px 0"><input type="checkbox" style="width:auto" ${nomor[k]?'checked':''} onchange="nomor.${k}=this.checked;upd()"> ${l}</label>`;
 return`<h3 style="font-size:16px;margin-top:14px">Nomor Piagam &amp; QR Code</h3>${ck('on','Cetak nomor piagam otomatis')}
 ${f('Format nomor',`<input value="${esc(nomor.fmt)}" oninput="nomor.fmt=this.value;upd();nomorContoh()">`)}
 ${f('Jumlah digit urut',`<input type="number" min="1" max="6" value="${nomor.digit}" oninput="nomor.digit=Math.min(6,Math.max(1,+this.value||3));upd();nomorContoh()">`)}
 ${f('Nomor urut awal',`<div style="display:flex;gap:8px"><input type="number" min="1" value="${nomor.mulai}" oninput="nomor.mulai=Math.max(1,+this.value||1);nomorContoh()"><button type="button" class="btn o" style="white-space:nowrap;padding:6px 10px" onclick="if(confirm('Nomori ulang semua peserta mulai dari '+nomor.mulai+' sesuai urutan daftar?')){renumber();upd();nomorContoh()}">Nomori Ulang</button></div>`)}
 <p id="nomorContoh" style="font-size:13px;font-weight:700;margin:2px 0"></p>
 <p style="font-size:12.5px;margin:2px 0 8px">Kode format: {no} nomor urut, {gd} nomor gugus depan, {bln} bulan romawi, {thn} tahun (diambil dari tanggal kegiatan). Nomor tiap peserta tetap walau daftar diubah; klik “Nomori Ulang” bila ingin dirapikan sesuai urutan.</p>
 ${ck('qr','Cetak QR Code (berisi nama, nomor, dan kegiatan)')}
 ${f('Nama kegiatan (isi QR)',`<input value="${esc(nomor.kegiatan)}" oninput="nomor.kegiatan=this.value;upd()">`)}
 ${f('URL verifikasi (opsional)',`<input value="${esc(nomor.url)}" placeholder="kosong = QR berisi teks biasa" oninput="nomor.url=this.value;upd()">`)}
 <p style="font-size:12.5px;margin:2px 0 10px">Isi URL hanya bila sudah memiliki Google Apps Script untuk cek keaslian daring; QR kemudian berisi tautan tersebut lengkap dengan nomor dan nama.</p>`}

function cert(p){return desain===2?cert2(p):cert1(p)}
function cert1(p){const ka=$('kaN').value.trim(),pb=$('pbN').value.trim(),dk='TATI LESTARI, S.Pd',dp='DEDEN NASROLIH, S.Pd';
 const f=(t,top,left,w,max,k,c,x)=>`<span class="${c||''}" style="left:${left}%;top:${top}%;font-size:${fit(t,max,w,k)}cqw;${x||''}">${esc(t)}</span>`;
 const pt=k=>`<img class="pt" src="${PATCH[k][1]}" alt="" style="${P(...PATCH[k][0])}">`;
 const gd=val('gd')||'........',nm=val('nm')||'........................',kc=kec()||'................',kb=val('kb')||'................';
 let h=`<div class="cert"><img class="bg" src="${IMG}" alt="">`;
 /* tutup bagian bawaan yang diganti */
 if(lain())h+=pt('hdr')+pt('body');
 if(beda('nm'))h+=pt('mabs');
 if(sek.lg)h+=pt('lg');
 if(sek.ld||sek.hide)h+=pt('ld');
 if((ttd.stp&&pimg.stp)||beda('gd','nm'))h+=pt('stp');
 if((ttd.mab&&pimg.mab)||ka.toUpperCase()!==dk.toUpperCase())h+=pt('mab');
 if((ttd.pem&&pimg.pem)||pb.toUpperCase()!==dp.toUpperCase())h+=pt('pem');
 h+=pt('nk')+pt('np');
 if(lain())h+=txt('GUGUS DEPAN '+gd.toUpperCase(),770,89,26.5,500)+txt(nm.toUpperCase(),770,122,26.5,500)+txt(`KECAMATAN ${kc} - ${kb}`.toUpperCase(),770,155,22,500)
   +txt('yang diselenggarakan oleh Gugus Depan '+gd,767,605,25,720)+txt(`${nm} Kecamatan ${kc} ${kb}`,767,635,25,740);
 if(beda('nm'))h+=txt(nm,549,810,21,272);
 if(sek.lg)h+=`<img class="lc" src="${sek.lg}" alt="" style="${P(335,18,497,179)}">`;
 if(sek.ld&&!sek.hide)h+=`<img class="lc" src="${sek.ld}" alt="" style="${P(1214,28,1364,192)}">`;
 if(p){const tt=[p.tempat,fmtD(p.tgl)].filter(Boolean).join(', ');
  h+=f(p.nama.toUpperCase(),30.45,44.9,32.5,2,.7)+f(tt,34.35,44.9,32.5,2,.6)+f(p.nisn,38.25,44.9,32.5,2,.6)}
 if(tanggal)h+=f(tanggal,62.05,45.4,20,1.75,.58);
 h+=who(ka,$('kaP').value,549,262)+who(pb,$('pbP').value,1077,285);
 for(const k of ['stp','mab','pem'])if(ttd[k]&&pimg[k])h+=`<img class="sg" data-k="${k}" draggable="false" alt="" src="${pimg[k]}" style="${box(k)}">`;
 h+=extra(p);return h+'</div>'}
const IMG2=blobURL(ASET.g18,'image/jpeg');
const PATCH2={"sch": [[438, 314, 1112, 376], ASET.g19], "tgl": [[540, 390, 996, 429], ASET.g20], "di": [[600, 634, 938, 664], ASET.g21], "n1": [[268, 890, 624, 922], "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAIBAQIBAQICAgICAgICAwUDAwMDAwYEBAMFBwYHBwcGBwcICQsJCAgKCAcHCg0KCgsMDAwMBwkODw0MDgsMDAz/2wBDAQICAgMDAwYDAwYMCAcIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAAgAWQDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9vGHNFFFfl1j6gKKKKYBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUhznpS0d+vFJgJyfaijOehoqdAFPU0UHqaKsAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiikP5CkwDGaKCT6UUgP/2Q=="], "p1": [[268, 925, 624, 954], "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAIBAQIBAQICAgICAgICAwUDAwMDAwYEBAMFBwYHBwcGBwcICQsJCAgKCAcHCg0KCgsMDAwMBwkODw0MDgsMDAz/2wBDAQICAgMDAwYDAwYMCAcIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAAdAWQDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9vSMA560lOLbgabX5efUBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABnFFOUZFFINQxwabT3HBplMAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiilUZagB0YyKKegGOgop2Ef//Z"], "n2": [[918, 890, 1264, 922], "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAIBAQIBAQICAgICAgICAwUDAwMDAwYEBAMFBwYHBwcGBwcICQsJCAgKCAcHCg0KCgsMDAwMBwkODw0MDgsMDAz/2wBDAQICAgMDAwYDAwYMCAcIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAAgAVoDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9vTjtTl6U0YPtTxyK/Lz6gKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigBoyBxRhjQQKN2O/6VLAAdx9jTulIfvClqgCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooARgT0pvlDuacxwKb+VJgf/9k="], "p2": [[918, 925, 1264, 954], "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAIBAQIBAQICAgICAgICAwUDAwMDAwYEBAMFBwYHBwcGBwcICQsJCAgKCAcHCg0KCgsMDAwMBwkODw0MDgsMDAz/2wBDAQICAgMDAwYDAwYMCAcIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAAdAVoDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9viNvHanDpTN5IxTl6V+Xn1AtFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQA0DnqKXeBTM4o3H1NAApAPNSDoKj709fu0kAtFFFMAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAj4zzS7vYUh5pMH1qXe+gH//Z"]};
for(const k in PATCH2)PATCH2[k][1]=blobURL(PATCH2[k][1],'image/jpeg');
const G2={stp:{cx:335,cy:862,w:120,h:120},mab:{cx:448,cy:862,w:210,h:80},pem:{cx:1092,cy:862,w:210,h:80}};
function cert2(p){const ka=$('kaN').value.trim(),pb=$('pbN').value.trim(),kp=$('kaP').value.trim(),pp=$('pbP').value.trim();
 const pt=k=>`<img class="pt" src="${PATCH2[k][1]}" alt="" style="${P(...PATCH2[k][0])}">`;
 const t=(v,cx,cy,max,maxw,color,left)=>`<span class="t2${left?' l':''}" style="left:${(cx/15.36).toFixed(3)}%;top:${(cy/10.24).toFixed(3)}%;font-size:${cq(fpx(v,max,maxw))};color:${color||'#2b1206'}">${esc(v)}</span>`;
 const nm=val('nm')||'........................',tg=tanggal.trim();
 const nip=n=>'NIP. '+(n||'..............................');
 let h=`<div class="cert" data-d="2"><img class="bg" src="${IMG2}" alt="">`;
 if(beda('nm'))h+=pt('sch')+pt('di')+t(nm.toUpperCase(),773,351,55,650,'#421604').replace('class="t2','class="t2 sch')+t(`di ${nm}.`,768,649,26,700);
 if(tg&&tg.replace(/\s|tanggal|:/gi,'').toLowerCase()!=='11-12desember2026')h+=pt('tgl')+t('Tanggal : '+tg,768,408,29,440);
 if(ka!==D2.kaN)h+=pt('n1')+t(ka,447,908,23,310);
 if(kp!==D2.kaP)h+=pt('p1')+t(nip(kp),445,939,22,320);
 if(pb!==D2.pbN)h+=pt('n2')+t(pb,1068,908,23,320);
 if(pp!==D2.pbP)h+=pt('p2')+t(nip(pp),1068,939,22,320);
 if(nomor.on)h+=`<img class="pt" alt="" src="${NB2}" style="${P(380,440,1160,580)}">`;
 if(p){h+=t(p.nama.toUpperCase(),600,nomor.on?509:497,31,600,null,true);
  const sb=String(p.sebagai||sebagai||'').trim();if(sb)h+=t(sb,600,nomor.on?553:541,29,600,null,true)}
 for(const k of ['stp','mab','pem'])if(ttd[k]&&pimg[k])h+=`<img class="sg" data-k="${k}" draggable="false" alt="" src="${pimg[k]}" style="${box(k)}">`;
 h+=extra(p);return h+'</div>'}
/* ganti desain */
function labelDesain(){const d2=desain===2,l=[...document.querySelectorAll('#cKa .fld label')];
 (d2?['Nama Kepala Sekolah','NIP Kepala Sekolah','Nama Pembina Pramuka','NIP Pembina Pramuka']:['Nama Ka. Mabigus','NIP Ka. Mabigus','Nama Ka. Pembina','NIP Ka. Pembina']).forEach((x,i)=>l[i].textContent=x);
 $('jKa').textContent=d2?'Data Kepala Sekolah & Pembina':'Data Ka Mabigus & Ka Pembina';
 TT[0][1]='Tanda tangan '+(d2?'Kepala Sekolah':'Ka. Mabigus');TT[1][1]='Tanda tangan '+(d2?'Pembina Pramuka':'Ka. Pembina');TT[2][1]=d2?'Stempel Sekolah':'Stempel Gugus Depan';
 document.querySelectorAll('.dsg button').forEach(b=>b.classList.toggle('on',+b.dataset.d===desain))}
function setDesain(n){if(n===desain)return Promise.resolve();
 const now={ttd};KEYS.forEach(k=>{now[k]=$(k).value;$(k).value=alt[k]??''});ttd=alt.ttd||{mab:null,pem:null,stp:null};alt=now;desain=n;
 for(const k of ['mab','pem','stp'])delete pimg[k];labelDesain();render();
 return Promise.all(['mab','pem','stp'].map(prep)).then(render)}
function pilihCetak(){const T=['data:image/jpeg;base64,'+ASET.g22,'data:image/jpeg;base64,'+ASET.g23];
 modal(`<h3>Cetak Piagam — Pilih Desain</h3><div class="pick">${T.map((u,i)=>`<button type="button" class="${desain===i+1?'on':''}" onclick="setDesain(${i+1}).then(pilihCetak)"><img src="${u}" alt="">Desain ${i+1}</button>`).join('')}</div>
 <button class="btn g" style="width:100%;padding:13px;font-size:17px" onclick="$('modal').classList.remove('show');cetak()">Cetak Sekarang (Desain ${desain})</button>`);$('mbox').style.maxWidth='760px'}
/* ===== GESER & ATUR UKURAN TTD / STEMPEL LANGSUNG DI PREVIEW ===== */
let pilihTtd=null,seret=null;
const NMT={mab:()=>TT[0][1],pem:()=>TT[1][1],stp:()=>TT[2][1]};
const batas=(v,a,b)=>Math.min(b,Math.max(a,v));
function posisiPegangan(){const c=$('pv').querySelector('.cert'),h=c&&c.querySelector('.hnd'),im=c&&pilihTtd&&c.querySelector(`img.sg[data-k="${pilihTtd}"]`);
 if(!h)return;if(!im){h.remove();return}
 h.style.left=(parseFloat(im.style.left)+parseFloat(im.style.width))+'%';h.style.top=(parseFloat(im.style.top)+parseFloat(im.style.height))+'%'}
function pasangEditor(){const c=$('pv').querySelector('.cert'),bar=$('tbarTtd');if(!c)return;
 const ada=['stp','mab','pem'].filter(k=>ttd[k]&&pimg[k]);if(!ada.includes(pilihTtd))pilihTtd=null;
 if(pilihTtd){c.querySelector(`img.sg[data-k="${pilihTtd}"]`).classList.add('pilih');c.insertAdjacentHTML('beforeend','<div class="hnd" title="Tarik untuk mengubah ukuran"></div>');posisiPegangan()}
 if(!ada.length){bar.innerHTML=`<span>Unggah tanda tangan atau stempel dulu, lalu geser langsung di preview.</span><button type="button" onclick="pengaturan()">Unggah</button>`;return}
 bar.innerHTML=`<span>${pilihTtd?'Tarik gambar untuk memindah:':'Klik lalu tarik di preview:'}</span>`+ada.map(k=>`<button type="button" class="${k===pilihTtd?'on':''}" onclick="pilihTtd='${k}';render()">${esc(NMT[k]())}</button>`).join('')
 +(pilihTtd?`<label>Ukuran <input type="range" min="30" max="250" value="${ttd[pilihTtd].s}" oninput="ukuranTtd(+this.value);this.nextElementSibling.textContent=this.value+'%'" onchange="render()"><b>${ttd[pilihTtd].s}%</b></label><button type="button" onclick="Object.assign(ttd[pilihTtd],{s:100,x:0,y:0});render()">Atur ulang</button><button type="button" onclick="pilihTtd=null;render()">Selesai</button>`:'')}
function terapkan(){const im=$('pv').querySelector(`img.sg[data-k="${pilihTtd}"]`);if(im){im.style.cssText=box(pilihTtd);posisiPegangan()}}
function ukuranTtd(v){if(!pilihTtd)return;ttd[pilihTtd].s=batas(Math.round(v),30,250);terapkan()}
$('pv').addEventListener('pointerdown',e=>{const hnd=e.target.classList.contains('hnd'),im=e.target.closest('img.sg');if(!hnd&&!im)return;e.preventDefault();
 if(im&&im.dataset.k!==pilihTtd){pilihTtd=im.dataset.k;render()}
 const r=$('pv').querySelector('.cert').getBoundingClientRect(),o=ttd[pilihTtd],g=(desain===2?G2:G)[pilihTtd];
 seret={hnd,px:e.clientX,py:e.clientY,x:o.x,y:o.y,s:o.s,w:r.width,h:r.height,g};try{$('pv').setPointerCapture(e.pointerId)}catch(_){}});
$('pv').addEventListener('pointermove',e=>{if(!seret||!pilihTtd)return;const dx=(e.clientX-seret.px)*1536/seret.w,dy=(e.clientY-seret.py)*1024/seret.h,o=ttd[pilihTtd];
 if(seret.hnd)ukuranTtd(seret.s+(dx/seret.g.w+dy/seret.g.h)*100);
 else{o.x=Math.round(batas(seret.x+dx,-seret.g.cx,1536-seret.g.cx));o.y=Math.round(batas(seret.y+dy,-seret.g.cy,1024-seret.g.cy));terapkan()}});
const lepas=()=>{if(seret){seret=null;render()}};
$('pv').addEventListener('pointerup',lepas);$('pv').addEventListener('pointercancel',lepas);
/* ===== UNDUH SEMUA PIAGAM ===== */
let sibuk=false,batal=false;
async function gambarPiagam(p,SC){const host=document.createElement('div');
 host.style.cssText='position:fixed;left:-20000px;top:0;width:1536px;background:#fff;pointer-events:none';host.innerHTML=cert(p);document.body.appendChild(host);
 let cv;try{const root=host.firstElementChild;await Promise.all([...root.querySelectorAll('img')].map(im=>im.decode().catch(()=>{})));
  const z=document.body.style.zoom;document.body.style.zoom='1';try{cv=gambar(root,SC)}finally{document.body.style.zoom=z}}finally{host.remove()}
 const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',.92));return{jpg:new Uint8Array(await blob.arrayBuffer()),w:cv.width,h:cv.height}}
const namaFile=p=>String(p.nama||'Peserta').replace(/[^\p{L}\p{N}]+/gu,'_').replace(/^_+|_+$/g,'')||'Peserta';
const CRC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
const crc32=b=>{let c=-1;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(c^-1)>>>0};
/* ZIP tanpa kompresi (PDF berisi JPEG, sudah padat) */
function buatZIP(files){const enc=new TextEncoder(),parts=[],dir=[];let off=0,len=0;
 const d=new Date(),jam=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,tg=(d.getFullYear()-1980)<<9|(d.getMonth()+1)<<5|d.getDate();
 const rec=(n,f)=>{const b=new Uint8Array(n),v=new DataView(b.buffer);let i=0;f.forEach(([s,x])=>{s===2?v.setUint16(i,x,true):v.setUint32(i,x,true);i+=s});return b};
 for(const f of files){const nm=enc.encode(f.nama),n=f.data.length,c=crc32(f.data);
  const umum=[[2,20],[2,0x800],[2,0],[2,jam],[2,tg],[4,c],[4,n],[4,n],[2,nm.length],[2,0]];
  parts.push(rec(30,[[4,0x04034b50],...umum]),nm,f.data);
  dir.push(rec(46,[[4,0x02014b50],[2,20],...umum,[2,0],[2,0],[2,0],[4,0],[4,off]]),nm);off+=30+nm.length+n}
 dir.forEach(x=>len+=x.length);
 return new Blob([...parts,...dir,rec(22,[[4,0x06054b50],[2,0],[2,0],[2,files.length],[2,files.length],[4,len],[4,off],[2,0]])],{type:'application/zip'})}
function unduhSemua(){if(!data.length)return toast('Belum ada data peserta');
 modal(`<h3>Unduh Semua Piagam (${data.length} peserta)</h3><p style="font-size:14px;margin:6px 0 12px">Ukuran A4 lanskap, memakai Desain ${desain} dan pengaturan margin yang sedang dipilih.</p>
 <div class="dua"><button class="btn g" id="uPdf" onclick="prosesSemua('pdf')">Satu file PDF<br><small>${data.length} halaman, siap cetak</small></button><button class="btn b" id="uZip" onclick="prosesSemua('zip')">File ZIP<br><small>satu PDF per nama</small></button></div>
 <div id="uProg" style="display:none;margin-top:14px"><progress id="uBar" value="0" max="${data.length}" style="width:100%"></progress><p id="uTx" aria-live="polite" style="font-size:14px"></p><button class="btn r" onclick="batal=true">Batalkan</button></div>`)}
async function prosesSemua(jenis){if(sibuk)return;sibuk=true;batal=false;
 $('uPdf').disabled=$('uZip').disabled=true;$('uProg').style.display='block';
 const list=data.slice(),hasil=[],pw=841.89,ph=595.28,urut=String(list.length).length;
 try{await document.fonts.ready;
  for(let i=0;i<list.length;i++){if(batal)break;const p=list[i];
   if($('uTx')){$('uTx').textContent=`Membuat ${i+1} dari ${list.length}: ${p.nama||''}`;$('uBar').value=i}
   await new Promise(r=>setTimeout(r));
   const g=await gambarPiagam(p,1.6);
   hasil.push(jenis==='pdf'?g:{nama:`${String(i+1).padStart(urut,'0')}_${namaFile(p)}.pdf`,data:new Uint8Array(await buatPDF(g.jpg,g.w,g.h,pw,ph).arrayBuffer())})}
  if(batal)toast('Unduhan dibatalkan');
  else{unduh(jenis==='pdf'?buatPDFBanyak(hasil,pw,ph):buatZIP(hasil),`Piagam_Semua_${list.length}_Peserta.${jenis}`);toast(list.length+' piagam siap diunduh')}
  $('modal').classList.remove('show')}
 catch(e){console.error(e);toast('Gagal membuat file: '+(e&&e.message||e));$('modal').classList.remove('show')}
 finally{sibuk=false}}
$('bSemua').onclick=unduhSemua;
function render(){ensureNo();const s=$('sel');s.innerHTML=data.length?data.map((p,i)=>`<option value="${i}">${i+1}. ${esc(p.nama)}</option>`).join(''):'<option>(Belum ada data)</option>';
 if(cur>=data.length)cur=0;if(data.length)s.value=cur;$('pv').innerHTML=cert(data[cur]);pasangEditor();hdr();save()}
['kaN','kaP','pbN','pbP','paper','per','ori','mar'].forEach(k=>$(k).addEventListener('input',render));
$('sel').onchange=e=>{cur=+e.target.value;render()};$('prv').onclick=()=>{if(data.length){cur=(cur-1+data.length)%data.length;render()}};$('nxt').onclick=()=>{if(data.length){cur=(cur+1)%data.length;render()}};
function modal(h){$('mbox').style.maxWidth='';$('mbox').innerHTML=h+'<p style="text-align:right;margin-top:14px"><button class="btn b" onclick="$(\'modal\').classList.remove(\'show\')">Tutup</button></p>';$('modal').classList.add('show')}
$('modal').onclick=e=>{if(e.target.id==='modal'&&!(typeof sibuk!=='undefined'&&sibuk))$('modal').classList.remove('show')};
/* excel */
$('bPilih').onclick=()=>$('file').click();$('drop').onclick=()=>$('file').click();
const take=f=>{if(!f)return;pending=f;$('drop').innerHTML=`${esc(f.name)}<br>Klik “Proses Data” untuk memuat`;};
$('file').onchange=e=>take(e.target.files[0]);
$('drop').ondragover=e=>{e.preventDefault();$('drop').classList.add('over')};$('drop').ondragleave=()=>$('drop').classList.remove('over');
$('drop').ondrop=e=>{e.preventDefault();$('drop').classList.remove('over');take(e.dataTransfer.files[0])};
$('bProses').onclick=()=>{if(!pending)return toast('Pilih file Excel terlebih dahulu');if(data.length&&!confirm('Data peserta saat ini ('+data.length+' orang, termasuk hasil edit) akan diganti isi file. Lanjutkan?'))return;const r=new FileReader();
 r.onload=e=>{try{const wb=XLSX.read(e.target.result,{type:'array',cellDates:true});const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:'',raw:true});
  const g=(o,ks)=>{for(const k in o){const n=k.toLowerCase().replace(/[^a-z]/g,'');if(ks.includes(n))return o[k]}return ''};
  data=rows.map(o=>({nama:String(g(o,['nama','namapeserta','namalengkap'])).trim(),tempat:String(g(o,['tempatlahir','tempat'])).trim(),tgl:fmtD(g(o,['tanggallahir','tgllahir','tanggal'])),nisn:String(g(o,['nisn'])).trim(),jk:String(g(o,['jk','jeniskelamin'])).trim(),rombel:String(g(o,['rombelsaatini','rombel','kelas'])).trim(),sebagai:String(g(o,['sebagai'])).trim()})).filter(p=>p.nama);
  renumber();cur=0;render();toast(data.length+' data peserta berhasil dimuat')}catch(err){toast('File tidak dapat dibaca. Gunakan template.')}};r.readAsArrayBuffer(pending)};
$('bTpl').onclick=()=>{const ws=XLSX.utils.aoa_to_sheet([['No','Nama','JK','NISN','Tempat Lahir','Tanggal Lahir','Rombel Saat Ini','Sebagai'],[1,'Contoh Nama Peserta','L','0123456789','Bekasi','15 Maret 2015','Kelas 5A','Peserta']]);ws['!cols']=[{wch:5},{wch:30},{wch:6},{wch:14},{wch:18},{wch:20},{wch:18},{wch:18}];
 const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Peserta');XLSX.writeFile(wb,'Template_Peserta_PERJUSA.xlsx')};
/* data */

$('bDetail').onclick=tabel;
const TT=[['mab','Tanda tangan Ka. Mabigus'],['pem','Tanda tangan Ka. Pembina'],['stp','Stempel Gugus Depan']];
const upd=()=>{render();const m=$('mpv');if(m)m.innerHTML=cert(data[cur])};
function inkConv(d){const a=d.data;let tr=false;for(let i=3;i<a.length;i+=4)if(a[i]<250){tr=true;break}if(tr)return;
 for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],b=a[i+2],m=Math.min(r,g,b),al=255-m;if(al<14){a[i+3]=0;continue}const dn=255-m;a[i]=(r-m)*255/dn;a[i+1]=(g-m)*255/dn;a[i+2]=(b-m)*255/dn;a[i+3]=Math.min(255,(al-14)*255/241)}}
function morph(d,w,h,t){const s=d.data,o=new Uint8ClampedArray(s.length),r=Math.abs(t),R2=r*r+1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;let best=t>0?-1:256,bi=i;
  for(let dy=-r;dy<=r;dy++){const yy=y+dy;if(yy<0||yy>=h)continue;for(let dx=-r;dx<=r;dx++){if(dx*dx+dy*dy>R2)continue;const xx=x+dx;if(xx<0||xx>=w)continue;const j=(yy*w+xx)*4,al=s[j+3];if(t>0?al>best:al<best){best=al;bi=j}}}
  if(t>0){o[i]=s[bi];o[i+1]=s[bi+1];o[i+2]=s[bi+2];o[i+3]=best}else{o[i]=s[i];o[i+1]=s[i+1];o[i+2]=s[i+2];o[i+3]=best}}
 return new ImageData(o,w,h)}
function prep(k){const o=ttd[k];if(!o){delete pimg[k];return Promise.resolve()}
 return new Promise(res=>{const im=new Image();im.onerror=()=>{ttd[k]=null;res()};im.onload=()=>{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);
  let d=x.getImageData(0,0,c.width,c.height);if(!o.ink){inkConv(d);x.putImageData(d,0,0);o.src=c.toDataURL('image/png');o.ink=1}
  if(o.t)d=morph(d,c.width,c.height,o.t);x.putImageData(d,0,0);c.toBlob(b=>{pimg[k]=URL.createObjectURL(b);res()})};im.src=o.src})}
function pengaturan(){
 modal(`<h3>Pengaturan Sertifikat</h3><div class="fld" style="grid-template-columns:150px 14px 1fr"><label>Tanggal kegiatan</label>:<input id="tgl" value="${esc(tanggal)}" oninput="tanggal=this.value;upd()" placeholder="contoh: 11 - 12 Desember 2026"></div>
 <div class="fld" style="grid-template-columns:150px 14px 1fr"><label>Sebagai (Desain 2)</label>:<input value="${esc(sebagai)}" oninput="sebagai=this.value;upd()" placeholder="contoh: Peserta"></div>
 <p style="font-size:13px;margin:6px 0 10px">Tanggal dikosongkan: Desain 1 tetap titik-titik, Desain 2 memakai tanggal pada gambar (11-12 Desember 2026). Nama &amp; NIP pejabat diatur di panel “Data” pada beranda.</p>
 ${nomorUI()}<h3 style="font-size:16px;margin-top:14px">Unggah Tanda Tangan &amp; Stempel</h3><div id="mpv" style="border:1px solid #cfe0f7;border-radius:8px;overflow:hidden">${cert(data[cur])}</div>
 ${TT.map(([k,l])=>{const o=ttd[k];const sl=(key,lab,mn,mx,st,u)=>`<label style="display:grid;grid-template-columns:100px 1fr 54px;gap:8px;align-items:center;font-size:13px;margin:3px 0">${lab}<input type="range" min="${mn}" max="${mx}" step="${st}" value="${o[key]}" oninput="adj('${k}','${key}',this)" onchange="adjEnd('${k}','${key}')"><span>${o[key]}${u}</span></label>`;
 return `<div class="trow" style="grid-template-columns:1fr 130px"><div><b>${l}</b><br><input type="file" accept="image/png,image/jpeg" onchange="upl('${k}',this)" style="margin:6px 0"><br><small>PNG latar transparan paling baik; foto latar putih juga bisa.</small>
 ${o?`<div style="margin-top:6px">${sl('s','Ukuran',30,250,5,'%')}${sl('x','Geser kiri/kanan',-1100,1100,1,'')}${sl('y','Geser atas/bawah',-900,200,1,'')}${sl('t','Ketebalan',-3,4,1,'')}</div>`:''}</div>
 <div class="th">${o?`<img src="${pimg[k]||o.src}" style="background:#f4ecda"><a href="#" onclick="ttd['${k}']=null;prep('${k}').then(()=>{upd();pengaturan()});return false">Hapus</a><a href="#" onclick="Object.assign(ttd['${k}'],{s:100,x:0,y:0,t:0});prep('${k}').then(()=>{upd();pengaturan()});return false">Atur ulang</a>`:'Memakai gambar bawaan'}</div></div>`}).join('')}`);$('mbox').style.maxWidth='860px';nomorContoh()}
function adj(k,key,inp){ttd[k][key]=+inp.value;inp.nextElementSibling.textContent=inp.value+(key==='s'?'%':'');if(key!=='t')upd()}
function adjEnd(k,key){if(key==='t')prep(k).then(upd)}
function upl(k,inp){const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=e=>{const im=new Image();im.onload=()=>{const m=Math.min(1,700/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*m);c.height=Math.round(im.height*m);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  ttd[k]={src:c.toDataURL('image/png'),ink:0,s:100,x:0,y:0,t:0};prep(k).then(()=>{upd();pengaturan();toast('Gambar berhasil diunggah')})};im.onerror=()=>toast('File bukan gambar yang valid (gunakan PNG/JPG)');im.src=e.target.result};r.readAsDataURL(f)}
/* data sekolah & gudep */
const CR0=$('hCr').src;
let rtSekolah=null;
function teksJalan(){const nm=val('nm'),gd=val('gd'),kunci=nm+'|'+gd;if(kunci===rtSekolah)return;rtSekolah=kunci;
 const satu=`<span><s>★</s></span><span>Selamat Datang di Aplikasi <b>SIGAP Pramuka</b></span><span><s>⚜</s></span><span><u>Sistem Gampang Cetak Piagam</u></span><span><s>★</s></span><span>${esc(nm)} · Gugus Depan ${esc(gd)}</span><span><s>⚜</s></span><span>Salam Pramuka!</span>`;
 const set=`<div class="set2">${satu}${satu}</div>`,r=$('rel');r.innerHTML=set+set;
 const w=r.firstElementChild.offsetWidth;if(w)r.style.setProperty('--dur',(w/85).toFixed(1)+'s')}
function hdr(){teksJalan();const gd=val('gd'),nm=val('nm'),k=kec(),kb=val('kb');
 $('hGd').textContent='Gugus Depan '+gd;$('hSch').innerHTML=`${esc(nm)}<br>Kecamatan ${esc(k)} - ${esc(kb)}`;
 const c=$('hCr'),ganti=sek.ld||sek.hide||beda('kb');
 c.src=ganti?(sek.ld||CR0):CR0;c.style.display=ganti&&(sek.hide||!sek.ld)?'none':'';
 const u=ganti&&sek.ld;c.style.height=u?'64px':'';c.style.alignSelf=u?'center':'';c.style.objectFit=u?'contain':''}
function sekolah(){
 const inp=(k,l,ph)=>`<label>${l}<input value="${esc(sek[k])}" placeholder="${ph}" oninput="sek['${k}']=this.value;upd()"></label>`;
 const logo=(k,l,ket)=>`<div class="trow"><div><b>${l}</b><br><input type="file" accept="image/png,image/jpeg" onchange="uplLogo('${k}',this)" style="margin:6px 0"><br><small>${ket}</small></div>
  <div class="th">${sek[k]?`<img src="${sek[k]}"><a href="#" onclick="sek['${k}']='';upd();sekolah();return false">Pakai bawaan</a>`:'Memakai logo bawaan'}</div></div>`;
 modal(`<h3>Data Sekolah &amp; Gugus Depan</h3><div class="sf">${inp('gd','Nomor Gugus Depan','contoh: 0259-0260')}${inp('nm','Nama Sekolah','contoh: SDN Muara Bakti 01')}${inp('kc','Kecamatan','contoh: Babelan')}${inp('kb','Kabupaten / Kota','contoh: Kabupaten Bekasi')}</div>
 <div id="mpv" style="border:1px solid #cfe0f7;border-radius:8px;overflow:hidden">${cert(data[cur])}</div>
 <p style="font-size:13px;margin:8px 0">Tersimpan otomatis. Untuk sekolah lain, isi juga <b>Data Ka Mabigus &amp; Ka Pembina</b>, lalu unggah tanda tangan dan stempel di menu <b>Unggah TTD &amp; Stempel</b>.</p>
 ${logo('lg','Logo kiri (Pramuka / Gudep)','PNG latar transparan paling baik.')}
 ${logo('ld','Logo kanan (Kabupaten / Kota)','Wajib diganti jika sekolah berada di daerah lain.')}
 <label style="display:flex;gap:8px;align-items:center;font-size:13px;margin:8px 0"><input type="checkbox" style="width:auto" ${sek.hide?'checked':''} onchange="sek.hide=this.checked;upd()"> Sembunyikan logo kanan</label>
 <button class="btn o" onclick="if(confirm('Kembalikan data sekolah ke bawaan SDN Muara Bakti 01?')){sek={...DEF};upd();sekolah()}">Kembalikan Data Bawaan</button>`);$('mbox').style.maxWidth='860px'}
function uplLogo(k,inp){const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=e=>{const im=new Image();im.onload=()=>{const m=Math.min(1,400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*m);c.height=Math.round(im.height*m);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  sek[k]=c.toDataURL('image/png');upd();sekolah();toast('Logo berhasil diunggah')};im.onerror=()=>toast('File bukan gambar yang valid (gunakan PNG/JPG)');im.src=e.target.result};r.readAsDataURL(f)}
/* cetak */
function cetak(){const list=data.length?data:[null];let [pw,ph]=$('paper').value.split(',').map(Number);if($('ori').value==='L')[pw,ph]=[ph,pw];
 const m=+$('mar').value,n=+$('per').value,aw=pw-2*m,ah=ph-2*m,r=desain===2?297/210:1.5,penuh=!m&&n===1&&pw>ph,cw=penuh?pw:Math.min(aw,ah/n*r)-(n>1?1:0),isi=penuh?`;flex:none;transform-origin:top;transform:scaleY(${(ph*r/pw).toFixed(5)})`:'';
 let h='';for(let i=0;i<list.length;i+=n)h+=`<div class="sheet" style="width:${pw}mm;height:${ph-.6}mm;padding:${m}mm${penuh?';justify-content:flex-start;overflow:visible':''}">${list.slice(i,i+n).map(p=>cert(p).replace('class="cert"',`class="cert" style="width:${cw}mm${isi}"`)).join('')}</div>`;
 $('printArea').innerHTML=h;let s=document.getElementById('pgs');if(!s){s=document.createElement('style');s.id='pgs';document.head.appendChild(s)}
 s.textContent=`@page{size:${pw}mm ${ph}mm;margin:0}`;if(!data.length)toast('Belum ada data: mencetak piagam kosong');toast('Menyiapkan '+list.length+' piagam…');setTimeout(()=>window.print(),700)}
$('bCetak').onclick=cetak;$('bPdf').onclick=()=>pdfPeserta(cur);
$('bReset').onclick=()=>{if(confirm('Reset semua data dan pengaturan form?')){localStorage.removeItem('perjusa');location.reload()}};
const flash=id=>{const c=$(id);c.scrollIntoView({behavior:'smooth',block:'center'});c.classList.add('flash');setTimeout(()=>c.classList.remove('flash'),1400)};
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>{document.querySelectorAll('nav a').forEach(x=>x.classList.remove('on'));a.classList.add('on');const v=a.dataset.v;
 ({home:()=>window.scrollTo({top:0,behavior:'smooth'}),impor:()=>flash('cImpor'),tpl:()=>$('bTpl').click(),data:tabel,stat:statistik,ka:()=>{flash('cKa');$('kaN').focus()},set:pengaturan,ttd:pengaturan,sek:sekolah,print:pilihCetak,
 help:()=>modal('<h3>Bantuan / Panduan</h3><ol style="padding-left:20px;line-height:1.7"><li>Sekolah lain: isi menu “Data Sekolah &amp; Gudep” terlebih dahulu.</li><li>Unduh template Excel, isi: Nama, Tempat Lahir, Tanggal Lahir, NISN.</li><li>Impor file lewat drag &amp; drop atau “Pilih File”, lalu klik “Proses Data”.</li><li>Cek Data Ka Mabigus &amp; Ka Pembina (NIP tercetak otomatis).</li><li>Isi tanggal kegiatan di Pengaturan Sertifikat.</li><li>Pilih Desain 1 atau Desain 2 di atas Preview Piagam. Untuk Desain 2 persis seperti file asli: A4, Lanskap, Margin “Tanpa”.</li><li>Atur kertas, lalu klik “Cetak Piagam”. Pilih “Save as PDF”, skala 100%, matikan Header/Footer.</li><li>Nomor piagam otomatis (mis. 001/PERJUSA/0259/XII/2026) dan QR Code diatur di “Pengaturan Sertifikat”.</li><li>Tambah, koreksi, atau hapus peserta langsung di “Data Peserta Didik”, tanpa impor ulang Excel.</li><li>“Dasbor Statistik” menampilkan jumlah peserta, putra/putri, dan per kelas.</li><li>Tombol “PDF” di Preview Piagam (atau di tabel peserta) mengunduh piagam satu anak untuk dibagikan lewat WhatsApp.</li></ol>'),
 about:()=>modal('<h3>Tentang Aplikasi</h3><p>Aplikasi Cetak Piagam PERJUSA<br>Gugus Depan '+esc(val('gd'))+', '+esc(val('nm'))+', Kec. '+esc(kec())+', '+esc(val('kb'))+'.<br>Data tersimpan di peramban Anda (tidak dikirim ke server).</p>')})[v]()});
function skala(){const b=document.body,w=window.innerWidth,h=window.innerHeight;
 if(w<=1000){b.style.zoom='';b.style.removeProperty('--h');return}
 const z=Math.max(.6,Math.min(w/1536,h/1080,1.3));b.style.zoom=z;b.style.setProperty('--h',(h/z)+'px')}
window.addEventListener('resize',skala);skala();
document.querySelectorAll('.dsg button').forEach(b=>b.onclick=()=>setDesain(+b.dataset.d));labelDesain();
render();
Promise.all(['mab','pem','stp'].map(prep)).then(render);
