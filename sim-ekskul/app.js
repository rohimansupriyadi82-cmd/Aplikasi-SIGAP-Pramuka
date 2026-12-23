// SIM-EKSKUL & PRESTASI. Semua data tersimpan di browser (localStorage).
const KUNCI='simekskul-mb01', $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const hariIni=()=>new Date().toLocaleDateString('sv');
const TINGKAT=['Sekolah','Kecamatan','Kabupaten','Provinsi','Nasional'], STATUS=['Hadir','Izin','Sakit','Alpha'];
const kosong=()=>({ekskul:[],anggota:[],absen:[],jurnal:[],prestasi:[],sigap:''});
// Data contoh (nama fiktif)
function demo(){const d=kosong(),t=hariIni();
 d.ekskul=[['Tahfiz','Tahfiz','Jumat'],['Seni Tari','Seni','Sabtu'],['Futsal','Olahraga','Rabu']].map(([nama,kategori,hari],i)=>({id:'e'+i,nama,kategori,hari,jam:'14:00',lokasi:'Sekolah',pembina:'Pembina Contoh',kuota:30}));
 d.anggota=['Contoh Siswa A','Contoh Siswa B','Contoh Siswa C'].map((nama,i)=>({id:'a'+i,nisn:'000000000'+i,nama,kelas:4+i+'A',ekskul:'e'+i,predikat:'Baik',catatan:''}));
 d.absen=d.anggota.map(a=>({id:id(),tgl:t,anggota:a.id,status:'Hadir'}));
 d.prestasi=[{id:'p1',event:'Lomba Contoh',cabang:'MTQ/Tahfiz',kategori:'Individu',tgl:t,tingkat:'Kecamatan',juara:'Juara 1',siswa:'Contoh Siswa A',kelas:'4',pembimbing:'Pembina Contoh',bukti:''}];
 return d}
let db; try{db=JSON.parse(localStorage.getItem(KUNCI))||demo()}catch(e){db=demo()}
const simpan=()=>{try{localStorage.setItem(KUNCI,JSON.stringify(db))}catch(e){toast('Gagal menyimpan. Segera unduh backup.')}};
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t.x);t.x=setTimeout(()=>t.style.display='none',3000)}
const ekNama=i=>db.ekskul.find(e=>e.id===i)?.nama||'-';
const ajaran=t=>{const y=+t.slice(0,4),m=+t.slice(5,7);return m>=7?y+'/'+(y+1):(y-1)+'/'+y};
const smt=t=>+t.slice(5,7)>=7?'1':'2';

/* Definisi formulir: [kunci, label, tipe/pilihan, wajib] */
const F={
 ekskul:[['nama','Nama ekskul','text',1],['kategori','Kategori',['Tahfiz','Seni','Olahraga','Akademik','Lainnya'],1],['hari','Hari latihan'],['jam','Jam','time'],['lokasi','Lokasi'],['pembina','Pembina/pelatih','text',1],['kuota','Kuota','number',1]],
 anggota:[['nisn','NISN (10 angka)','text',1],['nama','Nama','text',1],['kelas','Kelas/rombel','text',1],['ekskul','Ekskul','ek',1],['predikat','Nilai/predikat',['Sangat Baik','Baik','Cukup','Perlu Bimbingan']],['catatan','Catatan untuk rapor']],
 jurnal:[['tgl','Tanggal','date',1],['ekskul','Ekskul','ek',1],['materi','Materi latihan','area',1],['target','Target (juz/surah, repertoar, teknik)','area'],['evaluasi','Evaluasi pembina','area']],
 prestasi:[['event','Nama event','text',1],['cabang','Cabang',['O2SN','FLS3N','MTQ/Tahfiz','Olimpiade/KSN','Lainnya'],1],['kategori','Kategori',['Individu','Beregu']],['tgl','Tanggal','date',1],['tingkat','Tingkat',TINGKAT,1],['juara','Peringkat',['Juara 1','Juara 2','Juara 3','Harapan','Peserta'],1],['siswa','Nama siswa/tim','text',1],['kelas','Jenjang kelas',['1','2','3','4','5','6','Campuran'],1],['pembimbing','Pembimbing'],['bukti','Nomor/link/nama file sertifikat']]};
const opsi=(l,v)=>l.map(o=>{const[a,b]=Array.isArray(o)?o:[o,o];return `<option value="${esc(a)}" ${a==v?'selected':''}>${esc(b)}</option>`}).join('');
const ekOpsi=()=>db.ekskul.map(e=>[e.id,e.nama]);
function form(k,d={}){return `<section class="noprint"><form data-k="${k}" data-id="${d.id||''}"><div class="grid">${F[k].map(([n,l,t='text',w])=>{const r=w?'required':'',v=d[n]??'';
 return `<label>${l}${Array.isArray(t)||t==='ek'?`<select name="${n}" ${r}>${opsi(t==='ek'?ekOpsi():t,v)}</select>`:t==='area'?`<textarea name="${n}" ${r}>${esc(v)}</textarea>`:`<input name="${n}" type="${t}" value="${esc(v)}" ${r} ${n==='nisn'?'pattern="\\d{10}"':''} ${t==='number'?'min="1"':''}>`}</label>`}).join('')}</div><button class="btn">${d.id?'Simpan perubahan':'Tambah'}</button></form></section>`}
const tabel=(h,r)=>r.length?`<table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.map(b=>`<tr>${b.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`:'<p>Belum ada data.</p>';
const aksi=(k,i)=>`<span class="noprint"><button class="btn kecil" data-a="ubah" data-k="${k}" data-id="${i}">Ubah</button><button class="btn kecil merah" data-a="hapus" data-k="${k}" data-id="${i}">Hapus</button></span>`;
const link=v=>/^https?:\/\//i.test(v)?`<a href="${esc(v)}" target="_blank" rel="noopener">Buka bukti</a>`:esc(v);
const kop=j=>`<div class="kop"><h2>SDN MUARABAKTI 01<br>${j}</h2></div>`;
const ttd=`<div class="ttd">Babelan, ........................<br>Kepala Sekolah,<br><br><br><br><u>ROHIMAH, S.Pd</u><br>NIP. 196806042006042004</div>`;
const bars=o=>Object.entries(o).map(([k,v])=>`<div class="bar"><span>${esc(k)}</span><i style="width:${v/Math.max(...Object.values(o))*100}%"></i><b>${v}</b></div>`).join('')||'<p>Belum ada data.</p>';
const hitung=(l,k)=>l.reduce((o,x)=>(o[x[k]]=(o[x[k]]||0)+1,o),{});

let hal='Dashboard', edit={}, bulan=hariIni().slice(0,7), tglAbsen=hariIni(), pilih='', cari={ta:'',smt:'',tingkat:'',cabang:'',q:''};
const saring=()=>db.prestasi.filter(p=>(!cari.ta||ajaran(p.tgl)===cari.ta)&&(!cari.smt||smt(p.tgl)===cari.smt)&&(!cari.tingkat||p.tingkat===cari.tingkat)&&(!cari.cabang||p.cabang===cari.cabang)&&Object.values(p).join(' ').toLowerCase().includes(cari.q.toLowerCase()));
const rekap=(aid)=>{const l=db.absen.filter(x=>x.anggota===aid&&x.tgl.startsWith(bulan));return STATUS.map(s=>l.filter(x=>x.status===s).length)};
const pilihEk=()=>{if(!db.ekskul.some(e=>e.id===pilih))pilih=db.ekskul[0]?.id||'';return `<label>Ekskul<select data-s="pilih">${opsi(ekOpsi(),pilih)}</select></label>`};

const HAL={
 Dashboard(){const b=db.absen.filter(x=>x.tgl.startsWith(hariIni().slice(0,7)));
  return `<div class="grid">${[['Ekskul aktif',db.ekskul.length],['Anggota unik',new Set(db.anggota.map(a=>a.nisn)).size],['Kehadiran bulan ini',b.length?Math.round(b.filter(x=>x.status==='Hadir').length/b.length*100)+'%':'-']].map(([l,v])=>`<section class="angka">${l}<strong>${v}</strong></section>`).join('')}</div>
  <section><h2>Juara per tingkat</h2>${tabel(['Tingkat','Juara 1','Juara 2','Juara 3','Harapan'],TINGKAT.map(t=>[t,...['Juara 1','Juara 2','Juara 3','Harapan'].map(j=>db.prestasi.filter(p=>p.tingkat===t&&p.juara===j).length)]))}</section>
  <div class="grid"><section><h2>Prestasi per cabang</h2>${bars(hitung(db.prestasi.filter(p=>p.juara!=='Peserta'),'cabang'))}</section><section><h2>Prestasi per kelas</h2>${bars(hitung(db.prestasi.filter(p=>p.juara!=='Peserta'),'kelas'))}</section></div>`},
 Ekskul(){return form('ekskul',edit)+`<section>${tabel(['Ekskul','Jadwal','Pembina','Anggota/kuota',''],db.ekskul.map(e=>[`${esc(e.nama)}<br><small>${esc(e.kategori)}</small>`,esc(`${e.hari} ${e.jam} ${e.lokasi}`),esc(e.pembina),db.anggota.filter(a=>a.ekskul===e.id).length+'/'+esc(e.kuota),aksi('ekskul',e.id)]))}</section>`},
 Anggota(){return form('anggota',edit)+`<section class="noprint"><label>Impor CSV (kolom: NISN, Nama, Kelas, Ekskul)<input type="file" accept=".csv" data-f="csv"></label></section><section>${tabel(['NISN','Nama','Kelas','Ekskul','Predikat',''],db.anggota.map(a=>[esc(a.nisn),esc(a.nama),esc(a.kelas),esc(ekNama(a.ekskul)),esc(a.predikat),aksi('anggota',a.id)]))}</section>`},
 Absensi(){const sel=pilihEk(),l=db.anggota.filter(a=>a.ekskul===pilih);
  return `<section class="noprint"><div class="grid">${sel}<label>Tanggal latihan<input type="date" data-s="tglAbsen" value="${tglAbsen}"></label><label>Bulan rekap<input type="month" data-s="bulan" value="${bulan}"></label></div>${tabel(['Nama','Kehadiran'],l.map(a=>[esc(a.nama),`<select data-abs="${a.id}">${opsi([['','Belum diisi'],...STATUS],db.absen.find(x=>x.anggota===a.id&&x.tgl===tglAbsen)?.status||'')}</select>`]))}</section>
  <section>${kop('REKAP ABSENSI '+esc(ekNama(pilih))+' '+bulan)}<h2 class="noprint">Rekap bulanan</h2>${tabel(['Nama',...STATUS],[...l.map(a=>[esc(a.nama),...rekap(a.id)]),...(l.length?[['<b>Total ekskul</b>',...STATUS.map((_,i)=>l.reduce((n,a)=>n+rekap(a.id)[i],0))]]:[])])}<button class="btn noprint" data-a="cetak">Cetak rekap</button></section>`},
 Jurnal(){return form('jurnal',edit)+`<section>${kop('JURNAL EKSTRAKURIKULER')}${tabel(['Tanggal','Ekskul','Materi','Target','Evaluasi',''],db.jurnal.map(j=>[esc(j.tgl),esc(ekNama(j.ekskul)),esc(j.materi),esc(j.target),esc(j.evaluasi),aksi('jurnal',j.id)]))}<button class="btn noprint" data-a="cetak">Cetak jurnal</button></section>`},
 Prestasi(){const s=(k,l,o)=>`<label>${l}<select data-c="${k}">${opsi([['','Semua'],...o],cari[k])}</select></label>`;
  return form('prestasi',edit)+`<section class="noprint"><div class="grid">${s('ta','Tahun ajaran',[...new Set(db.prestasi.map(p=>ajaran(p.tgl)))])}${s('smt','Semester',['1','2'])}${s('tingkat','Tingkat',TINGKAT)}${s('cabang','Cabang',F.prestasi[1][2])}<label>Cari (tekan Enter)<input data-c="q" value="${esc(cari.q)}"></label></div></section>
  <section>${kop('BERITA ACARA PRESTASI SEKOLAH')}<p class="kop">Berikut rekap prestasi peserta didik yang dicatat sekolah.</p>${tabel(['Tanggal','Event','Siswa/tim','Capaian','Pembimbing','Bukti',''],saring().map(p=>[esc(p.tgl),esc(p.event+' ('+p.cabang+', '+p.kategori+')'),esc(p.siswa),esc(p.juara+' tingkat '+p.tingkat),esc(p.pembimbing),link(p.bukti),aksi('prestasi',p.id)]))}${ttd}<button class="btn noprint" data-a="cetak">Cetak berita acara</button><button class="btn noprint" data-a="csv" data-k="prestasi">Unduh CSV</button></section>`},
 Rapor(){const sel=pilihEk();return `<section class="noprint"><div class="grid">${sel}<label>Bulan kehadiran<input type="month" data-s="bulan" value="${bulan}"></label></div></section><section>${kop('REKAP NILAI EKSKUL '+esc(ekNama(pilih))+' '+bulan)}${tabel(['NISN','Nama','Kelas','Hadir','Predikat','Catatan'],db.anggota.filter(a=>a.ekskul===pilih).map(a=>[esc(a.nisn),esc(a.nama),esc(a.kelas),rekap(a.id)[0],esc(a.predikat),esc(a.catatan)]))}${ttd}<button class="btn noprint" data-a="cetak">Cetak</button><button class="btn noprint" data-a="csv" data-k="anggota">Unduh CSV anggota</button></section>`},
 Sertifikat(){return `<section class="noprint"><div class="grid"><label>Ambil dari anggota<select data-f="siswa">${opsi([['','Ketik manual'],...db.anggota.map(a=>[a.id,a.nama])],'')}</select></label><label>Nama<input data-t="nama"></label><label>NIS<input data-t="nis"></label><label>Kelas<input data-t="kls"></label></div><button class="btn" data-a="cetak">Cetak sertifikat</button></section>
  <div class="sertif"><img src="sertifikat-paskibra.png" alt="Sertifikat Paskibra"><span class="nama" id="s-nama">Nama Siswa</span><span class="nis" id="s-nis"></span><span class="kls" id="s-kls"></span></div>`},
 Data(){return `<section><h2>Backup</h2><button class="btn" data-a="backup">Unduh backup JSON</button><label>Pulihkan dari JSON<input type="file" accept=".json" data-f="json"></label></section><section><button class="btn" data-a="demo">Muat data contoh</button><button class="btn merah" data-a="reset">Hapus semua data</button></section>`}};

function tampil(){
 $('nav').innerHTML='<b>SIM-EKSKUL &amp; PRESTASI<br>SDN Muarabakti 01</b>'+Object.keys(HAL).map(h=>`<button data-h="${h}" class="${h===hal?'aktif':''}">${h}</button>`).join('')+'<a href="../index.html">Kembali ke SIGAP Pramuka</a>';
 $('main').innerHTML=`<h1 class="noprint">${hal}</h1>`+HAL[hal]();
 let p=$('#hal');if(!p){p=document.head.appendChild(document.createElement('style'));p.id='hal'}
 p.textContent=`@page{size:A4 ${hal==='Dashboard'?'portrait':'landscape'};margin:${hal==='Sertifikat'?0:'12mm'}}`;
}
function unduh(nama,isi,tipe){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([isi],{type:tipe}));a.download=nama;a.click()}
function bacaCSV(t){t=t.replace(/^\uFEFF/,'').trim();const p=t.split('\n')[0].includes(';')?';':',';
 return t.split(/\r?\n/).slice(1).map(b=>b.split(p).map(x=>x.trim().replace(/^"|"$/g,'')))}

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const{h,a,k,id:i}=b.dataset;
 if(h){hal=h;edit={};tampil()}
 else if(a==='ubah'){edit=db[k].find(x=>x.id===i);tampil();scrollTo(0,0)}
 else if(a==='hapus'){if(k==='ekskul'&&db.anggota.some(x=>x.ekskul===i))return toast('Ekskul masih punya anggota.');
  if(!confirm('Hapus data ini?'))return;db[k]=db[k].filter(x=>x.id!==i);if(k==='anggota')db.absen=db.absen.filter(x=>x.anggota!==i);edit={};simpan();tampil();toast('Data dihapus')}
 else if(a==='cetak')print();
 else if(a==='backup')unduh('backup-ekskul-'+hariIni()+'.json',JSON.stringify(db),'application/json');
 else if(a==='csv'){const l=k==='prestasi'?saring():db.anggota.map(x=>({...x,ekskul:ekNama(x.ekskul)})),c=F[k].map(f=>f[0]);
  const q=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};
  unduh(k+'.csv','\uFEFF'+[c,...l.map(x=>c.map(n=>x[n]))].map(r=>r.map(q).join(';')).join('\r\n'),'text/csv')}
 else if((a==='reset'||a==='demo')&&confirm('Data sekarang akan diganti. Lanjutkan?')){db=a==='demo'?demo():kosong();simpan();tampil();toast('Selesai')}
});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,k=f.dataset.k,i=f.dataset.id,d=Object.fromEntries(new FormData(f));
 for(const n in d)d[n]=d[n].trim();
 if(F[k].some(([n,,,w])=>w&&!d[n]))return toast('Lengkapi isian wajib.');
 if(k==='anggota'){if(db.anggota.some(x=>x.id!==i&&x.nisn===d.nisn&&x.ekskul===d.ekskul))return toast('Siswa sudah terdaftar di ekskul ini.');
  if(db.anggota.filter(x=>x.id!==i&&x.ekskul===d.ekskul).length>=+db.ekskul.find(x=>x.id===d.ekskul).kuota)return toast('Kuota ekskul penuh.')}
 if(i)Object.assign(db[k].find(x=>x.id===i),d);else db[k].push({id:id(),...d});
 edit={};simpan();tampil();toast('Tersimpan')});
document.addEventListener('input',e=>{const t=e.target.dataset.t;if(t)$('#s-'+t).textContent=e.target.value||(t==='nama'?'Nama Siswa':'')});
document.addEventListener('change',async e=>{const t=e.target,{s,c,f,abs}=t.dataset;
 if(s){({pilih:v=>pilih=v,bulan:v=>bulan=v||bulan,tglAbsen:v=>tglAbsen=v||tglAbsen})[s](t.value);tampil()}
 else if(c){cari[c]=t.value;tampil()}
 else if(abs){db.absen=db.absen.filter(x=>!(x.anggota===abs&&x.tgl===tglAbsen));if(t.value)db.absen.push({id:id(),anggota:abs,tgl:tglAbsen,status:t.value});simpan();tampil();toast('Absensi tersimpan')}
 else if(f==='siswa'){const a=db.anggota.find(x=>x.id===t.value);for(const[n,v]of[['nama',a?.nama],['nis',a?.nisn],['kls',a?.kelas]]){const i=$(`[data-t=${n}]`);i.value=v||'';i.dispatchEvent(new Event('input',{bubbles:true}))}}
 else if(f==='sigap'){db.sigap=t.value.trim();simpan();tampil()}
 else if(f==='csv'){let ok=0,lewat=0;for(const[nisn,nama,kelas,ek]of bacaCSV(await t.files[0].text())){const x=db.ekskul.find(y=>y.nama.toLowerCase()===ek?.toLowerCase());
   if(/^\d{10}$/.test(nisn)&&nama&&kelas&&x&&!db.anggota.some(a=>a.nisn===nisn&&a.ekskul===x.id)&&db.anggota.filter(a=>a.ekskul===x.id).length<+x.kuota){db.anggota.push({id:id(),nisn,nama,kelas,ekskul:x.id,predikat:'Baik',catatan:''});ok++}else lewat++}
  simpan();tampil();toast(`${ok} siswa masuk, ${lewat} dilewati`)}
 else if(f==='json'){try{const d=JSON.parse(await t.files[0].text());if(!['ekskul','anggota','absen','jurnal','prestasi'].every(k=>Array.isArray(d[k])))throw 0;
   if(confirm('Ganti semua data dengan isi backup?')){db={...kosong(),...d};simpan();tampil();toast('Data dipulihkan')}}catch(x){toast('File backup tidak valid.')}}
});
tampil();
