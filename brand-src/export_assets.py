"""Ubah PNG hasil ElevenLabs (transparan) jadi WebP ringan untuk public/brand.
Pakai: python brand-src/export_assets.py <folder_png>   -> master disalin ke brand-src/master/"""
import sys, os, shutil
from PIL import Image
src = sys.argv[1]
os.makedirs('brand-src/master', exist_ok=True); os.makedirs('public/brand', exist_ok=True)
for f in sorted(os.listdir(src)):
    if not f.endswith('.png'): continue
    name = f[:-4]; im = Image.open(os.path.join(src, f)).convert('RGBA')
    # Gambar scene-* memakai kotak yang sama supaya desanya tidak bergeser saat waktu berganti.
    im = im.crop((240, 80, 1808, 1080) if name.startswith('scene') else im.getchannel('A').getbbox())
    shutil.copy(os.path.join(src, f), f'brand-src/master/{f}')
    maxw = 1200 if name.startswith('scene') else 900 if name.startswith(('mascot', 'game')) else 520 if name.startswith('role') else 480
    if im.width > maxw: im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    im.save(f'public/brand/{name}.webp', quality=86, method=6)
    print(name, im.size, os.path.getsize(f'public/brand/{name}.webp'))
