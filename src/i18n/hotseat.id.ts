/** Teks Hot Seat (Bahasa Indonesia). Sumber kunci untuk hotseat.en.ts. */
const hotSeatId = {
  name: 'Hot Seat',
  lead: 'Satu pemain jadi pakar dadakan di acara talk show. Pembawa acara bertanya, lalu penonton ikut bertanya.',
  howTo: [
    'Pilih satu pakar dan satu pembawa acara.',
    'Pembawa acara membuka acara dan mengajukan 1–2 pertanyaan, lalu melempar ke penonton.',
    'Pakar menjawab dengan yakin, walaupun jawabannya karangan. Saat bel berbunyi, ganti pakar.',
  ],
  loading: ['Menyiapkan panggung…', 'Mencari pakar paling aneh…', 'Menulis hasil penelitian…', 'Hampir tayang!'],
  noCards: 'AI tidak menghasilkan kartu pakar. Coba lagi atau pakai kartu siap pakai.',

  setup: {
    duration: 'Durasi per giliran',
    durationDesc: 'Satu timer untuk seluruh giliran, dari pembawa acara sampai tanya penonton.',
    minutes: (n: number) => `${n} menit`,
    field: 'Bidang sendiri',
    fieldDesc: 'Ketik bidang kalau mau, misalnya sesuai materi kelas. Kosongkan supaya AI memilih bidang sesuai level.',
    fieldNoAi:
      'Ketik bidang kalau mau. Tanpa API key, kartunya hanya berisi gelar dan pertanyaan umum. Kosongkan untuk memakai kartu siap pakai.',
    placeholder: { en: 'Contoh: Recycling', id: 'Contoh: Sampah plastik' },
    memory: 'Ingatan kartu',
    memoryCount: (n: number) => `${n} kartu sudah pernah keluar di browser ini, jadi tidak dimunculkan dulu.`,
    memoryEmpty: 'Belum ada kartu yang tercatat.',
    memoryReset: 'Reset ingatan',
    memoryConfirm: 'Hapus ingatan kartu? Semua kartu bisa muncul lagi.',
    memoryDone: 'Ingatan sudah direset.',
    retry: 'Coba lagi, atau pakai kartu siap pakai.',
    startAi: 'Buat kartu',
    startBank: 'Pakai kartu siap pakai',
    start: 'Mulai',
  },

  turn: {
    progress: (n: number) => `Giliran ${n}`,
    guest: 'Tamu kita hari ini',
    host: 'Pembawa acara',
    hostQuestions: 'Contoh pertanyaan (pilih 1–2)',
    audience: 'Tanya penonton',
    audienceDesc: 'Penonton bergantian bertanya. Bingung mau tanya apa? Pakai ide ini.',
    findings: 'Hasil penelitian',
    starters: 'Pakar bisa menjawab dengan',
    begin: 'Mulai acara',
    pause: 'Jeda',
    resume: 'Lanjut',
    addMinute: '+1 menit',
    toAudience: 'Lempar ke penonton',
    backToHost: 'Kembali ke pembawa acara',
    skip: 'Ganti kartu',
    timeUp: 'Waktu habis!',
    nextExpert: 'Ganti pakar',
    next: 'Pakar berikutnya',
    finish: 'Selesai',
    wrapped: 'Semua kartu siap pakai sudah pernah keluar, jadi dimulai lagi dari awal.',
  },

  done: {
    title: 'Acara selesai!',
    lead: 'Terima kasih untuk para pakar dan penonton kita.',
    again: 'Sesi baru',
    menu: 'Menu',
  },
}

export default hotSeatId
