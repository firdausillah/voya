# VOYA

VOYA: web app berisi permainan untuk kelas speaking. Tampilan tersedia dalam Bahasa Indonesia dan English, dan setiap game bisa melatih bahasa Inggris (untuk penutur Indonesia) atau bahasa Indonesia (BIPA, untuk penutur Inggris). Game yang sudah bisa dimainkan: **Island Hopping**, **Ganti Haluan** (Change Course), **Dermaga**, **Hot Seat**, **Truth or Dare**, **Werewolf**, dan **Penumpang Gelap** (dua terakhir: tiap pemain memakai HP sendiri).

## Menjalankan di komputer

```powershell
npm install
npm run dev
```

Buka http://localhost:5173, lalu isi API key di halaman **Pengaturan**. Cara membuat key ada di halaman **Panduan**.

Werewolf dan Penumpang Gelap di laptop memakai penyimpanan sementara, jadi bisa dicoba tanpa database. Untuk mencobanya dari HP di Wi-Fi yang sama, jalankan `npx vite --host`, lalu buka alamat **Network** yang muncul.

Tes aturan server (Penumpang Gelap): `npm test`.

## Deploy ke Vercel

Semua game berjalan statis di browser, kecuali **Werewolf** dan **Penumpang Gelap** yang butuh database kecil (lihat di bawah).

1. Push folder ini ke GitHub.
2. Di Vercel: **Add New → Project**, pilih repo-nya. Kalau folder ini bukan root repo, isi **Root Directory** dengan nama folder proyek ini.
3. Framework terdeteksi otomatis sebagai **Vite** (sudah diatur juga di `vercel.json`). Klik **Deploy**.

Atau lewat CLI: `npx vercel` dari folder ini.

`vercel.json` berisi rewrite ke `index.html` supaya halaman seperti `/pengaturan` tetap terbuka saat di-refresh.

### Database untuk Werewolf dan Penumpang Gelap (sekali saja, gratis)

1. Di proyek Vercel, buka **Storage** / **Marketplace**, pilih **Upstash → Redis**, paket **Free**.
2. Hubungkan ke proyek ini. Vercel mengisi `KV_REST_API_URL` dan `KV_REST_API_TOKEN` otomatis (nama `UPSTASH_REDIS_REST_*` juga dikenali). Jangan pakai prefix tambahan.
3. **Redeploy**.

Pilih region database **Singapore**, sama dengan fungsi servernya (`regions: ["sin1"]` di `vercel.json`), supaya responsnya cepat.

Tanpa database, kedua game itu menampilkan pesan bahwa database belum terhubung; game lain tetap jalan. Ruang terhapus otomatis 6 jam setelah perubahan terakhir.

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
    truth-dare/      game Truth or Dare (setup → pilih → kartu dengan timer), bank 150 kartu
    stowaway/        game Penumpang Gelap: layar moderator (`Host`), HP pemain (`Player`), bank kata
    werewolf/        game Werewolf: layar host, HP pemain (`Player`), layar kelas (`Display`)
  i18n/           kamus bahasa tampilan: id.tsx (sumber) dan en.tsx (wajib lengkap, dicek TypeScript)
api/              fungsi Vercel, satu berkas per game yang memakai kode ruang
server/           aturan Werewolf dan Penumpang Gelap, tesnya, dan penyimpanan ruang (JavaScript biasa, dicek TypeScript)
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
