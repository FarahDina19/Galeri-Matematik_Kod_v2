/* ENJIN BERSAMA: input jawapan, petunjuk, feedback, progress. Semua modul guna fail ini. */
const SHEET_URL = ''; // Tampal URL Google Apps Script di sini untuk aktifkan butang "Hantar kepada pensyarah"
const KUNCI = 'galeri-fa-v1';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), satu = a => a[rand(0, a.length - 1)];
const kocok = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rand(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const bulat = (x, d = 2) => (Math.round((x + Number.EPSILON) * 10 ** d) / 10 ** d);
const tetap = (x, d = 2) => bulat(x, d).toFixed(d);
const RAD = Math.PI / 180;

/* ---------- Kesilapan yang dikenal pasti ---------- */
const KESILAPAN = {
  alsejenis: ['Tercampur sebutan berlainan jenis', 'algebra', 'sebutan'],
  alagih: ['Darab tidak diagihkan ke semua sebutan', 'algebra', 'kembang'],
  alfaktor: ['Faktor sepunya belum dikeluarkan daripada semua sebutan', 'algebra', 'faktor'],
  altandasebutan: ['Tanda ketika mengumpulkan sebutan', 'algebra', 'sebutan'],
  altandafaktor: ['Tanda dalam kurungan selepas pemfaktoran', 'algebra', 'faktor'],
  altanda: ['Tanda sebutan Algebra', 'algebra', 'kembang'],
  alimbang: ['Operasi tidak seimbang', 'algebra', 'linear'],
  albahagi: ['Belum bahagi dengan pekali', 'algebra', 'linear'],
  indarab: ['Tersalah hukum darab indeks', 'indeks', 'darab'],
  indnilai: ['Tertukar indeks dengan nilai kuasa', 'indeks', 'darab'],
  nisbah: ['Tersalah pilih sin, kos atau tan', 'trig', 'nisbah'],
  sisi: ['Tertukar nama sisi', 'trig', 'sisi'],
  radian: ['Kalkulator dalam mod radian', 'trig', 'carisisi'],
  songsang: ['Tertukar darab dan bahagi', 'trig', 'carisisi'],
  invers: ['Lupa guna sin⁻¹, kos⁻¹ atau tan⁻¹', 'trig', 'carisudut'],
  pelengkap: ['Mencari sudut yang satu lagi', 'trig', 'carisudut'],
  jumlah: ['Jumlah data tertinggal satu nilai', 'stat', 'min'],
  bilangan: ['Tersalah kira bilangan data', 'stat', 'min'],
  imbang: ['Titik imbangan min tersasar', 'stat', 'min'],
  mintengah: ['Tertukar min dan median', 'stat', 'median'],
  susun: ['Median dicari sebelum data disusun', 'stat', 'median'],
  genap: ['Median data genap: lupa purata dua nilai tengah', 'stat', 'median'],
  punca: ['Berhenti pada varians, lupa punca kuasa dua', 'stat', 'sp'],
  bahagiN: ['Varians: lupa bahagi dengan N', 'stat', 'sp'],
  n1: ['Varians: bahagi dengan N − 1, bukan N', 'stat', 'sp'],
  bundar: ['Pembundaran', null, null],
  tanda: ['Tanda positif atau negatif', null, null],
  langkah: ['Susunan langkah', null, null],
  lain: ['Kiraan lain', null, null]
};

/* ---------- Simpanan progress ---------- */
const kosong = () => ({ v: 1, nama: '', kelas: '', en: false, skills: {}, mist: {}, log: [], last: null, lawat: {}, rekod: {} });
let P = kosong();
try { const s = JSON.parse(localStorage.getItem(KUNCI)); if (s && s.v === 1) P = { ...P, ...s }; } catch (e) {}
const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(P)); } catch (e) {} };
const skil = id => P.skills[id] ||= { baca: 0, cuba: 0, betul: 0, solo: 0, bantu: 0, salah: 0 };
function catat(id, { solo, bantu, tags = [] }) {
  const s = skil(id); s.cuba++;
  if (bantu) s.bantu++;
  if (solo) { s.betul++; s.solo++; s.salah = Math.max(0, s.salah - 1); for (const t in KESILAPAN) if (KESILAPAN[t][1] && P.mist[t] && kunciUlang(t) === id) P.mist[t]--; }
  else { s.solo = 0; if (tags.length) s.salah++; }
  [...new Set(tags)].forEach(t => P.mist[t] = (P.mist[t] || 0) + 1);
  P.log.push({ w: new Date().toISOString(), s: id, ok: solo ? 1 : 0, b: bantu ? 1 : 0, k: [...new Set(tags)] });
  if (P.log.length > 400) P.log = P.log.slice(-400);
  simpan();
}
const kunciUlang = t => KESILAPAN[t][1] + '-' + KESILAPAN[t][2];
/* Selesai tidak sama dengan menguasai */
function status(id) {
  const s = P.skills[id];
  if (!s || (!s.baca && !s.cuba)) return ['Belum mula', '#EEE4F4'];
  if (s.solo >= 2) return ['Boleh jawab sendiri', '#BFEFD9'];
  if (s.salah >= 2) return ['Perlu ulang', '#FFD3B8'];
  if (s.cuba) return ['Sudah cuba', '#FFE79A'];
  return ['Sudah baca', '#D9E6FF'];
}
const lencana = id => { const [n, w] = status(id); return `<span class="tag" style="background:${w}">${n}</span>`; };
const kesilapanUtama = (m = P.mist) => Object.entries(m).filter(([k, v]) => v > 0 && KESILAPAN[k]).sort((a, b) => b[1] - a[1]);

/* ---------- Istilah BM + English ---------- */
const ISTILAH = {
  hipotenus: ['Hipotenus', 'hypotenuse', 'Sisi paling panjang. Ia sentiasa bertentangan dengan sudut 90°.'],
  bertentangan: ['Bertentangan', 'opposite', 'Sisi di hadapan sudut θ. Ia tidak menyentuh θ.'],
  bersebelahan: ['Bersebelahan', 'adjacent', 'Sisi di tepi sudut θ, selain hipotenus.'],
  nisbah: ['Nisbah trigonometri', 'trigonometric ratio', 'Hasil bahagi dua sisi segi tiga bersudut tegak.'],
  min: ['Min', 'mean', 'Jumlah semua data dibahagi dengan bilangan data.'],
  median: ['Median', 'median', 'Nilai di tengah selepas data disusun.'],
  mod: ['Mod', 'mode', 'Nilai yang paling kerap muncul.'],
  varians: ['Varians', 'variance', 'Purata bagi kuasa dua beza setiap data dengan min.'],
  sp: ['Sisihan piawai', 'standard deviation', 'Punca kuasa dua varians. Ia menunjukkan sejauh mana data berselerak dari min.']
};
const T = (k, teks) => `<button class="term" data-term="${k}">${teks || ISTILAH[k][0]}${P.en ? ` <i>[${ISTILAH[k][1]}]</i>` : ''}</button>`;
document.addEventListener('click', e => {
  const t = e.target.closest('[data-term]'); if (!t) return;
  const [bm, en, h] = ISTILAH[t.dataset.term], k = $('#kamus');
  k.innerHTML = `<b class="fr">${bm} [${en}]</b><br>${h}<br><button>Tutup</button>`; k.hidden = false;
  $('button', k).onclick = () => { k.hidden = true; t.focus?.(); };
});

/* ---------- Baca jawapan: 1/2, 0.5, 0,5, √3/2, 8.66 m, 30° ---------- */
function bacaNombor(teks) {
  let s = String(teks).trim().toLowerCase().replace(/−|–/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/\s+/g, '');
  s = s.replace(/^[a-zθσ²̄]+=/, '');
  let unit = ''; const u = s.match(/(°|cm|mm|m|min|minit|kg|v|j|jam|darjah)$/);
  if (u && !/sqrt$/.test(s)) { unit = u[1]; s = s.slice(0, -unit.length); }
  s = s.replace(/√/g, 'sqrt').replace(/(\d),(\d)/g, '$1.$2').replace(/(\d)(sqrt|\()/g, '$1*$2');
  // setiap bahagian memulangkan nilai (v) dan notasi (t) untuk pratonton
  let i = 0; const lihat = () => s[i], buang = x => x.k ? x.t.slice(1, -1) : x.t;
  const E = () => { let a = M(); while (lihat() === '+' || lihat() === '-') { const o = s[i++], b = M(); a = { v: o === '+' ? a.v + b.v : a.v - b.v, t: `${a.t} ${o} ${b.t}` }; } return a; };
  const M = () => { let a = U(); while (lihat() === '*' || lihat() === '/') { const o = s[i++], b = U(); a = o === '*' ? { v: a.v * b.v, t: `${a.t} × ${b.t}` } : { v: a.v / b.v, t: `[${buang(a)}|${buang(b)}]` }; } return a; };
  const U = () => { if (lihat() !== '-') return K(); i++; const a = U(); return { v: -a.v, t: '-' + a.t }; };
  const K = () => { const a = A(); if (lihat() !== '^') return a; i++; const b = U(); return { v: a.v ** b.v, t: `${a.t}^{${buang(b)}}` }; };
  const A = () => {
    if (s.startsWith('sqrt', i)) { i += 4; const a = A(); return { v: Math.sqrt(a.v), t: `√{${buang(a)}}` }; }
    if (lihat() === '(') { i++; const a = E(); if (s[i++] !== ')') throw 0; return { v: a.v, t: `(${a.t})`, k: 1 }; }
    const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return { v: +m[0], t: String(+m[0]) };
  };
  try { const a = E(); if (i < s.length || !isFinite(a.v)) return null; return { v: a.v, t: a.t, unit }; } catch (e) { return null; }
}
/* Semak satu kotak. traps = jawapan yang terhasil daripada kesilapan lazim */
function semak(L, teks) {
  const b = bacaNombor(teks);
  if (!b) return { ok: false, tak: true, msg: 'Taip nombor sahaja. Contoh: 8.66 atau 1/2.' };
  const dp = L.dp ?? 2, had = 0.5 * 10 ** -dp + 1e-9 + (L.longgar || 0), d = Math.abs(b.v - L.ans);
  const unitSah = { m: ['m'], '°': ['°', 'darjah'], minit: ['min', 'minit'], V: ['v'], kg: ['kg'] }[L.unit];
  if (b.unit && (!unitSah || !unitSah.includes(b.unit)) && d <= had) return { ok: false, tag: 'lain', msg: L.unit ? `Nilai betul. Semak unit: jawapan dalam ${L.unit}.` : 'Nilai betul, tetapi tiada unit untuk langkah ini.' };
  if (d <= had) return { ok: true };
  const jerat = (L.traps || []).filter(t => Math.abs(t.v - L.ans) > had * 2 && Math.abs(b.v - t.v) <= Math.max(had, 0.006)).sort((x, y) => Math.abs(b.v - x.v) - Math.abs(b.v - y.v))[0];
  if (jerat) return { ok: false, tag: jerat.tag, msg: jerat.msg };
  if (Math.abs(b.v + L.ans) <= had) return { ok: false, tag: 'tanda', msg: 'Nilai betul, tetapi tandanya terbalik. Semak positif atau negatif.' };
  if (d <= Math.max(had * 12, Math.abs(L.ans) * 0.012)) return { ok: false, tag: 'bundar', msg: `Hampir tepat! Bundarkan pada langkah terakhir sahaja, kepada ${dp} tempat perpuluhan.` };
  return { ok: false, tag: 'lain', msg: L.umum || 'Belum tepat. Semak semula nilai yang digantikan, kemudian kira sekali lagi.' };
}

/* ---------- Soalan langkah demi langkah ---------- */
/* aras: 1 ikut contoh, 2 lengkapkan langkah, 3 cuba sendiri, 4 aplikasi, 5 semak faham (sekali cuba, tanpa petunjuk) */
function pasangSoalan(el, S, aras, siap) {
  const uji = aras === 5, akhirSahaja = aras >= 3;
  let langkah = akhirSahaja ? S.steps.filter(x => x.akhir) : S.steps;
  let i = 0, hint = 0, tags = [], selesai = false;
  el.innerHTML = `<div class="duo"><div class="lekat"><div class="kad">${S.q}${S.fig || ''}</div>
    ${aras === 1 && S.contoh ? `<details class="hint" open><summary><b>Contoh serupa untuk diikut</b></summary>${S.contoh}</details>` : ''}</div>
    <div class="kad"><div class="ls"></div><div class="hs" aria-live="polite"></div>
    <div class="baris" style="margin-top:16px">${uji ? '' : '<button class="bh">Petunjuk 1/4</button>'}<button class="nx" hidden>Soalan baharu</button></div></div></div>`;
  const ls = $('.ls', el), hs = $('.hs', el), bh = $('.bh', el), nx = $('.nx', el);
  const tamat = betul => {
    if (selesai) return; selesai = true;
    const solo = betul && !tags.length && !hint && aras >= 3;
    catat(S.skill, { solo, bantu: hint > 0, tags });
    if (bh) bh.hidden = true;
    const d = document.createElement('div'); d.className = 'hint';
    d.innerHTML = `<b>Jalan kerja penuh</b><ol class="jk">${S.work.map(x => `<li>${x}</li>`).join('')}</ol>`;
    if (hint < 4) hs.append(d);
    nx.hidden = false; nx.className = 'nx utama'; if (uji) nx.textContent = 'Seterusnya';
    nx.onclick = () => siap(solo, tags);
  };
  const papar = () => {
    const L = langkah[i], d = document.createElement('div'); d.className = 'lk';
    d.innerHTML = `<p><b>${langkah.length > 1 ? `Langkah ${i + 1} daripada ${langkah.length}: ` : ''}${L.label}</b></p>` + (L.opts
      ? `<div class="pilih ${L.opts.some(o => o.t.includes('⟦')) ? 'luas' : ''}">${L.opts.map((o, k) => `<button data-k="${k}">${o.t}</button>`).join('')}</div>`
      : `<form class="isi">${L.pre ? `⟦${L.pre}⟧` : ''}<input inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(L.label.replace(/<[^>]+>|[⟦⟧{}~]/g, '').replace(/@(\w+)/g, (_, k) => SISI[k]))}" id="j-${S.skill}-${i}">${L.unit ? `<span>${L.unit}</span>` : ''}<button class="utama">Semak</button></form><div class="pv" aria-hidden="true"></div>`) + '<div class="fbx" aria-live="polite"></div>';
    ls.append(d);
    const fb = $('.fbx', d), kata = (ok, m) => fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? '✓ ' : '✎ '}${m}</div>`;
    const maju = m => { d.classList.add('siap'); $$('input,button:not(.term)', d).forEach(x => x.disabled = true); kata(true, m || L.okmsg || 'Betul!'); i++; i < langkah.length ? papar() : tamat(true); };
    const gagal = (t, m) => { if (t) tags.push(t); kata(false, m); if (uji && t) { $$('input,button:not(.term)', d).forEach(x => x.disabled = true); tamat(false); } };
    if (L.opts) $$('.pilih button', d).forEach(b => b.onclick = () => {
      const o = L.opts[b.dataset.k]; if (o.ok) { b.classList.add('betul'); maju(o.msg); } else { b.classList.add('silap'); b.disabled = true; gagal(o.tag, o.msg); }
    });
    else {
      const inp = $('input', d);
      $('form', d).onsubmit = e => { e.preventDefault(); if (inp.disabled) return; const r = semak(L, inp.value); inp.className = r.ok ? 'betul' : r.tak ? '' : 'silap'; r.ok ? maju() : gagal(r.tak ? null : r.tag, r.msg); if (!r.ok) inp.select(); };
      inp.oninput = () => { const b = bacaNombor(inp.value); $('.pv', d).innerHTML = b && /[|√^×]/.test(b.t) ? `Anda taip: ⟦${b.t}⟧` : ''; };
      if (i > 0) inp.focus({ preventScroll: true });
    }
    if (aras === 2 && L.opts) { const b = $$('.pilih button', d)[L.opts.findIndex(o => o.ok)]; b.classList.add('betul'); maju('Langkah ini sudah diisi. Teruskan langkah seterusnya.'); }
  };
  if (bh) bh.onclick = () => {
    const isi = [S.hints[0], `Langkah pertama: ${S.hints[1]}`, `Contoh serupa: ${S.contoh || S.hints[2]}`, `<b>Jalan kerja penuh</b><ol class="jk">${S.work.map(x => `<li>${x}</li>`).join('')}</ol>`][hint];
    hint++; const d = document.createElement('div'); d.className = 'hint'; d.innerHTML = isi; hs.append(d);
    if (hint < 4) bh.textContent = `Petunjuk ${hint + 1}/4`; else { bh.hidden = true; nx.hidden = false; nx.onclick = () => { if (!selesai) { selesai = true; catat(S.skill, { solo: false, bantu: true, tags }); } siap(false, tags); }; }
  };
  papar();
}

/* ---------- Jenis latihan lain ---------- */
function rangka(el, S, isi) {
  el.innerHTML = `<div class="kad sempit">${S.q}${isi}<div class="fbx" aria-live="polite"></div><div class="baris" style="margin-top:14px"><button class="nx utama" hidden>Soalan baharu</button></div></div>`;
  return { kata: (ok, m) => $('.fbx', el).innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? '✓ ' : '✎ '}${m}</div>`, tamat: (tags, siap) => { catat(S.skill, { solo: !tags.length, bantu: false, tags }); const n = $('.nx', el); n.hidden = false; n.onclick = () => siap(!tags.length, tags); } };
}
function pasangCari(el, S, siap) { // cari langkah yang salah
  const r = rangka(el, S, `<div class="pilih" style="grid-template-columns:1fr">${S.baris.map((b, k) => `<button data-k="${k}">${k + 1}. ${b}</button>`).join('')}</div>`), tags = [];
  $$('.pilih button', el).forEach(b => b.onclick = () => {
    if (+b.dataset.k === S.salah) { b.classList.add('silap'); $$('.pilih button', el).forEach(x => x.disabled = true); r.kata(true, S.terang); r.tamat(tags, siap); }
    else { tags.push('langkah'); b.disabled = true; r.kata(false, +b.dataset.k < S.salah ? 'Langkah ini betul. Lihat langkah selepasnya.' : 'Langkah ini terjejas kerana ada kesilapan lebih awal. Cari puncanya.'); }
  });
}
function pasangSusun(el, S, siap) { // tekan langkah ikut urutan
  const u = kocok(S.baris.map((t, k) => ({ t, k }))), r = rangka(el, S, `<div class="pilih" style="grid-template-columns:1fr">${u.map(x => `<button data-k="${x.k}">${x.t}</button>`).join('')}</div>`), tags = []; let n = 0;
  $$('.pilih button', el).forEach(b => b.onclick = () => {
    if (+b.dataset.k === n) { n++; b.disabled = true; b.classList.add('betul'); b.innerHTML = `<b>${n}.</b> ${b.innerHTML}`; if (n === S.baris.length) { r.kata(true, 'Betul! Itulah urutan yang lengkap.'); r.tamat(tags, siap); } else r.kata(true, 'Betul. Apa langkah seterusnya?'); }
    else { tags.push('langkah'); r.kata(false, S.petua[n]); }
  });
}
function pasangPadan(el, S, siap) { // padankan kiri dan kanan
  const ki = kocok(S.pasang.map((p, k) => k)), ka = kocok(S.pasang.map((p, k) => k)), r = rangka(el, S, `<div style="display:grid;grid-template-columns:2fr 3fr;gap:10px"><div class="pilih a" style="grid-template-columns:1fr">${ki.map(k => `<button data-k="${k}">${S.pasang[k][0]}</button>`).join('')}</div><div class="pilih b" style="grid-template-columns:1fr">${ka.map(k => `<button data-k="${k}">${S.pasang[k][1]}</button>`).join('')}</div></div>`), tags = [];
  let p = null, n = 0;
  $$('.a button', el).forEach(b => b.onclick = () => { $$('.a button', el).forEach(x => x.style.background = ''); p = b; b.style.background = 'var(--t)'; });
  $$('.b button', el).forEach(b => b.onclick = () => {
    if (!p) return r.kata(false, 'Pilih satu kad di sebelah kiri dahulu.');
    if (p.dataset.k === b.dataset.k) { [p, b].forEach(x => { x.style.background = ''; x.classList.add('betul'); x.disabled = true; }); p = null; if (++n === S.pasang.length) { r.kata(true, 'Semua padanan betul!'); r.tamat(tags, siap); } else r.kata(true, 'Padan!'); }
    else { tags.push(S.tag); r.kata(false, S.pasang[p.dataset.k][2]); }
  });
}
function pasangLabel(el, S, siap) { // tekan bahagian pada rajah
  const r = rangka(el, S, S.fig), tags = [];
  $$('[data-l]', el).forEach(b => { const f = () => { if (!$('.nx', el).hidden) return; const k = b.dataset.l; if (k === S.jawab) { b.classList.add('betul'); r.kata(true, S.okmsg); r.tamat(tags, siap); } else { tags.push(S.tag); r.kata(false, S.msg[k] || S.msg._); } }; b.onclick = f; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
}

/* ---------- Pilihan ringkas satu soalan (asas, ramalan, penerangan) ---------- */
function pasangPilih(el, q, opts, selepas) {
  el.innerHTML = `<p><b>${q}</b></p><div class="pilih">${opts.map((o, k) => `<button data-k="${k}">${o.t}</button>`).join('')}</div><div class="fbx" aria-live="polite"></div>`;
  $$('.pilih button', el).forEach(b => b.onclick = () => {
    const o = opts[b.dataset.k], ok = o.ok !== false; b.classList.add(o.ok === undefined ? 'pilihan' : ok ? 'betul' : 'silap');
    $('.fbx', el).innerHTML = o.msg ? `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? '✓ ' : '✎ '}${o.msg}</div>` : '';
    if (ok) { $$('.pilih button', el).forEach(x => x.disabled = true); selepas && selepas(o); } else b.disabled = true;
  });
}

/* ---------- Kad nota: satu konsep pada satu masa ---------- */
function pasangKad(el, kad, siap) {
  let i = 0;
  const p = () => {
    el.innerHTML = `<div class="kad sempit"><div class="baris" style="justify-content:space-between;margin-bottom:12px"><span class="tag">Nota ${i + 1} daripada ${kad.length}</span></div><div class="isi-nota">${kad[i].h}</div><div class="slot"></div><div class="baris" style="margin-top:18px;justify-content:space-between"><button class="a" ${i ? '' : 'disabled'}>Nota sebelum</button><button class="b utama">${i < kad.length - 1 ? 'Nota seterusnya' : 'Saya sudah baca'}</button></div></div>`;
    kad[i].m && kad[i].m($('.slot', el));
    $('.a', el).onclick = () => { i--; p(); }; $('.b', el).onclick = () => { if (i < kad.length - 1) { i++; p(); } else siap(); };
  };
  p();
}

/* ---------- Komik ---------- */
const orang = (x, y, s, w, topi, ang = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 74V40Q-20 24 0 24T20 40V74Z" fill="${w}" stroke="#24123F" stroke-width="3"/><path d="M17 40Q34 ${36 - ang * 26} 36 ${54 - ang * 44}" fill="none" stroke="#24123F" stroke-width="10" stroke-linecap="round"/><path d="M17 40Q34 ${36 - ang * 26} 36 ${54 - ang * 44}" fill="none" stroke="${w}" stroke-width="5" stroke-linecap="round"/><circle cy="6" r="17" fill="#D99A6C" stroke="#24123F" stroke-width="3"/>${topi === 'tudung' ? `<path d="M-19 8Q-20-16 0-17T19 8Q20 28 8 32H-8Q-20 28-19 8ZM-11 8Q-10 20 0 20T11 8Q10-6 0-6T-11 8Z" fill="#6A3FC8" fill-rule="evenodd" stroke="#24123F" stroke-width="3"/>` : `<path d="M-21 0Q-19-20 0-20T21 0Z" fill="#FFC93C" stroke="#24123F" stroke-width="3"/>`}<circle cx="-5" cy="7" r="2.2" fill="#24123F"/><circle cx="6" cy="7" r="2.2" fill="#24123F"/><path d="M-5 13Q0 ${ang ? 18 : 15} 6 13" fill="none" stroke="#24123F" stroke-width="2.4" stroke-linecap="round"/></g>`;
const komik = p => `<div class="komik">${p.map(x => `<figure><p>${x[0]}</p><svg viewBox="0 0 240 150" role="img" aria-label="${esc(x[2])}">${x[1]}</svg></figure>`).join('')}</div>`;
