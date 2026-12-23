/* MODUL TRIGONOMETRI: hanya kandungan. Semua semakan dibuat oleh enjin.js */
const FN = { sin: Math.sin, kos: Math.cos, tan: Math.tan };
const PASANG = { sin: ['ten', 'hip'], kos: ['seb', 'hip'], tan: ['ten', 'seb'] };
const NAMA = { hip: 'hipotenus', ten: 'bertentangan', seb: 'bersebelahan' };
const W = (k, t) => `<span class="${k}">${t || NAMA[k]}</span>`;
const NIS = f => `⟦${f} θ = [@${PASANG[f][0]}|@${PASANG[f][1]}]⟧`;

/* Segi tiga. atas=true: θ di bucu atas. lab = {hip,ten,seb} teks; tekan = boleh ditekan */
function segitiga({ deg = 35, lab = {}, atas = false, tekan = false, sudut }) {
  const X = 64, Y = 208, s = Math.min(230 / (atas ? Math.tan(deg * RAD) : 1), 150 / (atas ? 1 : Math.tan(deg * RAD)));
  const C = atas ? [X, Y] : [X + s, Y], A = atas ? [X, Y - s] : [X, Y], B = atas ? [X + s * Math.tan(deg * RAD), Y] : [X + s, Y - s * Math.tan(deg * RAD)];
  const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], ar = (P, k) => Math.atan2(k[1] - P[1], k[0] - P[0]);
  const sisi = { hip: [A, B], ten: [C, B], seb: [A, C] }, wr = { hip: '#6A3FC8', ten: '#D4343F', seb: '#0B7F75' };
  let o = `<svg class="raj" viewBox="0 ${Math.floor(Math.min(A[1], B[1]) - 34)} 400 ${Math.ceil(284 - Math.min(A[1], B[1]))}" role="img" aria-label="Segi tiga bersudut tegak dengan sudut theta ${atas ? 'di atas' : 'di bawah'}">`;
  o += `<path d="M${A}L${B}L${C}Z" fill="#fff"/>`;
  for (const k in sisi) {
    const [p, q] = sisi[k], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], l = Math.hypot(q[0] - p[0], q[1] - p[1]); let n = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l];
    if (n[0] * (m[0] - G[0]) + n[1] * (m[1] - G[1]) < 0) n = [-n[0], -n[1]];
    const t = lab[k] || '', an = Math.abs(n[0]) < .3 ? 'middle' : n[0] > 0 ? 'start' : 'end';
    const garis = `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${tekan ? '#24123F' : wr[k]}" stroke-width="6" stroke-linecap="round"/>`;
    o += tekan ? `<g data-l="${k}" tabindex="0" role="button" aria-label="Sisi ${k === 'hip' ? 'condong' : k === 'ten' ? 'di hadapan theta' : 'di tepi theta'}" style="cursor:pointer"><line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="transparent" stroke-width="44"/>${garis}</g>` : garis;
    o += `<text x="${m[0] + n[0] * 14}" y="${m[1] + n[1] * 20 + 5}" text-anchor="${an}" fill="${wr[k]}"${t === 'x' ? ' class="pu"' : ''}>${t}</text>`;
  }
  const d = atas ? 1 : -1; o += `<path d="M${C[0] + (atas ? 16 : -16)} ${C[1]}v-16h${atas ? -16 : 16}" fill="none" stroke="#24123F" stroke-width="3"/>`;
  const a1 = ar(A, C), a2 = ar(A, B), r = 34; o += `<path d="M${A[0] + r * Math.cos(a1)} ${A[1] + r * Math.sin(a1)}A${r} ${r} 0 0 0 ${A[0] + r * Math.cos(a2)} ${A[1] + r * Math.sin(a2)}" fill="none" stroke="#24123F" stroke-width="3"/>`;
  const am = (a1 + a2) / 2; o += `<text x="${A[0] + 54 * Math.cos(am)}" y="${A[1] + 54 * Math.sin(am) + 5}" text-anchor="middle" fill="#24123F"${sudut == null ? ' class="pu"' : ''}>${sudut ?? 'θ'}</text>`;
  return o + '</svg>';
}

const KONTEKS = {
  sin: [['Tangga', (h, d) => `Tangga sepanjang ${h} m disandarkan pada dinding dan membuat sudut ${d}° dengan lantai. Berapakah tinggi hujung tangga?`], ['Tanjakan motor', (h, d) => `Papan tanjakan sepanjang ${h} m condong ${d}° dari lantai. Berapakah tinggi tanjakan itu?`]],
  kos: [['Tangga', (h, d) => `Tangga sepanjang ${h} m membuat sudut ${d}° dengan lantai. Berapa jauhkah kaki tangga dari dinding?`], ['Kabel tiang', (h, d) => `Kabel penahan sepanjang ${h} m membuat sudut ${d}° dengan tanah. Berapa jauhkah sauh kabel dari tiang?`]],
  tan: [['Ukur tiang', (h, d) => `Anda berdiri ${h} m dari tiang lampu. Dari paras tanah, sudut ke puncak tiang ialah ${d}°. Berapakah tinggi tiang?`], ['Cerun bumbung', (h, d) => `Separuh lebar bumbung ialah ${h} m dan kecondongannya ${d}°. Berapakah tinggi bumbung?`]]
};
const contohSisi = f => { const d = 40, k = 6, v = k * FN[f](d * RAD), [u, g] = PASANG[f]; return `⟦θ = ${d}°⟧, ${W(g)} = ⟦${k}~m⟧, cari ${W(u)}.<ol class="jk"><li>${NIS(f)}</li><li>⟦${f} ${d}° = [x|${k}]⟧</li><li>⟦x = ${k} × ${f} ${d}°⟧</li><li>⟦x ${sm(v)}~m⟧</li></ol>`; };

function pilihNisbah(f, dik, cari) {
  return { label: `Diketahui ${W(dik)} dan perlu cari ${W(cari)}. Nisbah mana yang sesuai?`, opts: Object.keys(FN).map(g => g === f ? { t: `<span>${NIS(g)}</span>`, ok: true, msg: `Betul! ${g} menghubungkan ${NAMA[PASANG[g][0]]} dengan ${NAMA[PASANG[g][1]]}.` } : { t: `<span>${NIS(g)}</span>`, tag: 'nisbah', msg: `${g} menghubungkan ${NAMA[PASANG[g][0]]} dengan ${NAMA[PASANG[g][1]]}. Kita perlukan pasangan ${NAMA[cari]} dan ${NAMA[dik]}.` }) };
}
function soalanSisi(aras) {
  const f = satu(Object.keys(FN)), [atasS, bawahS] = PASANG[f], bahagi = aras === 3 && Math.random() < .5;
  let d; do d = rand(22, 68); while (Math.abs(d - 45) < 3);
  const k = rand(4, 18), y = FN[f](d * RAD), cari = bahagi ? bawahS : atasS, dik = bahagi ? atasS : bawahS;
  const ans = bahagi ? k / y : k * y, kira = z => bahagi ? k / z : k * z, rumus = z => bahagi ? `[${k}|${z}]` : `${k} × ${z}`;
  const traps = Object.keys(FN).filter(g => g !== f).map(g => ({ v: kira(FN[g](d * RAD)), tag: 'nisbah', msg: `Anda guna ${g}. Yang diberi ialah ${NAMA[dik]} dan yang dicari ialah ${NAMA[cari]}, jadi pasangan ini perlukan ${f}.` }));
  traps.push({ v: kira(FN[f](d)), tag: 'radian', msg: 'Nisbah anda betul, tetapi kalkulator dalam mod radian (R). Tukar ke darjah (D atau DEG), kemudian kira semula.' },
    { v: bahagi ? k * y : k / y, tag: 'songsang', msg: `Nisbah anda betul, tetapi operasi terbalik. Susun semula: ⟦x = ${rumus(`${f} ${d}°`)}⟧.` });
  const ctx = aras === 4 ? satu(KONTEKS[f]) : null, atas = !ctx && Math.random() < .4;
  return {
    skill: 'trig-carisisi', contoh: contohSisi(f),
    q: ctx ? `<span class="tag">Aplikasi harian: ${ctx[0]}</span><h3 style="margin:10px 0">${ctx[1](k, d)}</h3><p class="kecil">Jawapan dalam 2 tempat perpuluhan.</p>` : `<h3 style="margin-bottom:8px">Cari nilai ⟦x⟧.</h3><p class="kecil">Jawapan dalam 2 tempat perpuluhan.</p>`,
    fig: segitiga({ deg: d, atas, sudut: d + '°', lab: { [dik]: k + ' m', [cari]: 'x' } }),
    steps: [pilihNisbah(f, dik, cari),
      { label: 'Gantikan nilai. Berapakah nilai yang diketahui?', pre: `x = `, ans: k, dp: 2, unit: 'm', umum: `Lihat sisi ${NAMA[dik]} pada rajah.` , okmsg: `Jadi ⟦x = ${rumus(`${f} ${d}°`)}⟧.` },
      { label: `Kira ⟦x = ${rumus(`${f} ${d}°`)}⟧`, akhir: true, pre: 'x =', ans, dp: 2, unit: 'm', traps }].map((s, i) => i === 1 ? { ...s, pre: '', label: `Isi □: ⟦x = ${bahagi ? `[□|${f} ${d}°]` : `□ × ${f} ${d}°`}⟧` } : aras >= 3 && s.akhir ? { ...s, label: 'Berapakah nilai ⟦x⟧?' } : s),
    hints: [`Tandakan ⟦θ⟧ dahulu. Sisi yang diberi ialah ${W(dik)}. Sisi yang dicari ialah ${W(cari)}.`, `tulis ${NIS(f)}.`, ''],
    work: [`Diberi ${W(dik)} = ⟦${k}~m⟧, cari ${W(cari)} = ⟦x⟧.`, NIS(f), `⟦${f} ${d}° = ${bahagi ? `[${k}|x]` : `[x|${k}]`}⟧`, `⟦x = ${rumus(`${f} ${d}°`)}⟧`, `⟦x ≈ ${rumus(tetap(y, 4))}⟧`, `⟦x ${sm(ans)}~m⟧`],
    data: { f, d, k, ans, bahagi, traps }
  };
}
function soalanSudut(aras) {
  const f = satu(Object.keys(FN)), [a, b] = PASANG[f]; let p, q, dg;
  do { p = rand(3, 12); q = rand(4, 15); dg = Math.atan(p / q) / RAD; if (f !== 'tan') dg = p < q ? (f === 'sin' ? Math.asin(p / q) : Math.acos(p / q)) / RAD : 0; } while (p === q || dg < 20 || dg > 70 || Math.abs(dg - 45) < 3);
  const r = p / q, inv = { sin: Math.asin, kos: Math.acos, tan: Math.atan }, sup = g => `⟦${g}^{-1}⟧`;
  const traps = [{ v: 90 - dg, tag: f === 'tan' ? 'songsang' : 'nisbah', msg: f === 'tan' ? `Pecahan anda terbalik. ${W('ten')} di atas, ${W('seb')} di bawah.` : `Itu sudut yang satu lagi. Untuk pasangan ${NAMA[a]} dan ${NAMA[b]}, guna ${sup(f)}.` },
    { v: r, tag: 'invers', msg: `${bulat(r, 2)} ialah nilai ⟦${f} θ⟧, bukan sudutnya. Tekan SHIFT ${f} untuk dapat ${sup(f)}.` },
    { v: inv[f](r), tag: 'radian', msg: 'Kaedah anda betul, tetapi jawapan dalam radian. Tukar kalkulator ke mod darjah (D atau DEG).' }];
  Object.keys(FN).filter(g => g !== f).forEach(g => { const v = inv[g](r) / RAD; if (isFinite(v)) traps.push({ v, tag: 'nisbah', msg: `Anda guna ${sup(g)}. Sisi yang diberi ialah ${NAMA[a]} dan ${NAMA[b]}, jadi guna ${sup(f)}.` }); });
  return {
    skill: 'trig-carisudut', contoh: `${W('ten')} = ⟦3~m⟧, ${W('hip')} = ⟦6~m⟧.<ol class="jk"><li>⟦sin θ = [3|6] = 0.5⟧</li><li>⟦θ = sin^{-1}(0.5) = 30°⟧</li></ol>`,
    q: `${aras === 4 ? `<span class="tag">Aplikasi harian</span><h3 style="margin:10px 0">Tukang membaca ukuran pada rajah bagi sebuah tanjakan. Berapakah sudut kecondongan ⟦θ⟧?</h3>` : '<h3 style="margin-bottom:8px">Cari sudut ⟦θ⟧.</h3>'}<p class="kecil">Jawapan dalam 1 tempat perpuluhan.</p>`,
    fig: segitiga({ deg: dg, atas: aras !== 4 && Math.random() < .4, lab: { [a]: p + ' m', [b]: q + ' m' } }),
    steps: [pilihNisbahSudut(f, a, b),
      { label: `Gantikan nilai: ⟦${f} θ = □⟧ (taip pecahan atau perpuluhan)`, ans: r, dp: 2, longgar: 0, traps: [{ v: q / p, tag: 'songsang', msg: `Pecahan terbalik. ${NAMA[a]} di atas, ${NAMA[b]} di bawah.` }] },
      { label: aras >= 3 ? 'Berapakah ⟦θ⟧?' : `Kira ⟦θ = ${f}^{-1}([${p}|${q}])⟧`, akhir: true, pre: 'θ =', ans: dg, dp: 1, unit: '°', traps }],
    hints: [`Dua sisi yang diberi ialah ${W(a)} dan ${W(b)}. Cari nisbah yang guna kedua-duanya.`, `tulis ${NIS(f)}.`, ''],
    work: [NIS(f), `⟦${f} θ = [${p}|${q}]⟧`, `⟦θ = ${f}^{-1}([${p}|${q}])⟧`, `⟦θ ${sm(dg, 1)}°⟧`],
    data: { f, p, q, ans: dg, traps }
  };
}
const pilihNisbahSudut = (f, a, b) => ({ label: `Diketahui ${W(a)} dan ${W(b)}. Nisbah mana yang guna kedua-duanya?`, opts: Object.keys(FN).map(g => ({ t: `<span>${NIS(g)}</span>`, ok: g === f, tag: 'nisbah', msg: g === f ? 'Betul!' : `${g} guna ${NAMA[PASANG[g][0]]} dan ${NAMA[PASANG[g][1]]}. Lihat semula sisi yang diberi.` })) });

/* ---------- Simulasi tangga, 2D dan 3D ---------- */
function lukisTangga(sv, L, deg, o) { // o = {d3, yaw, nilai}
  const S = 38, h = L * Math.sin(deg * RAD), d = L * Math.cos(deg * RAD), y = o.d3 ? o.yaw * RAD : 0, f = o.d3 ? 20 * RAD : 0;
  const p = (a, b, c) => { const x = a * Math.cos(y) + c * Math.sin(y), z = -a * Math.sin(y) + c * Math.cos(y); return [70 + (o.d3 ? 60 : 0) + x * S, 292 - (o.d3 ? 34 : 0) - (b * Math.cos(f) - z * Math.sin(f)) * S].map(v => +v.toFixed(1)); };
  const pg = (a, w, s = '#24123F') => `<path d="M${a.map(q => q.join(' ')).join('L')}Z" fill="${w}" stroke="${s}" stroke-width="2.5" stroke-linejoin="round"/>`, ln = (a, b, w, t, x = '') => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${w}" stroke-width="${t}" stroke-linecap="round" ${x}/>`;
  const z = o.d3 ? 1.1 : 0, tx = (q, dx, dy, t, w, an = 'middle') => `<text x="${q[0] + dx}" y="${q[1] + dy}" text-anchor="${an}" fill="${w}">${t}</text>`;
  let g = '';
  if (o.d3) { g += pg([p(0, 0, -z), p(5.6, 0, -z), p(5.6, 0, z), p(0, 0, z)], '#FFE79A') + pg([p(0, 0, -z), p(0, 6.2, -z), p(0, 6.2, z), p(0, 0, z)], '#FFC9BF'); for (let i = 1; i < 6; i++) g += ln(p(0, i, -z), p(0, i, z), '#E59A8C', 1.5); }
  else { g += `<rect x="0" y="0" width="70" height="292" fill="#FFC9BF"/><rect x="0" y="292" width="400" height="28" fill="#FFE79A"/>`; for (let i = 0; i < 9; i++) g += `<path d="M0 ${20 + i * 32}H70M${i % 2 ? 22 : 46} ${20 + i * 32}v32" stroke="#E59A8C" stroke-width="2"/>`; g += ln([70, 0], [70, 292], '#24123F', 3) + ln([0, 292], [400, 292], '#24123F', 3); }
  const a = p(0, h, 0), b = p(d, 0, 0), c = p(0, 0, 0);
  g += ln(c, a, '#D4343F', 6) + ln(c, b, '#0B7F75', 6);
  if (o.d3) { const w = .32; g += ln(p(0, h, -w), p(d, 0, -w), '#6A3FC8', 5) + ln(p(0, h, w), p(d, 0, w), '#6A3FC8', 5); for (let i = 1; i < 11; i++) { const t = i / 11; g += ln(p(d * (1 - t), h * t, -w), p(d * (1 - t), h * t, w), '#6A3FC8', 3.5); } }
  else { const n = [-Math.sin(deg * RAD) * 5, 0]; g += ln(a, b, '#6A3FC8', 11) + ln(a, b, '#D9CCF5', 5, 'stroke-dasharray="1 11"');
    const r = 34, e = Math.PI + deg * RAD; g += `<path d="M${b[0] - r} ${b[1]}A${r} ${r} 0 0 1 ${b[0] + r * Math.cos(e)} ${b[1] + r * Math.sin(e)}" fill="none" stroke="#24123F" stroke-width="3"/>`; }
  g += tx(b, o.d3 ? 22 : 20, o.d3 ? 4 : -8, `<tspan class="pu">θ</tspan> = ${deg}°`, '#24123F', 'start');
  g += tx([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], 14, -8, `tangga ${L} m`, '#6A3FC8', 'start');
  g += tx([(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], -10, 5, o.nilai ? tetap(h) + ' m' : 'tinggi ?', '#D4343F', 'end') + tx([(b[0] + c[0]) / 2, (b[1] + c[1]) / 2], 0, 24, o.nilai ? tetap(d) + ' m' : 'jarak ?', '#0B7F75');
  sv.innerHTML = g; sv.setAttribute('aria-label', `Tangga ${L} m pada sudut ${deg} darjah` + (o.nilai ? `, tinggi ${tetap(h)} m, jarak kaki ${tetap(d)} m` : ', ukuran disembunyikan'));
}
function simTrig(el, siap) {
  const s = { L: 5, deg: 35, d3: false, yaw: 35, nilai: false }, M = [
    { t: 'Ramal arah', q: 'Jika sudut tangga bertambah, apa berlaku pada ketinggian hujung tangga?' },
    { t: 'Ramal nilai', q: 'Tangga 5 m diletak pada 60°. Ramalkan ketinggian hujung tangga.' },
    { t: 'Capai sasaran', q: 'Hujung tangga 5 m mesti berada pada ketinggian kira-kira 3 m. Laraskan sudut, kemudian uji.' }];
  el.innerHTML = `<div class="duo"><div class="lekat kad" style="padding:12px"><div class="baris" style="justify-content:space-between"><div class="baris"><button class="d2">2D: baca ukuran</button><button class="d3">3D: pusing</button></div></div>
    <svg class="raj" viewBox="0 0 400 320" role="img" style="margin-top:10px"></svg>
    <label class="kecil">Sudut ⟦θ⟧<input type="range" id="sim-sudut" min="15" max="80" value="35"></label><label class="kecil pus" hidden>Pusing pandangan<input type="range" id="sim-pusing" min="10" max="65" value="35"></label></div>
    <div><div class="kad"><span class="tag mt"></span><div class="mb" style="margin-top:12px"></div></div></div></div>`;
  const sv = $('svg.raj', el), r = $('#sim-sudut', el), y = $('#sim-pusing', el), mb = $('.mb', el), d = () => { lukisTangga(sv, s.L, s.deg, s); $('.d2', el).style.background = s.d3 ? '' : 'var(--t)'; $('.d3', el).style.background = s.d3 ? 'var(--t)' : ''; $('.pus', el).hidden = !s.d3; };
  let gerak = () => {};
  r.oninput = () => { s.deg = +r.value; d(); gerak(); }; y.oninput = () => { s.yaw = +y.value; d(); };
  $('.d2', el).onclick = () => { s.d3 = false; d(); }; $('.d3', el).onclick = () => { s.d3 = true; d(); };
  let x0 = null; sv.onpointerdown = e => { if (s.d3) { x0 = [e.clientX, s.yaw]; sv.setPointerCapture(e.pointerId); } }; sv.onpointermove = e => { if (x0) { s.yaw = Math.max(10, Math.min(65, x0[1] + (e.clientX - x0[0]) / 3)); y.value = s.yaw; d(); } }; sv.onpointerup = sv.onpointercancel = () => x0 = null;
  const set = (deg, nilai, kunci) => { s.deg = deg; r.value = deg; s.nilai = nilai; r.disabled = kunci; d(); };
  const lagi = (h, f) => { const b = document.createElement('button'); b.className = 'utama'; b.style.marginTop = '12px'; b.textContent = h; b.onclick = f; mb.append(b); };
  const misi = i => {
    $('.mt', el).textContent = `Misi ${i + 1} daripada 3: ${M[i].t}`; gerak = () => {};
    if (i === 0) {
      set(35, false, true);
      pasangPilih(mb, M[0].q + ' Ramalkan dahulu.', ['Bertambah', 'Berkurang', 'Tidak berubah'].map(t => ({ t, v: t })), o => {
        s.nilai = true; r.disabled = false; d(); const a = document.createElement('div'); a.innerHTML = '<div class="hint">Sekarang uji. Gerakkan sudut dari 20° ke 75° dan lihat garis merah.</div><div class="p2" style="margin-top:14px"></div>'; mb.append(a);
        let lo = 99, hi = 0, dah = false; gerak = () => { lo = Math.min(lo, s.deg); hi = Math.max(hi, s.deg); if (hi - lo >= 25 && !dah) { dah = true; const b = o.v === 'Bertambah';
          pasangPilih($('.p2', a), (b ? 'Ramalan anda tepat. ' : 'Ketinggian sebenarnya bertambah. ') + 'Mengapa?', kocok([{ t: 'Panjang tangga tetap, dan ⟦sin θ⟧ semakin besar', ok: true, msg: 'Ya! ⟦tinggi = 5 × sin θ⟧. Apabila ⟦θ⟧ bertambah, ⟦sin θ⟧ turut bertambah.' }, { t: 'Tangga menjadi lebih panjang', ok: false, msg: 'Lihat label ungu. Tangga kekal 5 m.' }, { t: 'Kaki tangga semakin jauh dari dinding', ok: false, msg: 'Lihat garis hijau. Kaki tangga semakin dekat dengan dinding.' }]), () => lagi('Misi seterusnya', () => misi(1))); } };
      });
    } else if (i === 1) {
      set(60, false, true); const v = 5 * Math.sin(60 * RAD);
      mb.innerHTML = `<p><b>${M[1].q}</b></p><p class="kecil">Tekaan pun boleh. Ukuran akan dibuka selepas anda meramal.</p><form class="isi"><input id="sim-ramal" inputmode="decimal" autocomplete="off" aria-label="Ramalan tinggi"><span>m</span><button class="utama">Buka ukuran</button></form><div class="fbx" aria-live="polite"></div>`;
      $('form', mb).onsubmit = e => { e.preventDefault(); const b = bacaNombor($('input', mb).value); if (!b) return $('.fbx', mb).innerHTML = '<div class="fb no">Taip satu nombor sebagai ramalan.</div>'; $$('form *', mb).forEach(x => x.disabled = true); s.nilai = true; d();
        const z = Math.abs(b.v - v); $('.fbx', mb).innerHTML = `<div class="fb ${z < .5 ? 'ok' : 'no'}">Ramalan ${bulat(b.v)} m, sebenar ${tetap(v)} m. ${b.v > 5 ? 'Tinggi tidak boleh melebihi panjang tangga.' : Math.abs(b.v - 2.5) < .02 ? 'Anda guna kos. Garis merah bertentangan dengan ⟦θ⟧, jadi guna sin.' : z < .5 ? 'Ramalan yang baik!' : `Beza ${tetap(z)} m.`}</div><p style="margin-top:12px">⟦tinggi = 5 × sin 60° ${sm(v)}~m⟧</p>`; lagi('Misi seterusnya', () => misi(2)); };
    } else {
      set(60, false, false);
      mb.innerHTML = `<p><b>${M[2].q}</b></p><p>Kira dahulu: ⟦sin θ = [3|5]⟧</p><button class="uji utama">Uji sudut ini</button><div class="fbx" aria-live="polite"></div>`;
      $('.uji', mb).onclick = () => { const h = 5 * Math.sin(s.deg * RAD), ok = s.deg === 37; $('.fbx', mb).innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">Pada ${s.deg}°, tinggi = ${tetap(h)} m. ${ok ? 'Tepat! ⟦θ = sin^{-1}(0.6) ≈ 36.9°⟧, iaitu kira-kira 37°.' : s.deg === 53 ? 'Itu ⟦kos^{-1}(0.6)⟧. Tinggi bertentangan dengan ⟦θ⟧, jadi guna ⟦sin^{-1}⟧.' : h > 3 ? 'Terlalu tinggi. Kecilkan sudut.' : 'Terlalu rendah. Besarkan sudut.'}</div>`; if (ok) { $('.uji', mb).disabled = r.disabled = true; s.nilai = true; d(); siap(); lagi('Ulang semua misi', () => misi(0)); } };
    }
  };
  misi(0);
}

/* ---------- Game: 60 saat ---------- */
function gameTrig(el) {
  const mula = tenang => {
    let t = 60, nyawa = 3, skor = 0, combo = 0, max = 0, m = {}, jeda = false, jam, betul = 0, jumlah = 0;
    el.innerHTML = `<div class="kad sempit"><div class="baris" style="justify-content:space-between"><b class="ny"></b><b class="cb"></b><b class="jm f"></b><b class="sk f"></b></div><div class="bar" style="margin:10px 0"><i></i></div><div class="gs"></div></div>`;
    const papan = () => { $('.ny', el).innerHTML = `<span aria-label="${nyawa} nyawa">${'♥'.repeat(nyawa)}${'♡'.repeat(3 - nyawa)}</span>`; $('.cb', el).textContent = combo > 1 ? `Combo ×${Math.min(combo, 5)}` : ''; $('.jm', el).textContent = tenang ? 'Tanpa masa' : t + ' s'; $('.sk', el).textContent = skor; $('.bar i', el).style.width = (tenang ? jumlah / 10 : t / 60) * 100 + '%'; };
    const tamat = () => { clearInterval(jam); const lama = P.rekod.trig || 0; P.rekod.trig = Math.max(lama, skor); if (jumlah) { catat('trig-nisbah', { solo: betul / jumlah >= .8 && betul >= 5, bantu: false, tags: Object.keys(m).flatMap(k => m[k] >= 2 ? [k] : []) }); } simpan(); const u = kesilapanUtama(m)[0];
      el.innerHTML = `<div class="kad sempit"><h2>${skor} mata</h2><p>${betul} betul daripada ${jumlah}. Combo tertinggi ${max}. Rekod anda: ${P.rekod.trig}.</p>${u ? `<div class="hint"><b>Kesilapan paling kerap anda:</b> ${KESILAPAN[u[0]][0]} (${u[1]} kali).<br><button class="ul" style="margin-top:10px">Jom ulang</button></div>` : '<div class="fb ok">Tiada kesilapan berulang. Bagus!</div>'}<div class="baris" style="margin-top:16px"><button class="utama lg">Main lagi</button><button class="mn">Tukar mod</button></div></div>`;
      $('.lg', el).onclick = () => mula(tenang); $('.mn', el).onclick = () => gameTrig(el); const b = $('.ul', el); if (b) b.onclick = () => ulang(u[0]); };
    const soal = () => {
      if (!nyawa || (!tenang && t <= 0) || (tenang && jumlah >= 10)) return tamat(); jeda = false;
      const f = satu(Object.keys(FN)), [a, b] = PASANG[f], [dik, cari] = Math.random() < .5 ? [a, b] : [b, a], dg = rand(28, 60);
      $('.gs', el).innerHTML = `${segitiga({ deg: dg, atas: Math.random() < .5, sudut: dg + '°', lab: { [dik]: rand(3, 15) + ' m', [cari]: 'x' } }).replace(/fill="#(6A3FC8|D4343F|0B7F75)"/g, 'fill="#24123F"').replace(/stroke="#(6A3FC8|D4343F|0B7F75)"/g, 'stroke="#24123F"')}<p><b>Nisbah mana untuk cari ⟦x⟧?</b></p><div class="pilih" style="grid-template-columns:repeat(3,1fr)">${Object.keys(FN).map(g => `<button style="justify-content:center" data-g="${g}">${g}</button>`).join('')}</div><div class="fbx" aria-live="polite"></div>`;
      $$('.gs [data-g]', el).forEach(x => x.onclick = () => { if (jeda) return; jeda = true; jumlah++; const g = x.dataset.g; $(`[data-g=${f}]`, el).classList.add('betul');
        if (g === f) { betul++; combo++; max = Math.max(max, combo); skor += 10 * Math.min(combo, 5); $('.fbx', el).innerHTML = `<div class="fb ok">✓ Betul!</div>`; papan(); setTimeout(soal, 600); }
        else { nyawa--; combo = 0; const tg = PASANG[g].includes(dik) || PASANG[g].includes(cari) ? 'nisbah' : 'sisi'; m[tg] = (m[tg] || 0) + 1; x.classList.add('silap'); $('.fbx', el).innerHTML = `<div class="fb no">✎ Diberi ${NAMA[dik]}, cari ${NAMA[cari]}. Pasangan ini ialah ${f}.</div><button class="utama tr" style="margin-top:10px">Teruskan</button>`; papan(); $('.tr', el).onclick = soal; } });
      papan();
    };
    if (!tenang) { jam = setInterval(() => { if (!el.isConnected || !$('.jm', el)) return clearInterval(jam); if (jeda) return; t--; papan(); if (t <= 0) { jeda = true; tamat(); } }, 1000); }
    soal();
  };
  el.innerHTML = `<div class="kad sempit"><h2>Pilih nisbah!</h2><p>Lihat sisi yang diberi dan sisi yang dicari, kemudian pilih sin, kos atau tan. Anda ada 3 nyawa. Masa berhenti sementara anda membaca penerangan.</p><p>Rekod anda: <b>${P.rekod.trig || 0}</b></p><div class="baris"><button class="utama c1">Cabaran 60 saat</button><button class="c2">Mod tenang: 10 soalan</button></div></div>`;
  $('.c1', el).onclick = () => mula(false); $('.c2', el).onclick = () => mula(true);
}

const MISI_SISI = () => { const k = satu(['hip', 'ten', 'seb']), atas = Math.random() < .5; return { skill: 'trig-sisi', tag: 'sisi', jawab: k, q: `<h3>Tekan sisi ${NAMA[k]}.</h3>`, fig: segitiga({ deg: rand(28, 55), atas, tekan: true }), okmsg: { hip: 'Betul! Hipotenus bertentangan dengan sudut 90°.', ten: 'Betul! Sisi ini di hadapan ⟦θ⟧ dan tidak menyentuhnya.', seb: 'Betul! Sisi ini di tepi ⟦θ⟧, tetapi bukan hipotenus.' }[k], msg: { hip: 'Itu hipotenus, sisi yang bertentangan dengan 90°.', ten: 'Itu sisi bertentangan, di hadapan ⟦θ⟧.', seb: 'Itu sisi bersebelahan, di tepi ⟦θ⟧.' } }; };
const CARI_TRIG = () => { const d = satu([30, 35, 40, 50]), k = rand(5, 12), j = rand(0, 2), q = `<h3>Cari langkah yang salah.</h3><p>Pelajar ini mencari sisi ${W('ten')} apabila ${W('hip')} = ⟦${k}~m⟧ dan ⟦θ = ${d}°⟧.</p>${segitiga({ deg: d, sudut: d + '°', lab: { hip: k + ' m', ten: 'x' } })}`, s = Math.sin(d * RAD), c = Math.cos(d * RAD);
  return [{ skill: 'trig-nisbah', q, salah: 1, baris: ['Diberi hipotenus, cari bertentangan', `⟦kos ${d}° = [x|${k}]⟧`, `⟦x = ${k} × kos ${d}°⟧`, `⟦x ${sm(k * c)}~m⟧`], terang: `Betul, langkah 2 salah. Bertentangan dan hipotenus perlukan sin: ⟦x = ${k} × sin ${d}° ${sm(k * s)}~m⟧.` },
    { skill: 'trig-carisisi', q, salah: 2, baris: ['Diberi hipotenus, cari bertentangan', `⟦sin ${d}° = [x|${k}]⟧`, `⟦x = [${k}|sin ${d}°]⟧`, `⟦x ${sm(k / s)}~m⟧`], terang: `Betul, langkah 3 salah. ⟦x⟧ dibahagi dengan ${k}, jadi darab kedua-dua belah dengan ${k}: ⟦x = ${k} × sin ${d}° ${sm(k * s)}~m⟧.` },
    { skill: 'trig-carisisi', q, salah: 3, baris: ['Diberi hipotenus, cari bertentangan', `⟦sin ${d}° = [x|${k}]⟧`, `⟦x = ${k} × sin ${d}°⟧`, `⟦x ${sm(k * Math.sin(d))}~m⟧`], terang: `Betul, langkah 4 salah. Kalkulator dalam mod radian. Dalam mod darjah, ⟦x ${sm(k * s)}~m⟧.` }][j]; };

const TRIG = {
  id: 'trig', nama: 'Trigonometri', en: 'Trigonometry', t: '#FF8A7A', tl: '#FFE6E1',
  skills: { 'trig-sisi': 'Kenal sisi', 'trig-nisbah': 'Pilih nisbah', 'trig-carisisi': 'Cari sisi', 'trig-carisudut': 'Cari sudut' },
  asas: [
    ['Segi tiga bersudut tegak', `${segitiga({ deg: 35, sudut: '' })}<p>Tanda petak kecil bermaksud sudut 90°. Trigonometri asas hanya digunakan apabila ada sudut ini.</p>`, 'Segi tiga mempunyai sudut 90°, 35° dan satu sudut lagi. Berapakah sudut itu?', [{ t: '55°', ok: true, msg: 'Betul! ⟦180° − 90° − 35° = 55°⟧.' }, { t: '65°', ok: false, msg: 'Jumlah tiga sudut ialah 180°. Cuba ⟦180° − 90° − 35°⟧.' }, { t: '145°', ok: false, msg: 'Anda belum menolak 90°.' }]],
    ['Kenal sisi', `${segitiga({ deg: 35, lab: { hip: 'hipotenus', ten: 'bertentangan', seb: 'bersebelahan' } })}<p>Letak jari pada ⟦θ⟧. ${T('bertentangan')} berada di hadapan jari anda. ${T('bersebelahan')} menyentuh jari anda. ${T('hipotenus')} ialah sisi condong.</p>`, 'Sisi mana yang tidak menyentuh ⟦θ⟧?', [{ t: 'Bertentangan', ok: true, msg: 'Betul! Ia berada di hadapan ⟦θ⟧.' }, { t: 'Bersebelahan', ok: false, msg: 'Sisi ini bermula dari ⟦θ⟧.' }, { t: 'Hipotenus', ok: false, msg: 'Hipotenus juga bermula dari ⟦θ⟧.' }]],
    ['Apa itu nisbah?', `<p>Nisbah ialah hasil bahagi dua ukuran. Sisi 3 m dibahagi dengan sisi 6 m:</p><p style="font-size:22px">⟦[3~m|6~m] = 0.5⟧</p><p>Unit m terpotong, jadi nisbah tiada unit.</p>`, 'Berapakah nilai ⟦[4|5]⟧?', [{ t: '0.8', ok: true, msg: 'Betul!' }, { t: '1.25', ok: false, msg: 'Itu ⟦[5|4]⟧. Lihat semula nombor di atas dan di bawah.' }, { t: '0.45', ok: false, msg: 'Cuba tekan 4 ÷ 5 pada kalkulator.' }]],
    ['Kalkulator dalam mod DEG', `<p>Kira ⟦sin 30⟧ pada kalkulator anda.</p><div class="baris"><div class="kad" style="background:var(--okbg);flex:1"><b class="f" style="font-size:26px">0.5</b><br>Mod darjah (D). Teruskan.</div><div class="kad" style="background:var(--salahbg);flex:1"><b class="f" style="font-size:26px">−0.988</b><br>Mod radian (R). Tukar ke DEG.</div></div>`, 'Kalkulator anda memaparkan ⟦sin 30 = −0.988⟧. Apa perlu dibuat?', [{ t: 'Tukar mod ke darjah', ok: true, msg: 'Betul! Semak ⟦sin 30° = 0.5⟧ setiap kali sebelum mula.' }, { t: 'Buang tanda negatif', ok: false, msg: 'Nilainya tetap salah. Punca sebenar ialah mod kalkulator.' }, { t: 'Darab dengan 30', ok: false, msg: 'Kira semula tidak membantu jika modnya salah.' }]]],
  situasi: () => `<h2>Bengkel Ukur</h2><p>Abang Din perlu tahu tinggi tangga tanpa memanjat.</p>` + komik([
    ['“Tangga ini 5 m. Sampai ke tingkap tak?”', `<rect width="240" height="150" fill="#FFE6E1"/><rect width="60" height="150" fill="#FFB5A9"/><rect x="0" y="22" width="44" height="34" fill="#BFE3FF" stroke="#24123F" stroke-width="3"/><path d="M60 30L128 146" stroke="#6A3FC8" stroke-width="8"/>${orang(180, 72, 1, '#4D96FF', 'topi', 1)}`, 'Pekerja melihat tangga yang bersandar pada dinding'],
    ['“Jangan panjat dulu. Kita boleh ukur sudut di bawah.”', `<rect width="240" height="150" fill="#FFF0CC"/><path d="M30 130L170 40V130Z" fill="#fff" stroke="#24123F" stroke-width="4"/><path d="M66 130A36 36 0 0 0 60 111" fill="none" stroke="#24123F" stroke-width="4"/><text x="76" y="124" font-family="Fredoka,sans-serif" font-size="18" fill="#24123F">θ</text>${orang(205, 72, 1, '#2EC4B6', 'tudung')}`, 'Rakan menunjukkan sudut di kaki tangga'],
    ['“⟦θ = 60°⟧. Tangga ialah hipotenus. Tinggi ialah sisi bertentangan.”', `<rect width="240" height="150" fill="#EFE6FF"/><path d="M70 134L122 40V134Z" fill="#fff"/><path d="M70 134L122 40" stroke="#6A3FC8" stroke-width="7"/><path d="M122 40V134" stroke="#D4343F" stroke-width="7"/><path d="M70 134H122" stroke="#0B7F75" stroke-width="7"/>${orang(190, 72, 1, '#2EC4B6', 'tudung', 1)}`, 'Segi tiga dengan tiga warna sisi'],
    ['“⟦5 × sin 60° ≈ 4.33~m⟧. Tingkap pada 4 m. Sampai!”', `<rect width="240" height="150" fill="#DDF7EC"/><rect x="60" y="22" width="120" height="40" rx="8" fill="#24123F"/><text x="120" y="50" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="24" font-weight="700" fill="#DDF7EC">4.33</text>${orang(80, 74, .95, '#4D96FF', 'topi', 1)}${orang(160, 74, .95, '#2EC4B6', 'tudung', 1)}`, 'Kedua-duanya gembira dengan jawapan 4.33']]),
  sim: simTrig,
  nota: () => [
    { h: `<h2>Nama sisi bergantung pada ⟦θ⟧</h2><p>Hipotenus tidak berubah. Dua sisi lagi bertukar nama apabila ⟦θ⟧ berpindah.</p>`, m: e => { let a = false; const p = () => { e.innerHTML = segitiga({ deg: 35, atas: a, lab: { hip: 'hipotenus', ten: 'bertentangan', seb: 'bersebelahan' } }) + '<button>Pindahkan ⟦θ⟧</button>'; $('button', e).onclick = () => { a = !a; p(); }; }; p(); } },
    { h: `<h2>Tiga ${T('nisbah', 'nisbah')}</h2><p>Setiap nisbah menghubungkan dua sisi. Warna sama bermaksud sisi yang sama.</p><div class="pilih" style="grid-template-columns:1fr">${Object.keys(FN).map(f => `<div class="hint" style="background:#fff;border:2.5px solid var(--ink);font-size:20px">${NIS(f)}</div>`).join('')}</div>` },
    { h: `<h2>Pilih nisbah dalam dua soalan</h2><ol class="jk" style="font-size:19px"><li>Sisi mana yang <b>diberi</b>?</li><li>Sisi mana yang <b>dicari</b>?</li></ol><p>Contoh: diberi ${W('hip')}, cari ${W('seb')}. Pasangan ini hanya ada pada <b>kos</b>.</p>${segitiga({ deg: 38, sudut: '38°', lab: { hip: '10 m', seb: 'x' } })}` },
    { h: `<h2>Cari sudut: guna ⟦sin^{-1}⟧</h2><p>sin menukar sudut kepada nisbah. ⟦sin^{-1}⟧ menukar nisbah kembali kepada sudut.</p><p style="font-size:20px">⟦sin 30° = 0.5⟧<br>⟦sin^{-1}(0.5) = 30°⟧</p><p>Pada kalkulator, tekan SHIFT sebelum sin.</p>` },
    { h: `<h2>Semak sebelum hantar</h2><ul class="jk"><li>⟦sin 30°⟧ pada kalkulator mesti 0.5.</li><li>${W('hip', 'Hipotenus')} mesti sisi paling panjang.</li><li>Bundarkan pada langkah terakhir sahaja.</li></ul>` }],
  contoh: () => soalanSisi(1),
  tapis: { nisbah: 'trig-nisbah', sisi: 'trig-sisi' },
  gens: { cari: a => soalanSisi(a), sudut: a => soalanSudut(a) }, genNama: { cari: 'Cari sisi', sudut: 'Cari sudut' }, kunciGen: { carisisi: 'cari', carisudut: 'sudut' },
  lain: { label: MISI_SISI, silap: CARI_TRIG,
    susun: () => ({ skill: 'trig-carisisi', q: '<h3>Tekan langkah mengikut urutan untuk mencari sisi.</h3>', baris: ['Tandakan ⟦θ⟧ dan namakan sisi', 'Pilih sin, kos atau tan', 'Gantikan nilai yang diberi', 'Susun semula supaya ⟦x⟧ sendirian', 'Kira dalam mod DEG, kemudian bundarkan'], petua: ['Mula dengan rajah. Kita belum tahu nama sisi.', 'Nama sisi sudah ada. Pilih nisbah yang sesuai.', 'Nisbah sudah dipilih. Masukkan nombor.', '⟦x⟧ masih dalam pecahan. Asingkan ⟦x⟧.', 'Tinggal kira jawapan akhir.'] }),
    padan: () => ({ skill: 'trig-nisbah', tag: 'nisbah', q: '<h3>Padankan nisbah dengan pasangan sisinya.</h3>', pasang: [['⟦sin θ⟧', '⟦[@ten|@hip]⟧', 'sin guna bertentangan dan hipotenus.'], ['⟦kos θ⟧', '⟦[@seb|@hip]⟧', 'kos guna bersebelahan dan hipotenus.'], ['⟦tan θ⟧', '⟦[@ten|@seb]⟧', 'tan tidak guna hipotenus.']] }) },
  game: gameTrig, gameNama: 'Pilih nisbah!'
};
