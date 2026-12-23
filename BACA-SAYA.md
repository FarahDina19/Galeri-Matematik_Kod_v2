# Galeri Matematik Interaktif v2

`index.html` ialah halaman utama GitHub Pages. `Galeri-Matematik_App_v2.html` dikekalkan untuk pautan lama. Kedua-duanya dijana serentak oleh `python3 bina.py`. Tetapkan Pages kepada branch `main`, folder `/ (root)`.

| Fail dalam `src/` | Kegunaan |
|---|---|
| `gaya.css` | Warna, butang, kad. Ubah sekali, semua modul berubah |
| `persamaan.js`, `font-math.css` | Notasi matematik. Tulis persamaan di antara ⟦ dan ⟧, contoh `⟦x̄ = [Σx\|N]⟧` |
| `enjin.js` | Semakan jawapan, petunjuk, feedback, progress |
| `modul-trig.js`, `modul-stat.js` | Kandungan dan bank soalan |
| `modul-asas.js` | Algebra asas (persamaan linear) dan Indeks asas (hukum darab) |
| `modul-algebra.js` | Empat kemahiran Algebra, model jubin, simulasi pakej dan bank soalan |
| `modul-algebra-asal.js` | Adaptasi website asal: peta tujuh topik, CVA, istilah interaktif dan model bar |
| `galeri.js` | Homepage, navigasi, progress, paparan pensyarah |

Selepas mengubah mana-mana fail, jalankan `python3 bina.py`.

**Tambah modul baharu:** salin `modul-stat.js`, tukar kandungan, daftarkan dalam `MOD` dan `TOPIK` di `galeri.js`, tambah kesilapan lazim dalam `KESILAPAN` di `enjin.js`, dan tambah nama fail dalam `bina.py`.

Status “Boleh jawab sendiri” memerlukan dua kejayaan berturut-turut tanpa bantuan; membaca nota sahaja tidak mencukupi. Import menyemak bentuk data dan rekod jawapan. Progress ialah rekod setempat, bukan bukti peperiksaan yang disahkan pelayan.

Ujian automatik: `node tests/semak.cjs` (memerlukan Playwright). Ujian dengan pelajar sebenar masih perlu dilaksanakan oleh pensyarah.

Ujian Algebra: `node tests/algebra.cjs` menyemak identiti matematik, jawapan berbilang komponen, empat misi simulasi, feedback, progress dan ulang kaji khusus.

Pemetaan kepada website asal: lihat [RUJUKAN-ALGEBRA.md](RUJUKAN-ALGEBRA.md). Ujian adaptasi: `node tests/asal.cjs`.
