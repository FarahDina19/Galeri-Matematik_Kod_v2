/* GALERI: homepage, navigasi, progress dan paparan pensyarah */
const MOD = { trig: TRIG, stat: STAT, algebra: ALGEBRA, indeks: INDEKS }, H = 'https://farahdina19.github.io/';
/* Kad topik */
const TOPIK = [
  { id: 'trig', n: 'Trigonometri', en: 'Trigonometry', w: '#FF8A7A', l: '#FFE6E1', d: 'Kenal sisi, pilih nisbah, cari sisi dan sudut.', b: ['SIMULASI', 'GAME'], u: H + 'interactive-trigonometry-solver/' },
  { id: 'stat', n: 'Statistik', en: 'Statistics', w: '#5FD6CA', l: '#DDF6F2', d: 'Min, median, mod dan sisihan piawai.', b: ['SIMULASI', 'GAME'], u: H + 'STATISTICS_PROBABILITY/' },
  { id: 'algebra', n: 'Algebra', en: 'Algebra', w: '#B79CF5', l: '#EFE8FF', d: 'Persamaan linear, sebutan sejenis, pengembangan kurungan dan pemfaktoran asas.', b: ['SIMULASI'], u: H + 'ALGEBRA/' },
  { id: 'indeks', n: 'Indeks & Logaritma', en: 'Indices & Logarithms', w: '#F59BD0', l: '#FFE6F5', d: 'Baharu: hukum darab indeks berpandu. Logaritma dan topik lanjutan dalam modul asal.', b: ['SIMULASI'], u: H + 'IndicesLogarithms/' },
  { n: 'Nombor Kompleks', en: 'Complex Numbers', w: '#FFC93C', l: '#FFF3CF', d: 'Operasi, rajah Argand dan bentuk polar.', b: ['RAJAH INTERAKTIF'], u: H + 'Complex-number/' },
  { n: 'Vektor', en: 'Vectors', w: '#8DBBFF', l: '#E3EFFF', d: 'Penambahan vektor, komponen dan paduan.', b: ['SIMULASI'], u: H + 'vector-learning-platform/' },
  { n: 'Pembezaan', en: 'Differentiation', w: '#FFB36B', l: '#FFEEDC', d: 'Terbitan, teknik pembezaan dan garis tangen.', b: ['SIMULASI'], u: H + 'DIFFERENTIATION/' },
  { n: 'Pengamiran', en: 'Integration', w: '#A9D86E', l: '#EFF8E1', d: 'Songsangan pembezaan, luas dan teknik pengamiran.', b: ['SIMULASI'], u: H + 'INTEGRATION/' },
  { n: 'Persamaan Pembezaan', en: 'Ordinary Differential Equations', w: '#9ADDEB', l: '#E4F7FB', d: 'Pemisahan pemboleh ubah dan faktor pengamiran.', b: ['SIMULASI'], u: H + 'ode/' },
  { n: 'Geometri', en: 'Geometry', w: '#E6B58A', l: '#FBEEDF', d: 'Garis, sudut, perimeter, luas dan bentuk 3D.', b: ['SIMULASI', 'GAME'], u: H + 'Geometry-Lab/' }];
const AKAN = ['Aritmetik', 'Geometri Koordinat', 'Aplikasi Pembezaan'];
const LANGKAH = [['asas', 'Mula dari asas'], ['situasi', 'Situasi'], ['simulasi', 'Simulasi'], ['nota', 'Nota visual'], ['contoh', 'Contoh'], ['latihan', 'Latihan'], ['game', 'Game'], ['semak', 'Semak faham']];
const app = $('#app'); let S = { m: null, l: 'utama' }, LT = { aras: 1, gen: null, jenis: 'taip' };
const pergi = h => { if (location.hash === '#' + h) papar(); else location.hash = h; };
const ulang = t => { const [, m, k] = KESILAPAN[t]; if (!m) return pergi('utama'); const M = MOD[m]; LT = M.kunciGen[k] ? { aras: 2, gen: M.kunciGen[k], jenis: 'taip' } : { aras: 1, gen: null, jenis: k === 'sisi' ? 'label' : 'padan' }; pergi(m + '-latihan'); };
const lawat = (m, l) => { (P.lawat[m] ||= {})[l] = 1; simpan(); jalur(); };
function jalur() { const j = $('.langkah'); if (!j || !S.m) return; const v = P.lawat[S.m.id] || {}; $$('button', j).forEach(b => b.classList.toggle('sudah', !!v[b.dataset.l])); }

function papar() {
  const h = location.hash.slice(1) || 'utama', [a, b] = h.split('-'); $('#kamus').hidden = true;
  S = MOD[a] ? { m: MOD[a], l: LANGKAH.some(x => x[0] === b) ? b : 'topik' } : { m: null, l: ['progres', 'pensyarah'].includes(a) ? a : 'utama' };
  const r = document.documentElement.style, M = S.m; r.setProperty('--t', M ? M.t : '#FFC93C'); r.setProperty('--tl', M ? M.tl : '#FFF0CC');
  $('#subjudul').textContent = M ? M.nama : 'Matematik Interaktif'; if (!M) $('#subjudul').insertAdjacentHTML('beforeend', '<span> · IKM Lumut</span>'); $('#istilah').setAttribute('aria-pressed', P.en); $('#istilah').textContent = P.en ? 'English terms: ON' : 'English terms';
  if (M) modul(M); else ({ utama, progres, pensyarah })[S.l]();
  const i = LANGKAH.findIndex(x => x[0] === S.l); $('#nseb').disabled = !M || S.l === 'topik'; $('#nsel').disabled = !M || i === LANGKAH.length - 1;
  window.scrollTo(0, 0); document.title = (M ? M.nama + ' · ' : '') + 'Galeri Matematik Interaktif';
}

/* ---------- Homepage: sambung belajar, topik, akan datang ---------- */
function ilustrasiTopik(t, i) {
  const simbol = ['θ', 'x̄', 'x', '2³', 'i', '→', 'dy/dx', '∫', "y′", 'π'][i];
  return `<svg class="topik-seni" viewBox="0 0 300 104" aria-hidden="true"><ellipse cx="150" cy="91" rx="70" ry="8" fill="#24123F" opacity=".09"/><path d="M92 24l58-19 58 19-58 20z" fill="white" stroke="#24123F" stroke-width="2"/><path d="M92 24l58 20v45L92 69z" fill="${t.w}" stroke="#24123F" stroke-width="2"/><path d="M150 44l58-20v45l-58 20z" fill="${t.w}" stroke="#24123F" stroke-width="2"/><path d="M150 44l58-20v45l-58 20z" fill="#24123F" opacity=".12"/><text x="149" y="29" text-anchor="middle" fill="#24123F" font-size="22" font-weight="800">${simbol}</text><circle cx="62" cy="41" r="8" fill="${t.w}"/><path d="M235 52h14m-7-7v14" stroke="#24123F" stroke-width="2"/></svg>`;
}
function utama() {
  const L = P.last && MOD[P.last.m], u = kesilapanUtama().filter(([k]) => KESILAPAN[k][1]).slice(0, 2);
  app.innerHTML = `<div class="tajuk"><div class="w"><div class="duo" style="align-items:center"><div><span class="tag">TEROKA · CUBA · FAHAM</span><h1 style="margin-top:14px">${L ? 'Sambung belajar' : 'Matematik boleh disentuh'}</h1>
    <p style="margin:10px 0 16px;font-size:18px">${L ? `Kali terakhir: ${L.nama}, ${LANGKAH.find(x => x[0] === P.last.l)?.[1] || 'topik'}.` : 'Cuba dahulu, kemudian faham. Mula dengan satu tangga dan satu sudut.'}</p>
    <div class="baris"><button class="utama" data-p="${L ? P.last.m + '-' + P.last.l : 'trig-simulasi'}">${L ? 'Sambung' : 'Cuba simulasi tangga'}</button><button data-p="${L ? P.last.m : 'trig-asas'}">${L ? 'Lihat semua langkah' : 'Mula dari asas'}</button></div></div>
    <div class="kad hero-rajah" style="padding:10px"><div class="baris" style="padding:8px"><span class="tag">Makmal tangga</span><button id="hero-mod" aria-pressed="false">Lihat 3D</button></div><svg class="raj" id="hero" viewBox="0 0 400 320" role="img"></svg><label class="kecil" style="display:block;padding:0 8px">Gerakkan sudut<input type="range" id="hero-sudut" min="20" max="78" value="52"></label></div></div></div></div>
  <div class="w">${u.length ? `<section class="kad" style="background:var(--bantu)"><h2>Jom ulang</h2><div class="baris" style="margin-top:12px">${u.map(([k, v]) => `<button data-u="${k}">${KESILAPAN[k][0]} (${v} kali)</button>`).join('')}</div></section>` : ''}
    <section class="laluan"><span class="tag">BELAJAR IKUT RENTAK ANDA</span><h2 style="margin-top:12px">Satu langkah, satu kefahaman</h2><p>Pilih asas jika masih keliru. Cuba simulasi, lihat contoh, kemudian jawab sendiri.</p><div class="baris">${["Situasi", "Simulasi", "Nota visual", "Contoh", "Latihan", "Game", "Semak faham"].map((n,i)=>`<span class="tag">${i+1}. ${n}</span>`).join("")}</div></section><section id="topik"><h2 style="margin-bottom:8px">Pilih topik</h2><p class="kecil">Empat modul berpandu tersedia. Topik lain membuka modul asal.</p>
    <div class="grid">${TOPIK.map(t => { const M = MOD[t.id]; return `<article class="kad kt" style="--warna:${t.w};--tl:${t.w};background:${t.l}">${ilustrasiTopik(t, TOPIK.indexOf(t))}<div class="baris"><h3 style="margin-right:auto">${t.n}</h3>${t.b.map(b => `<span class="tag">${b}</span>`).join('')}</div><span class="kecil" lang="en">${t.en}</span><p>${t.d}</p>${M ? `<div class="kecil">${Object.keys(M.skills).filter(k => status(k)[0] === 'Boleh jawab sendiri').length} daripada ${Object.keys(M.skills).length} kemahiran sudah dikuasai</div><button class="utama" data-p="${t.id}" style="margin-top:auto">Belajar berpandu</button><a class="kecil" href="${t.u}">Buka modul asal</a>` : `<span class="kecil">Pengalaman modul asal</span><a class="btn" href="${t.u}">Buka modul asal</a>`}</article>`; }).join('')}</div></section>
    <section><h2>Akan datang</h2><div class="baris" style="margin-top:12px">${AKAN.map(a => `<span class="tag" style="font-size:16px;padding:8px 16px">${a}</span>`).join('')}</div></section>
    <section class="baris"><button data-p="progres">Progress saya</button><button data-p="pensyarah">Paparan pensyarah</button></section><p class="kecil">Dibangunkan oleh Pn. Farah Ardina, Institut Kemahiran MARA Lumut</p></div>`;
  let d3 = false; const hs = $('#hero-sudut'), d = () => lukisTangga($('#hero'), 5, +hs.value, { nilai: true, d3, yaw: 35 }); hs.oninput = d; $('#hero-mod').onclick = e => { d3 = !d3; e.target.setAttribute('aria-pressed', d3); e.target.textContent = d3 ? 'Lihat 2D' : 'Lihat 3D'; d(); }; d();
  $$('[data-u]', app).forEach(b => b.onclick = () => ulang(b.dataset.u));
}

/* ---------- Modul: aliran yang sama untuk semua topik ---------- */
function modul(M) {
  const l = S.l; if (l !== 'topik') { P.last = { m: M.id, l }; simpan(); }
  app.innerHTML = `<div class="w"><div class="langkah" role="navigation" aria-label="Langkah belajar">${LANGKAH.map(([k, n]) => `<button data-l="${k}" data-p="${M.id}-${k}" ${k === l ? 'aria-current="step"' : ''}>${n}</button>`).join('')}</div><div id="isi"></div></div>`;
  jalur(); const c = $('.langkah [aria-current]'); if (c) c.parentElement.scrollLeft = c.offsetLeft - 60;
  const e = $('#isi'), siap = () => lawat(M.id, l), terus = t => { const n = LANGKAH[LANGKAH.findIndex(x => x[0] === l) + 1]; return `<div class="baris sempit" style="margin-top:18px"><button class="utama" data-p="${M.id}-${n[0]}">${t || 'Teruskan: ' + n[1]}</button></div>`; };
  ({
    topik() { e.innerHTML = `<h1>${M.nama}</h1><p class="kecil">${M.en}</p>${M.pengenalan ? M.pengenalan() : ''}<section><h2>Kemahiran anda</h2><div class="grid" style="margin-top:12px">${Object.entries(M.skills).map(([k, n]) => `<div class="kad"><h3 style="margin-bottom:8px">${n}</h3>${lencana(k)}<p class="kecil" style="margin:10px 0 0">${(P.skills[k]?.cuba || 0)} percubaan, ${(P.skills[k]?.betul || 0)} betul tanpa bantuan</p></div>`).join('')}</div><p class="kecil" style="margin-top:12px">“Boleh jawab sendiri” diberi selepas 2 jawapan betul berturut-turut tanpa petunjuk.</p></section><section><h2>Langkah belajar</h2><div class="pilih" style="margin-top:12px">${LANGKAH.map(([k, n], i) => `<button data-p="${M.id}-${k}">${i ? i + '. ' : ''}${n}${k === 'asas' ? ' (jika perlu)' : ''}</button>`).join('')}</div></section>`; },
    asas() { let i = 0; const p = () => { const [t, h, q, o] = M.asas[i]; e.innerHTML = `<div class="kad sempit"><span class="tag">Asas ${i + 1} daripada ${M.asas.length}</span><h2 style="margin:12px 0">${t}</h2>${h}<div class="q lk"></div><div class="nx baris" style="margin-top:14px"></div></div>`; pasangPilih($('.q', e), q, kocok(o), () => { const b = document.createElement('button'); b.className = 'utama'; const akhir = i === M.asas.length - 1; b.textContent = akhir ? 'Siap. Ke Situasi' : 'Seterusnya'; b.onclick = () => { if (akhir) { siap(); pergi(M.id + '-situasi'); } else { i++; p(); scrollTo(0, 0); } }; $('.nx', e).append(b); }); }; p(); },
    situasi() { e.innerHTML = M.situasi() + terus('Cuba sendiri dalam simulasi'); siap(); },
    simulasi() { e.innerHTML = '<div class="s"></div>' + terus(); M.sim($('.s', e), siap); },
    nota() { pasangKad(e, M.nota(), () => { Object.keys(M.skills).forEach(k => skil(k).baca = 1); siap(); pergi(M.id + '-contoh'); }); },
    contoh() { let g = Object.keys(M.gens)[0]; const p = () => { const q = M.gens[g](1); let n = 1; e.innerHTML = `${cip(Object.entries(M.genNama), g, 'g')}<div class="duo"><div class="kad">${q.q}${q.fig || ''}</div><div class="kad"><h3>Jalan kerja</h3><ol class="jk" style="font-size:19px;margin-top:10px"></ol><div class="baris" style="margin-top:14px"><button class="utama nx">Langkah seterusnya</button><button class="br">Contoh lain</button></div></div></div>${terus('Giliran anda: Latihan')}`; const d = () => { $('.jk', e).innerHTML = q.work.slice(0, n).map(x => `<li>${x}</li>`).join(''); if (n >= q.work.length) { $('.nx', e).hidden = true; siap(); } }; d(); $('.nx', e).onclick = () => { n++; d(); }; $('.br', e).onclick = p; $$('[data-g]', e).forEach(b => b.onclick = () => { g = b.dataset.g; p(); }); }; p(); },
    latihan() { latihan(M, e, siap); },
    game() { M.game(e); siap(); },
    semak() { semakFaham(M, e, siap); }
  })[l]();
}
const cip = (a, kini, d) => `<div class="baris" style="margin-bottom:14px">${a.map(([k, n]) => `<button data-${d}="${k}" aria-pressed="${k == kini}" style="${k == kini ? 'background:var(--t)' : ''}">${n}</button>`).join('')}</div>`;
const JENIS = [['taip', 'Taip jawapan'], ['silap', 'Cari kesilapan'], ['susun', 'Susun langkah'], ['padan', 'Padankan'], ['label', 'Tekan jawapan']], ARAS = [[1, '1. Ikut contoh'], [2, '2. Lengkapkan langkah'], [3, '3. Cuba sendiri'], [4, '4. Aplikasi harian']];
function latihan(M, e, siap) {
  if (!M.gens[LT.gen]) LT.gen = Object.keys(M.gens)[0];
  const pil = (id, t, a, k) => `<label>${t}<select id="l-${id}">${a.map(([v, n]) => `<option value="${v}" ${v == k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`;
  e.innerHTML = `<div class="pilihan-latihan">${pil('jenis', 'Jenis latihan', JENIS, LT.jenis)}${LT.jenis === 'taip' ? pil('gen', 'Kemahiran', Object.entries(M.genNama), LT.gen) + pil('aras', 'Tahap bantuan', ARAS, LT.aras) : ''}</div><div class="z"></div>`;
  $$('.pilihan-latihan select', e).forEach(x => x.onchange = () => { const k = x.id.slice(2); LT[k] = k === 'aras' ? +x.value : x.value; latihan(M, e, siap); $('#' + x.id)?.focus(); });
  const z = $('.z', e), lagi = () => { siap(); latihan(M, e, siap); };
  if (LT.jenis === 'taip') pasangSoalan(z, M.gens[LT.gen](LT.aras), LT.aras, lagi); else ({ silap: pasangCari, susun: pasangSusun, padan: pasangPadan, label: pasangLabel })[LT.jenis](z, M.lain[LT.jenis](), lagi);
}
function semakFaham(M, e, siap) {
  const g = Object.keys(M.gens), h = []; let tg = [];
  const p = () => {
    if (h.length === 5) { const n = h.filter(x => x[1]).length, u = [...new Set(tg)].filter(t => KESILAPAN[t][1]).slice(0, 2); siap(); e.innerHTML = `<div class="kad sempit"><h2>${n} daripada 5 betul tanpa bantuan</h2><ul class="jk" style="margin-top:12px">${h.map(x => `<li>${M.genNama[x[0]]}: ${x[1] ? '✓ betul' : '✎ perlu ulang'}</li>`).join('')}</ul>${u.length ? `<div class="hint"><b>Cadangan ulang kaji</b><div class="baris" style="margin-top:10px">${u.map(t => `<button data-u="${t}">${KESILAPAN[t][0]}</button>`).join('')}</div></div>` : ''}<div class="baris" style="margin-top:16px"><button class="utama lg">Semak sekali lagi</button><button data-p="${M.id}">Lihat kemahiran saya</button></div></div>`; $('.lg', e).onclick = () => semakFaham(M, e, siap); $$('[data-u]', e).forEach(b => b.onclick = () => ulang(b.dataset.u)); return; }
    const k = g[h.length % g.length], q = M.gens[k](3); e.innerHTML = `<div class="baris" style="margin-bottom:12px"><span class="tag">Soalan ${h.length + 1} daripada 5</span><span class="kecil">Sekali cuba, tanpa petunjuk.</span></div><div class="z"></div>`;
    pasangSoalan($('.z', e), q, 5, (ok, t) => { h.push([k, ok]); tg.push(...t); p(); scrollTo(0, 0); });
  }; p();
}

/* ---------- Progress ---------- */
const eksport = () => btoa(unescape(encodeURIComponent(JSON.stringify({ ...P, eksport: new Date().toISOString() }))));
function bacaProgres(t) { t = String(t).trim(); let o; try { o = JSON.parse(t); } catch (e) { try { o = JSON.parse(decodeURIComponent(escape(atob(t)))); } catch (e) { return null; } } const rekodSah = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  if (!rekodSah(o) || o.v !== 1 || !rekodSah(o.skills) || !rekodSah(o.mist) || !Array.isArray(o.log)) return null;
  const b = { ...kosong(), nama: String(o.nama || '').slice(0, 30), kelas: String(o.kelas || '').slice(0, 30), en: !!o.en, eksport: String(o.eksport || '') }, no = x => typeof x === 'number' && Number.isFinite(x) ? Math.max(0, Math.min(1e5, Math.floor(x))) : 0;
  for (const m of Object.values(MOD)) for (const k in m.skills) if (rekodSah(o.skills[k])) b.skills[k] = Object.fromEntries(['baca', 'cuba', 'betul', 'solo', 'bantu', 'salah'].map(f => [f, no(o.skills[k][f])]));
  for (const k in KESILAPAN) if (o.mist[k]) b.mist[k] = no(o.mist[k]);
  b.log = o.log.slice(-400).filter(x => x && typeof x === 'object').map(x => ({ w: String(x.w).slice(0, 30), s: String(x.s).slice(0, 30), ok: x.ok ? 1 : 0, b: x.b ? 1 : 0, k: Array.isArray(x.k) ? x.k.filter(t => Object.hasOwn(KESILAPAN, t)) : [] }));
  for (const [k, s] of Object.entries(b.skills)) {
    s.betul = Math.min(s.betul, s.cuba); s.bantu = Math.min(s.bantu, s.cuba);
    let berturut = 0; for (const x of b.log.filter(x => x.s === k).reverse()) { if (!x.ok || x.b || x.k.length) break; berturut++; }
    s.solo = Math.min(s.solo, s.betul, berturut);
  }
  for (const m in MOD) { b.lawat[m] = {}; LANGKAH.forEach(([l]) => { if (o.lawat?.[m]?.[l]) b.lawat[m][l] = 1; }); if (o.rekod?.[m]) b.rekod[m] = no(o.rekod[m]); }
  if (o.last && MOD[o.last.m] && LANGKAH.some(x => x[0] === o.last.l)) b.last = { m: o.last.m, l: o.last.l };
  return b; }
const salin = (t, el) => { const ok = () => el.textContent = 'Disalin. Simpan kod ini di tempat selamat.', manual = () => { const a = $('#kodprogres'); if (a) { a.value = t; a.focus(); a.select(); } el.textContent = 'Pilih dan salin kod dalam kotak di bawah.'; }; try { navigator.clipboard.writeText(t).then(ok, manual); } catch (e) { manual(); } };
const dalamClaude = /claude/.test(location.hostname); // muat turun fail tidak dibenarkan dalam pratonton
function muatTurun(nama, isi, jenis) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([isi], { type: jenis })); a.download = nama; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
function progres() {
  const u = kesilapanUtama(), mx = u[0]?.[1] || 1;
  app.innerHTML = `<div class="w"><section><h1>Progress saya</h1></section><section class="kad"><h2>Nama panggilan dan kelas</h2><p class="kecil">Guna nama panggilan atau kod, bukan nama penuh atau nombor kad pengenalan.</p><div class="baris"><input id="pnama" maxlength="30" placeholder="Nama panggilan" aria-label="Nama panggilan" value="${esc(P.nama)}"><input id="pkelas" maxlength="30" placeholder="Kelas" aria-label="Kelas" value="${esc(P.kelas)}"></div></section>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))">${Object.values(MOD).map(M => `<section class="kad" style="margin:0"><h2>${M.nama}</h2><table>${Object.entries(M.skills).map(([k, n]) => `<tr><td>${n}</td><td style="text-align:right">${lencana(k)}</td></tr>`).join('')}</table></section>`).join('')}</div>
  <section class="kad"><h2>Kesilapan yang dikesan</h2>${u.length ? u.slice(0, 6).map(([k, v]) => `<div style="margin-top:12px"><div class="baris" style="justify-content:space-between"><b>${KESILAPAN[k][0]}</b><span>${v} kali</span></div><div class="bar"><i style="width:${v / mx * 100}%"></i></div>${KESILAPAN[k][1] ? `<button data-u="${k}" style="margin-top:8px">Jom ulang</button>` : ''}</div>`).join('') : '<p style="margin-top:8px">Belum ada. Cuba beberapa soalan dalam Latihan dahulu.</p>'}</section>
  <section class="kad"><h2>Bawa progress ke telefon atau laptop lain</h2><ol class="jk"><li>Di sini, simpan progress.</li><li>Di peranti lain, buka halaman ini dan muat masuk.</li></ol><div class="baris"><button class="utama sl">Salin kod progress</button>${dalamClaude ? '' : '<button class="mt">Simpan sebagai fail</button>'}${SHEET_URL ? '<button class="hs">Hantar kepada pensyarah</button>' : ''}</div><p class="st kecil" role="status" style="margin-top:10px"></p><label for="kodprogres"><b>Muat masuk</b></label><textarea id="kodprogres" rows="3" style="width:100%;margin-top:6px" placeholder="Tampal kod progress di sini"></textarea><div class="baris" style="margin-top:8px"><button class="mk">Muat masuk kod</button><label class="btn">Pilih fail<input type="file" id="fprogres" accept=".json,.txt" hidden></label><button class="pd">Padam progress</button></div></section></div>`;
  $('#pnama').oninput = e => { P.nama = e.target.value; simpan(); }; $('#pkelas').oninput = e => { P.kelas = e.target.value; simpan(); };
  $$('[data-u]', app).forEach(b => b.onclick = () => ulang(b.dataset.u)); const st = $('.st', app);
  $('.sl', app).onclick = () => salin(eksport(), st); if ($('.mt', app)) $('.mt', app).onclick = () => muatTurun(`progress-${(P.nama || 'saya').replace(/[^\p{L}\d_-]/gu, '')}.json`, JSON.stringify({ ...P, eksport: new Date().toISOString() }), 'application/json');
  const masuk = t => { const o = bacaProgres(t); if (!o) return st.textContent = 'Kod atau fail ini tidak dikenali. Progress anda tidak berubah.'; P = o; delete P.eksport; simpan(); papar(); $('.st', app).textContent = 'Progress berjaya dimuat masuk.'; };
  $('.mk', app).onclick = () => masuk($('#kodprogres').value); $('#fprogres').onchange = async e => e.target.files[0] && masuk(await e.target.files[0].text());
  const pd = $('.pd', app); pd.onclick = () => { if (pd.dataset.y) { P = kosong(); simpan(); papar(); } else { pd.dataset.y = 1; pd.textContent = 'Tekan sekali lagi untuk padam semua'; } };
  if ($('.hs', app)) $('.hs', app).onclick = async () => { st.textContent = 'Menghantar...'; try { await fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', body: JSON.stringify({ nama: P.nama, kelas: P.kelas, skills: P.skills, mist: P.mist }) }); st.textContent = 'Permintaan dihantar. Pensyarah boleh semak dalam Google Sheet.'; } catch (e) { st.textContent = 'Tidak dapat dihantar. Semak internet, kemudian cuba lagi.'; } };
}

/* ---------- Paparan pensyarah: baca fail progress pelajar, tiada pelayan diperlukan ---------- */
let KELAS = [], CONTOH = false;
function pensyarah() {
  const sk = Object.values(MOD).flatMap(M => Object.entries(M.skills)), kira = {}; KELAS.forEach(p => { for (const k in p.mist) if (p.mist[k]) kira[k] = (kira[k] || 0) + 1; }); const u = kesilapanUtama(kira);
  const lemah = sk.map(([k, n]) => [n, KELAS.filter(p => (p.skills[k]?.cuba || 0) > 0).length, KELAS.filter(p => (p.skills[k]?.solo || 0) >= 2).length]);
  app.innerHTML = `<div class="w"><section><h1>Paparan pensyarah</h1><p style="margin-top:10px">Pelajar simpan fail progress dan hantar kepada Madam. Muat masuk semua fail serentak di sini. Data dibaca dalam pelayar ini sahaja dan hilang apabila halaman ditutup.</p><div class="baris"><label class="btn utama">Pilih fail progress<input type="file" id="fkelas" multiple accept=".json,.txt" hidden></label><button class="ct">Lihat contoh data</button>${KELAS.length ? '<button class="cs">Salin jadual (CSV)</button><button class="ks">Kosongkan</button>' : ''}</div><label for="kodkelas" class="kecil" style="display:block;margin-top:14px">Atau tampal kod progress, satu kod setiap baris</label><textarea id="kodkelas" rows="2" style="width:100%"></textarea><button class="tk">Tambah kod</button><p class="st kecil" role="status"></p></section>
  ${KELAS.length ? `${CONTOH ? '<p class="fb no">Ini contoh rekaan, bukan data pelajar sebenar.</p>' : ''}<section class="kad"><h2>${u.length ? 'Ajar semula dahulu: ' + KESILAPAN[u[0][0]][0].toLowerCase() : 'Tiada kesilapan dikesan'}</h2>${u.slice(0, 8).map(([k, v]) => `<div style="margin-top:12px"><div class="baris" style="justify-content:space-between"><b>${KESILAPAN[k][0]}</b><span>${v} daripada ${KELAS.length} pelajar</span></div><div class="bar"><i style="width:${v / KELAS.length * 100}%"></i></div></div>`).join('')}</section>
  <section class="kad"><h2>Kemahiran</h2>${lemah.map(([n, c, s]) => `<div style="margin-top:12px"><div class="baris" style="justify-content:space-between"><b>${n}</b><span>${s} boleh jawab sendiri, ${c} sudah cuba</span></div><div class="bar"><i style="width:${s / KELAS.length * 100}%;background:var(--ok)"></i></div></div>`).join('')}</section>
  <section class="kad"><h2>Pelajar</h2><div class="scroll"><table><tr><th>Nama panggilan</th><th>Kelas</th><th>Cubaan</th><th>Betul sendiri</th><th>Guna bantuan</th><th>Kesilapan utama</th></tr>${KELAS.map(p => `<tr>${baris(p).map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table></div></section>` : ''}</div>`;
  const tambah = a => { if (CONTOH) { KELAS = []; CONTOH = false; } let g = 0; a.forEach(t => { const o = bacaProgres(t); if (!o) return g++; const i = KELAS.findIndex(p => p.nama && p.nama === o.nama && p.kelas === o.kelas); if (i >= 0) { if (o.eksport >= KELAS[i].eksport) KELAS[i] = o; } else KELAS.push(o); }); pensyarah(); $('.st', app).textContent = `${a.length - g} rekod dibaca${g ? `, ${g} tidak dikenali` : ''}. Rekod terbaharu digunakan jika nama dan kelas sama.`; };
  $('#fkelas').onchange = async e => tambah(await Promise.all([...e.target.files].map(f => f.text()))); $('.tk', app).onclick = () => { const a = $('#kodkelas').value.split(/\n+/).filter(x => x.trim()); a.length && tambah(a); };
  $('.ct', app).onclick = () => { const r = (nama, mist, s) => ({ ...kosong(), nama, kelas: 'Contoh', mist, skills: s, eksport: '' }), z = (c, b, s, h) => ({ baca: 1, cuba: c, betul: b, solo: s, bantu: h, salah: 0 }); KELAS = [r('Pelajar 1', { nisbah: 4, radian: 1 }, { 'trig-nisbah': z(8, 3, 0, 3), 'trig-carisisi': z(6, 2, 0, 2) }), r('Pelajar 2', { radian: 3 }, { 'trig-carisisi': z(9, 6, 2, 1), 'trig-sisi': z(4, 4, 4, 0) }), r('Pelajar 3', { nisbah: 2, bilangan: 2 }, { 'trig-nisbah': z(5, 2, 1, 1), 'stat-min': z(7, 4, 2, 1) }), r('Pelajar 4', { nisbah: 1, punca: 3 }, { 'stat-sp': z(6, 1, 0, 4), 'stat-min': z(5, 5, 5, 0) })]; CONTOH = true; pensyarah(); };
  if (KELAS.length) { $('.ks', app).onclick = () => { KELAS = []; CONTOH = false; pensyarah(); }; $('.cs', app).onclick = () => { const q = x => { x = String(x); if (/^[=+\-@]/.test(x)) x = "'" + x; return '"' + x.replace(/"/g, '""') + '"'; }, t = [['Nama panggilan', 'Kelas', 'Cubaan', 'Betul sendiri', 'Guna bantuan', 'Kesilapan utama'], ...KELAS.map(baris)].map(r => r.map(q).join(',')).join('\n'), st = $('.st', app); const m = () => { $('#kodkelas').value = t; $('#kodkelas').select(); st.textContent = 'Salin jadual dari kotak di atas.'; }; try { navigator.clipboard.writeText(t).then(() => st.textContent = 'Jadual disalin. Tampal dalam Sheets atau Excel.', m); } catch (e) { m(); } }; }
}
const baris = p => { const s = Object.values(p.skills), j = f => s.reduce((a, x) => a + (x[f] || 0), 0), u = kesilapanUtama(p.mist)[0]; return [p.nama || 'Tiada nama', p.kelas, j('cuba'), j('betul'), j('bantu'), u ? KESILAPAN[u[0]][0] : 'Tiada']; };

/* ---------- Navigasi tetap: Galeri, Topik, Sebelum, Seterusnya, Bantuan ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) pergi(b.dataset.p); });
$('#ngal').onclick = () => pergi('utama'); $('#ntop').onclick = () => { if (S.m) pergi(S.m.id); else if (S.l === 'utama') $('#topik').scrollIntoView(); else pergi('utama'); };
const alih = d => { const i = LANGKAH.findIndex(x => x[0] === S.l) + d; pergi(i < 0 ? S.m.id : S.m.id + '-' + LANGKAH[i][0]); }; $('#nseb').onclick = () => alih(-1); $('#nsel').onclick = () => alih(1);
$('#nban').onclick = () => { const k = $('#kamus'); if (!k.hidden) return k.hidden = true; const g = S.m?.id === 'stat' ? ['min', 'median', 'mod', 'varians', 'sp'] : S.m?.id === 'trig' ? ['hipotenus', 'bertentangan', 'bersebelahan', 'nisbah'] : [];
  k.innerHTML = `<b class="fr">Bantuan</b><p style="margin-top:6px">${S.m ? 'Tekan istilah untuk maksudnya:' : 'Buka satu modul, kemudian ikut langkah dari kiri ke kanan. Jika susah, pilih “Mula dari asas”.'}</p>${g.length ? `<div class="baris" style="gap:14px">${g.map(x => T(x)).join('')}</div><p style="margin:10px 0 0">Taip 1/2 untuk ⟦[1|2]⟧, atau √3/2 untuk ⟦[√{3}|2]⟧. Perpuluhan dan unit juga diterima, seperti 8.66 m.</p>` : ''}<button>Tutup</button>`; k.hidden = false; $('button:not(.term)', k).onclick = () => k.hidden = true; };
$('#istilah').onclick = () => { P.en = !P.en; simpan(); papar(); };
P = bacaProgres(JSON.stringify(P)) || kosong();
addEventListener('hashchange', papar); papar();
