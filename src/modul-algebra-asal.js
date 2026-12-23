/* Adaptasi pedagogi daripada ALGEBRA asal: CVA, pengelasan sebutan dan model bar.
   Rujukan dan pemetaan kandungan direkodkan dalam RUJUKAN-ALGEBRA.md. */
const SUMBER_ALGEBRA = 'https://farahdina19.github.io/ALGEBRA/';
const PETA_ALGEBRA = [
  ['Operasi Algebra', 'operation_algebra.html', 'Objek → visual → simbol, pengelasan sebutan dan operasi ungkapan.', 'Asas berpandu + objek → simbol dalam v2'],
  ['Persamaan Algebra', 'algebra_equations.html', 'Model bar, imbangan persamaan dan langkah penyelesaian.', 'Persamaan linear berpandu + model bar dalam v2'],
  ['Persamaan Kuadratik', 'quadratic_equations.html', 'Pemfaktoran, rumus kuadratik dan graf.', 'Kandungan di website asal'],
  ['Persamaan Serentak', 'simultaneous_equation.html', 'Penggantian, penghapusan dan persilangan graf.', 'Kandungan di website asal'],
  ['Formula', 'formulae.html', 'Penggunaan dan penyusunan formula.', 'Kandungan di website asal'],
  ['Polinomial', 'polynomial/index.html', 'Nota dan operasi polinomial.', 'Kandungan di website asal'],
  ['Pecahan Separa', 'partial_fraction.html', 'Penguraian ungkapan rasional.', 'Kandungan di website asal']
];
ALGEBRA.pengenalan = () => `<section class="kad asal-intro"><span class="tag">DARIPADA WEBSITE ALGEBRA ASAL</span><h2 style="margin-top:12px">Belajar daripada objek, kemudian simbol</h2><p>Asas di bawah menggunakan pendekatan objek sebenar → visual → simbol dan model bar daripada modul asal. Mulakan dengan empat kemahiran berpandu; teroka kandungan lain melalui peta tujuh topik.</p><div class="baris"><button class="utama" data-p="algebra-asas">Mula belajar asas</button><button data-p="algebra-simulasi">Teroka simulasi</button><a class="btn" href="${SUMBER_ALGEBRA}peta_minda.html">Peta minda asal</a></div></section><section><details class="peta-asal-details"><summary>Peta tujuh topik Algebra asal</summary><h2 style="margin-top:16px">Peta Algebra asal</h2><p class="kecil">Pautan asal membuka halaman berasingan. Progress halaman asal tidak digabungkan secara automatik dengan progress v2.</p><div class="grid">${PETA_ALGEBRA.map(([nama,fail,teks,status])=>`<article class="kad peta-algebra"><span class="tag">${status}</span><h3>${nama}</h3><p>${teks}</p><a class="btn" href="${SUMBER_ALGEBRA+fail}">Buka ${nama} asal</a></article>`).join('')}</div></details></section>`;

/* Parser terhad kepada jumlah sebutan linear x, y dan pemalar untuk aktiviti CVA.
   Semak keseluruhan input; tiada eval atau pelaksanaan teks sebagai kod. */
function bacaUngkapanCVA(teks) {
  const s=String(teks).replace(/[−–]/g,'-').replace(/\s+/g,'').toLowerCase();
  if(!s || s.length>160)return null;
  const re=/([+-]?)(?:(\d+(?:\.\d+)?)(?:\*?([xy]))?|([xy]))/gy;
  const nilai={x:0,y:0,pemalar:0,bilangan:{x:0,y:0,pemalar:0}};let pos=0,match;
  while(pos<s.length){re.lastIndex=pos;match=re.exec(s);if(!match || (pos>0&&!match[1]))return null;
    const huruf=match[3]||match[4]||'pemalar', n=(match[1]==='-'?-1:1)*(match[2]===undefined?1:Number(match[2]));
    nilai[huruf]+=n;nilai.bilangan[huruf]++;if(!Number.isFinite(nilai[huruf]))return null;pos=re.lastIndex;
  }
  return nilai;
}
function pasangCVA(el,siap) {
  const kad=[['3x','x','3 epal'],['5y','y','5 oren'],['2x','x','2 epal'],['3y','y','3 oren'],['4','pemalar','4 syiling']];
  let pilih=null, kedudukan={}, tersilap=false, tamat=false;
  el.innerHTML=`<div class="kad sempit"><span class="tag">KONKRIT → VISUAL → ABSTRAK</span><h2 style="margin-top:12px">Meja buah dan syiling</h2><p>Seperti aktiviti dalam website asal, kumpulkan benda yang sama dahulu.</p><div class="objek-cva" role="img" aria-label="3 epal dan 2 epal, 5 oren dan 3 oren, 4 syiling"><span>🍎🍎🍎 + 🍎🍎</span><span>🍊🍊🍊🍊🍊 + 🍊🍊🍊</span><span>🪙🪙🪙🪙</span></div><p>Epal diwakili x, oren y, dan setiap syiling bernilai 1. Ungkapan: ⟦3x + 5y + 2x + 3y + 4⟧.</p><div class="ramal-cva lk"></div><div class="susun-cva" hidden><h3>Kelaskan kad sebutan</h3><p class="kecil">Tekan satu kad, kemudian pilih bakulnya. Untuk membetulkan, tekan kad itu dan pilih bakul lain. Papan kekunci: Tab, kemudian Enter atau Space.</p><div class="kad-cva baris"></div><div class="bakul-cva grid" style="margin-top:14px"></div><p class="pilihan-cva kecil" role="status"></p><button class="utama semak-cva">Semak pengelasan</button><div class="fb-cva" aria-live="polite"></div></div><div class="abstrak-cva" hidden><h3 style="margin-top:18px">Tulis ungkapan penuh</h3><p>Gabungkan setiap jenis, kemudian taip jawapan menggunakan x, y dan pemalar. Contoh cara menaip: 2x+3y+1.</p><form class="jawab-cva isi"><input aria-label="Ungkapan ringkas" autocomplete="off" spellcheck="false"><button class="utama">Semak ungkapan</button></form><div class="papan-cva baris" role="group" aria-label="Papan kekunci Algebra" style="margin-top:10px">${['x','y','+','−','⌫'].map(k=>`<button type="button" data-kekunci="${k}" aria-label="${k==='⌫'?'Padam satu aksara':k}">${k}</button>`).join('')}</div><div class="fb-ungkapan" aria-live="polite"></div></div></div>`;
  const render=()=>{
    $('.kad-cva',el).innerHTML=kad.map(([t,k,obj],i)=>`<button data-kad-cva="${i}" aria-pressed="${pilih===i}" class="${k==='x'?'jubin-x':k==='y'?'jubin-y':'jubin-n'}">${t} (${obj})${kedudukan[i]?` → ${kedudukan[i]==='pemalar'?'pemalar':kedudukan[i]}`:''}</button>`).join('');
    $('.bakul-cva',el).innerHTML=[['x','Bakul x'],['y','Bakul y'],['pemalar','Bakul pemalar']].map(([k,n])=>`<button data-bakul="${k}" class="bakul"><b>${n}</b><span>${kad.filter((_,i)=>kedudukan[i]===k).map(x=>x[0]).join(', ')||'Belum diisi'}</span></button>`).join('');
    $$('[data-kad-cva]',el).forEach(b=>b.onclick=()=>{pilih=+b.dataset.kadCva;render();$('.pilihan-cva',el).textContent=`Kad ${kad[pilih][0]} dipilih. Pilih bakul.`;$(`[data-kad-cva="${pilih}"]`,el).focus();});
    $$('[data-bakul]',el).forEach(b=>b.onclick=()=>{if(pilih===null){$('.pilihan-cva',el).textContent='Pilih satu kad dahulu.';return;}const i=pilih;kedudukan[i]=b.dataset.bakul;pilih=null;render();$('.pilihan-cva',el).textContent=`Kad ${kad[i][0]} diletakkan dalam bakul ${kedudukan[i]}.`;$(`[data-kad-cva="${i}"]`,el).focus();});
  };
  pasangPilih($('.ramal-cva',el),'Bolehkah epal dan oren digabungkan sebagai satu jenis buah yang sama dalam ungkapan ini?', [{t:'Tidak, kumpulkan mengikut jenis',ok:true},{t:'Ya, tambah semua pekali',ok:false,msg:'Epal ialah x dan oren ialah y. Kedua-duanya berbeza jenis.',tag:'alsejenis'}],()=>{$('.susun-cva',el).hidden=false;render();});
  $('.semak-cva',el).onclick=()=>{
    const cukup=kad.every((_,i)=>kedudukan[i]);const salah=kad.findIndex(([,k],i)=>kedudukan[i]!==k);
    if(!cukup){$('.fb-cva',el).innerHTML='<div class="fb no">Masih ada kad yang belum diletakkan. Setiap kad mesti mempunyai bakul.</div>';return;}
    if(salah!==-1){tersilap=true;const [t,k]=kad[salah];$('.fb-cva',el).innerHTML=`<div class="fb no">Kad ${t} perlu berada dalam bakul ${k}. ${k==='pemalar'?'Sebutan ini tiada pemboleh ubah.':'Lihat hurufnya; hanya sebutan sejenis boleh digabungkan.'}</div>`;return;}
    $('.fb-cva',el).innerHTML='<div class="fb ok">Pengelasan tepat: 5 epal, 8 oren dan 4 syiling. Sekarang tukar kepada simbol.</div>';
    $('.abstrak-cva',el).hidden=false;$('.semak-cva',el).disabled=true;$$('[data-kad-cva],[data-bakul]',el).forEach(b=>b.disabled=true);
  };
  const input=$('.jawab-cva input',el);
  $$('[data-kekunci]',el).forEach(b=>b.onclick=()=>{const k=b.dataset.kekunci,a=input.selectionStart??input.value.length,z=input.selectionEnd??a;if(k==='⌫')input.setRangeText('',a===z?Math.max(0,a-1):a,z,'end');else input.setRangeText(k==='−'?'-':k,a,z,'end');input.focus();});
  $('.jawab-cva',el).onsubmit=e=>{e.preventDefault();if(tamat)return;const v=bacaUngkapanCVA(input.value),fb=$('.fb-ungkapan',el);
    if(!v){fb.innerHTML='<div class="fb no">Gunakan jumlah sebutan x, y dan nombor sahaja, seperti 2x+3y+1. Jangan masukkan tanda = atau kurungan.</div>';return;}
    if(v.x!==5||v.y!==8||v.pemalar!==4){tersilap=true;fb.innerHTML=`<div class="fb no">${v.x!==5?'Semak kumpulan epal: 3x + 2x memberikan 5x.':v.y!==8?'Semak kumpulan oren: 5y + 3y memberikan 8y.':'Empat syiling ialah pemalar +4. Pemalar tidak boleh ditambah kepada pekali x atau y.'}</div>`;return;}
    if(Object.values(v.bilangan).some(n=>n>1)){fb.innerHTML='<div class="fb no">Nilai ungkapan sudah setara. Gabungkan setiap jenis supaya hanya satu sebutan x, satu sebutan y dan satu pemalar.</div>';return;}
    tamat=true;catat('algebra-sebutan',{solo:false,bantu:true,tags:tersilap?['alsejenis']:[]});siap();input.disabled=true;$$('.jawab-cva button,.papan-cva button',el).forEach(b=>b.disabled=true);
    fb.innerHTML='<div class="fb ok">Betul: ⟦5x + 8y + 4⟧. Susunan sebutan boleh berbeza. Aktiviti berpandu ini direkod sebagai latihan dengan bantuan.</div><p style="margin-top:10px">Untuk membuktikan penguasaan, cuba soalan baharu tanpa petunjuk.</p><button class="utama" data-p="algebra-latihan">Cuba latihan sendiri</button>';
  };
}
function modelBarAlgebra(a,b,jumlah) {
  const lebar=280/(a+1);
  return `<figure class="bar-model"><figcaption>Model bar: ${a} bahagian x yang sama dan pemalar ${b} membentuk jumlah ${jumlah}.</figcaption><svg class="raj" viewBox="0 0 340 134" role="img" aria-label="${a} kotak x dan ${b}, jumlah ${jumlah}. Kotak ialah model simbolik, bukan ukuran sebenar.">${Array.from({length:a},(_,i)=>`<rect x="${25+i*lebar}" y="18" width="${lebar}" height="42" fill="#DCCBFF" stroke="#413158"/><text x="${25+(i+.5)*lebar}" y="45" text-anchor="middle">x</text>`).join('')}<rect x="${25+a*lebar}" y="18" width="${lebar}" height="42" fill="#FFE6AF" stroke="#413158"/><text x="${25+(a+.5)*lebar}" y="45" text-anchor="middle">${b}</text><rect x="25" y="78" width="280" height="38" fill="#BEF0E6" stroke="#413158"/><text x="165" y="103" text-anchor="middle">Jumlah ${jumlah}</text></svg><p class="kecil">Buang ${b} daripada kedua-dua belah, kemudian bahagi baki kepada ${a} bahagian sama. Lebar kotak bukan skala nilai.</p></figure>`;
}
const generatorLinearAsal=ALGEBRA.gens.asas;
ALGEBRA.gens.asas=aras=>{const q=generatorLinearAsal(aras),{a,b,jumlah}=q.data;return{...q,fig:modelBarAlgebra(a,b,jumlah)};};
const notaAlgebraSebelumAsal=ALGEBRA.nota;
ALGEBRA.nota=()=>[...notaAlgebraSebelumAsal(),{h:'<h2>Kenali bahagian ungkapan</h2><p>Daripada contoh website asal: ⟦7x + 3y − 9⟧.</p><div class="teroka-istilah"></div>',m:el=>{
  el.classList.add('teroka-istilah');
  const bahagian=[['Ungkapan','7x + 3y − 9','Gabungan semua sebutan; belum ada tanda sama dengan.'],['Sebutan','7x, +3y, −9','Tanda positif atau negatif ialah sebahagian daripada sebutan.'],['Pekali','7 dan 3','Nombor yang mendarab pemboleh ubah. Pekali x dalam −x ialah −1.'],['Pemboleh ubah','x dan y','Huruf yang mewakili nilai yang boleh berubah.'],['Pemalar','−9','Nilai tanpa pemboleh ubah; tandanya negatif.']];el.innerHTML=`<div class="baris">${bahagian.map((x,i)=>`<button data-bahagian="${i}" aria-pressed="false">${x[0]}</button>`).join('')}</div><div class="penerangan-istilah hint" role="status">Tekan satu istilah untuk melihat bahagiannya.</div>`;$$('[data-bahagian]',el).forEach(b=>b.onclick=()=>{const [n,contoh,h]=bahagian[b.dataset.bahagian];$('.penerangan-istilah',el).textContent=`${n}: ${contoh}. ${h}`;$$('[data-bahagian]',el).forEach(x=>x.setAttribute('aria-pressed',x===b));});}},{h:`<h2>Daripada model bar kepada persamaan</h2>${modelBarAlgebra(3,4,19)}<p>⟦3x + 4 = 19 → 3x = 15 → x = 5⟧.</p>`}];
