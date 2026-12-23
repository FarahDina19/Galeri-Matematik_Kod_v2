/* PERSAMAAN: tulis persamaan di antara ⟦ dan ⟧ dalam mana-mana teks, enjin akan paparkan notasi sebenar.
   [a|b] pecahan   √{a} punca   ^{a} atau ² kuasa   ~m unit   @ten @hip @seb nama sisi berwarna   ‖ tempat baris boleh dipotong */
const SISI = { hip: 'hipotenus', ten: 'bertentangan', seb: 'bersebelahan' };
const adaMathML = (() => { const d = document.createElement('div'); d.innerHTML = '<math><mspace width="20px" height="23px"></mspace></math>'; d.style.cssText = 'position:absolute;visibility:hidden'; document.body.append(d); const h = d.firstChild.firstChild.getBoundingClientRect().height; d.remove(); return Math.abs(h - 23) < 1; })();
function math(src) {
  if (!adaMathML) return src.replace(/@(\w+)/g, (_, k) => SISI[k]).replace(/\[([^|\]]*)\|([^\]]*)\]/g, '($1)/($2)').replace(/\^\{-1\}/g, '⁻¹').replace(/[{}‖]/g, '').replace(/~/g, ' ');
  return src.split('‖').map((bah, ke) => {
    let i = 0; const s = bah.trim().replace(/-/g, '−');
    const jujukan = henti => {
      const o = []; let fungsi = false;
      const tolak = x => { if (fungsi) { o.push('<mspace width="0.17em"></mspace>'); fungsi = false; } o.push(x); };
      while (i < s.length && !henti.includes(s[i])) {
        const r = s.slice(i); let k;
        if (s[i] === ' ') i++;
        else if (s[i] === '[') { i++; const a = jujukan('|'); i++; const b = jujukan(']'); i++; tolak(`<mfrac>${a}${b}</mfrac>`); }
        else if (r.startsWith('√{')) { i += 2; const a = jujukan('}'); i++; tolak(`<msqrt>${a}</msqrt>`); }
        else if (s[i] === '{') { i++; const a = jujukan('}'); i++; tolak(a); }
        else if (s[i] === '(') { i++; const a = jujukan(')'); i++; const f = fungsi; fungsi = false; o.push(`<mrow><mo lspace="0" rspace="0">(</mo>${a}<mo lspace="0" rspace="0">)</mo></mrow>`); }
        else if (s[i] === '²' || s[i] === '^') { let p = '<mn>2</mn>'; if (s[i] === '^') { i += 2; p = jujukan('}'); } i++; o.push(`<msup>${o.pop()}${p}</msup>`); }
        else if (s[i] === '~') { k = /^~([a-zA-Z]+)/.exec(r); i += k[0].length; o.push(`<mspace width="0.2em"></mspace><mtext>${k[1]}</mtext>`); }
        else if ((k = /^@(hip|ten|seb)/.exec(r))) { i += 4; tolak(`<mtext class="${k[1]}">${SISI[k[1]]}</mtext>`); }
        else if ((k = /^\d+(\.\d+)?°?/.exec(r))) { i += k[0].length; tolak(`<mn>${k[0]}</mn>`); }
        else if ((k = /^(sin|kos|tan)(?![a-z])/.exec(r))) { i += 3; tolak(`<mi>${k[1]}</mi>`); fungsi = true; }
        else if (r.startsWith('x̄')) { i += 2; tolak('<mover accent="true"><mi>x</mi><mo stretchy="false">¯</mo></mover>'); }
        else if ((k = /^[a-zA-Z]{2,}( [a-zA-Z]{2,})*/.exec(r))) { i += k[0].length; tolak(`<mtext>${k[0]}</mtext>`); }
        else if (s[i] === 'Σ') { i++; tolak('<mo largeop="false" rspace="0.1em">∑</mo>'); }
        else if (/[a-zA-Zθσ□?]/.test(s[i])) tolak(`<mi>${s[i++]}</mi>`);
        else { const op = s[i++]; o.push(`<mo${o.length ? '' : ke ? ' form="infix"' : ' form="prefix" lspace="0" rspace="0"'}>${op}</mo>`); }
      }
      return `<mrow>${o.join('')}</mrow>`;
    };
    return `<math displaystyle="true">${jujukan('')}</math>`;
  }).join(' ');
}
const tukar = n => { // cari ⟦...⟧ dalam teks dan gantikan
  const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), a = []; let t; while ((t = w.nextNode())) if (t.data.includes('⟦')) a.push(t);
  a.forEach(t => { const e = document.createElement('template'); e.innerHTML = esc(t.data).replace(/⟦(.*?)⟧([.,;:?!)]*)/g, (_, x, tanda) => { const m = math(x), k = m.lastIndexOf('<math'); return tanda ? m.slice(0, Math.max(k, 0)) + `<span style="white-space:nowrap">${m.slice(Math.max(k, 0))}${tanda}</span>` : m; }); t.replaceWith(e.content); });
};
new MutationObserver(r => r.forEach(x => x.addedNodes.forEach(n => { if (n.isConnected && n.textContent.includes('⟦')) tukar(n.nodeType === 3 ? n.parentNode : n); }))).observe(document.body, { childList: true, subtree: true });
/* = jika tepat, ≈ jika dibundarkan */
const sm = (v, d = 2) => `${Math.abs(v - bulat(v, d)) < 1e-9 ? '=' : '≈'} ${Math.abs(v - bulat(v, d)) < 1e-9 ? bulat(v, d) : tetap(v, d)}`;
