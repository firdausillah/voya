import type { TargetLang } from '../island-hopping/types'
import type { Bi, Scene } from './types'

/**
 * Situasi siap pakai (tanpa AI). Tiap teks ditulis [English, Indonesia] dan dibalik sesuai
 * bahasa yang dilatih. Tiap situasi punya 6 tokoh: dua pertama adalah inti cerita,
 * sisanya dipakai berurutan sesuai jumlah pemain.
 */
type Pair = [en: string, id: string]

interface BankScene {
  title: Pair
  place: Pair
  problem: Pair
  roles: Pair[]
  opening: Pair
  vocab: Pair[]
  ideas: Pair[]
  imageQuery: string
  imagePlace: string
  art: string
}

const BANK: BankScene[] = [
  {
    title: ['The Goat in Room 12', 'Kambing di Kamar 12'],
    place: ['A small hotel, late at night', 'Hotel kecil, larut malam'],
    problem: ['There is a goat in the guest\'s room, and it will not leave.', 'Ada kambing di kamar tamu, dan kambing itu tidak mau pergi.'],
    roles: [
      ['A very tired guest', 'Tamu yang sangat lelah'],
      ['A receptionist on the first day of work', 'Resepsionis di hari pertama kerja'],
      ['A manager who says everything is normal', 'Manajer yang bilang semuanya normal'],
      ['The owner of the goat', 'Pemilik kambing'],
      ['A cleaner who is afraid of animals', 'Petugas kebersihan yang takut binatang'],
      ['A guest who wants the goat to stay', 'Tamu yang ingin kambing itu tetap tinggal'],
    ],
    opening: ['Excuse me, there is a goat in my room.', 'Permisi, ada kambing di kamar saya.'],
    vocab: [['key', 'kunci'], ['bed', 'tempat tidur'], ['to pay', 'membayar'], ['noisy', 'berisik'], ['to move', 'pindah'], ['breakfast', 'sarapan']],
    ideas: [
      ['The goat paid for the room.', 'Kambing itu sudah membayar kamarnya.'],
      ['It is our best customer.', 'Dia pelanggan terbaik kami.'],
      ['You can sleep in the kitchen.', 'Anda bisa tidur di dapur.'],
      ['It is eating my pillow!', 'Dia sedang makan bantal saya!'],
      ['The goat is very polite.', 'Kambing itu sangat sopan.'],
      ['We have a bigger goat upstairs.', 'Kami punya kambing yang lebih besar di atas.'],
    ],
    imageQuery: 'hotel reception lobby', imagePlace: 'hotel', art: '/brand/mascot-confused.webp',
  },
  {
    title: ['The Empty Soup', 'Sup yang Kosong'],
    place: ['A fancy restaurant at dinner time', 'Restoran mewah saat makan malam'],
    problem: ['The customer ordered soup, but the bowl is empty. The restaurant says it is "invisible soup".', 'Pelanggan memesan sup, tetapi mangkuknya kosong. Kata restoran, itu "sup tak terlihat".'],
    roles: [
      ['A hungry customer', 'Pelanggan yang lapar'],
      ['A waiter who never says "sorry"', 'Pelayan yang tidak pernah bilang "maaf"'],
      ['A chef who is very proud', 'Koki yang sangat bangga'],
      ['A friend who pretends to like the soup', 'Teman yang pura-pura suka supnya'],
      ['A food critic at the next table', 'Kritikus makanan di meja sebelah'],
      ['The owner who wants more money', 'Pemilik yang ingin lebih banyak uang'],
    ],
    opening: ['Excuse me, my bowl is empty.', 'Permisi, mangkuk saya kosong.'],
    vocab: [['spoon', 'sendok'], ['menu', 'menu'], ['expensive', 'mahal'], ['delicious', 'lezat'], ['the bill', 'tagihan'], ['to order', 'memesan']],
    ideas: [
      ['Eat it slowly. It is hot.', 'Makan pelan-pelan. Supnya panas.'],
      ['You need special glasses to see it.', 'Anda perlu kacamata khusus untuk melihatnya.'],
      ['The chef cried when he made it.', 'Kokinya menangis saat membuatnya.'],
      ['I want to pay with invisible money.', 'Saya mau bayar dengan uang tak terlihat.'],
      ['Would you like some salt?', 'Mau tambah garam?'],
      ['It is better than the invisible chicken.', 'Ini lebih enak daripada ayam tak terlihat.'],
    ],
    imageQuery: 'elegant restaurant table', imagePlace: 'restaurant', art: '/brand/mascot-think.webp',
  },
  {
    title: ['Who Ate the Homework?', 'Siapa yang Makan PR?'],
    place: ['A classroom on Monday morning', 'Ruang kelas, Senin pagi'],
    problem: ['All the homework is gone. There are only crumbs on the teacher\'s desk.', 'Semua PR hilang. Di meja guru hanya ada remah-remah.'],
    roles: [
      ['A teacher who acts like a detective', 'Guru yang bertingkah seperti detektif'],
      ['A student who looks very guilty', 'Murid yang terlihat sangat bersalah'],
      ['A student who blames everyone', 'Murid yang menyalahkan semua orang'],
      ['The principal, who is still hungry', 'Kepala sekolah yang masih lapar'],
      ['A student who did not do the homework', 'Murid yang tidak mengerjakan PR'],
      ['The canteen cook with a secret', 'Juru masak kantin yang punya rahasia'],
    ],
    opening: ['Nobody leaves! Somebody ate the homework.', 'Tidak ada yang boleh keluar! Ada yang makan PR.'],
    vocab: [['crumbs', 'remah-remah'], ['desk', 'meja'], ['to lie', 'berbohong'], ['hungry', 'lapar'], ['proof', 'bukti'], ['secret', 'rahasia']],
    ideas: [
      ['It tasted like math.', 'Rasanya seperti matematika.'],
      ['I was in the toilet!', 'Saya sedang di toilet!'],
      ['Open your mouth, please.', 'Tolong buka mulutmu.'],
      ['I saw a very smart bird.', 'Saya melihat burung yang sangat pintar.'],
      ['My homework had too much salt.', 'PR saya terlalu asin.'],
      ['Check the principal\'s pocket!', 'Periksa saku kepala sekolah!'],
    ],
    imageQuery: 'empty school classroom', imagePlace: 'classroom', art: '/brand/theme-school.webp',
  },
  {
    title: ['The Sea Is Closed', 'Lautnya Tutup'],
    place: ['A sunny beach on a holiday', 'Pantai yang cerah saat liburan'],
    problem: ['An officer says the sea is closed today because the water is tired.', 'Seorang petugas bilang laut tutup hari ini karena airnya capek.'],
    roles: [
      ['A tourist who traveled for ten hours', 'Turis yang menempuh perjalanan sepuluh jam'],
      ['An officer who loves rules', 'Petugas yang sangat suka aturan'],
      ['An ice cream seller who wants a crowd', 'Penjual es krim yang ingin pantai ramai'],
      ['A surfer who will not listen', 'Peselancar yang tidak mau mendengar'],
      ['A fisherman who speaks for the sea', 'Nelayan yang menjadi juru bicara laut'],
      ['A grandmother who only wants a photo', 'Nenek yang hanya ingin berfoto'],
    ],
    opening: ['Good morning! I want to swim.', 'Selamat pagi! Saya mau berenang.'],
    vocab: [['wave', 'ombak'], ['sand', 'pasir'], ['ticket', 'tiket'], ['to swim', 'berenang'], ['tired', 'capek'], ['tomorrow', 'besok']],
    ideas: [
      ['Please speak quietly. The sea is sleeping.', 'Tolong bicara pelan. Lautnya sedang tidur.'],
      ['The fish need a holiday too.', 'Ikan juga perlu liburan.'],
      ['I will swim in the sand.', 'Saya akan berenang di pasir.'],
      ['Do you have a ticket for the waves?', 'Apakah Anda punya tiket ombak?'],
      ['Only my feet, please!', 'Kaki saya saja, tolong!'],
      ['Come back after lunch.', 'Kembalilah setelah makan siang.'],
    ],
    imageQuery: 'sunny tropical beach', imagePlace: 'beach', art: '/brand/theme-beach.webp',
  },
  {
    title: ['No Parking in Space', 'Dilarang Parkir di Luar Angkasa'],
    place: ['A space station near Mars', 'Stasiun luar angkasa dekat Mars'],
    problem: ['The astronauts parked their rocket in the wrong place, and now it is gone.', 'Para astronaut parkir roket di tempat yang salah, dan sekarang roketnya hilang.'],
    roles: [
      ['An astronaut who must go home today', 'Astronaut yang harus pulang hari ini'],
      ['A parking officer from another planet', 'Petugas parkir dari planet lain'],
      ['An astronaut who lost the key', 'Astronaut yang menghilangkan kunci'],
      ['A robot that always tells the truth', 'Robot yang selalu berkata jujur'],
      ['An alien who bought the rocket', 'Alien yang sudah membeli roketnya'],
      ['The captain\'s mother on the phone', 'Ibu kapten yang menelepon'],
    ],
    opening: ['Hello, where is my rocket?', 'Halo, di mana roket saya?'],
    vocab: [['rocket', 'roket'], ['key', 'kunci'], ['planet', 'planet'], ['to park', 'parkir'], ['a fine', 'denda'], ['to fly', 'terbang']],
    ideas: [
      ['You parked on the moon\'s garden.', 'Anda parkir di kebun bulan.'],
      ['The fine is one hundred bananas.', 'Dendanya seratus pisang.'],
      ['Can I take a bus to Earth?', 'Bisakah saya naik bus ke Bumi?'],
      ['My mother is waiting for dinner.', 'Ibu saya menunggu untuk makan malam.'],
      ['We sold it this morning.', 'Kami sudah menjualnya tadi pagi.'],
      ['Your rocket was very dirty.', 'Roket Anda sangat kotor.'],
    ],
    imageQuery: 'space station orbit', imagePlace: 'space', art: '/brand/theme-space.webp',
  },
  {
    title: ['The Lost Guide', 'Pemandu yang Tersesat'],
    place: ['Deep in the jungle, before dark', 'Di tengah hutan, menjelang malam'],
    problem: ['The group is lost. The guide is holding a map of a shopping mall.', 'Rombongan tersesat. Pemandunya memegang peta pusat perbelanjaan.'],
    roles: [
      ['A traveler who is getting worried', 'Wisatawan yang mulai cemas'],
      ['A guide who will not admit the mistake', 'Pemandu yang tidak mau mengaku salah'],
      ['A traveler who takes photos of everything', 'Wisatawan yang memotret semuanya'],
      ['A traveler who brought too many bags', 'Wisatawan yang membawa terlalu banyak tas'],
      ['A monkey expert who talks to monkeys', 'Ahli monyet yang bicara dengan monyet'],
      ['A person who lives in the tree', 'Orang yang tinggal di atas pohon'],
    ],
    opening: ['Are we lost? I saw that tree before.', 'Apakah kita tersesat? Saya sudah melihat pohon itu tadi.'],
    vocab: [['map', 'peta'], ['tree', 'pohon'], ['left / right', 'kiri / kanan'], ['dark', 'gelap'], ['to follow', 'mengikuti'], ['afraid', 'takut']],
    ideas: [
      ['The shoe shop is on the left.', 'Toko sepatu ada di sebelah kiri.'],
      ['That tree is following us.', 'Pohon itu mengikuti kita.'],
      ['Let\'s ask the monkey.', 'Ayo tanya monyet itu.'],
      ['I have one cookie for everyone.', 'Saya punya satu biskuit untuk semua orang.'],
      ['We are not lost. The jungle is lost.', 'Kita tidak tersesat. Hutannya yang tersesat.'],
      ['Where is the elevator?', 'Di mana liftnya?'],
    ],
    imageQuery: 'dense jungle path', imagePlace: 'jungle', art: '/brand/theme-jungle.webp',
  },
  {
    title: ['The Dragon Wants a Job', 'Naga Melamar Kerja'],
    place: ['A castle in the old days', 'Kastil di zaman dahulu'],
    problem: ['A dragon comes to the castle for a job interview. The castle only needs a cook.', 'Seekor naga datang ke kastil untuk wawancara kerja. Kastil hanya butuh juru masak.'],
    roles: [
      ['A friendly dragon who needs money', 'Naga ramah yang butuh uang'],
      ['A king who is trying to look brave', 'Raja yang berusaha terlihat berani'],
      ['A knight who is afraid of fire', 'Kesatria yang takut api'],
      ['The old cook who does not want to leave', 'Juru masak lama yang tidak mau pergi'],
      ['A princess who wants a dragon', 'Putri yang ingin punya naga'],
      ['Another person who wants the same job', 'Orang lain yang melamar pekerjaan yang sama'],
    ],
    opening: ['Good morning. I am here for the job.', 'Selamat pagi. Saya datang untuk melamar kerja.'],
    vocab: [['fire', 'api'], ['to cook', 'memasak'], ['experience', 'pengalaman'], ['salary', 'gaji'], ['brave', 'berani'], ['kitchen', 'dapur']],
    ideas: [
      ['I can cook a cow in two seconds.', 'Saya bisa memasak sapi dalam dua detik.'],
      ['Please do not sneeze here.', 'Tolong jangan bersin di sini.'],
      ['My last boss was delicious.', 'Bos saya yang dulu lezat.'],
      ['Do you work on weekends?', 'Apakah Anda bekerja di akhir pekan?'],
      ['I am allergic to knights.', 'Saya alergi kesatria.'],
      ['The chair is on fire!', 'Kursinya terbakar!'],
    ],
    imageQuery: 'medieval castle hall', imagePlace: 'castle', art: '/brand/theme-medieval.webp',
  },
  {
    title: ['The Doctor of Phones', 'Dokter Khusus HP'],
    place: ['A busy clinic in the afternoon', 'Klinik yang ramai di sore hari'],
    problem: ['The patient has a stomachache, but this doctor only treats phones.', 'Pasien sakit perut, tetapi dokter ini hanya mengobati HP.'],
    roles: [
      ['A patient with a stomachache', 'Pasien yang sakit perut'],
      ['A doctor who only understands phones', 'Dokter yang hanya mengerti HP'],
      ['A nurse who makes everything sound serious', 'Perawat yang membuat semuanya terdengar serius'],
      ['A person with a very sick phone', 'Orang yang HP-nya sakit parah'],
      ['A patient who wants to be first', 'Pasien yang ingin didahulukan'],
      ['A seller who offers strange medicine', 'Penjual yang menawarkan obat aneh'],
    ],
    opening: ['Doctor, my stomach hurts.', 'Dokter, perut saya sakit.'],
    vocab: [['stomach', 'perut'], ['medicine', 'obat'], ['battery', 'baterai'], ['to charge', 'mengisi daya'], ['since yesterday', 'sejak kemarin'], ['to restart', 'memulai ulang']],
    ideas: [
      ['Did you try to restart your stomach?', 'Sudah coba memulai ulang perut Anda?'],
      ['Your battery is only ten percent.', 'Baterai Anda tinggal sepuluh persen.'],
      ['Do not eat near the charger.', 'Jangan makan di dekat pengisi daya.'],
      ['Your phone needs to rest for two days.', 'HP Anda perlu istirahat dua hari.'],
      ['Open your mouth. I need the Wi-Fi password.', 'Buka mulut Anda. Saya perlu kata sandi Wi-Fi.'],
      ['You need a new model.', 'Anda perlu model yang baru.'],
    ],
    imageQuery: 'clinic waiting room', imagePlace: 'clinic', art: '/brand/mascot-confused.webp',
  },
]

/** Situasi siap pakai untuk bahasa yang dilatih, dengan tokoh sebanyak `players`. */
export function offlineScenes(target: TargetLang, players: number): Scene[] {
  const bi = ([en, id]: Pair): Bi => (target === 'en' ? { text: en, translation: id } : { text: id, translation: en })
  return BANK.map((s) => ({
    title: bi(s.title),
    place: bi(s.place),
    problem: bi(s.problem),
    roles: s.roles.slice(0, players).map(bi),
    opening: bi(s.opening),
    vocab: s.vocab.map(bi),
    ideas: s.ideas.map(bi),
    imageQuery: s.imageQuery,
    imagePlace: s.imagePlace,
    art: s.art,
  }))
}
