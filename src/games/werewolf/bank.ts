import type { Bi } from '../change-course/types'
import type { TargetLang } from '../island-hopping/types'
import { MYSTERY } from './bankMystery'
import type { Content, Mood, RoleId, Winner } from './types'

/** Cerita siap pakai, dimainkan saat AI belum/tidak tersedia. Tiap baris: [English, Indonesia]. */
export type Pair = [en: string, id: string]

export interface StoryBank extends Record<'opening' | 'nights' | 'deaths' | 'calm' | 'votes' | 'noVote', Pair[]> {
  endings: Record<Winner, Pair>
  lines: Record<RoleId, Pair[]>
}

const OPENING: Pair[] = [
  [
    'Welcome to Coconut Village! Last night, someone ate all the chickens. And one sofa.',
    'Selamat datang di Desa Kelapa! Tadi malam, ada yang memakan semua ayam. Dan satu sofa.',
  ],
  [
    'Welcome to Coconut Village! Everyone here is nice. Well, almost everyone. Some people have very long teeth.',
    'Selamat datang di Desa Kelapa! Semua orang di sini baik. Yah, hampir semua. Ada yang giginya panjang sekali.',
  ],
  [
    'Welcome to Coconut Village! This morning, we found big footprints next to the noodle shop. The noodles are gone too.',
    'Selamat datang di Desa Kelapa! Pagi ini, kami menemukan jejak kaki besar di samping warung mi. Minya juga hilang.',
  ],
]

const NIGHTS: Pair[] = [
  [
    'The sun goes down. Brush your teeth, say good night to your goat, and close your eyes.',
    'Matahari terbenam. Sikat gigi, ucapkan selamat malam kepada kambingmu, lalu tutup mata.',
  ],
  [
    'It is night again. The village is quiet. Only one person is snoring, and it sounds like a motorbike.',
    'Malam lagi. Desa ini sunyi. Hanya satu orang yang mendengkur, dan suaranya seperti motor.',
  ],
  [
    'The moon is big and round tonight, like a giant fried egg. Close your eyes and do not think about food.',
    'Bulan malam ini besar dan bulat, seperti telur ceplok raksasa. Tutup mata dan jangan memikirkan makanan.',
  ],
  [
    'Night comes to Coconut Village. Lock your door. Lock your window. Lock your fridge!',
    'Malam tiba di Desa Kelapa. Kunci pintu. Kunci jendela. Kunci kulkas!',
  ],
  [
    'It is bedtime. A dog says "woof". A cat says "meow". Something else says "I am hungry".',
    'Waktunya tidur. Anjing berkata "guk". Kucing berkata "meong". Sesuatu yang lain berkata "aku lapar".',
  ],
]

const DEATHS: Pair[] = [
  [
    'This morning, we found only one sandal from {name}. The sandal was still warm.',
    'Pagi ini, kami hanya menemukan satu sandal milik {name}. Sandalnya masih hangat.',
  ],
  [
    '{name} heard a noise last night and said, "Hello, do you want some tea?" That was a mistake.',
    '{name} mendengar suara tadi malam dan berkata, "Halo, mau teh?" Itu sebuah kesalahan.',
  ],
  [
    'The good news for {name}: no more homework. The bad news: no more fried rice.',
    'Kabar baik untuk {name}: tidak ada PR lagi. Kabar buruknya: tidak ada nasi goreng lagi.',
  ],
  [
    'The werewolves visited {name} last night. They did not bring a gift. They did not even knock.',
    'Para werewolf mengunjungi {name} tadi malam. Mereka tidak membawa hadiah. Mengetuk pintu pun tidak.',
  ],
  [
    'Last words from {name}: "Nice doggy!" It was not a dog.',
    'Kata-kata terakhir {name}: "Anjing pintar!" Itu bukan anjing.',
  ],
  [
    '{name} went outside to take a selfie with the moon. The photo is beautiful. {name} is not in it.',
    '{name} keluar untuk selfie dengan bulan. Fotonya indah. {name} tidak ada di dalamnya.',
  ],
  [
    'We have sad news about {name}. We also have a free bedroom. Is anyone interested?',
    'Kami punya kabar sedih tentang {name}. Kami juga punya kamar kosong. Ada yang berminat?',
  ],
]

const CALM: Pair[] = [
  [
    'The werewolves only found an old sock, and they are very angry.',
    'Para werewolf hanya menemukan kaus kaki tua, dan mereka marah sekali.',
  ],
  [
    'One chicken is missing, but the chicken says it is fine.',
    'Seekor ayam hilang, tetapi ayam itu bilang dia baik-baik saja.',
  ],
  [
    'What a peaceful night! The werewolves went home hungry and ate instant noodles.',
    'Malam yang damai! Para werewolf pulang dalam keadaan lapar dan makan mi instan.',
  ],
  [
    'Good morning! Please count your fingers, just to be sure.',
    'Selamat pagi! Tolong hitung jarimu, untuk memastikan.',
  ],
]

const VOTES: Pair[] = [
  [
    'The village says goodbye to {name}. {name} takes one suitcase, three pillows, and all the snacks.',
    'Desa mengucapkan selamat tinggal kepada {name}. {name} membawa satu koper, tiga bantal, dan semua camilan.',
  ],
  [
    'Goodbye, {name}! The village bus is waiting. It has no driver and no wheels.',
    'Selamat tinggal, {name}! Bus desa sudah menunggu. Bus itu tidak punya sopir dan tidak punya roda.',
  ],
  [
    '{name} must leave the village. A small duck is crying. Nobody else is crying.',
    '{name} harus meninggalkan desa. Seekor bebek kecil menangis. Yang lain tidak.',
  ],
  [
    '{name} walks away slowly, looks back, and says, "You will miss my jokes!" We will not.',
    '{name} berjalan pergi pelan-pelan, menoleh, dan berkata, "Kalian akan rindu leluconku!" Tidak akan.',
  ],
]

const NO_VOTE: Pair[] = [
  [
    'The village talked for hours and decided only one thing: lunch.',
    'Warga berdiskusi berjam-jam dan hanya memutuskan satu hal: makan siang.',
  ],
  [
    'The village cannot decide. The werewolves are very happy and say thank you.',
    'Warga tidak bisa memutuskan. Para werewolf senang sekali dan mengucapkan terima kasih.',
  ],
]

const ENDINGS: Record<Winner, Pair> = {
  village: [
    'The werewolves are gone! The village has a big party. The chickens are invited, as guests, not as food.',
    'Para werewolf sudah habis! Desa mengadakan pesta besar. Ayam-ayam diundang, sebagai tamu, bukan makanan.',
  ],
  wolves: [
    'The werewolves win! They open a small restaurant in the village. Please do not ask about the menu.',
    'Para werewolf menang! Mereka membuka restoran kecil di desa. Tolong jangan tanya soal menunya.',
  ],
  jester: [
    'Surprise! The Jester wanted to leave all along. The Jester dances away, and the village feels very silly.',
    'Kejutan! Si Jester memang ingin dikeluarkan sejak awal. Dia pergi sambil menari, dan warga merasa konyol.',
  ],
}

const LINES: Record<RoleId, Pair[]> = {
  villager: [
    ['Why are you so quiet today?', 'Kenapa kamu diam sekali hari ini?'],
    ['I think you are hiding something.', 'Menurutku kamu menyembunyikan sesuatu.'],
    ['Where were you last night?', 'Kamu di mana tadi malam?'],
    ['I agree with you, but I am not sure.', 'Aku setuju denganmu, tapi aku belum yakin.'],
    ['I am just a villager. I only like my goat.', 'Aku cuma warga biasa. Aku hanya suka kambingku.'],
  ],
  werewolf: [
    ['I was sleeping all night. Ask my pillow!', 'Aku tidur sepanjang malam. Tanya saja bantalku!'],
    ['Why me? I am a vegetarian!', 'Kenapa aku? Aku vegetarian!'],
    ['I think we should listen to everyone first.', 'Menurutku kita harus mendengarkan semua orang dulu.'],
    ['You are very quick to blame people. Why?', 'Kamu cepat sekali menuduh orang. Kenapa?'],
    ['I am scared too. Let us work together.', 'Aku juga takut. Ayo kita bekerja sama.'],
  ],
  seer: [
    ['I have a strong feeling about this person.', 'Aku punya firasat kuat tentang orang ini.'],
    ['Trust me. I have a good reason.', 'Percayalah. Aku punya alasan yang bagus.'],
    ['Can you explain that again?', 'Bisa kamu jelaskan lagi?'],
    ['I had a strange dream last night.', 'Aku bermimpi aneh tadi malam.'],
  ],
  guardian: [
    ['Let us protect people who help the village.', 'Ayo kita lindungi orang yang membantu desa.'],
    ['I do not think this person is a werewolf.', 'Menurutku orang ini bukan werewolf.'],
    ['Wait! Let us not decide too fast.', 'Tunggu! Jangan terlalu cepat memutuskan.'],
    ['Who do you trust the most?', 'Siapa yang paling kamu percaya?'],
  ],
  hunter: [
    ['Be careful. It is a bad idea to choose me.', 'Hati-hati. Memilihku itu ide yang buruk.'],
    ['I am watching you.', 'Aku mengawasimu.'],
    ['Tell me the truth, please.', 'Tolong katakan yang sebenarnya.'],
    ['If I go, I will not go alone.', 'Kalau aku pergi, aku tidak akan pergi sendirian.'],
  ],
  witch: [
    ['Something strange happened last night.', 'Sesuatu yang aneh terjadi tadi malam.'],
    ['I know something, but I cannot say it yet.', 'Aku tahu sesuatu, tapi aku belum bisa mengatakannya.'],
    ['Does anyone want some soup? It is only soup.', 'Ada yang mau sup? Ini cuma sup.'],
    ['What do the others think?', 'Bagaimana pendapat yang lain?'],
  ],
  jester: [
    ['Why is everyone looking at me? I am not nervous!', 'Kenapa semua melihatku? Aku tidak gugup!'],
    ['I do not like the moon. I mean, I love the moon!', 'Aku tidak suka bulan. Maksudku, aku suka sekali bulan!'],
    ['Maybe it is me. Maybe not. Who knows?', 'Mungkin aku orangnya. Mungkin bukan. Siapa tahu?'],
    ['I was not outside last night. It was only my shoes.', 'Aku tidak keluar tadi malam. Itu cuma sepatuku.'],
  ],
}

const FUNNY: StoryBank = {
  opening: OPENING,
  nights: NIGHTS,
  deaths: DEATHS,
  calm: CALM,
  votes: VOTES,
  noVote: NO_VOTE,
  endings: ENDINGS,
  lines: LINES,
}

const BANKS: Record<Mood, StoryBank> = { funny: FUNNY, mystery: MYSTERY }

export function bi(pair: Pair, target: TargetLang): Bi {
  return target === 'en' ? { text: pair[0], translation: pair[1] } : { text: pair[1], translation: pair[0] }
}

function shuffle<T>(list: T[]): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export function bankContent(target: TargetLang, mood: Mood): Content {
  const bank = BANKS[mood]
  const list = (pairs: Pair[]) => shuffle(pairs).map((p) => bi(p, target))
  const map = <K extends string, V, R>(o: Record<K, V>, f: (v: V) => R) =>
    Object.fromEntries(Object.entries(o).map(([k, v]) => [k, f(v as V)])) as Record<K, R>
  return {
    opening: list(bank.opening),
    nights: list(bank.nights),
    deaths: list(bank.deaths),
    calm: list(bank.calm),
    votes: list(bank.votes),
    noVote: list(bank.noVote),
    endings: map(bank.endings, (p) => bi(p, target)),
    lines: map(bank.lines, (ps) => ps.map((p) => bi(p, target))),
  }
}

/** Kalimat yang dibacakan host untuk memanggil tiap role di malam hari, sesuai urutan. */
export const NIGHT_CALLS: { role: RoleId; say: Pair; mystery?: Pair }[] = [
  {
    role: 'guardian',
    say: [
      'Guardian, open your eyes. Who do you want to protect tonight? Point at one person. Now close your eyes.',
      'Guardian, buka matamu. Siapa yang mau kamu lindungi malam ini? Tunjuk satu orang. Sekarang tutup matamu.',
    ],
  },
  {
    role: 'werewolf',
    say: [
      'Werewolves, open your eyes. Dinner time! Choose one person together. Now close your eyes.',
      'Werewolf, buka mata kalian. Waktunya makan malam! Pilih satu orang bersama-sama. Sekarang tutup mata kalian.',
    ],
    mystery: [
      'Werewolves, open your eyes. Do not make a sound. Choose one person together. Now close your eyes.',
      'Werewolf, buka mata kalian. Jangan bersuara. Pilih satu orang bersama-sama. Sekarang tutup mata kalian.',
    ],
  },
  {
    role: 'witch',
    say: [
      'Witch, open your eyes. This person was attacked. Do you want to save them? Do you want to use your poison? Now close your eyes.',
      'Witch, buka matamu. Orang ini diserang. Mau kamu selamatkan? Mau memakai racunmu? Sekarang tutup matamu.',
    ],
  },
  {
    role: 'seer',
    say: [
      'Seer, open your eyes. Point at one person. Thumbs up means werewolf. Thumbs down means not a werewolf. Now close your eyes.',
      'Seer, buka matamu. Tunjuk satu orang. Jempol ke atas berarti werewolf. Jempol ke bawah berarti bukan. Sekarang tutup matamu.',
    ],
  },
]
