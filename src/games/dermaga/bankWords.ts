/**
 * Kata bantu untuk tiap pertanyaan siap pakai, dicocokkan lewat teks Inggris pertanyaannya.
 * Enam per pertanyaan, campuran untuk bertanya dan menjawab. Tulis "English = Indonesia", pisahkan dengan " | ".
 */
export const WORDS: Record<string, string> = {
  // ---------- beginner ----------
  'What is your favorite food?':
    'spicy = pedas | sweet = manis | homemade = buatan rumah | recipe = resep | taste = rasa | try = mencoba',
  'What do you usually do on Sunday morning?':
    'sleep in = bangun siang | clean the house = membersihkan rumah | go for a walk = jalan-jalan | exercise = olahraga | relax = bersantai | together = bersama',
  'Do you prefer the beach or the mountains? Why?':
    'swim = berenang | hike = mendaki | sand = pasir | view = pemandangan | fresh air = udara segar | quiet = tenang',
  'What is something that always makes you happy?':
    'smile = tersenyum | laugh = tertawa | friends = teman-teman | surprise = kejutan | feel better = merasa lebih baik | simple = sederhana',
  'How do you go to school or work?':
    'by motorbike = naik motor | on foot = jalan kaki | traffic jam = macet | far = jauh | near = dekat | arrive = tiba',
  'Cats or dogs? Which one do you like more?':
    'cute = lucu | friendly = ramah | loyal = setia | lazy = malas | take care of = merawat | play with = bermain dengan',
  'If you had a free day tomorrow, what would you do?':
    'day off = hari libur | stay at home = di rumah saja | hang out = nongkrong | take a nap = tidur siang | visit = mengunjungi | plan = rencana',
  'What is your favorite place in your city?':
    'park = taman | crowded = ramai | peaceful = damai | cheap = murah | meet friends = bertemu teman | near my house = dekat rumahku',
  'What do you do to relax after a long day?':
    'tired = lelah | take a shower = mandi | lie down = berbaring | listen to music = mendengarkan musik | chat = mengobrol | calm = tenang',
  'Breakfast at home or breakfast outside?':
    'fried rice = nasi goreng | egg = telur | hungry = lapar | in a hurry = terburu-buru | skip breakfast = tidak sarapan | healthy = sehat',
  'What song do you listen to a lot these days?':
    'singer = penyanyi | lyrics = lirik | melody = melodi | slow = pelan | sing along = ikut bernyanyi | remind me of = mengingatkanku pada',
  'If you could have any animal as a pet, what would you choose?':
    'wild = liar | gentle = lembut | feed = memberi makan | cage = kandang | clever = pintar | dangerous = berbahaya',
  'What do you usually eat when it rains?':
    'soup = sup | instant noodles = mi instan | warm = hangat | cold = dingin | snack = camilan | stay inside = di dalam rumah',
  'Morning or night: when do you feel more active?':
    'wake up early = bangun pagi | stay up late = begadang | energy = tenaga | sleepy = mengantuk | focus = fokus | quiet = sepi',
  'What is one thing in your bag right now?':
    'wallet = dompet | keys = kunci | charger = pengisi daya | important = penting | carry = membawa | forget = lupa',
  'If you could eat only one food for a week, what would it be?':
    'bored = bosan | delicious = enak | easy to cook = mudah dimasak | full = kenyang | vegetables = sayuran | never get tired of = tidak pernah bosan dengan',
  'What do you do first when you wake up?':
    'alarm = alarm | check my phone = mengecek HP | drink water = minum air | make the bed = merapikan tempat tidur | brush my teeth = sikat gigi | right away = langsung',
  'Movies at home or at the cinema?':
    'big screen = layar besar | ticket = tiket | popcorn = popcorn | comfortable = nyaman | pause = menjeda | scary = menakutkan',
  'What is a hobby you enjoy?':
    'free time = waktu luang | draw = menggambar | cook = memasak | practice = berlatih | fun = seru | start = memulai',
  'If you could visit any city tomorrow, where would you go?':
    'famous = terkenal | food = makanan | weather = cuaca | take photos = berfoto | plane = pesawat | dream = impian',

  // ---------- intermediate ----------
  'Tell me about a trip you will never forget.':
    'destination = tujuan | scenery = pemandangan | get lost = tersesat | unexpected = tidak terduga | local food = makanan khas | memorable = berkesan',
  'What is the best gift you have ever received?':
    'thoughtful = penuh perhatian | wrap = membungkus | surprised = terkejut | meaningful = bermakna | handmade = buatan tangan | keep = menyimpan',
  'How do you usually spend your weekend, and how would you like to spend it?':
    'chores = pekerjaan rumah | catch up on sleep = membalas kurang tidur | productive = produktif | get away = pergi sejenak | spend time with = menghabiskan waktu dengan | instead = sebagai gantinya',
  'Would you rather travel alone or with a group? Why?':
    'freedom = kebebasan | share the cost = berbagi biaya | lonely = kesepian | schedule = jadwal | safer = lebih aman | make decisions = mengambil keputusan',
  'Tell me about a time you learned something new and difficult.':
    'give up = menyerah | make mistakes = membuat kesalahan | patient = sabar | improve = menjadi lebih baik | at first = awalnya | finally = akhirnya',
  'If you could have dinner with any famous person, who would it be?':
    'admire = mengagumi | inspiring = menginspirasi | career = karier | ask about = bertanya tentang | nervous = gugup | advice = nasihat',
  'What app on your phone do you use the most?':
    'useful = berguna | scroll = menggulir layar | addicted = kecanduan | screen time = lama memakai layar | notification = pemberitahuan | delete = menghapus',
  'What is a funny thing that happened to you recently?':
    'embarrassing = memalukan | by accident = tidak sengaja | suddenly = tiba-tiba | burst out laughing = tertawa terbahak-bahak | realize = menyadari | in front of everyone = di depan semua orang',
  'Would you rather live in a big city or a small town?':
    'noisy = bising | pollution = polusi | opportunity = kesempatan | neighbors = tetangga | cost of living = biaya hidup | slow pace = ritme hidup yang santai',
  'If you could learn any skill in one day, what would you choose?':
    'musical instrument = alat musik | impress = membuat kagum | talent = bakat | coding = membuat program | right away = langsung | come in handy = berguna',
  'Tell me about a person who helped you a lot.':
    'support = mendukung | grateful = bersyukur | kind = baik hati | encourage = menyemangati | difficult time = masa sulit | pay back = membalas',
  "What do you do when you can't sleep?":
    'overthink = berpikir berlebihan | turn off the light = mematikan lampu | breathe slowly = bernapas pelan | caffeine = kafein | wide awake = sama sekali tidak mengantuk | fall asleep = tertidur',
  'What makes a good friend?':
    'honest = jujur | trust = percaya | listen = mendengarkan | keep a secret = menjaga rahasia | reliable = bisa diandalkan | through good and bad times = dalam suka dan duka',
  'What is something you were afraid of as a child?':
    'darkness = kegelapan | ghost = hantu | thunder = petir | hide = bersembunyi | imagine = membayangkan | get over it = mengatasinya',
  'Would you rather cook at home or eat out?':
    'ingredients = bahan-bahan | save money = menghemat uang | wash the dishes = mencuci piring | convenient = praktis | portion = porsi | atmosphere = suasana',
  'If you could change one thing about your daily routine, what would it be?':
    'habit = kebiasaan | waste time = membuang waktu | wake up earlier = bangun lebih awal | busy = sibuk | balance = keseimbangan | make time for = meluangkan waktu untuk',
  'How do you usually celebrate your birthday?':
    'celebrate = merayakan | candles = lilin | treat = mentraktir | invite = mengundang | gather = berkumpul | make a wish = mengucapkan harapan',
  'Tell me about a time you got lost.':
    'direction = arah | map = peta | panic = panik | ask a stranger = bertanya kepada orang asing | wrong turn = salah belok | find my way = menemukan jalan',
  'What is the best age to be? Why?':
    'childhood = masa kecil | adult = orang dewasa | responsibility = tanggung jawab | independent = mandiri | experience = pengalaman | carefree = tanpa beban',
  'If you could live in any time in history, when would it be?':
    'kingdom = kerajaan | century = abad | technology = teknologi | traditional = tradisional | witness = menyaksikan | without electricity = tanpa listrik',

  // ---------- advanced ----------
  'Should schools teach more life skills, like cooking or managing time?':
    'curriculum = kurikulum | practical = praktis | prepare for = mempersiapkan diri untuk | essential = sangat penting | academic = akademis | on the other hand = di sisi lain',
  'Is it better to be good at many things or excellent at one thing?':
    'versatile = serbabisa | specialist = ahli di satu bidang | expertise = keahlian | adapt = beradaptasi | stand out = menonjol | it depends on = tergantung pada',
  'If phones disappeared for a month, how would your life change?':
    'rely on = bergantung pada | distraction = gangguan | face to face = tatap muka | keep in touch = tetap berhubungan | relieved = lega | miss out = ketinggalan',
  'Tell me about a decision that changed your direction in life.':
    'turning point = titik balik | hesitate = ragu-ragu | take a risk = mengambil risiko | regret = menyesal | consequence = akibat | looking back = kalau diingat lagi',
  'Do you think people today are more connected or more lonely?':
    'isolated = terasing | meaningful = bermakna | superficial = dangkal | interact = berinteraksi | sense of community = rasa kebersamaan | to be honest = sejujurnya',
  'If you could give your younger self one piece of advice, what would it be?':
    'worry less = jangan terlalu khawatir | believe in yourself = percaya pada diri sendiri | mistake = kesalahan | opportunity = kesempatan | take it easy = santai saja | in the long run = dalam jangka panjang',
  'What makes a city a great place to live?':
    'public transport = transportasi umum | green space = ruang hijau | affordable = terjangkau | walkable = nyaman untuk pejalan kaki | diverse = beragam | infrastructure = infrastruktur',
  'Tell me about a time you changed your mind about something important.':
    'point of view = sudut pandang | convince = meyakinkan | assume = berasumsi | open-minded = berpikiran terbuka | evidence = bukti | turn out = ternyata',
  'Is failure a good teacher?':
    'setback = kemunduran | resilient = tangguh | learn from = belajar dari | bounce back = bangkit lagi | discouraged = patah semangat | valuable lesson = pelajaran berharga',
  'If you could create a new public holiday, what would it celebrate?':
    'honor = menghormati | appreciate = menghargai | tradition = tradisi | raise awareness = meningkatkan kesadaran | nationwide = di seluruh negeri | take place = berlangsung',
  'Should everyone learn a second language?':
    'fluent = fasih | mother tongue = bahasa ibu | broaden your horizons = memperluas wawasan | cultural = berkaitan dengan budaya | advantage = keuntungan | mandatory = wajib',
  'What is a small habit that has made a big difference in your life?':
    'consistent = konsisten | routine = rutinitas | gradually = sedikit demi sedikit | discipline = disiplin | stick to = tetap menjalankan | benefit = manfaat',
  'If robots did all the housework, how would you use the free time?':
    'household chores = pekerjaan rumah tangga | pursue a hobby = menekuni hobi | efficient = efisien | get lazy = jadi malas | quality time = waktu berkualitas | take over = mengambil alih',
  'Is it better to plan your holiday in detail or just go with the flow?':
    'itinerary = rencana perjalanan | spontaneous = spontan | flexible = fleksibel | book in advance = memesan jauh hari | stressful = bikin stres | make the most of = memanfaatkan sebaik mungkin',
  'Tell me about a book, film, or series that stayed in your mind.':
    'plot = alur cerita | character = tokoh | ending = akhir cerita | moving = mengharukan | relate to = merasa terhubung dengan | thought-provoking = membuat berpikir',
  'What is one invention the world could live without?':
    'unnecessary = tidak perlu | harmful = merugikan | replace = menggantikan | convenience = kemudahan | get rid of = menyingkirkan | overrated = terlalu dibesar-besarkan',
  'If you could swap jobs with anyone for a week, whose job would you take?':
    'demanding = berat dan menuntut | behind the scenes = di balik layar | challenge = tantangan | responsibilities = tanggung jawab | curious about = penasaran tentang | in their shoes = di posisi mereka',
  'Does social media show real life?':
    'filter = filter | authentic = apa adanya | compare = membandingkan | highlight = momen terbaik | misleading = menyesatkan | to some extent = sampai batas tertentu',
  'Tell me about a moment when you felt really proud of yourself.':
    'achievement = pencapaian | effort = usaha | overcome = mengatasi | pay off = membuahkan hasil | recognition = pengakuan | against all odds = meskipun sangat sulit',
  'If you could master any language overnight, which one would you choose?':
    'pronunciation = pengucapan | native speaker = penutur asli | accent = aksen | communicate = berkomunikasi | sign language = bahasa isyarat | open doors = membuka peluang',
}
