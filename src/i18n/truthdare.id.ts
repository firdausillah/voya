/** Teks Truth or Dare (Bahasa Indonesia). Sumber kunci untuk truthdare.en.ts. */
const truthDareId = {
  name: 'Truth or Dare',
  lead: 'Pilih jujur atau tantangan, lalu bicara di depan kelas. Cocok dimainkan sendiri atau untuk yang kalah di game lain.',
  howTo: [
    'Moderator menentukan siapa yang maju.',
    'Yang maju memilih Truth atau Dare, lalu kartunya terbuka.',
    'Klik Mulai dan bicara sampai bel berbunyi. Semua tantangan diselesaikan dengan bicara.',
  ],
  loading: ['Mengocok kartu…', 'Mencari pertanyaan seru…', 'Menulis tantangan…', 'Hampir siap!'],
  noCards: 'AI tidak menghasilkan kartu. Coba lagi atau pakai kartu siap pakai.',

  setup: {
    duration: 'Waktu bicara',
    durationDesc: 'Waktu untuk satu kartu. Bisa ditambah saat bermain.',
    seconds: (n: number) => `${n} detik`,
    topic: 'Topik sendiri',
    topicDesc: 'Ketik topik kalau mau, misalnya sesuai materi kelas. Kosongkan supaya AI memilih tema sehari-hari.',
    topicNoAi: 'Topik sendiri butuh API key. Tanpa API key, Truth or Dare memakai kartu siap pakai.',
    placeholder: { en: 'Contoh: Working from home', id: 'Contoh: Kerja dari rumah' },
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

  pick: {
    progress: (n: number) => `Giliran ${n}`,
    title: 'Pilih yang mana?',
    truth: 'Ceritakan dengan jujur',
    dare: 'Terima tantangan bicara',
    setup: 'Pengaturan',
    finish: 'Selesai',
  },

  card: {
    starters: 'Awali dengan',
    words: 'Kata bantu',
    begin: 'Mulai',
    pause: 'Jeda',
    resume: 'Lanjut',
    addTime: '+30 detik',
    skip: 'Ganti kartu',
    timeUp: 'Waktu habis!',
    applause: 'Tepuk tangan!',
    next: 'Giliran berikutnya',
    wrapped: 'Semua kartu siap pakai jenis ini sudah pernah keluar, jadi dimulai lagi dari awal.',
    aiEmpty: 'Kartu AI jenis ini sudah habis, jadi ini kartu siap pakai.',
  },
}

export default truthDareId
