import type { Level, TargetLang } from '../island-hopping/types'
import type { Bi, ExpertCard } from './types'

/**
 * Bank kartu pakar siap pakai, dipakai tanpa AI. Bidangnya lucu dan aman untuk kelas:
 * tidak menyentuh agama, politik, pacar, penghasilan, tubuh, atau masalah keluarga.
 * Tiap baris: level, gelar, tiga hasil penelitian, dua pertanyaan pembawa acara.
 * Setiap teks ditulis [English, Indonesia].
 */
type Pair = [string, string]
type Row = [Level, Pair, [Pair, Pair, Pair], [Pair, Pair]]

const ROWS: Row[] = [
  // ---------- beginner: benda dan kebiasaan sehari-hari ----------
  ['beginner', ['Breakfast Expert', 'Pakar Sarapan'], [
    ['People who eat breakfast smile more.', 'Orang yang sarapan lebih sering tersenyum.'],
    ['The best breakfast is ready in five minutes.', 'Sarapan terbaik siap dalam lima menit.'],
    ['Bread is happier with butter.', 'Roti lebih bahagia kalau diberi mentega.'],
  ], [
    ['What is the perfect breakfast?', 'Seperti apa sarapan yang sempurna?'],
    ['What happens if people skip breakfast?', 'Apa yang terjadi kalau orang tidak sarapan?'],
  ]],
  ['beginner', ['Sleeping Champion', 'Juara Tidur'], [
    ['You can sleep anywhere if you are tired enough.', 'Kamu bisa tidur di mana saja kalau cukup lelah.'],
    ['Cats are the best sleep teachers.', 'Kucing adalah guru tidur terbaik.'],
    ['A pillow is your best friend.', 'Bantal adalah sahabat terbaikmu.'],
  ], [
    ['How many hours do you sleep every day?', 'Berapa jam kamu tidur setiap hari?'],
    ['What is your secret for a good sleep?', 'Apa rahasiamu supaya tidur nyenyak?'],
  ]],
  ['beginner', ['Umbrella Expert', 'Pakar Payung'], [
    ['Most people lose one umbrella every year.', 'Kebanyakan orang kehilangan satu payung setiap tahun.'],
    ['A yellow umbrella makes rain feel warmer.', 'Payung kuning membuat hujan terasa lebih hangat.'],
    ['Umbrellas are also good for sunny days.', 'Payung juga bagus untuk hari yang panas.'],
  ], [
    ['Why do people always forget their umbrellas?', 'Kenapa orang selalu lupa membawa payung?'],
    ['What is the best color for an umbrella?', 'Apa warna terbaik untuk payung?'],
  ]],
  ['beginner', ['Fried Rice Professor', 'Profesor Nasi Goreng'], [
    ['Fried rice tastes better at night.', 'Nasi goreng lebih enak dimakan malam hari.'],
    ["Yesterday's rice is the best rice for it.", 'Nasi kemarin adalah nasi terbaik untuk nasi goreng.'],
    ['An egg on top makes it perfect.', 'Telur di atasnya membuatnya sempurna.'],
  ], [
    ['How do you make the best fried rice?', 'Bagaimana cara membuat nasi goreng terbaik?'],
    ['Why is fried rice better at night?', 'Kenapa nasi goreng lebih enak di malam hari?'],
  ]],
  ['beginner', ['Expert in Lost Socks', 'Pakar Kaus Kaki Hilang'], [
    ['Washing machines love to eat socks.', 'Mesin cuci suka memakan kaus kaki.'],
    ['Every house has a secret place for socks.', 'Setiap rumah punya tempat rahasia untuk kaus kaki.'],
    ['Odd socks are more fun.', 'Kaus kaki yang tidak sepasang lebih seru.'],
  ], [
    ['Where do lost socks go?', 'Ke mana perginya kaus kaki yang hilang?'],
    ['How can we keep our socks together?', 'Bagaimana cara menjaga kaus kaki tetap sepasang?'],
  ]],
  ['beginner', ['Cat Language Teacher', 'Guru Bahasa Kucing'], [
    ["Cats say 'meow' in ten different ways.", "Kucing mengucapkan 'meong' dengan sepuluh cara berbeda."],
    ["A slow blink means 'I like you'.", "Kedipan pelan artinya 'aku suka kamu'."],
    ['Cats understand people, but they do not care.', 'Kucing mengerti manusia, tapi mereka tidak peduli.'],
  ], [
    ["How do you say 'hello' in cat language?", "Bagaimana cara bilang 'halo' dalam bahasa kucing?"],
    ['What do cats talk about?', 'Kucing membicarakan apa?'],
  ]],
  ['beginner', ['Rain Expert', 'Pakar Hujan'], [
    ['Rain always comes when you wash your motorbike.', 'Hujan selalu datang saat kamu mencuci motor.'],
    ['The sound of rain helps people sleep.', 'Suara hujan membantu orang tidur.'],
    ['Hot drinks taste better on rainy days.', 'Minuman hangat terasa lebih enak saat hujan.'],
  ], [
    ['Why does it always rain after we wash our motorbike?', 'Kenapa selalu hujan setelah kita mencuci motor?'],
    ['What is the best thing to do on a rainy day?', 'Apa hal terbaik yang bisa dilakukan saat hujan?'],
  ]],
  ['beginner', ['Sandal Scientist', 'Ilmuwan Sandal'], [
    ['Sandals are the most comfortable shoes in the world.', 'Sandal adalah alas kaki paling nyaman di dunia.'],
    ['One sandal always disappears first.', 'Satu sandal selalu hilang lebih dulu.'],
    ['Blue sandals are the most popular.', 'Sandal biru adalah yang paling populer.'],
  ], [
    ['Why are sandals better than shoes?', 'Kenapa sandal lebih baik daripada sepatu?'],
    ['What should we do if we lose one sandal?', 'Apa yang harus kita lakukan kalau satu sandal hilang?'],
  ]],
  ['beginner', ['Instant Noodle Expert', 'Pakar Mi Instan'], [
    ['Three minutes is the perfect cooking time.', 'Tiga menit adalah waktu memasak yang sempurna.'],
    ['Noodles taste better at midnight.', 'Mi terasa lebih enak tengah malam.'],
    ['Adding an egg makes people happier.', 'Menambah telur membuat orang lebih bahagia.'],
  ], [
    ['What is your favorite way to cook noodles?', 'Bagaimana cara favoritmu memasak mi?'],
    ['What do you add to your noodles?', 'Apa yang kamu tambahkan ke mimu?'],
  ]],
  ['beginner', ['Alarm Clock Doctor', 'Dokter Jam Weker'], [
    ["Most people press 'snooze' three times.", "Kebanyakan orang menekan tombol 'tunda' tiga kali."],
    ['Alarm clocks feel sad when we ignore them.', 'Jam weker merasa sedih kalau kita mengabaikannya.'],
    ['A funny alarm sound helps you wake up.', 'Bunyi alarm yang lucu membantumu bangun.'],
  ], [
    ['Why is it so hard to wake up in the morning?', 'Kenapa bangun pagi itu sulit sekali?'],
    ['What is the best alarm sound?', 'Apa bunyi alarm terbaik?'],
  ]],
  ['beginner', ['Expert in Weekends', 'Pakar Akhir Pekan'], [
    ['Saturday feels shorter than Monday.', 'Hari Sabtu terasa lebih pendek daripada hari Senin.'],
    ['The best weekend plan is no plan.', 'Rencana akhir pekan terbaik adalah tidak punya rencana.'],
    ['People smile more on Friday afternoon.', 'Orang lebih banyak tersenyum di Jumat sore.'],
  ], [
    ['What is the perfect weekend?', 'Seperti apa akhir pekan yang sempurna?'],
    ['Why do weekends go so fast?', 'Kenapa akhir pekan cepat sekali berlalu?'],
  ]],
  ['beginner', ['Ice Cream Tester', 'Penguji Es Krim'], [
    ['Chocolate ice cream is the most popular in the world.', 'Es krim cokelat adalah yang paling populer di dunia.'],
    ['Ice cream melts faster when you are hungry.', 'Es krim meleleh lebih cepat saat kamu lapar.'],
    ['Eating ice cream in the rain is a great idea.', 'Makan es krim saat hujan adalah ide bagus.'],
  ], [
    ['What does your job look like every day?', 'Seperti apa pekerjaanmu setiap hari?'],
    ['What is the strangest ice cream flavor you tried?', 'Rasa es krim teraneh apa yang pernah kamu coba?'],
  ]],
  ['beginner', ['Mosquito Expert', 'Pakar Nyamuk'], [
    ['Mosquitoes like some people more than others.', 'Nyamuk lebih suka orang tertentu.'],
    ['Mosquitoes sing near your ear on purpose.', 'Nyamuk sengaja bernyanyi di dekat telingamu.'],
    ['Mosquitoes are most active at night.', 'Nyamuk paling aktif di malam hari.'],
  ], [
    ['Why do mosquitoes like to sing near our ears?', 'Kenapa nyamuk suka bernyanyi di dekat telinga kita?'],
    ['How can we be friends with mosquitoes?', 'Bagaimana cara berteman dengan nyamuk?'],
  ]],
  ['beginner', ['Traffic Jam Expert', 'Pakar Macet'], [
    ['Traffic is always worse when you are late.', 'Jalanan selalu lebih macet saat kamu terlambat.'],
    ['Singing in the car makes traffic jams feel shorter.', 'Bernyanyi di mobil membuat macet terasa lebih singkat.'],
    ['The other lane always moves faster.', 'Jalur sebelah selalu bergerak lebih cepat.'],
  ], [
    ['What do you do in a traffic jam?', 'Apa yang kamu lakukan saat terjebak macet?'],
    ['How can we stop traffic jams forever?', 'Bagaimana cara menghentikan macet selamanya?'],
  ]],
  ['beginner', ['Phone Battery Doctor', 'Dokter Baterai HP'], [
    ['Phone batteries die faster when you need them.', 'Baterai HP lebih cepat habis saat kamu membutuhkannya.'],
    ['Ten percent is the most stressful number.', 'Sepuluh persen adalah angka yang paling bikin panik.'],
    ['Every bag needs a power bank.', 'Setiap tas butuh power bank.'],
  ], [
    ['Why does my battery die so fast?', 'Kenapa baterai HP-ku cepat sekali habis?'],
    ['What should we do when the battery is low?', 'Apa yang harus dilakukan saat baterai hampir habis?'],
  ]],

  // ---------- intermediate: bidang yang aneh tapi masih akrab ----------
  ['intermediate', ['Expert in Queuing', 'Pakar Antre'], [
    ['The shortest line is never the fastest.', 'Antrean terpendek tidak pernah yang paling cepat.'],
    ['People in a queue become friends after twenty minutes.', 'Orang yang antre jadi berteman setelah dua puluh menit.'],
    ['Standing behind a tall person makes the wait feel longer.', 'Berdiri di belakang orang tinggi membuat waktu tunggu terasa lebih lama.'],
  ], [
    ['How did you become an expert in queuing?', 'Bagaimana kamu bisa menjadi pakar antre?'],
    ['What is the worst mistake people make in a queue?', 'Apa kesalahan terbesar orang saat antre?'],
  ]],
  ['intermediate', ['Plant Conversation Specialist', 'Spesialis Ngobrol dengan Tanaman'], [
    ['Plants grow faster when you tell them jokes.', 'Tanaman tumbuh lebih cepat kalau kamu memberinya lelucon.'],
    ['Cactuses are the grumpiest plants.', 'Kaktus adalah tanaman yang paling mudah ngambek.'],
    ['Most plants prefer pop music.', 'Kebanyakan tanaman lebih suka musik pop.'],
  ], [
    ['What do plants usually talk about?', 'Biasanya tanaman membicarakan apa?'],
    ['Can you show us how to talk to a plant?', 'Bisa tunjukkan cara mengajak tanaman ngobrol?'],
  ]],
  ['intermediate', ['Expert in Perfect Selfies', 'Pakar Swafoto Sempurna'], [
    ['The best light for a selfie comes at five in the afternoon.', 'Cahaya terbaik untuk swafoto datang jam lima sore.'],
    ['People take about ten photos before choosing one.', 'Orang mengambil sekitar sepuluh foto sebelum memilih satu.'],
    ['A selfie with a cat gets more likes.', 'Swafoto bersama kucing mendapat lebih banyak like.'],
  ], [
    ['What is the secret of a perfect selfie?', 'Apa rahasia swafoto yang sempurna?'],
    ['What was the funniest selfie you have ever taken?', 'Seperti apa swafoto paling lucu yang pernah kamu ambil?'],
  ]],
  ['intermediate', ['Lazy Cat Researcher', 'Peneliti Kucing Pemalas'], [
    ['Cats sleep sixteen hours a day and still look tired.', 'Kucing tidur enam belas jam sehari dan tetap terlihat lelah.'],
    ['A cat always sits on the paper you need.', 'Kucing selalu duduk di atas kertas yang kamu butuhkan.'],
    ['Cats pretend to be lazy, but they are planning something.', 'Kucing pura-pura malas, padahal sedang merencanakan sesuatu.'],
  ], [
    ['What are cats planning?', 'Apa yang sedang direncanakan kucing?'],
    ['What did you learn from watching lazy cats?', 'Apa yang kamu pelajari dari mengamati kucing pemalas?'],
  ]],
  ['intermediate', ['Expert in Group Chats', 'Pakar Grup Chat'], [
    ['Every group chat has one person who never replies.', 'Setiap grup chat punya satu orang yang tidak pernah membalas.'],
    ['Most messages are sent after ten at night.', 'Kebanyakan pesan dikirim setelah jam sepuluh malam.'],
    ['One sticker can replace a hundred words.', 'Satu stiker bisa menggantikan seratus kata.'],
  ], [
    ['What kinds of people are in every group chat?', 'Ada tipe orang seperti apa saja di setiap grup chat?'],
    ['What is the golden rule of group chats?', 'Apa aturan emas di grup chat?'],
  ]],
  ['intermediate', ['Street Food Detective', 'Detektif Jajanan Kaki Lima'], [
    ['The best food stalls have no name.', 'Warung terenak biasanya tidak punya nama.'],
    ['A long line means the food is delicious.', 'Antrean panjang berarti makanannya enak.'],
    ['Food tastes better when you eat it standing up.', 'Makanan terasa lebih enak kalau dimakan sambil berdiri.'],
  ], [
    ['How do you find the best street food?', 'Bagaimana caramu menemukan jajanan terenak?'],
    ['What was your most difficult case?', 'Kasus apa yang paling sulit kamu pecahkan?'],
  ]],
  ['intermediate', ['Expert in Waking Up Late', 'Pakar Bangun Kesiangan'], [
    ["'Five more minutes' usually means thirty minutes.", "'Lima menit lagi' biasanya berarti tiga puluh menit."],
    ['Late people are the fastest at getting dressed.', 'Orang yang kesiangan paling cepat berpakaian.'],
    ['The bed is warmer when you have to leave it.', 'Kasur terasa lebih hangat saat kamu harus meninggalkannya.'],
  ], [
    ['What excuse do you use when you are late?', 'Alasan apa yang kamu pakai saat terlambat?'],
    ['Can you teach us how to get ready in five minutes?', 'Bisa ajari kami cara bersiap dalam lima menit?'],
  ]],
  ['intermediate', ['Weather Forecaster for Ants', 'Peramal Cuaca untuk Semut'], [
    ['Ants know it will rain one day before people do.', 'Semut tahu akan hujan sehari lebih cepat daripada manusia.'],
    ['A drop of water is a flood for an ant.', 'Setetes air adalah banjir bagi semut.'],
    ['Ants never complain about the weather.', 'Semut tidak pernah mengeluh soal cuaca.'],
  ], [
    ['How do you tell the weather to ants?', 'Bagaimana caramu menyampaikan cuaca kepada semut?'],
    ['What is the weather like for ants today?', 'Bagaimana cuaca untuk semut hari ini?'],
  ]],
  ['intermediate', ['Expert in Hiccups', 'Pakar Cegukan'], [
    ['Hiccups always come at the worst time.', 'Cegukan selalu datang di saat yang paling tidak tepat.'],
    ['Surprising someone stops hiccups only half the time.', 'Mengagetkan orang hanya menghentikan cegukan separuh waktu.'],
    ['Drinking water upside down is the best cure.', 'Minum air sambil menunduk adalah obat terbaik.'],
  ], [
    ['What is the best way to stop hiccups?', 'Apa cara terbaik untuk menghentikan cegukan?'],
    ['When did you have your funniest hiccups?', 'Kapan kamu mengalami cegukan paling lucu?'],
  ]],
  ['intermediate', ['Remote Control Finder', 'Pencari Remot TV'], [
    ['Remote controls hide under sofa cushions most of the time.', 'Remot TV paling sering bersembunyi di bawah bantal sofa.'],
    ['The remote disappears just before your favorite show.', 'Remot menghilang tepat sebelum acara favoritmu mulai.'],
    ['Whoever holds the remote is the boss of the room.', 'Siapa yang memegang remot adalah bos di ruangan itu.'],
  ], [
    ['Where is the strangest place you found a remote?', 'Di mana tempat teraneh kamu menemukan remot?'],
    ['How can we stop remotes from disappearing?', 'Bagaimana cara supaya remot tidak hilang lagi?'],
  ]],
  ['intermediate', ['Expert in Bad Jokes', 'Pakar Lelucon Garing'], [
    ['A bad joke is funnier the second time.', 'Lelucon garing lebih lucu kalau diceritakan dua kali.'],
    ['People laugh at bad jokes to be polite.', 'Orang tertawa pada lelucon garing supaya sopan.'],
    ['Silence after a joke is also a kind of applause.', 'Hening setelah lelucon juga semacam tepuk tangan.'],
  ], [
    ['Can you tell us your best bad joke?', 'Bisa ceritakan lelucon garing terbaikmu?'],
    ['Why do bad jokes still make people laugh?', 'Kenapa lelucon garing tetap bikin orang tertawa?'],
  ]],
  ['intermediate', ['Expert in Elevators', 'Pakar Lift'], [
    ['Pressing the button many times does not make the elevator faster.', 'Menekan tombol berkali-kali tidak membuat lift lebih cepat.'],
    ['Nobody knows where to look in an elevator.', 'Tidak ada yang tahu harus melihat ke mana di dalam lift.'],
    ['Elevator music makes people calmer.', 'Musik di lift membuat orang lebih tenang.'],
  ], [
    ['What should people do inside an elevator?', 'Apa yang sebaiknya dilakukan orang di dalam lift?'],
    ['Why do people press the button many times?', 'Kenapa orang menekan tombolnya berkali-kali?'],
  ]],
  ['intermediate', ['Professional Napping Coach', 'Pelatih Tidur Siang'], [
    ['The perfect nap is twenty minutes long.', 'Tidur siang yang sempurna berdurasi dua puluh menit.'],
    ['Napping after lunch makes people kinder.', 'Tidur siang setelah makan membuat orang lebih ramah.'],
    ['You can practice napping like a sport.', 'Tidur siang bisa dilatih seperti olahraga.'],
  ], [
    ['What does a napping training look like?', 'Seperti apa latihan tidur siang?'],
    ['What is the most difficult place to take a nap?', 'Di mana tempat paling sulit untuk tidur siang?'],
  ]],
  ['intermediate', ['Expert in Bubble Wrap', 'Pakar Plastik Gelembung'], [
    ['Popping bubble wrap makes people happy for ten minutes.', 'Memecahkan plastik gelembung membuat orang bahagia selama sepuluh menit.'],
    ['Big bubbles are more satisfying than small ones.', 'Gelembung besar lebih memuaskan daripada yang kecil.'],
    ['Nobody can stop after popping just one.', 'Tidak ada yang bisa berhenti setelah memecahkan satu.'],
  ], [
    ['Why do people love popping bubble wrap?', 'Kenapa orang suka memecahkan plastik gelembung?'],
    ['What else can we do with bubble wrap?', 'Apa lagi yang bisa kita lakukan dengan plastik gelembung?'],
  ]],
  ['intermediate', ['Holiday Packing Expert', 'Pakar Berkemas untuk Liburan'], [
    ['People always pack three shirts they never wear.', 'Orang selalu membawa tiga kaus yang tidak pernah dipakai.'],
    ['You always forget your charger.', 'Kamu selalu lupa membawa charger.'],
    ['Rolling clothes saves half the space.', 'Menggulung baju menghemat setengah tempat.'],
  ], [
    ['What are the three things you always bring?', 'Apa tiga barang yang selalu kamu bawa?'],
    ['What was the strangest thing you ever packed?', 'Barang teraneh apa yang pernah kamu bawa saat liburan?'],
  ]],

  // ---------- advanced: bidang absurd yang butuh argumen ----------
  ['advanced', ['Professor of Procrastination Studies', 'Profesor Ilmu Menunda-nunda'], [
    ['Most great ideas appear five minutes before a deadline.', 'Kebanyakan ide hebat muncul lima menit sebelum tenggat.'],
    ['People who procrastinate clean their rooms better than anyone.', 'Orang yang suka menunda membersihkan kamar lebih rajin daripada siapa pun.'],
    ['Tomorrow is the most productive day that never comes.', 'Besok adalah hari paling produktif yang tidak pernah datang.'],
  ], [
    ['Is procrastination actually good for us?', 'Apakah menunda-nunda sebenarnya baik untuk kita?'],
    ['How would you convince a teacher that late homework is better?', 'Bagaimana caramu meyakinkan guru bahwa PR yang terlambat lebih baik?'],
  ]],
  ['advanced', ['Chief Scientist of Overthinking', 'Kepala Ilmuwan Overthinking'], [
    ['The average person replays one conversation forty times a day.', 'Rata-rata orang memutar ulang satu percakapan empat puluh kali sehari.'],
    ['Overthinkers make the best detectives.', 'Orang yang overthinking adalah detektif terbaik.'],
    ['Most worries never actually happen.', 'Kebanyakan kekhawatiran tidak pernah benar-benar terjadi.'],
  ], [
    ['Can overthinking ever be useful?', 'Apakah overthinking bisa berguna?'],
    ['What is your advice for someone who thinks too much?', 'Apa saranmu untuk orang yang terlalu banyak berpikir?'],
  ]],
  ['advanced', ['Historian of Lost Pens', 'Sejarawan Pulpen Hilang'], [
    ['No one in history has ever used up a whole pen.', 'Belum pernah ada orang dalam sejarah yang menghabiskan tinta satu pulpen.'],
    ['Borrowed pens never return to their owners.', 'Pulpen yang dipinjam tidak pernah kembali ke pemiliknya.'],
    ["Lost pens travel the world in other people's bags.", 'Pulpen yang hilang berkeliling dunia di tas orang lain.'],
  ], [
    ['Where do all the lost pens go?', 'Ke mana perginya semua pulpen yang hilang?'],
    ['Should borrowing pens be against the law?', 'Apakah meminjam pulpen sebaiknya dilarang hukum?'],
  ]],
  ['advanced', ['Ambassador of Small Talk', 'Duta Basa-basi'], [
    ['Talking about the weather prevents awkward silence in ninety percent of cases.', 'Membicarakan cuaca mencegah suasana canggung di sembilan puluh persen kasus.'],
    ['Small talk is the warm-up exercise of friendship.', 'Basa-basi adalah pemanasan sebelum persahabatan.'],
    ['People who hate small talk are secretly good at it.', 'Orang yang benci basa-basi diam-diam pandai melakukannya.'],
  ], [
    ['Why is small talk important?', 'Kenapa basa-basi itu penting?'],
    ['What is the worst small talk question you have ever heard?', 'Pertanyaan basa-basi terburuk apa yang pernah kamu dengar?'],
  ]],
  ['advanced', ['Philosopher of Leftover Food', 'Filsuf Makanan Sisa'], [
    ['Leftovers taste better the next day because they have had time to think.', 'Makanan sisa lebih enak keesokan harinya karena sudah sempat merenung.'],
    ['The last piece of food on a plate is never eaten.', 'Potongan terakhir di piring tidak pernah ada yang mengambil.'],
    ['Leftovers teach us patience.', 'Makanan sisa mengajarkan kita kesabaran.'],
  ], [
    ['Why does nobody take the last piece?', 'Kenapa tidak ada yang mau mengambil potongan terakhir?'],
    ['What can leftover food teach us about life?', 'Apa yang bisa diajarkan makanan sisa tentang hidup?'],
  ]],
  ['advanced', ['Director of the Institute of Awkward Silence', 'Direktur Lembaga Hening Canggung'], [
    ['An awkward silence feels ten times longer than it really is.', 'Hening canggung terasa sepuluh kali lebih lama dari aslinya.'],
    ['The first person to speak after a silence usually says something strange.', 'Orang pertama yang bicara setelah hening biasanya mengatakan hal aneh.'],
    ['Some silences are comfortable, but only between close friends.', 'Ada hening yang nyaman, tapi hanya di antara sahabat.'],
  ], [
    ['How can we escape an awkward silence?', 'Bagaimana cara keluar dari hening yang canggung?'],
    ['Is silence always a bad thing?', 'Apakah hening selalu hal yang buruk?'],
  ]],
  ['advanced', ['Professor of Time Travel Manners', 'Profesor Tata Krama Penjelajah Waktu'], [
    ['Time travelers should never tell people who wins the football match.', 'Penjelajah waktu tidak boleh memberi tahu siapa pemenang pertandingan sepak bola.'],
    ['The polite way to arrive is five minutes before you left.', 'Cara sopan untuk tiba adalah lima menit sebelum kamu berangkat.'],
    ['Bringing a modern phone to the past is very bad manners.', 'Membawa HP modern ke masa lalu adalah tindakan yang sangat tidak sopan.'],
  ], [
    ['What are the three golden rules for time travelers?', 'Apa tiga aturan emas untuk penjelajah waktu?'],
    ['Which time would you never recommend visiting, and why?', 'Masa apa yang tidak kamu sarankan untuk dikunjungi, dan kenapa?'],
  ]],
  ['advanced', ['Consultant for Unfinished Hobbies', 'Konsultan Hobi yang Tak Pernah Selesai'], [
    ['The average person starts five hobbies a year and finishes none.', 'Rata-rata orang memulai lima hobi setahun dan tidak menyelesaikan satu pun.'],
    ['Buying the equipment feels the same as doing the hobby.', 'Membeli peralatannya terasa sama dengan menjalani hobinya.'],
    ['Every guitar in the corner of a room has a sad story.', 'Setiap gitar di pojok kamar punya kisah sedih.'],
  ], [
    ['Why do people give up their hobbies so quickly?', 'Kenapa orang cepat menyerah pada hobinya?'],
    ['Which hobby is the hardest to finish?', 'Hobi apa yang paling sulit diselesaikan?'],
  ]],
  ['advanced', ['Expert in Robot Manners', 'Pakar Sopan Santun Robot'], [
    ["Robots that say 'please' get fixed faster.", "Robot yang bilang 'tolong' lebih cepat diperbaiki."],
    ['By 2050, robots will complain about humans.', 'Pada tahun 2050, robot akan mengeluh tentang manusia.'],
    ["People already say 'thank you' to their phones.", "Orang sudah mengucapkan 'terima kasih' kepada HP-nya."],
  ], [
    ['Should robots be polite to people, or people to robots?', 'Robot yang harus sopan kepada manusia, atau manusia kepada robot?'],
    ['What will robots complain about in the future?', 'Apa yang akan dikeluhkan robot di masa depan?'],
  ]],
  ['advanced', ['Professor of Supermarket Psychology', 'Profesor Psikologi Supermarket'], [
    ['Supermarkets put milk at the back so you walk past everything else.', 'Supermarket menaruh susu di bagian belakang supaya kamu melewati semua barang lain.'],
    ['Music in supermarkets is slow so people walk slowly.', 'Musik di supermarket dibuat pelan supaya orang berjalan pelan.'],
    ['Nobody leaves with only the thing they came for.', 'Tidak ada yang pulang hanya membawa barang yang ingin dibeli.'],
  ], [
    ['What tricks do supermarkets use on us?', 'Trik apa saja yang dipakai supermarket kepada kita?'],
    ['How can shoppers fight back?', 'Bagaimana cara pembeli melawan balik?'],
  ]],
  ['advanced', ['Expert in Translating Baby Talk', 'Pakar Penerjemah Bahasa Bayi'], [
    ['Babies speak a complete language that adults have forgotten.', 'Bayi berbicara dalam bahasa lengkap yang sudah dilupakan orang dewasa.'],
    ["'Ba-ba' has seventeen different meanings.", "'Ba-ba' punya tujuh belas arti berbeda."],
    ['Babies laugh at adults because we talk strangely.', 'Bayi menertawakan orang dewasa karena kita bicara dengan aneh.'],
  ], [
    ['What are babies really talking about?', 'Sebenarnya bayi membicarakan apa?'],
    ['Can you translate something a baby said for us?', 'Bisa terjemahkan sesuatu yang diucapkan bayi untuk kami?'],
  ]],
  ['advanced', ['Inventor of Useless Inventions', 'Penemu Penemuan Tak Berguna'], [
    ['My most famous invention is a fork for soup.', 'Penemuanku yang paling terkenal adalah garpu untuk makan sup.'],
    ['Useless inventions make people more creative.', 'Penemuan yang tak berguna membuat orang lebih kreatif.'],
    ['Every useful invention was useless at first.', 'Setiap penemuan yang berguna awalnya tidak berguna.'],
  ], [
    ['Which of your inventions are you most proud of?', 'Penemuan mana yang paling kamu banggakan?'],
    ['Why should the world care about useless inventions?', 'Kenapa dunia perlu peduli pada penemuan yang tak berguna?'],
  ]],
  ['advanced', ['Researcher of Movie Spoilers', 'Peneliti Spoiler Film'], [
    ['People who know the ending enjoy movies more.', 'Orang yang sudah tahu akhir cerita justru lebih menikmati film.'],
    ['Every friend group has one person who spoils everything.', 'Setiap kelompok teman punya satu orang yang suka membocorkan cerita.'],
    ['A spoiler hurts more than a sad ending.', 'Spoiler terasa lebih menyakitkan daripada akhir cerita yang sedih.'],
  ], [
    ['Are spoilers really that bad?', 'Apakah spoiler memang seburuk itu?'],
    ['What punishment should people who spoil movies get?', 'Hukuman apa yang pantas untuk orang yang membocorkan cerita film?'],
  ]],
  ['advanced', ['Professor of Excuses', 'Profesor Ilmu Alasan'], [
    ['A good excuse needs one small true detail.', 'Alasan yang bagus butuh satu detail kecil yang benar.'],
    ["'My internet was down' is the most used excuse in the world.", "'Internetku mati' adalah alasan yang paling banyak dipakai di dunia."],
    ['Long excuses are harder to believe than short ones.', 'Alasan yang panjang lebih sulit dipercaya daripada yang pendek.'],
  ], [
    ['What makes an excuse believable?', 'Apa yang membuat sebuah alasan bisa dipercaya?'],
    ['Is it ever okay to use an excuse?', 'Apakah memakai alasan itu kadang dibolehkan?'],
  ]],
  ['advanced', ['Ambassador of Morning People', 'Duta Orang Pagi'], [
    ['Morning people are happier, but nobody believes them.', 'Orang pagi lebih bahagia, tapi tidak ada yang percaya.'],
    ['Sunrise is the most underrated show on Earth.', 'Matahari terbit adalah pertunjukan paling diremehkan di bumi.'],
    ['Night people and morning people can never live together.', 'Orang malam dan orang pagi tidak akan pernah bisa hidup bersama.'],
  ], [
    ['How can you convince night people to wake up early?', 'Bagaimana caramu meyakinkan orang malam untuk bangun pagi?'],
    ['What do morning people do before everyone else wakes up?', 'Apa yang dilakukan orang pagi sebelum orang lain bangun?'],
  ]],
]

function bi([en, id]: Pair, target: TargetLang): Bi {
  return target === 'en' ? { text: en, translation: id } : { text: id, translation: en }
}

/** Semua kartu untuk satu bahasa dan level. Penandanya sama untuk kedua bahasa. */
export function bankCards(target: TargetLang, level: Level): ExpertCard[] {
  return ROWS.filter((r) => r[0] === level).map(([, title, findings, questions]) => ({
    id: `bank:${title[0]}`,
    title: bi(title, target),
    findings: findings.map((f) => bi(f, target)),
    hostQuestions: questions.map((q) => bi(q, target)),
  }))
}

/** Pertanyaan pembawa acara yang cocok untuk bidang apa pun. */
const GENERAL_QUESTIONS: Pair[] = [
  ['How did you become an expert in this field?', 'Bagaimana kamu bisa menjadi pakar di bidang ini?'],
  ['What is the most surprising thing you have discovered?', 'Apa hal paling mengejutkan yang pernah kamu temukan?'],
  ['What do people usually get wrong about it?', 'Apa yang biasanya disalahpahami orang tentang bidang ini?'],
]

/**
 * Kartu cadangan untuk bidang yang diketik moderator, dipakai saat kartu AI untuk bidang itu habis.
 * Bidangnya tidak diterjemahkan, jadi muncul apa adanya di kedua bahasa.
 */
export function customCard(field: string, target: TargetLang): ExpertCard {
  const title: Pair = [`Expert in ${field}`, `Pakar ${field}`]
  return {
    id: `custom:${field.toLowerCase()}`,
    title: bi(title, target),
    findings: [],
    hostQuestions: GENERAL_QUESTIONS.map((q) => bi(q, target)),
  }
}

/** Naskah pembuka untuk pembawa acara. Titik-titik diisi nama pemain yang jadi pakar. */
export function introLine(card: ExpertCard, target: TargetLang): Bi {
  const en = (title: string) => `Welcome to the show! Today's guest is our ${title}. Please give a big round of applause for…!`
  const id = (title: string) => `Selamat datang di acara kita! Tamu kita hari ini adalah ${title}. Mari beri tepuk tangan untuk…!`
  const { text, translation } = card.title
  return target === 'en'
    ? { text: en(text), translation: id(translation) }
    : { text: id(text), translation: en(translation) }
}

/** Ide pertanyaan untuk penonton, cocok untuk pakar apa pun. */
const AUDIENCE: Pair[] = [
  ['How did you become an expert?', 'Bagaimana kamu bisa menjadi pakar?'],
  ['What is the biggest mistake people make about this?', 'Apa kesalahan terbesar orang soal ini?'],
  ['Can you give us an example?', 'Bisa beri kami contoh?'],
  ['What is your next research about?', 'Penelitianmu berikutnya tentang apa?'],
  ['What advice do you have for us?', 'Apa saranmu untuk kami?'],
  ['Who taught you all this?', 'Siapa yang mengajarimu semua ini?'],
]

export function audienceIdeas(target: TargetLang): Bi[] {
  return AUDIENCE.map((p) => bi(p, target))
}

/** Pembuka jawaban supaya pakar terdengar yakin. */
const STARTERS: Pair[] = [
  ['Great question! Actually…', 'Pertanyaan bagus! Sebenarnya…'],
  ['Based on my research, …', 'Berdasarkan penelitianku, …'],
  ['Many people think…, but…', 'Banyak orang mengira…, padahal…'],
  ['Let me give you an example…', 'Biar kuberi contoh…'],
]

export function answerStarters(target: TargetLang): Bi[] {
  return STARTERS.map((p) => bi(p, target))
}
