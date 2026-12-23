"""Gabungkan src/ menjadi satu fail HTML. Jalankan: python3 bina.py"""
from pathlib import Path
R = Path(__file__).parent; b = lambda n: (R / 'src' / n).read_text(encoding='utf-8')
js = '\n'.join(b(n) for n in ['persamaan.js', 'enjin.js', 'modul-trig.js', 'modul-stat.js', 'galeri.js'])
o = b('templat.html').replace('/*GAYA*/', b('font-math.css') + b('gaya.css')).replace('/*SKRIP*/', js)
(R / 'Galeri-Matematik_App_v2.html').write_text(o, encoding='utf-8'); print(len(o) // 1024, 'KB')
