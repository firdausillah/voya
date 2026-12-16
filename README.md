# VOYA

VOYA: web app berisi permainan untuk kelas speaking. Tampilan tersedia dalam Bahasa Indonesia dan English, dan setiap game bisa melatih bahasa Inggris (untuk penutur Indonesia) atau bahasa Indonesia (BIPA, untuk penutur Inggris). Game yang sudah bisa dimainkan: **Island Hopping** dan **Ganti Haluan** (Change Course).

## Menjalankan di komputer

```powershell
npm install
npm run dev
```

Buka http://localhost:5173, lalu isi API key di halaman **Pengaturan**. Cara membuat key ada di halaman **Panduan**.

## Deploy ke Vercel

Aplikasi ini 100% statis (tanpa server), jadi tidak perlu environment variable.

1. Push folder ini ke GitHub.
2. Di Vercel: **Add New → Project**, pilih repo-nya. Kalau folder ini bukan root repo, isi **Root Directory** dengan nama folder proyek ini.
3. Framework terdeteksi otomatis sebagai **Vite** (sudah diatur juga di `vercel.json`). Klik **Deploy**.

Atau lewat CLI: `npx vercel` dari folder ini.

`vercel.json` berisi rewrite ke `index.html` supaya halaman seperti `/pengaturan` tetap terbuka saat di-refresh.

## Struktur

```
src/
  lib/            layanan bersama untuk semua game
    settings.ts   API key (localStorage)
    ai.ts         Gemini (+ Groq cadangan) → JSON
    images.ts     Pixabay (utama) + Pexels (cadangan)
  components/     Modal, Timer, Icon (set ikon SVG pengganti emoji)
  pages/          Menu, Pengaturan, Panduan
  games/
    island-hopping/  game Island Hopping (setup → tema → main → rekap)
    change-course/   game Ganti Haluan (setup → situasi → main dengan bel)
  i18n/           kamus bahasa tampilan: id.tsx (sumber) dan en.tsx (wajib lengkap, dicek TypeScript)
public/brand/     aset VOYA (WebP): logo, pose maskot, ilustrasi game, level, tema
brand-src/        master PNG + skrip: `cut_logos.py` (potong logo dari lembar gaya),
                  `export_assets.py <folder>` (PNG ElevenLabs -> WebP di public/brand)
```


Untuk menambah game baru: buat folder di `src/games/`, tambahkan route di `src/App.tsx`, dan kartu di `src/pages/Home.tsx`. Pakai `generateJson()` dari `lib/ai.ts` dan `searchImages()` dari `lib/images.ts`.

## Aturan kata Island Hopping

- AI dipanggil sekali per permainan: 25 kata berurutan (bisa ditambah 10 kata lagi).
- Minimal 70% benda konkret (dengan gambar), maksimal 30% kata abstrak (kartu teks).
- Setiap kata punya terjemahan Indonesia, contoh kalimat, dan pembuka kalimat untuk hint.
- Ada 5 tema offline (`offlineBank.ts`) untuk dipakai tanpa AI.
