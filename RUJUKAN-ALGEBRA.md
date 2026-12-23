# Rujukan pembangunan Algebra v2

Asas rujukan: [website ALGEBRA asal](https://farahdina19.github.io/ALGEBRA/) dan repositori `FarahDina19/ALGEBRA`, commit `222cd29680967f41f757dad74a4d448784a0e7a3`.

| Kandungan asal yang diperiksa | Penyesuaian dalam Kod_v2 |
|---|---|
| `index.html`: tujuh cabang Algebra | Peta tujuh topik dalam halaman Algebra v2 dengan pautan terus ke setiap halaman asal |
| `operation_algebra.html`: Concrete → Visual → Abstract, epal/oren/syiling, pengelasan kad x/y/pemalar | Misi “Objek → simbol”: konteks objek, ramalan, pengelasan kad melalui sentuhan atau papan kekunci, kemudian taip ungkapan penuh |
| `operation_algebra.html`: `3x + 5y + 2x + 3y + 4 = 5x + 8y + 4` | Contoh penghubung objek kepada simbol dalam aktiviti CVA |
| `operation_algebra.html`: bahagian ungkapan `7x + 3y − 9` | Nota interaktif untuk ungkapan, sebutan, pekali, pemboleh ubah dan pemalar |
| `algebra_equations.html`: model bar dan langkah membuang pemalar sebelum membahagi | Rajah model bar dalam setiap contoh/latihan persamaan linear dan nota visual |
| Kuadratik, serentak, formula, polinomial, pecahan separa | Akses terus ke halaman asal. Belum dimigrasi kepada enjin progress v2 |

Adaptasi menggunakan komponen v2 dan Bahasa Melayu, tanpa menyalin keseluruhan halaman atau menggantikan website asal. Aktiviti CVA direkod sebagai latihan dengan bantuan, bukan bukti penguasaan bebas. Penguasaan kekal memerlukan jawapan bebas dalam enjin latihan bersama.

Progress halaman asal dan v2 berasingan. Borang penghantaran keputusan di website asal tidak dipindahkan ke v2.

Ujian: `node tests/asal.cjs`, `node tests/algebra.cjs`, `node tests/semak.cjs`.
