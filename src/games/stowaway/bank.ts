import type { Level, TargetLang } from '../island-hopping/types'
import type { Bi, WordPair } from './types'

/**
 * Bank pasangan kata siap pakai, dipakai tanpa AI. Dua katanya mirip, tapi masih bisa dibedakan.
 * Kata bantu harus cocok untuk kedua kata, supaya tidak membocorkan siapa penyusupnya.
 * Tiap baris: kata A, kata B, tiga kata bantu. Setiap teks ditulis "English|Indonesia".
 */
type Row = [a: string, b: string, h1: string, h2: string, h3: string]

const ROWS: Record<Level, Row[]> = {
  // Benda sehari-hari yang mudah digambarkan.
  beginner: [
    ['coffee|kopi', 'tea|teh', 'hot|panas', 'cup|cangkir', 'morning|pagi'],
    ['cat|kucing', 'rabbit|kelinci', 'soft|lembut', 'small|kecil', 'pet|peliharaan'],
    ['pillow|bantal', 'blanket|selimut', 'bed|tempat tidur', 'soft|lembut', 'sleep|tidur'],
    ['spoon|sendok', 'fork|garpu', 'eat|makan', 'metal|logam', 'kitchen|dapur'],
    ['bus|bus', 'train|kereta', 'ticket|tiket', 'passenger|penumpang', 'seat|kursi'],
    ['orange|jeruk', 'mango|mangga', 'sweet|manis', 'juice|jus', 'peel|kupas'],
    ['shoes|sepatu', 'socks|kaus kaki', 'feet|kaki', 'pair|sepasang', 'wear|memakai'],
    ['sun|matahari', 'moon|bulan', 'sky|langit', 'round|bulat', 'light|cahaya'],
    ['pencil|pensil', 'pen|pulpen', 'write|menulis', 'school|sekolah', 'long|panjang'],
    ['noodles|mi', 'rice|nasi', 'bowl|mangkuk', 'warm|hangat', 'lunch|makan siang'],
    ['beach|pantai', 'swimming pool|kolam renang', 'water|air', 'swim|berenang', 'holiday|liburan'],
    ['bicycle|sepeda', 'motorbike|sepeda motor', 'two wheels|dua roda', 'ride|menaiki', 'street|jalan'],
    ['chicken|ayam', 'duck|bebek', 'egg|telur', 'wings|sayap', 'farm|peternakan'],
    ['umbrella|payung', 'raincoat|jas hujan', 'rain|hujan', 'dry|kering', 'bag|tas'],
    ['doctor|dokter', 'nurse|perawat', 'hospital|rumah sakit', 'help|membantu', 'uniform|seragam'],
    ['window|jendela', 'door|pintu', 'open|membuka', 'house|rumah', 'glass|kaca'],
    ['ice cream|es krim', 'chocolate|cokelat', 'sweet|manis', 'melt|meleleh', 'dessert|pencuci mulut'],
    ['guitar|gitar', 'piano|piano', 'music|musik', 'song|lagu', 'fingers|jari'],
    ['toothbrush|sikat gigi', 'soap|sabun', 'bathroom|kamar mandi', 'clean|bersih', 'every day|setiap hari'],
    ['football|sepak bola', 'basketball|bola basket', 'team|tim', 'run|berlari', 'score|mencetak angka'],
  ],
  // Tempat, kegiatan, dan orang yang butuh sedikit penjelasan.
  intermediate: [
    ['library|perpustakaan', 'bookstore|toko buku', 'quiet|tenang', 'shelf|rak', 'reader|pembaca'],
    ['camping|berkemah', 'hiking|mendaki', 'nature|alam', 'backpack|ransel', 'tired|lelah'],
    ['birthday party|pesta ulang tahun', 'school reunion|reuni sekolah', 'friends|teman', 'photos|foto', 'food|makanan'],
    ['supermarket|supermarket', 'street market|pasar', 'vegetables|sayur', 'choose|memilih', 'carry|membawa'],
    ['cinema|bioskop', 'concert|konser', 'ticket|tiket', 'crowd|keramaian', 'evening|malam hari'],
    ['selfie|swafoto', 'passport photo|pas foto', 'camera|kamera', 'face|wajah', 'smile|senyum'],
    ['teacher|guru', 'coach|pelatih', 'explain|menjelaskan', 'practice|latihan', 'patient|sabar'],
    ['airport|bandara', 'harbor|pelabuhan', 'luggage|koper', 'wait|menunggu', 'departure|keberangkatan'],
    ['diary|buku harian', 'blog|blog', 'write|menulis', 'story|cerita', 'feelings|perasaan'],
    ['elevator|lift', 'escalator|eskalator', 'floor|lantai', 'mall|mal', 'up and down|naik turun'],
    ['alarm clock|jam weker', 'doorbell|bel pintu', 'loud|nyaring', 'button|tombol', 'surprise|mengejutkan'],
    ['online class|kelas online', 'video call|panggilan video', 'screen|layar', 'internet|internet', 'microphone|mikrofon'],
    ['cooking|memasak', 'baking|membuat kue', 'recipe|resep', 'kitchen|dapur', 'smell|aroma'],
    ['museum|museum', 'zoo|kebun binatang', 'visit|mengunjungi', 'guide|pemandu', 'school trip|karyawisata'],
    ['tour guide|pemandu wisata', 'taxi driver|sopir taksi', 'city|kota', 'visitors|pendatang', 'talk|mengobrol'],
    ['puzzle|puzzle', 'chess|catur', 'think|berpikir', 'pieces|kepingan', 'table|meja'],
    ['garden|kebun', 'park|taman', 'flowers|bunga', 'fresh air|udara segar', 'green|hijau'],
    ['magician|pesulap', 'clown|badut', 'stage|panggung', 'children|anak-anak', 'costume|kostum'],
    ['traffic jam|macet', 'long queue|antrean panjang', 'slow|lambat', 'bored|bosan', 'move|bergerak'],
    ['treasure map|peta harta karun', 'compass|kompas', 'adventure|petualangan', 'direction|arah', 'old|tua'],
  ],
  // Hal abstrak yang butuh contoh dan alasan.
  advanced: [
    ['advice|nasihat', 'criticism|kritik', 'listen|mendengarkan', 'honest|jujur', 'improve|memperbaiki'],
    ['dream|mimpi', 'goal|tujuan', 'future|masa depan', 'imagine|membayangkan', 'reach|mencapai'],
    ['luck|keberuntungan', 'talent|bakat', 'success|sukses', 'special|istimewa', 'envy|iri'],
    ['secret|rahasia', 'surprise|kejutan', 'hide|menyembunyikan', 'reveal|mengungkap', 'trust|percaya'],
    ['habit|kebiasaan', 'tradition|tradisi', 'repeat|mengulang', 'change|mengubah', 'years|bertahun-tahun'],
    ['memory|kenangan', 'photograph|foto', 'past|masa lalu', 'fade|memudar', 'keep|menyimpan'],
    ['confidence|percaya diri', 'courage|keberanian', 'afraid|takut', 'speak up|angkat bicara', 'grow|tumbuh'],
    ['rumor|gosip', 'news|berita', 'spread|menyebar', 'source|sumber', 'believe|percaya'],
    ['patience|kesabaran', 'discipline|disiplin', 'difficult|sulit', 'practice|latihan', 'time|waktu'],
    ['teamwork|kerja tim', 'competition|persaingan', 'people|orang', 'win|menang', 'motivate|memotivasi'],
    ['nostalgia|nostalgia', 'homesickness|rindu rumah', 'miss|merindukan', 'song|lagu', 'far|jauh'],
    ['promise|janji', 'plan|rencana', 'later|nanti', 'cancel|membatalkan', 'important|penting'],
    ['freedom|kebebasan', 'holiday|liburan', 'choose|memilih', 'relief|lega', 'rules|aturan'],
    ['mistake|kesalahan', 'failure|kegagalan', 'learn|belajar', 'regret|menyesal', 'try again|coba lagi'],
    ['curiosity|rasa ingin tahu', 'boredom|kebosanan', 'questions|pertanyaan', 'children|anak-anak', 'start something|memulai sesuatu'],
    ['joke|lelucon', 'compliment|pujian', 'smile|senyum', 'say|mengucapkan', 'awkward|canggung'],
    ['deadline|tenggat', 'exam|ujian', 'nervous|gugup', 'prepare|menyiapkan', 'midnight|tengah malam'],
    ['friendship|persahabatan', 'partnership|kemitraan', 'trust|kepercayaan', 'share|berbagi', 'disagree|berbeda pendapat'],
    ['adventure|petualangan', 'accident|kecelakaan kecil', 'unexpected|tak terduga', 'story|cerita', 'careful|hati-hati'],
    ['silence|keheningan', 'loneliness|kesepian', 'empty room|ruangan kosong', 'night|malam', 'think|berpikir'],
  ],
}

function bi(raw: string, target: TargetLang): Bi {
  const [en, id] = raw.split('|')
  return target === 'en' ? { text: en, translation: id } : { text: id, translation: en }
}

/** Semua pasangan untuk satu bahasa dan level. Penandanya sama untuk kedua bahasa. */
export function bankPairs(target: TargetLang, level: Level): WordPair[] {
  return ROWS[level].map(([a, b, ...hints]) => ({
    id: `bank:${a.split('|')[0]} / ${b.split('|')[0]}`,
    a: bi(a, target),
    b: bi(b, target),
    hints: hints.map((h) => bi(h, target)),
  }))
}

/** Pembuka kalimat untuk memberi petunjuk, cocok untuk kata apa pun. */
const STARTERS: Record<Level, string[]> = {
  beginner: ['It is…|Ini…', 'You can…|Kamu bisa…', 'I like it because…|Aku suka karena…', 'I see it in…|Aku melihatnya di…'],
  intermediate: [
    'People usually…|Orang biasanya…',
    'It reminds me of…|Ini mengingatkanku pada…',
    'The last time I…|Terakhir kali aku…',
    'You need it when…|Kamu membutuhkannya saat…',
  ],
  advanced: [
    'Without it, …|Tanpa ini, …',
    'Some people think…, but…|Sebagian orang mengira…, padahal…',
    'It can change the way we…|Ini bisa mengubah cara kita…',
    'I experienced it when…|Aku mengalaminya ketika…',
  ],
}

export function clueStarters(target: TargetLang, level: Level): Bi[] {
  return STARTERS[level].map((s) => bi(s, target))
}

const TALK: string[] = [
  'I think it is… because…|Menurutku… karena…',
  'What did you mean by…?|Apa maksudmu dengan…?',
  'My clue is true because…|Petunjukku benar karena…',
  'I agree with…|Aku setuju dengan…',
]

export function talkStarters(target: TargetLang): Bi[] {
  return TALK.map((s) => bi(s, target))
}
