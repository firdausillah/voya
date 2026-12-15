import type { StoryIntro, StoryWord, TargetLang, ThemeIdea } from './types'

/**
 * Bank kata cadangan: dipakai kalau API key belum diisi, AI gagal, atau kuota habis.
 * Setiap tema: 7 kata konkret + 3 kata abstrak (70/30).
 */

function c(word: string, translation: string, imageQuery: string, example: string, exampleTranslation: string, starters: string[]): StoryWord {
  return { word, translation, kind: 'concrete', partOfSpeech: 'noun', imageQuery, hint: { example, exampleTranslation, starters } }
}

function a(word: string, translation: string, partOfSpeech: string, example: string, exampleTranslation: string, starters: string[]): StoryWord {
  return { word, translation, kind: 'abstract', partOfSpeech, imageQuery: '', hint: { example, exampleTranslation, starters } }
}

export interface OfflineTheme extends ThemeIdea {
  art: string
  intro: StoryIntro
  words: StoryWord[]
}

const EN_THEMES: OfflineTheme[] = [
  {
    title: 'Medieval Kingdom and a Dragon',
    titleTranslation: 'Kerajaan Abad Pertengahan dan Naga',
    description: 'A peaceful kingdom wakes up to find a dragon flying over the castle.',
    emoji: '🐉',
    art: '/brand/theme-medieval.webp',
    intro: {
      opening:
        'Long ago, in the green Kingdom of Eldoria, there lived a girl named Lina. Every morning, she helped her father bake bread for the village. One day, the people saw black smoke behind the mountains. Nobody knew what it was…',
      openingTranslation:
        'Dahulu kala, di Kerajaan Eldoria yang hijau, hiduplah seorang gadis bernama Lina. Setiap pagi, dia membantu ayahnya membuat roti untuk desa. Suatu hari, orang-orang melihat asap hitam di balik pegunungan. Tidak ada yang tahu apa itu…',
      hero: "Lina, the baker's daughter",
      place: 'the Kingdom of Eldoria',
      goal: 'find out where the black smoke comes from',
    },
    words: [
      c('castle', 'kastil', 'medieval stone castle', 'The king lived in a huge castle on a hill.', 'Raja tinggal di kastil besar di atas bukit.', ['Inside the castle, there was…', 'Who lived in the castle?']),
      c('king', 'raja', 'medieval king crown', 'The old king was worried about his people.', 'Raja tua itu khawatir tentang rakyatnya.', ['The king said…', 'What did the king want?']),
      c('princess', 'putri', 'fairy tale princess', 'The princess looked out of the window.', 'Sang putri melihat ke luar jendela.', ['One day, the princess…', 'What did the princess see?']),
      a('suddenly', 'tiba-tiba', 'adverb', 'Suddenly, the sky turned dark.', 'Tiba-tiba, langit menjadi gelap.', ['Suddenly, …', 'What happened suddenly?']),
      c('dragon', 'naga', 'dragon fantasy illustration', 'A red dragon flew over the village.', 'Seekor naga merah terbang di atas desa.', ['The dragon was…', 'Where did the dragon go?']),
      c('knight', 'kesatria', 'knight armor', 'A young knight wanted to help the king.', 'Seorang kesatria muda ingin membantu raja.', ['The knight decided to…', 'Why was the knight there?']),
      a('brave', 'berani', 'adjective', 'She was brave enough to face the dragon.', 'Dia cukup berani untuk menghadapi naga.', ['He felt brave when…', 'Who was the bravest?']),
      c('sword', 'pedang', 'medieval sword', 'He took a shiny sword from the wall.', 'Dia mengambil pedang mengkilap dari dinding.', ['With the sword, …', 'Where did the sword come from?']),
      c('cave', 'gua', 'dark mountain cave', 'The dragon slept inside a dark cave.', 'Naga itu tidur di dalam gua yang gelap.', ['In the cave, they found…', 'What was hiding in the cave?']),
      a('peace', 'perdamaian', 'noun', 'At last, there was peace in the kingdom.', 'Akhirnya, ada perdamaian di kerajaan.', ['After that, …', 'How did the story end?']),
    ],
  },
  {
    title: 'A Day at the Beach',
    titleTranslation: 'Sehari di Pantai',
    description: 'A family goes to the beach for a fun day, but something unexpected washes ashore.',
    emoji: '🏖️',
    art: '/brand/theme-beach.webp',
    intro: {
      opening:
        'It was the first day of the school holiday. Rafi and his family drove to the sea with a big picnic basket. The sun was hot and the sky was very blue. Rafi had a feeling that today would be special…',
      openingTranslation:
        'Hari itu adalah hari pertama libur sekolah. Rafi dan keluarganya pergi ke laut dengan membawa keranjang piknik besar. Mataharinya panas dan langitnya sangat biru. Rafi punya firasat bahwa hari ini akan istimewa…',
      hero: 'Rafi and his family',
      place: 'a sunny seaside town',
      goal: 'have the best holiday ever',
    },
    words: [
      c('beach', 'pantai', 'sunny sandy beach', 'We went to the beach early in the morning.', 'Kami pergi ke pantai pagi-pagi.', ['At the beach, …', 'Who went to the beach?']),
      c('umbrella', 'payung', 'beach umbrella', 'Dad put a big umbrella in the sand.', 'Ayah memasang payung besar di pasir.', ['Under the umbrella, …', 'Why did they need an umbrella?']),
      c('sandcastle', 'istana pasir', 'sandcastle on beach', 'My sister built a tall sandcastle.', 'Adikku membuat istana pasir yang tinggi.', ['The sandcastle was…', 'Who built the sandcastle?']),
      a('excited', 'bersemangat', 'adjective', 'The children were excited to swim.', 'Anak-anak bersemangat untuk berenang.', ['Everyone was excited because…', 'Why were they excited?']),
      c('wave', 'ombak', 'ocean wave', 'A big wave knocked down the sandcastle.', 'Ombak besar merobohkan istana pasir.', ['When the wave came, …', 'What did the wave do?']),
      c('bottle', 'botol', 'glass bottle on sand', 'We found an old bottle on the sand.', 'Kami menemukan botol tua di pasir.', ['Inside the bottle, …', 'Where did the bottle come from?']),
      c('map', 'peta', 'old treasure map', 'There was a strange map inside the bottle.', 'Ada peta aneh di dalam botol itu.', ['The map showed…', 'Where did the map lead?']),
      a('curious', 'penasaran', 'adjective', 'We were curious about the secret place.', 'Kami penasaran dengan tempat rahasia itu.', ['We were so curious that…', 'What made them curious?']),
      c('boat', 'perahu', 'small wooden boat', 'We borrowed a small boat to find the island.', 'Kami meminjam perahu kecil untuk mencari pulau itu.', ['On the boat, …', 'Who drove the boat?']),
      a('remember', 'mengingat', 'verb', 'We will always remember that day.', 'Kami akan selalu mengingat hari itu.', ['I will always remember…', 'What will they remember?']),
    ],
  },
  {
    title: 'Lost in Space',
    titleTranslation: 'Tersesat di Luar Angkasa',
    description: 'A small spaceship crew loses contact with Earth and lands on an unknown planet.',
    emoji: '🚀',
    art: '/brand/theme-space.webp',
    intro: {
      opening:
        'Captain Maya and her small crew were on a mission far from Earth. Their ship, the Blue Falcon, was flying quietly through the dark. Suddenly, all the lights on the control panel turned red. Then the radio made a very strange noise…',
      openingTranslation:
        'Kapten Maya dan kru kecilnya sedang menjalankan misi jauh dari Bumi. Kapal mereka, Blue Falcon, terbang dengan tenang menembus kegelapan. Tiba-tiba, semua lampu di panel kendali berubah merah. Lalu radio mengeluarkan suara yang sangat aneh…',
      hero: 'Captain Maya and her crew',
      place: 'the spaceship Blue Falcon',
      goal: 'get home safely to Earth',
    },
    words: [
      c('rocket', 'roket', 'rocket launch', 'The rocket flew up into the sky.', 'Roket itu terbang ke langit.', ['The rocket…', 'Where was the rocket going?']),
      c('astronaut', 'astronaut', 'astronaut in space', 'The astronaut looked at Earth from the window.', 'Astronaut itu melihat Bumi dari jendela.', ['The astronaut felt…', 'What did the astronaut do?']),
      c('planet', 'planet', 'colorful planet space', 'They saw a purple planet far away.', 'Mereka melihat planet ungu di kejauhan.', ['The planet looked…', 'What was special about the planet?']),
      a('lost', 'tersesat', 'adjective', 'The crew was lost in space.', 'Para kru tersesat di luar angkasa.', ['They were lost because…', 'How did they get lost?']),
      c('robot', 'robot', 'friendly robot', 'A friendly robot helped them fix the radio.', 'Robot yang ramah membantu mereka memperbaiki radio.', ['The robot said…', 'How did the robot help?']),
      c('alien', 'makhluk asing', 'cute alien illustration', 'A little green alien waved at them.', 'Makhluk asing kecil berwarna hijau melambai pada mereka.', ['The alien wanted…', 'Was the alien friendly?']),
      c('crater', 'kawah', 'moon crater', 'They landed next to a giant crater.', 'Mereka mendarat di samping kawah raksasa.', ['Near the crater, …', 'What was inside the crater?']),
      a('afraid', 'takut', 'adjective', 'Nobody was afraid of the alien anymore.', 'Tidak ada yang takut lagi pada makhluk asing itu.', ['At first, they were afraid of…', 'Why were they afraid?']),
      c('star', 'bintang', 'bright stars night sky', 'They followed the brightest star home.', 'Mereka mengikuti bintang paling terang untuk pulang.', ['The star showed…', 'Which star did they follow?']),
      a('return', 'kembali', 'verb', 'Finally, they returned safely to Earth.', 'Akhirnya, mereka kembali ke Bumi dengan selamat.', ['When they returned, …', 'What happened when they returned?']),
    ],
  },
  {
    title: 'Jungle Expedition',
    titleTranslation: 'Ekspedisi Hutan Rimba',
    description: 'A group of explorers enters a deep jungle to look for a rare golden flower.',
    emoji: '🌴',
    art: '/brand/theme-jungle.webp',
    intro: {
      opening:
        'Professor Dimas was an explorer who loved rare plants. He heard a story about a golden plant that could cure any sickness. So he and his two students took a small plane to a faraway island. When they landed, they heard a loud and strange sound…',
      openingTranslation:
        'Profesor Dimas adalah seorang penjelajah yang menyukai tumbuhan langka. Dia mendengar cerita tentang tumbuhan emas yang bisa menyembuhkan penyakit apa pun. Jadi dia dan dua muridnya naik pesawat kecil ke sebuah pulau yang jauh. Saat mendarat, mereka mendengar suara yang keras dan aneh…',
      hero: 'Professor Dimas and two students',
      place: 'a faraway tropical island',
      goal: 'find the magic golden plant',
    },
    words: [
      c('jungle', 'hutan rimba', 'tropical jungle', 'The jungle was green and very noisy.', 'Hutan rimba itu hijau dan sangat berisik.', ['Deep in the jungle, …', 'What could they hear in the jungle?']),
      c('backpack', 'tas ransel', 'hiking backpack', 'Each explorer carried a heavy backpack.', 'Setiap penjelajah membawa tas ransel yang berat.', ['In my backpack, I had…', 'What was in the backpack?']),
      c('monkey', 'monyet', 'monkey in tree', 'A monkey stole our bananas!', 'Seekor monyet mencuri pisang kami!', ['The monkey…', 'Where did the monkey go?']),
      a('dangerous', 'berbahaya', 'adjective', 'The path became more dangerous.', 'Jalannya menjadi semakin berbahaya.', ['It was dangerous because…', 'What was dangerous?']),
      c('river', 'sungai', 'jungle river', 'We had to cross a fast river.', 'Kami harus menyeberangi sungai yang deras.', ['To cross the river, …', 'How did they cross the river?']),
      c('bridge', 'jembatan', 'rope bridge jungle', 'An old rope bridge was shaking.', 'Jembatan tali yang tua itu bergoyang.', ['On the bridge, …', 'Was the bridge safe?']),
      c('snake', 'ular', 'green snake', 'A long snake was sleeping on a branch.', 'Seekor ular panjang sedang tidur di dahan.', ['When we saw the snake, …', 'What did the snake do?']),
      a('tired', 'lelah', 'adjective', 'Everyone was tired and hungry.', 'Semua orang lelah dan lapar.', ['We were so tired that…', 'Why were they tired?']),
      c('waterfall', 'air terjun', 'jungle waterfall', 'Behind the waterfall, there was a secret cave.', 'Di balik air terjun, ada gua rahasia.', ['Behind the waterfall, …', 'What was near the waterfall?']),
      c('flower', 'bunga', 'rare golden flower', 'At last, we found the golden flower.', 'Akhirnya, kami menemukan bunga emas itu.', ['The flower was…', 'What did they do with the flower?']),
    ],
  },
  {
    title: 'The Mystery at School',
    titleTranslation: 'Misteri di Sekolah',
    description: "The school's trophy disappears the night before the big competition.",
    emoji: '🕵️',
    art: '/brand/theme-school.webp',
    intro: {
      opening:
        'Tomorrow is the big science competition, and everyone in class 8B is ready. Nina is the class leader, and she loves solving puzzles. This morning, she arrived early and saw that the glass cabinet in the hall was open. Something important was missing…',
      openingTranslation:
        'Besok adalah lomba sains besar, dan semua murid kelas 8B sudah siap. Nina adalah ketua kelas, dan dia suka memecahkan teka-teki. Pagi ini, dia datang lebih awal dan melihat lemari kaca di aula terbuka. Ada sesuatu yang penting hilang…',
      hero: 'Nina, a smart class leader',
      place: 'her junior high school',
      goal: 'find the missing prize before the competition',
    },
    words: [
      c('school', 'sekolah', 'school building', 'Our school was very quiet that morning.', 'Sekolah kami sangat sepi pagi itu.', ['At school, …', 'What was strange at school?']),
      c('trophy', 'piala', 'golden trophy', 'The golden trophy was missing!', 'Piala emas itu hilang!', ['The trophy was…', 'Where was the trophy?']),
      c('teacher', 'guru', 'teacher in classroom', 'Our teacher asked everyone to stay calm.', 'Guru kami meminta semua orang tetap tenang.', ['The teacher said…', 'What did the teacher do?']),
      a('strange', 'aneh', 'adjective', 'We heard a strange noise from the library.', 'Kami mendengar suara aneh dari perpustakaan.', ['Something strange…', 'What was strange?']),
      c('footprint', 'jejak kaki', 'muddy footprint', 'There were muddy footprints on the floor.', 'Ada jejak kaki berlumpur di lantai.', ['The footprints led to…', 'Whose footprints were they?']),
      c('library', 'perpustakaan', 'school library books', 'The footprints went into the library.', 'Jejak kaki itu masuk ke perpustakaan.', ['In the library, …', 'What did they find in the library?']),
      c('key', 'kunci', 'old metal key', 'I found a small key under a book.', 'Aku menemukan kunci kecil di bawah buku.', ['The key could open…', 'What was the key for?']),
      a('suspect', 'mencurigai', 'verb', 'We suspected the new janitor.', 'Kami mencurigai petugas kebersihan yang baru.', ['We suspected… because…', 'Who did they suspect?']),
      c('cat', 'kucing', 'cat sitting', 'The school cat was sleeping next to the trophy!', 'Kucing sekolah sedang tidur di samping piala!', ['The cat…', 'Why was the cat there?']),
      a('relieved', 'lega', 'adjective', 'Everyone felt relieved and laughed.', 'Semua orang merasa lega dan tertawa.', ['We felt relieved when…', 'How did the story end?']),
    ],
  },
]

/** Daftar tema untuk tombol 🎲 acak (tidak butuh AI). */
const RANDOM_THEMES_EN: string[] = [
  'Medieval kingdom and a dragon',
  'A day at the beach',
  'Lost in space',
  'Jungle expedition',
  'The mystery at school',
  'A haunted house on a rainy night',
  'Pirates and a hidden treasure',
  'A trip to a traditional market',
  'A superhero who lost their powers',
  'A camping trip in the mountains',
  'The talking animals of the farm',
  'A time machine to ancient Egypt',
  'A birthday party that went wrong',
  'Under the sea with a mermaid',
  'A robot that wants to be human',
  'The zombie at the shopping mall',
  'A road trip across Indonesia',
  'The magic bakery',
  'A detective in a big city',
  'The village festival',
  'Dinosaurs come back to life',
  'A football match in the rain',
  'The wizard school',
  'Stuck in an elevator',
  'A cooking competition',
  'The secret life of pets',
  'A snowy adventure in the North Pole',
  'The lost phone',
  'A visit to grandma in the village',
  'The flying bicycle',
]

/* ------------------------------------------------------------------ */
/* Versi BIPA (bahasa yang dilatih: Indonesia, terjemahan: Inggris).   */
/* Kata, contoh, dan pembuka diambil dari versi Inggris lalu dibalik;  */
/* yang perlu ditulis khusus hanya judul, deskripsi, konteks, starter. */
/* ------------------------------------------------------------------ */

interface IdExtra {
  description: string
  hero: string
  place: string
  goal: string
  /** Pembuka kalimat berbahasa Indonesia, urut sama dengan daftar kata. */
  starters: [string, string][]
}

const ID_EXTRAS: IdExtra[] = [
  {
    description: 'Kerajaan yang damai terbangun dan melihat seekor naga terbang di atas kastil.',
    hero: 'Lina, putri tukang roti',
    place: 'Kerajaan Eldoria',
    goal: 'mencari asal asap hitam',
    starters: [
      ['Di dalam kastil, ada…', 'Siapa yang tinggal di kastil?'],
      ['Raja berkata…', 'Apa yang diinginkan raja?'],
      ['Suatu hari, sang putri…', 'Apa yang dilihat sang putri?'],
      ['Tiba-tiba, …', 'Apa yang terjadi tiba-tiba?'],
      ['Naga itu…', 'Ke mana naga itu pergi?'],
      ['Kesatria itu memutuskan untuk…', 'Mengapa kesatria itu ada di sana?'],
      ['Dia merasa berani ketika…', 'Siapa yang paling berani?'],
      ['Dengan pedang itu, …', 'Dari mana pedang itu berasal?'],
      ['Di dalam gua, mereka menemukan…', 'Apa yang bersembunyi di gua?'],
      ['Setelah itu, …', 'Bagaimana cerita ini berakhir?'],
    ],
  },
  {
    description: 'Sebuah keluarga bersenang-senang di pantai, sampai ada sesuatu yang terdampar.',
    hero: 'Rafi dan keluarganya',
    place: 'kota pantai yang cerah',
    goal: 'menikmati liburan terbaik',
    starters: [
      ['Di pantai, …', 'Siapa yang pergi ke pantai?'],
      ['Di bawah payung, …', 'Mengapa mereka butuh payung?'],
      ['Istana pasir itu…', 'Siapa yang membuat istana pasir?'],
      ['Semua orang bersemangat karena…', 'Mengapa mereka bersemangat?'],
      ['Ketika ombak datang, …', 'Apa yang dilakukan ombak itu?'],
      ['Di dalam botol, …', 'Dari mana botol itu berasal?'],
      ['Peta itu menunjukkan…', 'Ke mana peta itu mengarah?'],
      ['Kami sangat penasaran sehingga…', 'Apa yang membuat mereka penasaran?'],
      ['Di atas perahu, …', 'Siapa yang mengemudikan perahu?'],
      ['Aku akan selalu mengingat…', 'Apa yang akan mereka ingat?'],
    ],
  },
  {
    description: 'Kru pesawat kecil kehilangan kontak dengan Bumi dan mendarat di planet asing.',
    hero: 'Kapten Maya dan krunya',
    place: 'kapal angkasa Blue Falcon',
    goal: 'pulang ke Bumi dengan selamat',
    starters: [
      ['Roket itu…', 'Ke mana roket itu pergi?'],
      ['Astronaut itu merasa…', 'Apa yang dilakukan astronaut itu?'],
      ['Planet itu terlihat…', 'Apa yang istimewa dari planet itu?'],
      ['Mereka tersesat karena…', 'Bagaimana mereka bisa tersesat?'],
      ['Robot itu berkata…', 'Bagaimana robot itu membantu?'],
      ['Makhluk asing itu ingin…', 'Apakah makhluk asing itu ramah?'],
      ['Di dekat kawah, …', 'Apa yang ada di dalam kawah?'],
      ['Awalnya, mereka takut pada…', 'Mengapa mereka takut?'],
      ['Bintang itu menunjukkan…', 'Bintang mana yang mereka ikuti?'],
      ['Ketika mereka kembali, …', 'Apa yang terjadi saat mereka kembali?'],
    ],
  },
  {
    description: 'Para penjelajah masuk ke hutan lebat untuk mencari bunga emas yang langka.',
    hero: 'Profesor Dimas dan dua muridnya',
    place: 'pulau tropis yang jauh',
    goal: 'menemukan tumbuhan emas ajaib',
    starters: [
      ['Jauh di dalam hutan, …', 'Apa yang terdengar di hutan?'],
      ['Di dalam tas ranselku, ada…', 'Apa isi tas ransel itu?'],
      ['Monyet itu…', 'Ke mana monyet itu pergi?'],
      ['Jalan itu berbahaya karena…', 'Apa yang berbahaya?'],
      ['Untuk menyeberangi sungai, …', 'Bagaimana mereka menyeberangi sungai?'],
      ['Di atas jembatan, …', 'Apakah jembatan itu aman?'],
      ['Ketika kami melihat ular itu, …', 'Apa yang dilakukan ular itu?'],
      ['Kami sangat lelah sehingga…', 'Mengapa mereka lelah?'],
      ['Di balik air terjun, …', 'Apa yang ada di dekat air terjun?'],
      ['Bunga itu…', 'Apa yang mereka lakukan dengan bunga itu?'],
    ],
  },
  {
    description: 'Piala sekolah hilang satu malam sebelum lomba besar.',
    hero: 'Nina, ketua kelas yang cerdas',
    place: 'SMP tempat Nina sekolah',
    goal: 'menemukan piala sebelum lomba',
    starters: [
      ['Di sekolah, …', 'Apa yang aneh di sekolah?'],
      ['Piala itu…', 'Di mana piala itu?'],
      ['Guru berkata…', 'Apa yang dilakukan guru?'],
      ['Ada sesuatu yang aneh…', 'Apa yang aneh?'],
      ['Jejak kaki itu mengarah ke…', 'Jejak kaki siapa itu?'],
      ['Di perpustakaan, …', 'Apa yang mereka temukan di perpustakaan?'],
      ['Kunci itu bisa membuka…', 'Untuk apa kunci itu?'],
      ['Kami mencurigai… karena…', 'Siapa yang mereka curigai?'],
      ['Kucing itu…', 'Mengapa kucing itu ada di sana?'],
      ['Kami merasa lega ketika…', 'Bagaimana cerita ini berakhir?'],
    ],
  },
]

function toIndonesian(theme: OfflineTheme, extra: IdExtra): OfflineTheme {
  return {
    ...theme,
    title: theme.titleTranslation,
    titleTranslation: theme.title,
    description: extra.description,
    intro: {
      opening: theme.intro.openingTranslation,
      openingTranslation: theme.intro.opening,
      hero: extra.hero,
      place: extra.place,
      goal: extra.goal,
    },
    words: theme.words.map((w, i) => ({
      ...w,
      word: w.translation,
      translation: w.word,
      hint: {
        example: w.hint.exampleTranslation,
        exampleTranslation: w.hint.example,
        starters: extra.starters[i] ?? [],
      },
    })),
  }
}

const ID_THEMES: OfflineTheme[] = EN_THEMES.map((t, i) => toIndonesian(t, ID_EXTRAS[i]))

export function offlineThemes(target: TargetLang): OfflineTheme[] {
  return target === 'id' ? ID_THEMES : EN_THEMES
}

const RANDOM_THEMES_ID: string[] = [
  'Kerajaan kuno dan seekor naga',
  'Sehari di pantai',
  'Tersesat di luar angkasa',
  'Ekspedisi hutan rimba',
  'Misteri di sekolah',
  'Rumah hantu di malam hujan',
  'Bajak laut dan harta karun tersembunyi',
  'Jalan-jalan ke pasar tradisional',
  'Pahlawan super yang kehilangan kekuatannya',
  'Berkemah di pegunungan',
  'Hewan-hewan peternakan yang bisa bicara',
  'Mesin waktu ke Mesir kuno',
  'Pesta ulang tahun yang kacau',
  'Di bawah laut bersama putri duyung',
  'Robot yang ingin menjadi manusia',
  'Zombi di pusat perbelanjaan',
  'Perjalanan darat keliling Indonesia',
  'Toko roti ajaib',
  'Detektif di kota besar',
  'Festival desa',
  'Dinosaurus hidup kembali',
  'Pertandingan sepak bola di tengah hujan',
  'Sekolah penyihir',
  'Terjebak di dalam lift',
  'Lomba memasak',
  'Kehidupan rahasia hewan peliharaan',
  'Petualangan bersalju di Kutub Utara',
  'Ponsel yang hilang',
  'Berkunjung ke rumah nenek di desa',
  'Sepeda terbang',
  'Mudik naik kapal laut',
]

export function randomTheme(target: TargetLang, current?: string): string {
  const pool = (target === 'id' ? RANDOM_THEMES_ID : RANDOM_THEMES_EN).filter((t) => t !== current)
  return pool[Math.floor(Math.random() * pool.length)]
}
