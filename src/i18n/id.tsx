import { Link } from 'react-router-dom'
import Ext from '../components/Ext'
import Icon from '../components/Icon'
import { RoleList } from '../games/werewolf/parts'
import werewolf from './werewolf.id'
import dermaga from './dermaga.id'
import hotSeat from './hotseat.id'
import truthDare from './truthdare.id'
import stowaway from './stowaway.id'

/** Kamus Bahasa Indonesia: sumber kunci untuk semua bahasa tampilan. */
const id = {
  langName: { id: 'Bahasa Indonesia', en: 'English' },
  langShort: { id: 'ID', en: 'EN' },

  nav: {
    game: 'Game',
    settings: 'Pengaturan',
    guide: 'Panduan',
    keyMissing: 'API key belum diisi',
    uiLang: 'Bahasa tampilan',
  },

  common: {
    close: 'Tutup',
    back: 'Kembali',
  },

  home: {
    eyebrow: 'A journey of discovery',
    lead: 'Aktivitas speaking yang hangat dan suportif. Pilih permainan untuk kelasmu hari ini.',
    heroAlt: 'Maskot VOYA, penyu laut dengan tempurung ransel, melambai',
    keyTitle: 'API key belum diisi.',
    keyBody: 'Game tetap bisa dimainkan pakai tema offline, tapi fitur AI butuh API key.',
    keySettings: 'Isi di Pengaturan',
    keyGuide: 'Lihat panduan',
    start: 'Mulai',
    soon: 'Segera hadir',
    gamesTitle: 'Mau berlayar ke mana hari ini?',
    gamesLead: 'Pilih satu permainan, lalu ajak kelasmu mulai bicara.',
    filters: { all: 'Semua', shared: 'Satu layar', phones: 'Pakai HP masing-masing' },
    joinTitle: 'Punya kode permainan?',
    joinButton: 'Gabung',
    joinLabel: 'Kode 4 angka',
    joinWhich: 'Kode ini ada di dua game. Pilih gamemu:',
    games: {
      dermaga: 'Pemanasan berpasangan. Aplikasi memberi pertanyaan pemantik dan timer, lalu pemain ganti pasangan tiap ronde.',
      islandHopping: 'Berlayar dari pulau ke pulau sambil membangun cerita bersama. Tiap pemain menambah satu kalimat dari kata yang muncul.',
      changeCourse: 'Main peran dalam situasi lucu. Begitu bel berbunyi, pemain mengganti ucapan terakhirnya, lalu cerita lanjut.',
      werewolf: 'Cari werewolf yang menyamar jadi warga. Tiap pemain mendapat peran rahasia di HP, lalu berdiskusi dan menuduh.',
      describeIt: 'Jelaskan sebuah benda tanpa menyebut namanya.',
      wouldYouRather: 'Pilih satu dari dua pilihan, lalu ceritakan alasanmu.',
      hotSeat: 'Satu pemain jadi pakar dadakan di acara talk show. Pembawa acara dan penonton bergantian bertanya.',
      truthDare: 'Pilih jujur atau tantangan, lalu bicara di depan kelas. Bisa juga untuk yang kalah di game lain.',
      stowaway: 'Semua awak punya kata rahasia yang sama, kecuali penyusupnya. Beri petunjuk, diskusi, lalu voting lewat HP.',
    },
  },

  notFound: {
    title: 'Pulau ini belum ada di peta',
    lead: 'Halaman yang kamu cari tidak ditemukan.',
    back: 'Kembali ke menu',
  },

  timer: {
    done: 'Waktu habis!',
    pause: 'Jeda',
    resume: 'Lanjut',
    reset: 'Ulang timer',
  },

  settings: {
    title: 'Pengaturan',
    lead: (
      <>
        API key di sini dipakai oleh <strong>semua game</strong>. Key hanya disimpan di browser ini dan dikirim
        langsung ke Google, Groq, Pixabay, atau Pexels. Belum punya key? <Link to="/panduan">Ikuti panduannya</Link>.
      </>
    ),
    langTitle: 'Bahasa tampilan',
    langDesc: 'Bahasa untuk menu dan tombol. Bahasa yang dilatih dipilih di setiap game.',
    required: 'wajib',
    optional: 'opsional',
    pastePlaceholder: 'Tempel API key di sini',
    show: 'Lihat',
    hide: 'Sembunyikan',
    testing: 'Mengecek…',
    aiConnected: (name: string, model: string) => `${name} tersambung! (model: ${model})`,
    imgConnected: (n: number) => `Tersambung (${n} gambar ditemukan)`,
    confirmReset: 'Hapus semua API key dari browser ini?',
    aiMain: 'AI utama (Google Gemini)',
    aiMainDesc: 'Isi minimal satu AI. Kalau dua-duanya diisi, Groq otomatis dipakai saat Gemini sibuk.',
    geminiHint: 'Untuk membuat saran tema, daftar kata, terjemahan, dan hint.',
    model: 'Model',
    geminiModelHint: (model: string) => (
      <>
        Biarkan <code>{model}</code> kecuali kamu tahu nama model lain yang ingin dipakai.
      </>
    ),
    testConnection: 'Tes koneksi',
    aiBackup: 'AI cadangan (Groq)',
    aiBackupDesc: 'Sangat cepat dan gratis. Dipakai otomatis kalau Gemini sedang sibuk, atau sebagai AI utama kalau Gemini kosong.',
    groqHint: 'Disarankan supaya permainan tidak terhenti saat server Gemini penuh.',
    groqModelHint: (model: string) => (
      <>
        Biarkan <code>{model}</code>. Kalau model itu tidak tersedia, aplikasi mencoba model lain.
      </>
    ),
    images: 'Gambar',
    imagesDesc: 'Isi minimal salah satu. Pixabay dicari lebih dulu, Pexels jadi cadangan. Tanpa key gambar, game tetap jalan dengan kartu kata saja.',
    pixabayHint: 'Sumber utama: foto dan ilustrasi (cocok untuk tema fantasi).',
    pexelsHint: 'Cadangan: foto berkualitas tinggi.',
    testProvider: (name: string) => `Tes ${name}`,
    save: 'Simpan',
    saved: 'Tersimpan!',
    clearAll: 'Hapus semua key',
  },

  errors: {
    aiTimeout: (name: string) => `${name} terlalu lama menjawab.`,
    aiOffline: (name: string) => `Tidak bisa terhubung ke ${name}. Periksa koneksi internet.`,
    aiEmpty: (name: string) => `${name} tidak mengembalikan jawaban.`,
    aiUnreadable: (name: string) => `Jawaban ${name} tidak bisa dibaca.`,
    aiInvalidKey: (name: string) => `API key ${name} tidak valid. Periksa lagi di halaman Pengaturan.`,
    aiQuota: (name: string) => `Kuota gratis ${name} sedang habis atau terlalu banyak permintaan. Tunggu sebentar lalu coba lagi.`,
    aiModelMissing: (name: string) => `Model ${name} tidak ditemukan. Kosongkan kolom "Model" di Pengaturan agar memakai model bawaan.`,
    aiForbidden: (name: string) => `Akses ke ${name} ditolak. Pastikan API key-nya aktif.`,
    aiBusy: (name: string) => `Server ${name} sedang sibuk. Coba lagi sebentar lagi.`,
    aiFailedStatus: (name: string, status: number) => `Permintaan ke ${name} gagal (${status}).`,
    aiNoKey: 'API key AI belum diisi. Buka halaman Pengaturan dulu.',
    aiFailed: 'Permintaan ke AI gagal.',
    testMismatch: 'Jawaban tes tidak sesuai.',
    testFailed: 'Tes koneksi gagal.',
    imgInvalidKey: (name: string) => `API key ${name} tidak valid.`,
    imgQuota: (name: string) => `Kuota ${name} sedang habis. Tunggu sebentar.`,
    imgFailed: (name: string, status: number) => `${name} gagal (${status}).`,
    noWords: 'AI tidak menghasilkan kata. Coba lagi atau pakai tema offline.',
    noMoreWords: 'AI tidak menghasilkan kata tambahan. Coba lagi.',
    noScenes: 'AI tidak menghasilkan situasi yang bisa dimainkan. Coba lagi.',
  },

  /** Nama kelas kata, untuk label di kartu kata. */
  pos: {
    noun: 'kata benda',
    verb: 'kata kerja',
    adjective: 'kata sifat',
    adverb: 'kata keterangan',
    pronoun: 'kata ganti',
    preposition: 'kata depan',
    conjunction: 'kata hubung',
    interjection: 'kata seru',
  } as Record<string, string>,

  island: {
    name: 'Island Hopping',
    loading: ['Menyiapkan peta pelayaran…', 'Memilih pulau-pulau kata…', 'Menulis hint dan terjemahan…', 'Hampir berlayar!'],

    setup: {
      step: (n: number) => `Langkah ${n} dari 2`,
      lead: 'Siapkan pelayaranmu dulu, ya!',
      target: 'Bahasa yang dilatih',
      targetDesc: 'Kata, cerita, dan hint muncul dalam bahasa ini. Terjemahannya memakai bahasa satunya.',
      targets: {
        en: { label: 'English', desc: 'Untuk penutur Indonesia yang belajar bahasa Inggris' },
        id: { label: 'Bahasa Indonesia', desc: 'Untuk penutur Inggris yang belajar bahasa Indonesia (BIPA)' },
      },
      players: 'Jumlah pemain',
      minus: 'Kurangi',
      plus: 'Tambah',
      rounds: 'Putaran',
      roundsDesc: 'Berapa kali setiap pemain mendapat giliran.',
      roundChip: (r: number) => `${r}× putaran`,
      maxWords: (max: number) => `Maksimal ${max} kata per permainan`,
      words: (n: number) => `${n} kata`,
      planDetail: (players: number, rounds: number) => (
        <>
          {players} pemain × {rounds} putaran · tiap pemain dapat <strong>{rounds} giliran</strong>
        </>
      ),
      raised: (min: number) => `Putaran dinaikkan otomatis supaya cerita punya minimal ${min} kata.`,
      lowered: (max: number) => `Putaran dibatasi supaya tidak lebih dari ${max} kata per permainan.`,
      level: 'Level peserta',
      levels: {
        beginner: 'Kosakata sehari-hari, kalimat pendek',
        intermediate: 'Kosakata lebih luas, kalimat majemuk',
        advanced: 'Kosakata kaya, ungkapan lebih kompleks',
      },
      timer: 'Timer per giliran',
      timerOn: 'Pakai timer',
      timerOff: 'Tanpa timer',
      duration: 'Durasi',
      minutesUnit: 'menit',
      seconds: (n: number) => `${n} detik`,
      minutes: (n: number) => `${n} menit`,
      next: 'Lanjut pilih tema',
    },

    theme: {
      title: 'Pilih tema cerita',
      lead: 'Ketik tema sendiri, klik dadu untuk tema acak, atau pilih salah satu inspirasi.',
      retry: 'Kamu bisa coba lagi, atau main pakai tema siap pakai di bawah (tanpa AI).',
      placeholder: { en: 'Contoh: Medieval kingdom and a dragon', id: 'Contoh: Kerajaan kuno dan seekor naga' },
      dice: 'Tema acak',
      needAi: (
        <>
          Tema bebas butuh AI. <Link to="/pengaturan">Isi API key</Link> dulu, atau pilih tema siap pakai di bawah.
        </>
      ),
      ideas: 'Inspirasi dari AI',
      moreIdeas: 'Saran lain',
      offline: 'Tema siap pakai (tanpa AI)',
      offlineDesc: (n: number) => `Bisa langsung dimainkan walau tanpa AI. Isinya ${n} kata per tema.`,
      offlineShort: (total: number, players: number, rounds: number, n: number) => (
        <>
          Permainanmu butuh <strong>{total} kata</strong> ({players} pemain × {rounds} putaran), tapi tema offline
          hanya punya {n} kata. Sebagian pemain tidak akan kebagian giliran yang sama. Pakai tema AI supaya pas.
        </>
      ),
      back: 'Kembali',
      start: 'Mulai berlayar',
    },

    intro: {
      pill: 'Cerita Pembuka',
      desc: 'Moderator membacakan pembuka ini dulu. Semua kalimat pemain melanjutkan cerita ini.',
      changeTheme: 'Ganti tema',
      startFirst: 'Mulai giliran Pemain 1',
    },

    context: {
      hero: 'Tokoh',
      place: 'Tempat',
      goal: 'Tujuan',
      showTranslation: 'Lihat terjemahan',
      hideTranslation: 'Sembunyikan terjemahan',
    },

    play: {
      progress: (island: number, islands: number, word: number, words: number) => `Pulau ${island}/${islands} · Kata ${word}/${words}`,
      turn: (player: number) => (
        <>
          Giliran <strong>Pemain {player}</strong>
        </>
      ),
      lastWord: 'Kata terakhir!',
      lastWordMore: 'Tutup ceritanya dengan akhir yang seru, atau tambah 1 putaran lagi.',
      lastWordEnd: 'Tutup ceritanya dengan akhir yang seru!',
      searchingImage: 'Mencari gambar…',
      imageNotFound: 'Gambar tidak ditemukan',
      specialWord: 'kata spesial · tanpa gambar',
      hint: 'Hint',
      searching: 'Mencari…',
      changeImage: 'Ganti gambar',
      showImage: 'Tampilkan gambar',
      opening: 'Pembuka',
      hideMeaning: 'Sembunyikan arti',
      showMeaning: 'Tampilkan arti',
      finish: 'Selesai',
      next: 'Selanjutnya',
      makingWords: 'Membuat kata…',
      addRound: 'Tambah 1 putaran',
      recap: 'Lihat rekap',
      hintFor: 'Hint:',
      example: 'Contoh kalimat',
      startWith: 'Coba mulai dengan…',
      tip: 'Tips: sambungkan dengan kalimat pemain sebelumnya supaya ceritanya nyambung!',
    },

    recap: {
      title: 'Pelayaran selesai!',
      summary: (n: number, concrete: number, special: number) => `${n} kata · ${concrete} benda, ${special} kata spesial`,
      retell: 'Ayo coba ceritakan ulang seluruh cerita dari awal pakai kata-kata ini!',
      opening: 'Pembuka',
      player: (n: number) => `Pemain ${n}`,
      menu: 'Menu',
      newTheme: 'Tema baru',
      replay: 'Main lagi (tema sama)',
    },
  },

  changeCourse: {
    name: 'Ganti Haluan',
    loading: ['Menyiapkan panggung…', 'Mencari masalah yang aneh…', 'Membagi peran…', 'Sebentar lagi mulai!'],
    setup: {
      lead: 'Main peran singkat dalam situasi lucu. Begitu bel berbunyi, ucapan terakhir harus diganti!',
      howTo: [
        'Aplikasi memberi tempat, masalah, dan peran.',
        'Pemain berdialog sesuai perannya.',
        'Bel berbunyi: pemain mengganti ucapan terakhirnya, lalu cerita lanjut.',
      ],
      retry: 'Coba lagi, atau pilih situasi siap pakai di bawah.',
      players: 'Jumlah pemain di panggung',
      playersDesc: 'Yang tampil bersamaan, bukan jumlah seluruh kelas. Jumlah tokoh mengikuti angka ini.',
      bellRule: {
        beginner: 'Saat bel berbunyi, pemain mengganti satu kata.',
        intermediate: 'Saat bel berbunyi, pemain mengganti satu kalimat.',
        advanced: 'Saat bel berbunyi, pemain mengganti kalimat atau emosinya.',
      },
      timer: 'Timer per adegan',
      theme: 'Situasi dari AI',
      themeDesc: 'Ketik tema yang kamu mau, atau kosongkan untuk situasi kejutan.',
      placeholder: { en: 'Contoh: At the airport', id: 'Contoh: Di bandara' },
      needAi: (
        <>
          Situasi baru sesuai tema butuh AI. <Link to="/pengaturan">Isi API key</Link> dulu, atau pakai situasi siap
          pakai di bawah.
        </>
      ),
      offline: 'Situasi siap pakai (tanpa AI)',
      offlineDesc: 'Klik salah satu untuk langsung mulai.',
      start: 'Buat situasi',
      startOffline: 'Mulai dengan situasi acak',
    },
    scene: {
      pill: 'Situasi',
      lead: 'Bacakan situasinya, lalu bagi peran. Pemain A bicara pertama.',
      opening: 'Pemain A memulai dengan…',
      vocab: 'Kosakata yang membantu',
      back: 'Pengaturan game',
      another: 'Situasi lain',
      play: 'Mulai adegan',
    },
    play: {
      bell: 'BEL!',
      bellKey: 'Klik atau tekan Spasi',
      wrapUp: 'Cari penutup!',
      help: 'Bantuan',
      helpTitle: 'Bisa lanjut dengan…',
      helpIdeas: 'Pakai langsung, atau ubah sesukamu',
      moreIdeas: 'Ide lain',
      finish: 'Selesai',
      newScene: 'Situasi baru',
    },
  },

  werewolf,

  dermaga,

  hotSeat,
  truthDare,
  stowaway,

  guide: {
    title: 'Panduan Moderator',
    body: (
      <>
        <p className="lead">
          Aplikasi ini memakai beberapa layanan gratis. Kamu cukup membuat API key sekali, lalu menempelkannya di{' '}
          <Link to="/pengaturan">Pengaturan</Link>. Semua langkah di bawah gratis dan tidak perlu kartu kredit.
        </p>

        <section className="card guide">
          <h2>
            <span className="step-num">1</span> Gemini API key <em className="req">utama</em>
          </h2>
          <p className="muted">Untuk AI: saran tema, daftar kata, terjemahan, dan hint.</p>
          <ol>
            <li>
              Buka <Ext href="https://aistudio.google.com/apikey">Google AI Studio</Ext> dan masuk dengan akun Google.
            </li>
            <li>Kalau diminta, setujui persyaratan layanan Google AI Studio.</li>
            <li>
              Klik tombol <strong>Create API key</strong>. Pilih project yang ada, atau biarkan Google membuatkan
              project baru.
            </li>
            <li>
              Salin key yang muncul (biasanya diawali <code>AIza…</code>).
            </li>
            <li>
              Tempel di kolom <strong>Gemini API key</strong> pada halaman Pengaturan, lalu klik{' '}
              <strong>Tes koneksi</strong>.
            </li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> Tier gratis punya batas jumlah permintaan per menit dan per hari. Satu permainan Island
            Hopping hanya butuh 1–2 permintaan, jadi aman untuk dipakai di kelas.
          </p>
        </section>

        <section className="card guide">
          <h2>
            <span className="step-num">2</span> Groq API key <em className="opt">sangat disarankan</em>
          </h2>
          <p className="muted">
            AI cadangan yang sangat cepat. Dipakai otomatis kalau server Gemini sedang penuh, jadi permainan di kelas
            tidak terhenti.
          </p>
          <ol>
            <li>
              Buka <Ext href="https://console.groq.com/keys">Groq Console</Ext> dan masuk (bisa pakai akun Google atau
              GitHub).
            </li>
            <li>
              Klik <strong>Create API Key</strong>, beri nama bebas (misalnya "voya"), lalu klik <strong>Submit</strong>.
            </li>
            <li>
              Salin key yang muncul (diawali <code>gsk_…</code>). Key hanya ditampilkan sekali, jadi langsung salin.
            </li>
            <li>
              Tempel di kolom <strong>Groq API key</strong> pada Pengaturan, lalu klik <strong>Tes koneksi</strong>.
            </li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> Groq tidak sama dengan Grok (xAI). Yang dipakai di sini adalah Groq dari groq.com.
          </p>
        </section>

        <section className="card guide">
          <h2>
            <span className="step-num">3</span> Pixabay API key <em className="opt">disarankan</em>
          </h2>
          <p className="muted">Sumber gambar utama (foto + ilustrasi).</p>
          <ol>
            <li>
              Daftar akun gratis di <Ext href="https://pixabay.com/accounts/register/">Pixabay</Ext>, lalu konfirmasi
              email.
            </li>
            <li>
              Dalam keadaan sudah login, buka <Ext href="https://pixabay.com/api/docs/">halaman dokumentasi API</Ext>.
            </li>
            <li>
              Gulir ke bagian <strong>Parameters</strong>. API key kamu tertulis di baris <code>key</code> (sorotan
              hijau).
            </li>
            <li>Salin dan tempel di kolom Pixabay pada Pengaturan.</li>
          </ol>
        </section>

        <section className="card guide">
          <h2>
            <span className="step-num">4</span> Pexels API key <em className="opt">opsional</em>
          </h2>
          <p className="muted">Cadangan kalau Pixabay tidak menemukan gambar yang cocok.</p>
          <ol>
            <li>
              Daftar akun gratis di <Ext href="https://www.pexels.com/join/">Pexels</Ext>.
            </li>
            <li>
              Buka <Ext href="https://www.pexels.com/api/">Pexels API</Ext>, klik <strong>Get Started</strong> /{' '}
              <strong>Your API Key</strong>.
            </li>
            <li>Isi formulir singkat (nama aplikasi & tujuan, misalnya "VOYA speaking game"), lalu kirim.</li>
            <li>Salin API key yang muncul dan tempel di kolom Pexels pada Pengaturan.</li>
          </ol>
        </section>

        <section className="card guide">
          <h2>
            <Icon name="lock" /> Keamanan key
          </h2>
          <ul>
            <li>Key disimpan hanya di browser yang kamu pakai sekarang, tidak di server aplikasi.</li>
            <li>Jangan bagikan key ke orang lain atau memasangnya di komputer umum.</li>
            <li>
              Kalau memakai komputer sekolah/umum, klik <strong>Hapus semua key</strong> di Pengaturan setelah selesai.
            </li>
            <li>Kalau key bocor, hapus key itu di situs penyedianya dan buat key baru.</li>
          </ul>
        </section>

        <section className="card guide">
          <h2>
            <Icon name="link" /> Cara main Island Hopping
          </h2>
          <ol>
            <li>
              Pilih <strong>bahasa yang dilatih</strong>: English (untuk penutur Indonesia) atau Bahasa Indonesia (untuk
              penutur Inggris/BIPA).
            </li>
            <li>Atur jumlah pemain, level, dan timer (opsional).</li>
            <li>
              Pilih tema: ketik sendiri, klik <Icon name="dice" /> untuk tema acak, atau pilih salah satu saran AI.
            </li>
            <li>
              Klik Mulai. Bacakan dulu <strong>Cerita Pembuka</strong> (tokoh, tempat, dan masalahnya) supaya semua
              pemain punya konteks yang sama.
            </li>
            <li>Setiap giliran muncul satu kata (dengan gambar kalau berupa benda). Tiap putaran adalah satu pulau.</li>
            <li>Pemain yang mendapat giliran membuat kalimat yang memakai kata itu dan melanjutkan cerita sebelumnya.</li>
            <li>
              Butuh ide? Klik <Icon name="bulb" /> Hint. Gambar kurang pas? Klik <Icon name="refresh" /> Ganti gambar.
            </li>
            <li>
              Klik <Icon name="arrowRight" /> Selanjutnya untuk pemain berikutnya. Shortcut keyboard: <kbd>→</kbd> atau{' '}
              <kbd>Spasi</kbd> = selanjutnya, <kbd>H</kbd> = hint, <kbd>P</kbd> = baca lagi pembuka.
            </li>
            <li>
              Klik <Icon name="flag" /> Selesai kapan saja untuk melihat rekap kata.
            </li>
          </ol>
        </section>

        <section className="card guide">
          <h2>
            <Icon name="bell" /> Cara main Ganti Haluan
          </h2>
          <ol>
            <li>
              Atur bahasa, level, timer, dan <strong>jumlah pemain di panggung</strong> (2–6). Ganti pasangan atau
              tanding antartim bebas kamu atur sendiri.
            </li>
            <li>Ketik tema untuk situasi dari AI, atau klik salah satu situasi siap pakai.</li>
            <li>Bacakan situasinya, bagi peran, lalu klik Mulai adegan. Pemain A bicara pertama.</li>
            <li>
              Tekan <Icon name="bell" /> bel (atau <kbd>Spasi</kbd>) setelah ucapan yang menarik. Pemain mengganti
              ucapan itu, lalu cerita lanjut. Boleh beberapa kali berturut-turut.
            </li>
            <li>
              Pemain buntu? Klik <Icon name="bulb" /> Bantuan (atau <kbd>H</kbd>).
            </li>
            <li>Bel bukan untuk mengoreksi grammar. Catat kesalahannya dan bahas setelah adegan selesai.</li>
          </ol>
        </section>

        <section className="card guide">
          <h2>
            <Icon name="users" /> Cara main Dermaga
          </h2>
          <p className="muted">Pemanasan di awal sesi. Pasangan diatur moderator di kelas.</p>
          <ol>
            <li>Atur bahasa, level, jumlah ronde, dan durasi. Ketik topik kalau memakai AI.</li>
            <li>
              Bacakan pertanyaannya, lalu klik <strong>Mulai ngobrol</strong>. Pasangan bergantian bertanya dan menjawab.
            </li>
            <li>
              Obrolan macet? Pakai saran di bawah pertanyaan, termasuk <strong>Kata bantu</strong>. Pertanyaannya kurang cocok? Klik{' '}
              <strong>Lewati</strong>.
            </li>
            <li>Saat bel berbunyi, semua ganti pasangan, lalu klik Ronde berikutnya.</li>
            <li>
              Kalau <strong>cerita ulang</strong> dipakai, tunjuk satu pemain untuk menceritakan jawaban pasangannya,
              lalu pasangannya memastikan.
            </li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> Pertanyaan yang sudah keluar tidak dimunculkan lagi di sesi berikutnya. Mau memakai
            pertanyaan yang sama lagi? Klik <strong>Reset ingatan</strong> di pengaturan Dermaga.
          </p>
        </section>

        <section className="card guide">
          <h2>
            <Icon name="mic" /> Cara main Hot Seat
          </h2>
          <p className="muted">Talk show dadakan. Siapa jadi pakar dan pembawa acara diatur moderator.</p>
          <ol>
            <li>Atur bahasa, level, dan durasi per giliran. Ketik bidang sendiri kalau mau.</li>
            <li>
              Pembawa acara membacakan naskah pembuka, lalu klik <strong>Mulai acara</strong>. Dia mengajukan 1–2
              pertanyaan dari contoh atau buatan sendiri.
            </li>
            <li>
              Klik <strong>Lempar ke penonton</strong>. Penonton bergantian bertanya sampai bel berbunyi.
            </li>
            <li>
              Pakar menjawab dengan yakin, walaupun karangan. <strong>Hasil penelitian</strong> di kartu bisa jadi
              pegangan.
            </li>
            <li>Saat bel berbunyi, ganti pakar dan pembawa acara, lalu klik Pakar berikutnya.</li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> Seperti Dermaga, kartu yang sudah keluar tidak dimunculkan lagi. Klik{' '}
            <strong>Reset ingatan</strong> di pengaturan Hot Seat untuk memakainya lagi.
          </p>
        </section>

        <section className="card guide">
          <h2>
            <Icon name="bolt" /> Cara main Truth or Dare
          </h2>
          <p className="muted">Satu orang, satu kartu, satu menit bicara. Siapa yang maju ditentukan moderator.</p>
          <ol>
            <li>Atur bahasa, level, dan waktu bicara. Ketik topik sendiri kalau mau.</li>
            <li>
              Yang maju memilih <strong>Truth</strong> (bercerita jujur) atau <strong>Dare</strong> (tantangan bicara,
              misalnya menjual pulpen atau jadi komentator).
            </li>
            <li>
              Beri waktu sebentar untuk membaca pembuka kalimat dan kata bantu, lalu klik <strong>Mulai</strong>.
            </li>
            <li>Saat bel berbunyi, beri tepuk tangan, lalu klik Giliran berikutnya.</li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> Untuk yang kalah di game lain, buka Truth or Dare di HP atau laptop kedua supaya
            permainan utama tidak tertutup. Kalau mau merekam, minta izin orangnya dulu.
          </p>
        </section>

        <section className="card guide">
          <h2>🕵️ Cara main Penumpang Gelap</h2>
          <p className="muted">4–12 pemain, masing-masing memakai HP. Moderator memandu dan tidak ikut bermain.</p>
          <ol>
            <li>
              Moderator membuat ruang dan membagikan <strong>kode 4 angka</strong>. Pemain bergabung dari HP.
            </li>
            <li>
              Klik <strong>Bagikan kata</strong>. Semua awak mendapat kata yang sama, penyusup mendapat kata yang mirip.
              Tidak ada yang tahu siapa penyusupnya, termasuk dia sendiri.
            </li>
            <li>
              Tiap pemain memberi satu kalimat petunjuk, tanpa menyebut katanya atau mengulang petunjuk orang lain.
            </li>
            <li>Diskusikan petunjuk siapa yang terasa berbeda, lalu semua memilih satu orang di HP.</li>
            <li>
              Suara terbanyak keluar dan jadi <strong>saksi</strong>: boleh mengajukan satu pertanyaan tiap diskusi,
              tapi tidak ikut voting. Kalau seri, voting diulang sekali.
            </li>
            <li>
              Kalau semua penyusup tertangkap, yang terakhir boleh menebak kata awak. Tebakan benar berarti penyusup
              menang. Penyusup juga menang kalau jumlahnya sama dengan awak.
            </li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> Layar moderator aman ditampilkan di proyektor. Ada yang pulang di tengah permainan? Klik
            tanda silang di samping namanya.
          </p>
        </section>

        <section className="card guide">
          <h2>🐺 Cara main Werewolf</h2>
          <p className="muted">Setiap pemain memakai HP sendiri. Host memandu dari layarnya dan tidak ikut bermain.</p>
          <ol>
            <li>
              Host memilih <strong>Buat ruang</strong>, mengatur permainan dan suasana cerita (Kocak atau Misteri), lalu
              membagikan <strong>kode 4 angka</strong>.
            </li>
            <li>Pemain membuka VOYA di HP, lalu memasukkan kode dan nama. Yang tidak punya HP bisa ditambahkan host.</li>
            <li>
              Buka <strong>Layar kelas</strong> untuk proyektor. Layar host sendiri rahasia, jadi jangan dicerminkan ke
              proyektor.
            </li>
            <li>
              Klik <strong>Bagikan peran</strong>. Pemain menahan tombol di HP untuk melihat role-nya.
            </li>
            <li>
              <strong>Malam:</strong> semua tutup mata. Host membacakan panggilan tiap role, pemain menjawab dengan
              menunjuk, lalu host menandai siapa yang jadi arwah.
            </li>
            <li>
              <strong>Pagi:</strong> cerita dibacakan. Pemain yang jadi <strong>arwah</strong> membacakan
              cerita berikutnya dari HP-nya sendiri.
            </li>
            <li>
              <strong>Siang:</strong> semua berdiskusi, lalu voting angkat tangan. Host menandai siapa yang keluar.
            </li>
            <li>Ulangi sampai ada yang menang. Aplikasi memberi tahu host, lalu host mengumumkannya.</li>
          </ol>
          <p className="tip">
            <Icon name="bulb" /> Ceritanya kurang jelas terdengar? Pemain bisa menekan <strong>Lihat teksnya</strong> di HP
            masing-masing. Salah menandai? Klik <strong>Batalkan</strong>. Untuk kelas di atas 15 orang, dua
            kelompok dengan dua host biasanya lebih seru karena giliran bicara lebih banyak.
          </p>
          <h3>Semua role</h3>
          <RoleList />
        </section>
      </>
    ),
  },
}

export default id
