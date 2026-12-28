/** Teks Dermaga (Bahasa Indonesia). Sumber kunci untuk dermaga.en.ts. */
const dermagaId = {
  name: 'Dermaga',
  lead: 'Pemanasan sebelum berlayar: ngobrol berpasangan dengan pertanyaan pemantik, lalu ganti pasangan tiap ronde.',
  howTo: [
    'Kelas duduk berpasangan.',
    'Bacakan pertanyaannya, lalu klik Mulai ngobrol.',
    'Saat bel berbunyi, ganti pasangan untuk ronde berikutnya.',
  ],
  loading: ['Menyiapkan dermaga…', 'Mencari pertanyaan yang seru…', 'Menulis pertanyaan lanjutan…', 'Hampir siap!'],
  noQuestions: 'AI tidak menghasilkan pertanyaan. Coba lagi atau pakai pertanyaan siap pakai.',

  setup: {
    rounds: 'Jumlah ronde',
    roundsDesc: 'Satu ronde = satu pertanyaan dan satu pasangan.',
    duration: 'Durasi per ronde',
    minutes: (n: number) => `${n} menit`,
    topic: 'Topik dari AI',
    topicDesc: 'Ketik topik kalau mau, atau kosongkan untuk topik sehari-hari.',
    placeholder: { en: 'Contoh: Food and cooking', id: 'Contoh: Makanan dan memasak' },
    needAi: 'Topik dari AI butuh API key. Tanpa API key, Dermaga memakai pertanyaan siap pakai.',
    retell: 'Cerita ulang di akhir',
    retellOn: 'Pakai cerita ulang',
    retellOff: 'Tanpa cerita ulang',
    retellDesc: 'Pemain menceritakan jawaban pasangannya, lalu pasangannya memastikan benar atau ada yang kurang.',
    memory: 'Ingatan pertanyaan',
    memoryCount: (n: number) => `${n} pertanyaan sudah pernah keluar di browser ini, jadi tidak dimunculkan dulu.`,
    memoryEmpty: 'Belum ada pertanyaan yang tercatat.',
    memoryReset: 'Reset ingatan',
    memoryConfirm: 'Hapus ingatan pertanyaan? Semua pertanyaan bisa muncul lagi.',
    memoryDone: 'Ingatan sudah direset.',
    retry: 'Coba lagi, atau pakai pertanyaan siap pakai.',
    startAi: 'Buat pertanyaan',
    startBank: 'Pakai pertanyaan siap pakai',
    start: 'Mulai',
  },

  kinds: {
    me: 'Tentang diri',
    habit: 'Kebiasaan',
    story: 'Pengalaman',
    choice: 'Pilih satu',
    imagine: 'Bayangkan',
    opinion: 'Pendapat',
  },

  round: {
    progress: (n: number, total: number) => `Ronde ${n} dari ${total}`,
    helpTitle: 'Butuh bantuan?',
    helpDesc: 'Pakai saran ini kapan pun kamu perlu. Tidak harus dipakai semua.',
    followUps: 'Pertanyaan untuk pasangan',
    starter: 'Awali jawabanmu',
    words: 'Kata bantu',
    begin: 'Mulai ngobrol',
    pause: 'Jeda',
    resume: 'Lanjut',
    addMinute: '+1 menit',
    skip: 'Lewati',
    timeUp: 'Waktu habis!',
    switchPartner: 'Ganti pasangan',
    next: 'Ronde berikutnya',
    toRetell: 'Lanjut cerita ulang',
    finish: 'Selesai',
    wrapped: 'Semua pertanyaan siap pakai sudah pernah keluar, jadi dimulai lagi dari awal.',
  },

  retell: {
    title: 'Cerita ulang',
    lead: 'Tunjuk satu pemain. Dia menceritakan jawaban pasangannya di ronde ini, lalu pasangannya memastikan benar atau ada yang kurang.',
    roundOf: (n: number) => `Ronde ${n}`,
    starters: 'Coba mulai dengan',
    another: 'Pertanyaan lain',
    finish: 'Selesai',
  },

  done: {
    title: 'Pemanasan selesai!',
    lead: 'Kelasmu sudah siap berlayar.',
    again: 'Sesi baru',
    menu: 'Menu',
  },
}

export default dermagaId
