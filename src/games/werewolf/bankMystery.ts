import type { StoryBank } from './bank'

/**
 * Cerita siap pakai suasana Misteri: tegang dengan humor kering, untuk remaja dan dewasa.
 * Kalimatnya tetap mudah. Tanpa darah, mayat, senjata, atau luka, karena {name} adalah nama peserta sungguhan.
 */
export const MYSTERY: StoryBank = {
  opening: [
    [
      'Welcome to Coconut Village. Everyone here knows everyone. But last night, someone did not come home.',
      'Selamat datang di Desa Kelapa. Semua orang di sini saling kenal. Tapi tadi malam, ada yang tidak pulang.',
    ],
    [
      'Welcome to Coconut Village. The last visitor left a note under the bed. It says, "Do not trust the kind ones."',
      'Selamat datang di Desa Kelapa. Tamu terakhir meninggalkan catatan di bawah tempat tidur. Isinya, "Jangan percaya orang yang baik."',
    ],
    [
      'Welcome to Coconut Village. The houses are beautiful and very cheap. Nobody asked why. That was a mistake.',
      'Selamat datang di Desa Kelapa. Rumahnya indah dan sangat murah. Tidak ada yang bertanya kenapa. Itu sebuah kesalahan.',
    ],
  ],
  nights: [
    [
      'The lights go out, one by one. Someone in this room is not tired. Close your eyes.',
      'Lampu padam satu per satu. Seseorang di ruangan ini tidak mengantuk. Tutup matamu.',
    ],
    [
      'It is night again. All the dogs are barking. Then, suddenly, they all stop. Close your eyes.',
      'Malam lagi. Semua anjing menggonggong. Lalu, tiba-tiba, semuanya berhenti. Tutup matamu.',
    ],
    [
      'The moon is full and the street is empty. You locked the door. Are you sure? Close your eyes.',
      'Bulan purnama dan jalanan kosong. Kamu sudah mengunci pintu. Kamu yakin? Tutup matamu.',
    ],
    [
      'Someone is walking outside. The steps are slow. They stop in front of one house. Close your eyes.',
      'Ada yang berjalan di luar. Langkahnya pelan. Langkah itu berhenti di depan satu rumah. Tutup matamu.',
    ],
    [
      'Close your eyes. Do not think about the noise on the roof. It is only the wind. There is no wind tonight.',
      'Tutup matamu. Jangan pikirkan suara di atap. Itu cuma angin. Malam ini tidak ada angin.',
    ],
  ],
  deaths: [
    [
      'The door is open and the tea is still warm. {name} is not coming back.',
      'Pintunya terbuka dan tehnya masih hangat. {name} tidak akan kembali.',
    ],
    [
      '{name} missed the morning meeting. For the first time, the excuse is good.',
      '{name} tidak datang rapat pagi. Untuk pertama kalinya, alasannya masuk akal.',
    ],
    [
      'At midnight, {name} called a friend and said, "Someone is at my window." The friend was asleep.',
      'Tengah malam, {name} menelepon seorang teman dan berkata, "Ada orang di jendelaku." Temannya sudah tidur.',
    ],
    [
      'There were three knocks on the door. {name} opened it. {name} knew the person outside.',
      'Ada tiga ketukan di pintu. {name} membukanya. {name} mengenal orang di luar itu.',
    ],
    [
      'The last message from {name} says, "I know who it is." It was never sent.',
      'Pesan terakhir dari {name} berbunyi, "Aku tahu siapa orangnya." Pesan itu tidak pernah terkirim.',
    ],
    [
      'The bed is empty and the window is open. {name} always closed the window.',
      'Tempat tidurnya kosong dan jendelanya terbuka. {name} selalu menutup jendela.',
    ],
    [
      'The good news for {name}: no more electricity bills. That is the only good news.',
      'Kabar baik untuk {name}: tidak ada tagihan listrik lagi. Cuma itu kabar baiknya.',
    ],
    [
      'Someone here smiled when they heard about {name}. Only for one second. Did you see it?',
      'Ada yang tersenyum saat mendengar kabar tentang {name}. Hanya satu detik. Kamu melihatnya?',
    ],
  ],
  calm: [
    [
      'But there are new scratches on three doors. Something tried to come in.',
      'Tapi ada bekas cakaran baru di tiga pintu. Sesuatu mencoba masuk.',
    ],
    [
      'Nobody slept last night. That is probably why nobody is missing.',
      'Tidak ada yang tidur tadi malam. Mungkin itu sebabnya tidak ada yang hilang.',
    ],
    [
      'There are footprints around the village. They start in the forest. They end at one of our houses.',
      'Ada jejak kaki di sekitar desa. Jejaknya mulai dari hutan. Jejak itu berakhir di salah satu rumah kita.',
    ],
    [
      'Someone here looks disappointed. Drink your coffee and look around slowly.',
      'Ada yang terlihat kecewa di sini. Minum kopimu dan lihat sekeliling pelan-pelan.',
    ],
  ],
  votes: [
    [
      'Nobody looks at {name}. Everyone is thinking the same thing. What if we are wrong?',
      'Tidak ada yang berani menatap {name}. Semua memikirkan hal yang sama. Bagaimana kalau kita salah?',
    ],
    [
      '{name} walks to the forest alone. At the last tree, {name} turns around and smiles.',
      '{name} berjalan ke hutan sendirian. Di pohon terakhir, {name} menoleh dan tersenyum.',
    ],
    [
      '{name} leaves the house keys on the table and says only one thing: "You will need me tonight."',
      '{name} meninggalkan kunci rumah di meja dan hanya mengatakan satu hal: "Kalian akan membutuhkanku malam ini."',
    ],
    [
      'The gate closes behind {name}. The village feels safe again. It felt safe yesterday, too.',
      'Gerbang tertutup di belakang {name}. Desa terasa aman lagi. Kemarin juga terasa aman.',
    ],
    [
      'The meeting is over, and {name} has to go. Two neighbours are already talking about the empty house.',
      'Rapat selesai, dan {name} harus pergi. Dua tetangga sudah membicarakan rumah yang kosong itu.',
    ],
  ],
  noVote: [
    [
      'The village talked all day. Someone here is very happy about that.',
      'Warga berdiskusi seharian. Ada seseorang di sini yang senang sekali.',
    ],
    [
      'The meeting ends with no answer, like most meetings. Now it is getting dark.',
      'Rapat berakhir tanpa jawaban, seperti kebanyakan rapat. Sekarang hari mulai gelap.',
    ],
    [
      'We all go home and lock our doors. The danger has a key.',
      'Kita semua pulang dan mengunci pintu. Bahaya itu punya kuncinya.',
    ],
  ],
  endings: {
    village: [
      'The last werewolf is gone. The village can sleep again. But tonight, everyone still locks the door.',
      'Werewolf terakhir sudah pergi. Desa bisa tidur lagi. Tapi malam ini, semua orang tetap mengunci pintu.',
    ],
    wolves: [
      'The village is very quiet now. The houses are empty and the rent is cheap. New neighbours are coming next week.',
      'Desa ini sekarang sunyi sekali. Rumah-rumahnya kosong dan harga sewanya murah. Minggu depan, tetangga baru datang.',
    ],
    jester: [
      'The Jester laughs all the way to the gate. This was the plan from the first day. And the werewolves are still here.',
      'Si Jester tertawa sepanjang jalan ke gerbang. Ini rencananya sejak hari pertama. Dan para werewolf masih ada di sini.',
    ],
  },
  lines: {
    villager: [
      ['Where were you at midnight?', 'Kamu di mana tengah malam tadi?'],
      ['Your story is different from yesterday.', 'Ceritamu berbeda dari kemarin.'],
      ['You did not look surprised this morning.', 'Kamu tidak terlihat kaget tadi pagi.'],
      ['Who can prove that you were at home?', 'Siapa yang bisa membuktikan kamu ada di rumah?'],
      ['I want to believe you, but I cannot.', 'Aku ingin percaya padamu, tapi tidak bisa.'],
    ],
    werewolf: [
      ['I was at home. I have work tomorrow.', 'Aku di rumah. Besok aku kerja.'],
      ['I lost a friend too. Please be careful with your words.', 'Aku juga kehilangan teman. Tolong jaga ucapanmu.'],
      ['Think about it. Who talks the most here?', 'Coba pikirkan. Siapa yang paling banyak bicara di sini?'],
      ['If you are wrong, we lose a good person.', 'Kalau kamu salah, kita kehilangan orang baik.'],
      ['I understand why you suspect me. I would, too.', 'Aku mengerti kenapa kamu curiga. Aku juga akan begitu.'],
    ],
    seer: [
      ['I cannot explain it, but look at this person carefully.', 'Aku tidak bisa menjelaskannya, tapi perhatikan orang ini baik-baik.'],
      ['Ask that question again, and listen to the answer.', 'Tanyakan lagi, lalu dengarkan jawabannya.'],
      ['Someone here is lying. I am quite sure.', 'Ada yang berbohong di sini. Aku cukup yakin.'],
      ['Remember what I said if I am gone tomorrow.', 'Ingat ucapanku kalau besok aku tidak ada.'],
    ],
    guardian: [
      ['We have no proof. Let us wait.', 'Kita tidak punya bukti. Ayo tunggu dulu.'],
      ['This person helped us yesterday. Did you forget?', 'Orang ini membantu kita kemarin. Kamu lupa?'],
      ['Who is in danger tonight? Think about that.', 'Siapa yang dalam bahaya malam ini? Pikirkan itu.'],
      ['Fear makes us choose badly.', 'Rasa takut membuat kita salah memilih.'],
    ],
    hunter: [
      ['Choose me, and you will regret it.', 'Pilih aku, dan kamu akan menyesal.'],
      ['I do not forget faces.', 'Aku tidak pernah lupa wajah orang.'],
      ['Look at me and say it again.', 'Tatap aku dan katakan sekali lagi.'],
      ['I am not afraid of the night.', 'Aku tidak takut malam hari.'],
    ],
    witch: [
      ['Something about last night does not make sense.', 'Ada yang tidak masuk akal soal tadi malam.'],
      ['Some secrets keep us alive.', 'Ada rahasia yang membuat kita tetap hidup.'],
      ['I heard something, but I need more time.', 'Aku mendengar sesuatu, tapi aku butuh waktu.'],
      ['Be careful what you drink tonight.', 'Hati-hati dengan minumanmu malam ini.'],
    ],
    jester: [
      ['Yes, I was outside. Why do you ask?', 'Ya, aku di luar. Kenapa kamu bertanya?'],
      ['I cannot tell you what I did last night.', 'Aku tidak bisa bilang apa yang kulakukan tadi malam.'],
      ['My shoes are dirty. It means nothing.', 'Sepatuku kotor. Itu tidak berarti apa-apa.'],
      ['Maybe you should be afraid of me.', 'Mungkin kamu harus takut padaku.'],
    ],
  },
}
