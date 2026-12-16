"""Ilustrasi kartu Ganti Haluan: maskot yang sudah ada + bel dan balon ucapan (tanpa kredit AI).

Jalankan dari root proyek: python brand-src/make_change_course_art.py
"""
from PIL import Image, ImageDraw

S = 3  # digambar 3x lalu dikecilkan supaya tepinya halus
W, H = 900, 640
OUTLINE = (30, 84, 110, 255)


def px(*values):
    return [v * S for v in values]


im = Image.new("RGBA", (W * S, H * S), (0, 0, 0, 0))
d = ImageDraw.Draw(im)

# laut dan pasir dalam bentuk oval, senada dengan kartu game lain
scene = Image.new("RGBA", im.size, (212, 238, 250, 255))
sd = ImageDraw.Draw(scene)
sd.rectangle(px(0, 330, W, 430), fill=(57, 160, 214, 255))
sd.rectangle(px(0, 385, W, 560), fill=(92, 203, 208, 255))
sd.ellipse(px(-160, 425, W + 160, 900), fill=(248, 228, 188, 255))
sd.ellipse(px(640, 190, 790, 235), fill=(255, 255, 255, 230))
sd.ellipse(px(680, 165, 755, 225), fill=(255, 255, 255, 230))
mask = Image.new("L", im.size, 0)
ImageDraw.Draw(mask).ellipse(px(15, 60, W - 15, H - 10), fill=255)
im.paste(scene, (0, 0), mask)

# balon ucapan: kalimat lama dicoret, kalimat baru
d.rounded_rectangle(px(40, 110, 270, 215), radius=40 * S, fill="white", outline=OUTLINE, width=5 * S)
d.polygon(px(205, 212, 245, 212, 275, 262), fill="white", outline=OUTLINE, width=5 * S)
d.rectangle(px(206, 200, 243, 213), fill="white")
d.line(px(80, 163, 230, 163), fill=(190, 204, 212, 255), width=16 * S)
d.line(px(98, 190, 212, 136), fill=(249, 115, 22, 255), width=10 * S)

# maskot
m = Image.open("brand-src/master/mascot-cheer.png").convert("RGBA")
m = m.crop(m.getchannel("A").getbbox())
mh = 455 * S
m = m.resize((round(m.width * mh / m.height), mh), Image.LANCZOS)
d.ellipse(px(285, 548, 600, 592), fill=(226, 196, 146, 255))
im.alpha_composite(m, (425 * S - m.width // 2, 118 * S))

# bel meja
cx, base = 745, 535
d.ellipse(px(cx - 112, base - 12, cx + 112, base + 34), fill=(226, 196, 146, 255))
d.rounded_rectangle(px(cx - 100, base - 22, cx + 100, base + 14), radius=14 * S, fill=(122, 74, 40, 255), outline=OUTLINE, width=5 * S)
d.pieslice(px(cx - 84, base - 112, cx + 84, base + 60), 180, 360, fill=(251, 191, 36, 255), outline=OUTLINE, width=5 * S)
d.arc(px(cx - 60, base - 90, cx + 40, base + 20), 195, 250, fill=(255, 236, 170, 255), width=11 * S)
d.rounded_rectangle(px(cx - 14, base - 136, cx + 14, base - 106), radius=9 * S, fill=(249, 115, 22, 255), outline=OUTLINE, width=5 * S)
for x1, y1, x2, y2 in [(-104, -130, -132, -154), (-58, -164, -72, -198), (58, -164, 72, -198), (104, -130, 132, -154)]:
    d.line(px(cx + x1, base + y1, cx + x2, base + y2), fill=(251, 191, 36, 255), width=12 * S)

im = im.resize((W, H), Image.LANCZOS)
im.save("public/brand/game-change-course.webp", quality=88, method=6)
print("public/brand/game-change-course.webp")
