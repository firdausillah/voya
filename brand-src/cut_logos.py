"""Potong varian logo dari lembar gaya logo VOYA dan buat latarnya transparan.
Jalankan: python brand-src/cut_logos.py  (butuh Pillow + numpy)"""
import numpy as np
from PIL import Image

SHEET = '_refrence/Lembar Gaya Logo VOYA Lautan Eksplorasi.png'
BOXES = {  # (kiri, atas, kanan, bawah) pada lembar 1536×1024
    'full': (40, 85, 575, 330),
    'horizontal': (605, 145, 1160, 260),
    'header': (45, 465, 420, 595),
    'wordmark': (485, 450, 820, 595),
    'icon': (905, 450, 1060, 615),
}

def dilate(m):
    p = np.pad(m, 1)
    return p[1:-1, 1:-1] | p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]

def cut(img, box, thr=45.0):
    a = np.asarray(img.crop(box)).astype(float)
    bg = np.median(np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]), axis=0)
    d = np.abs(a - bg).max(axis=2)
    light = d < thr
    seed = np.zeros_like(light)
    seed[0, :] = seed[-1, :] = seed[:, 0] = seed[:, -1] = True
    region = seed & light
    while True:  # isi dari tepi: hanya latar yang tersambung ke tepi yang dihapus
        nxt = dilate(region) & light
        if (nxt == region).all():
            break
        region = nxt
    band = dilate(dilate(region))
    alpha = np.ones(d.shape)
    alpha[band] = np.clip(d[band] / thr, 0, 1)
    alpha[region & (d < 10)] = 0
    A = alpha[..., None]
    rgb = np.where(A > 0.01, (a - (1 - A) * bg) / np.maximum(A, 0.01), 0).clip(0, 255)
    out = Image.fromarray(np.dstack([rgb, alpha * 255]).astype('uint8'), 'RGBA')
    return out.crop(out.getchannel('A').getbbox())

if __name__ == '__main__':
    sheet = Image.open(SHEET).convert('RGB')
    for name, box in BOXES.items():
        im = cut(sheet, box)
        im.save(f'brand-src/logo-{name}.png')
        print(name, im.size)
