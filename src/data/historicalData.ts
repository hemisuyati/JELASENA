import {
  AncientGuideIcon,
  DragKingdomItem,
  EvalQuestion,
  HeritageCategory,
  IntroOpenQuestion,
  KingdomDetail,
  LearningVideoChapter,
  NavMapItem,
  TugOfWarQuestion,
  TypingPracticeItem,
} from '../types/jelasena';

export const NAV_MAP_ITEMS: NavMapItem[] = [
  {
    id: 'beranda',
    orderLabel: '1',
    emoji: '🗺️',
    title: 'Beranda',
    shortDesc: 'Peta Utama Nusantara',
    functionDesc: 'Tempat menulis identitas penjelajah (Nama & Kelas) serta melihat seluruh rute peta belajar.',
  },
  {
    id: 'petunjuk',
    orderLabel: '2',
    emoji: '🧭',
    title: 'Petunjuk',
    shortDesc: 'Kompas Panduan Kuno',
    functionDesc: 'Mengenal arti ikon-ikon bersejarah dan cara memakai tombol Klik, Seret, serta Input Teks.',
  },
  {
    id: 'pendahuluan',
    orderLabel: '3',
    emoji: '📜',
    title: 'Pendahuluan',
    shortDesc: 'Misi Awal JELASENA',
    functionDesc: 'Membaca kisah pembuka penjelajahan untuk membantu menyelamatkan catatan sejarah Nusantara.',
  },
  {
    id: 'tujuan',
    orderLabel: '4',
    emoji: '🎯',
    title: 'Tujuan Belajar',
    shortDesc: '3 Misi Utama',
    functionDesc: 'Mengetahui tiga target kemampuan sejarah Hindu, Buddha, Islam, tokoh, dan pengaruhnya kini.',
  },
  {
    id: 'pengantar',
    orderLabel: '5',
    emoji: '🔍',
    title: 'Pengantar Materi',
    shortDesc: '3 Pertanyaan Pemantik',
    functionDesc: 'Mengamati gambar peninggalan sejarah sekitar kita lalu menjawab 3 pertanyaan terbuka.',
  },
  {
    id: 'materi',
    orderLabel: '6',
    emoji: '🏛️',
    title: 'Materi Interaktif',
    shortDesc: 'Kerajaan & Peninggalan',
    functionDesc: 'Menjelajahi kerajaan Hindu (7), Buddha (2), Islam (6), serta peninggalan dan tradisi lokal.',
  },
  {
    id: 'game',
    orderLabel: '7',
    emoji: '🎮',
    title: 'Game Petualangan',
    shortDesc: 'Tarik Tambang & Puzzle',
    functionDesc: 'Bermain lomba Tarik Tambang 2 kelompok dan menyusun Puzzle Artefak Candi Hindu-Buddha.',
  },
  {
    id: 'latihan',
    orderLabel: '8',
    emoji: '✍️',
    title: 'Latihan Terbimbing',
    shortDesc: 'Seret-Lepas & Mengetik',
    functionDesc: 'Berlatih mengelompokkan kerajaan dengan Drag & Drop dan mengetik nama peninggalan sejarah.',
  },
  {
    id: 'evaluasi',
    orderLabel: '9',
    emoji: '🛡️',
    title: 'Evaluasi Kenaikan',
    shortDesc: '20 Misi Rahasia HOTS',
    functionDesc: 'Menyelesaikan 20 tantangan HOTS berbagai bentuk dengan umpan balik suara tepuk tangan!',
  },
  {
    id: 'reward',
    orderLabel: '10',
    emoji: '🏆',
    title: 'Reward & Sertifikat',
    shortDesc: 'Level & Piagam Resmi',
    functionDesc: 'Melihat level pencapaian (Pemula, Senior, Master), pesan motivasi, dan mencetak sertifikat.',
  },
];

export const ANCIENT_GUIDE_ICONS: AncientGuideIcon[] = [
  {
    id: 'kompas',
    emoji: '🧭',
    relicName: 'Kompas Pelaut Nusantara',
    subtitle: 'Navigasi Peta & Tombol Klik',
    actionType: 'Klik',
    description:
      'Ikon kompas menandakan tombol berpindah halaman atau memilih jawaban pilihan ganda. Cukup klik satu kali untuk membuka petualangan berikutnya.',
    tip: 'Setiap tombol berlabel "Klik" bisa ditekan langsung dengan mouse atau sentuhan jari.',
  },
  {
    id: 'gulungan',
    emoji: '📜',
    relicName: 'Gulungan Lontar Kerajaan',
    subtitle: 'Aktivitas Mengetik Jawaban',
    actionType: 'Input Teks',
    description:
      'Saat melihat kotak bertuliskan "Ketik Jawaban", ketikkan nama kerajaan, tokoh, atau peninggalan sejarah dengan ejaan yang tepat lalu tekan Periksa.',
    tip: 'Huruf besar atau kecil tidak masalah—yang penting ejaan namanya benar!',
  },
  {
    id: 'prasasti',
    emoji: '🪨',
    relicName: 'Batu Prasasti Interaktif',
    subtitle: 'Aktivitas Seret & Lepas',
    actionType: 'Seret (Drag)',
    description:
      'Pada latihan dan evaluasi tertentu, kamu dapat menyeret kartu bertuliskan kerajaan atau artefak ke dalam kotak kategori Hindu, Buddha, atau Islam.',
    tip: 'Di layar sentuh atau jika ingin lebih cepat, kamu juga bisa klik kartu lalu klik kotak tujuan!',
  },
  {
    id: 'lentera',
    emoji: '🏮',
    relicName: 'Lentera Pengetahuan',
    subtitle: 'Petunjuk & Umpan Balik Instan',
    actionType: 'Audio & Skor',
    description:
      'Jika jawabanmu benar pada Evaluasi, akan muncul suara tepuk tangan meriah dan tulisan "Hebat!". Jika masih keliru, Lentera akan memberikan Saran Perbaikan.',
    tip: 'Pastikan suara perangkat menyala agar kamu bisa mendengar tepuk tangan penyemangat!',
  },
  {
    id: 'tameng',
    emoji: '🛡️',
    relicName: 'Tameng Ksatria HOTS',
    subtitle: 'Misi Rahasia 20 Soal',
    actionType: 'Klik',
    description:
      'Tameng menandakan tantangan Evaluasi Kenaikan Tingkat. Soal-soalnya mengajakmu berpikir kritis (HOTS) memecahkan misteri kerajaan Nusantara.',
    tip: 'Baca skenario misi rahasia dengan teliti sebelum mengirim jawaban.',
  },
  {
    id: 'mahkota',
    emoji: '👑',
    relicName: 'Mahkota & Piagam Apresiasi',
    subtitle: 'Level & Sertifikat Penjelajah',
    actionType: 'Audio & Skor',
    description:
      'Setelah menuntaskan misi, skormu menentukan gelar: Pemula (0–60), Senior (65–90), atau Master (95–100) beserta sertifikat atas namamu sendiri!',
    tip: 'Isi Nama dan Kelasmu di Beranda agar tertulis rapi di sertifikat.',
  },
];

export const LEARNING_GOALS = [
  {
    code: 'Misi 1',
    emoji: '🏯',
    title: 'Identifikasi Kerajaan & Peninggalan',
    description:
      'Mengidentifikasi berbagai kerajaan bercorak Hindu, Buddha, dan Islam yang pernah ada di Indonesia serta peninggalan sejarahnya.',
    challenge: 'Tantangan: Mampukah kamu membedakan bukti peninggalan dari Kutai, Sriwijaya, hingga Demak?',
  },
  {
    code: 'Misi 2',
    emoji: '👑',
    title: 'Tokoh Penting & Peranannya',
    description:
      'Menjelaskan tokoh-tokoh penting dan peranannya pada masa kejayaan kerajaan Hindu, Buddha, dan Islam di Indonesia.',
    challenge: 'Tantangan: Temukan strategi hebat Raja Mulawarman, Balaputradewa, Gajah Mada, hingga Sultan Hasanuddin!',
  },
  {
    code: 'Misi 3',
    emoji: '🌏',
    title: 'Pengaruh Sejarah di Masa Kini',
    description:
      'Menganalisis pengaruh peninggalan sejarah kerajaan masa lalu terhadap kehidupan masyarakat di masa kini.',
    challenge: 'Tantangan: Hubungkan semboyan Bhinneka Tunggal Ika, sistem irigasi, dan tradisi lokal dengan hidup kita hari ini!',
  },
];

export const INTRO_OPEN_QUESTIONS: IntroOpenQuestion[] = [
  {
    id: 'iq1',
    number: 1,
    prompt:
      'Perhatikan gambar Candi, Prasasti, dan Masjid kuno di atas! Menurutmu, mengapa orang-orang pada zaman dahulu bersusah payah memahat batu dan membangun bangunan sebesar itu?',
    clue: 'Pikirkan fungsi tempat ibadah, tanda peringatan peristiwa penting, atau tempat berkumpul masyarakat.',
    sampleInsight:
      'Hebat! Bangunan dan prasasti kuno dibuat sebagai sarana ibadah, catatan resmi sejarah raja, dan bukti kebudayaan agar generasi sesudahnya (termasuk kita!) tahu kisah masa lalu.',
  },
  {
    id: 'iq2',
    number: 2,
    prompt:
      'Di Indonesia terdapat bangunan peninggalan Hindu, Buddha, dan Islam yang masih berdiri sampai sekarang. Pernahkah kamu melihat atau mendengar nama tempat bersejarah atau tradisi di daerahmu? Tuliskan contohnya!',
    clue: 'Contohnya bisa berupa nama candi, masjid tua, keraton, museum, bahasa daerah, atau tradisi perayaan.',
    sampleInsight:
      'Luar biasa! Peninggalan di daerahmu adalah bukti nyata bahwa sejarah masa lalu terhubung langsung dengan tempat tinggal kita hari ini.',
  },
  {
    id: 'iq3',
    number: 3,
    prompt:
      'Menurut pendapatmu, bagaimana cara kita sebagai pelajar kelas 4 SD menjaga dan melestarikan peninggalan sejarah daerah agar tidak rusak atau dilupakan?',
    clue: 'Bayangkan hal sederhana saat berkunjung ke tempat bersejarah atau belajar sejarah daerah.',
    sampleInsight:
      'Keren sekali! Dengan tidak mencoret-coret situs sejarah, menjaga kebersihan, serta mau mempelajari ceritanya, kamu sudah menjadi penjaga warisan Nusantara.',
  },
];

export const KINGDOMS: KingdomDetail[] = [
  // KERAJAAN HINDU (7)
  {
    id: 'kutai',
    name: 'Kerajaan Kutai (Martadipura)',
    tradition: 'Hindu',
    region: 'Kalimantan Timur (Tepi Sungai Mahakam, Muara Kaman)',
    era: 'Abad ke-4 M (±400 M · Kerajaan Hindu Tertua di Indonesia)',
    keyFigures: [
      {
        name: 'Raja Kudungga',
        role: 'Pendiri sekaligus raja pertama Kutai. Namanya masih memakai nama asli Nusantara sebelum pengaruh Hindu masuk.',
      },
      {
        name: 'Raja Aswawarman',
        role: 'Putra Kudungga yang disebut "Wangsakarta" (pembentuk keluarga raja) dan memperluas wilayah kerajaan.',
      },
      {
        name: 'Raja Mulawarman',
        role: 'Membawa Kutai ke masa keemasan. Dikenal sangat dermawan karena menyedekahkan 20.000 ekor sapi kepada kaum Brahmana.',
      },
    ],
    highlights:
      'Kutai merupakan kerajaan bercorak Hindu tertua di Indonesia yang tumbuh subur di tepi Sungai Mahakam berkat jalur perdagangan sungai dan pertanian.',
    backgroundStory:
      'Sekitar abad ke-4 Masehi, masyarakat di Muara Kaman menjalin hubungan dagang dengan pelaut dari India. Pengaruh budaya dan tulisan huruf Pallawa mulai diterima oleh keluarga kerajaan sehingga berdirilah Kerajaan Kutai Martadipura.',
    goldenAgeStory:
      'Pada masa pemerintahan Raja Mulawarman, rakyat hidup makmur dan tenteram. Raja Mulawarman melaksanakan upacara keagamaan Hindu di tempat suci bernama Waprakeswara serta memberikan hadiah 20.000 ekor sapi kepada para pendeta (Brahmana).',
    economyAndCulture:
      'Penduduk mengandalkan perdagangan hasil hutan, peternakan sapi, dan pertanian di tepi Sungai Mahakam. Mulai berkembang tradisi menulis prasasti di atas tugu batu.',
    relics: [
      '7 buah Prasasti Yupa bertuliskan huruf Pallawa dan bahasa Sanskerta',
      'Ketopong Sultan (mahkota emas kerajaan) & Kalung Ciwa',
      'Arca perunggu serta benda pusaka di Museum Mulawarman',
    ],
    modernImpact:
      'Menjadi awal mula zaman sejarah (tradisi menulis aksara) di Indonesia serta meneladankan sikap dermawan dan suka berbagi kepada sesama.',
    visualKey: 'svg_kutai',
  },
  {
    id: 'tarumanegara',
    name: 'Kerajaan Tarumanegara',
    tradition: 'Hindu',
    region: 'Jawa Barat (Bogor, Jakarta, Bekasi, hingga Banten)',
    era: 'Abad ke-4 hingga ke-7 M (Kerajaan Hindu Tertua di Jawa)',
    keyFigures: [
      {
        name: 'Jayasingawarman',
        role: 'Pendiri Kerajaan Tarumanegara di tepi Sungai Citarum.',
      },
      {
        name: 'Raja Purnawarman',
        role: 'Raja besar yang gagah berani dan peduli rakyat; menggali saluran air Sungai Gomati sepanjang ±11 km untuk irigasi sawah dan mencegah banjir.',
      },
    ],
    highlights:
      'Kerajaan Hindu tertua di Pulau Jawa yang namanya berasal dari kata "Tarum" (Sungai Citarum) dan terkenal dengan kepedulian terhadap tata kelola air.',
    backgroundStory:
      'Berdiri di wilayah subur Jawa Barat yang dilalui sungai-sungai besar seperti Citarum dan Cisadane. Letaknya dekat pesisir laut membuat Tarumanegara ramai disinggahi kapal dagang dari Tiongkok dan India.',
    goldenAgeStory:
      'Pada masa Raja Purnawarman, dibangun saluran air Candrabhaga dan Sungai Gomati hanya dalam waktu 21 hari sebagai pengendali banjir saat musim hujan sekaligus pengairan sawah saat kemarau. Rakyat sangat menghormati sang raja.',
    economyAndCulture:
      'Sebagian besar rakyat bekerja sebagai petani padi, nelayan, dan pedagang lada serta hasil bumi. Mereka juga pandai memahat batu prasasti menggunakan huruf Pallawa.',
    relics: [
      'Prasasti Ciaruteun (berisi pahatan sepasang telapak kaki Raja Purnawarman)',
      'Prasasti Tugu (mencatat penggalian saluran Sungai Gomati)',
      'Prasasti Kebon Kopi, Prasasti Jambu, & Prasasti Muara Cianten',
    ],
    modernImpact:
      'Semangat membangun saluran irigasi dan waduk pengendali banjir di wilayah Jakarta dan Jawa Barat berakar dari kepedulian tata air masa Tarumanegara.',
    visualKey: 'svg_tarumanegara',
  },
  {
    id: 'kalingga',
    name: 'Kerajaan Kalingga (Holing)',
    tradition: 'Hindu',
    region: 'Jawa Tengah (sekitar Jepara dan Pekalongan)',
    era: 'Abad ke-6 hingga ke-7 M',
    keyFigures: [
      {
        name: 'Ratu Shima',
        role: 'Pemimpin perempuan yang sangat tegas, adil, dan jujur sehingga seluruh rakyat hidup aman dan disiplin tanpa pencurian.',
      },
    ],
    highlights:
      'Terkenal di seluruh negeri karena hukum yang berlaku adil bagi siapa saja—termasuk keluarga kerajaan sendiri—serta ramai dikunjungi pedagang mancanegara.',
    backgroundStory:
      'Catatan dari Tiongkok menyebut kerajaan ini sebagai "Ho-ling" atau Kalingga. Letaknya yang berada di pesisir utara Jawa Tengah membuat pelabuhannya ramai oleh pedagang rempah, kulit penyu, dan perak.',
    goldenAgeStory:
      'Untuk menguji kejujuran rakyatnya, Ratu Shima pernah meletakkan pundi berisi emas di jalan selama bertahun-tahun dan tak seorang pun berani mengambilnya. Ketika putra mahkota tak sengaja menyentuh pundi itu, Ratu Shima tetap menjatuhkan hukuman yang adil.',
    economyAndCulture:
      'Masyarakat hidup dari pertanian, perdagangan laut, dan kerajinan garam. Kalingga menjunjung tinggi kedisiplinan, kejujuran, dan keteraturan hukum.',
    relics: [
      'Prasasti Tukmas (di lereng Gunung Merbabu, berisi gambar trisula & kendi air suci)',
      'Prasasti Sojomerto (Batang, Jawa Tengah)',
      'Candi Angin & Candi Bubrah di Jepara',
    ],
    modernImpact:
      'Keteladanan Ratu Shima mengajarkan budaya jujur, anti-korupsi, disiplin antre, serta menegakkan aturan sekolah dan lalu lintas tanpa pilih kasih.',
    visualKey: 'svg_kalingga',
  },
  {
    id: 'mataram-kuno',
    name: 'Kerajaan Mataram Kuno (Hindu)',
    tradition: 'Hindu',
    region: 'Jawa Tengah (lembah Gunung Merapi-Merbabu), lalu pindah ke Jawa Timur',
    era: 'Abad ke-8 hingga ke-10 M',
    keyFigures: [
      {
        name: 'Raja Sanjaya',
        role: 'Pendiri Wangsa Sanjaya yang memajukan pertanian rakyat dan mendirikan bangunan suci bagi pemeluk Hindu.',
      },
      {
        name: 'Rakai Pikatan',
        role: 'Raja Hindu yang menikah dengan Pramodhawardhani (Buddha) sehingga menyatukan kerukunan kedua wangsa serta membangun Candi Prambanan.',
      },
      {
        name: 'Mpu Sindok',
        role: 'Memindahkan pusat pemerintahan Mataram Kuno dari Jawa Tengah ke Jawa Timur setelah letusan Gunung Merapi.',
      },
    ],
    highlights:
      'Kerajaan besar yang menunjukkan toleransi beragama luar biasa: dinasti Hindu (Sanjaya) dan dinasti Buddha (Sailendra) hidup berdampingan damai.',
    backgroundStory:
      'Mataram Kuno tumbuh di tanah vulkanik Jawa Tengah yang sangat subur untuk persawahan. Raja-raja Wangsa Sanjaya membangun banyak candi Hindu indah di dataran tinggi Dieng hingga dataran Prambanan.',
    goldenAgeStory:
      'Ketika Rakai Pikatan berkuasa, persatuan antara keluarga Sanjaya (Hindu) dan Sailendra (Buddha) terjalin erat. Pada masa inilah kompleks megah Candi Prambanan dibangun sebagai simbol kejayaan seni arsitektur Nusantara.',
    economyAndCulture:
      'Pertanian padi menjadi sumber kemakmuran utama, disertai keahlian memahat batu vulkanik menjadi candi dan relief kisah Ramayana serta Mahabharata.',
    relics: [
      'Kompleks Candi Prambanan (Candi Siwa, Brahma, Wisnu)',
      'Prasasti Canggal (732 M) & Prasasti Mantyasih',
      'Kompleks Candi Dieng & Candi Gedong Songo',
    ],
    modernImpact:
      'Candi Prambanan menjadi Warisan Dunia UNESCO, panggung Sendratari Ramayana, serta teladan toleransi antarumat beragama di Indonesia masa kini.',
    visualKey: 'prambanan',
  },
  {
    id: 'kediri',
    name: 'Kerajaan Kediri (Panjalu)',
    tradition: 'Hindu',
    region: 'Jawa Timur (Lembah Sungai Brantas, Kediri)',
    era: 'Abad ke-11 hingga ke-13 M (1045–1222 M)',
    keyFigures: [
      {
        name: 'Raja Jayabaya',
        role: 'Raja terkenal yang membawa Kediri ke puncak kejayaan dan dikenal lewat karya sastra serta ramalan Jangka Jayabaya.',
      },
      {
        name: 'Mpu Sedah & Mpu Panuluh',
        role: 'Pujangga keraton yang menggubah kitab sastra terkenal Kakawin Bharatayuddha.',
      },
    ],
    highlights:
      'Pusat kejayaan karya sastra Jawa Kuno dan perdagangan beras serta rempah-rempah dari wilayah timur Indonesia.',
    backgroundStory:
      'Kerajaan Kediri berawal dari pembagian wilayah Kerajaan Kahuripan oleh Raja Airlangga menjadi Panjalu (Kediri) dan Jenggala. Kediri terletak di tepi Sungai Brantas yang subur dan mudah dilayari kapal dagang.',
    goldenAgeStory:
      'Di bawah pemerintahan Raja Jayabaya, Kerajaan Kediri kembali bersatu dengan Jenggala dan mencapai masa keemasan. Para pujangga diberi dukungan penuh untuk menulis kitab-kitab sastra bermutu tinggi.',
    economyAndCulture:
      'Rakyat hidup makmur dari bertani padi, berdagang rempah dengan Maluku, serta seni sastra kakawin dan pertunjukan wayang.',
    relics: [
      'Kitab Bharatayuddha, Kitab Smaradahana, & Kitab Gatotkacasraya',
      'Prasasti Padlegan & Prasasti Ngantang',
      'Arca-arca dan awal pembangunan Candi Penataran',
    ],
    modernImpact:
      'Kisah dari kitab kakawin masa Kediri masih menjadi lakon utama dalam pertunjukan wayang kulit dan memperkaya kosakata bahasa Jawa serta Indonesia.',
    visualKey: 'svg_kediri',
  },
  {
    id: 'singosari',
    name: 'Kerajaan Singosari',
    tradition: 'Hindu',
    region: 'Jawa Timur (Malang)',
    era: 'Abad ke-13 M (1222–1292 M)',
    keyFigures: [
      {
        name: 'Ken Arok',
        role: 'Pendiri Kerajaan Singosari setelah mengalahkan Raja Kertajaya dari Kediri.',
      },
      {
        name: 'Raja Kertanegara',
        role: 'Raja terakhir sekaligus terkuat Singosari yang melancarkan Ekspedisi Pamalayu untuk persatuan Nusantara dan berani menolak tunduk pada pasukan Mongol.',
      },
    ],
    highlights:
      'Membangun persatuan antarpulau Nusantara melalui jalur laut sebelum berdirinya Kerajaan Majapahit.',
    backgroundStory:
      'Berpusat di daerah Tumapel (Malang, Jawa Timur) yang dikelilingi pegunungan sejuk dan sungai subur. Kerajaan ini berkembang cepat dari kerajaan daerah menjadi kekuatan besar di Jawa dan Sumatra.',
    goldenAgeStory:
      'Raja Kertanegara memiliki cita-cita menyatukan kerajaan-kerajaan di Nusantara agar kuat menghadapi ancaman Kubilai Khan dari Mongol. Beliau mengirim Ekspedisi Pamalayu ke Sumatra dan menjalin persahabatan dengan kerajaan di Bali serta Kalimantan.',
    economyAndCulture:
      'Rakyat bermata pencaharian bertani di lereng gunung dan berdagang rempah antar-pulau. Seni pahat arca batu mencapai kehalusan luar biasa.',
    relics: [
      'Candi Singosari, Candi Kidal, & Candi Jago di Malang',
      'Arca Prajnaparamita (salah satu patung batu terindah di Indonesia)',
      'Arca Joko Dolog & Prasasti Padang Roco',
    ],
    modernImpact:
      'Semangat keberanian menjaga kedaulatan bangsa dari Raja Kertanegara menginspirasi jiwa patriotisme dan persatuan antarpulau Indonesia.',
    visualKey: 'svg_singosari',
  },
  {
    id: 'majapahit',
    name: 'Kerajaan Majapahit',
    tradition: 'Hindu',
    region: 'Jawa Timur (Trowulan, Mojokerto)',
    era: 'Abad ke-13 hingga ke-16 M (1293–1527 M)',
    keyFigures: [
      {
        name: 'Raden Wijaya',
        role: 'Pendiri dan raja pertama Majapahit yang cerdik mengalahkan pasukan Mongol dengan memanfaatkan wilayah Hutan Tarik.',
      },
      {
        name: 'Raja Hayam Wuruk',
        role: 'Membawa Majapahit ke puncak keemasan sebagai kerajaan besar yang disegani di Asia Tenggara.',
      },
      {
        name: 'Mahapatih Gajah Mada',
        role: 'Mengucapkan Sumpah Palapa dan memimpin armada untuk mempersatukan wilayah Nusantara.',
      },
    ],
    highlights:
      'Kerajaan Hindu terbesar di Nusantara dengan jaringan perdagangan internasional, sistem pemerintahan teratur, dan semboyan pemersatu bangsa.',
    backgroundStory:
      'Berawal dari pembukaan Hutan Tarik (tempat ditemukannya buah maja yang pahit rasanya) oleh Raden Wijaya setelah runtuhnya Singosari. Kota Trowulan dibangun dengan saluran air, jalan, dan pasar yang sangat teratur.',
    goldenAgeStory:
      'Duet kepemimpinan Raja Hayam Wuruk dan Mahapatih Gajah Mada berhasil mempersatukan berbagai daerah dari Sumatra, Jawa, Kalimantan, Sulawesi, hingga wilayah timur Nusantara. Kapal dagang dari Tiongkok, India, dan Siam ramai berlabuh di pelabuhan Canggu dan Tuban.',
    economyAndCulture:
      'Mengenal mata uang kepeng dan koin emas, memiliki sistem irigasi dan waduk canggih di Trowulan, serta melahirkan karya sastra agung.',
    relics: [
      'Kitab Negarakertagama (Mpu Prapanca) & Kitab Sutasoma (Mpu Tantular)',
      'Gapura Bajang Ratu, Gapura Wringin Lawang, & Candi Tikus di Trowulan',
      'Surya Majapahit & celengan terakota khas Trowulan',
    ],
    modernImpact:
      'Semboyan negara Indonesia "Bhinneka Tunggal Ika" (berbeda-beda tetapi tetap satu jua) berasal dari Kitab Sutasoma! Istilah "Nusantara" dan bendera merah-putih juga berakar dari tradisi era Majapahit.',
    visualKey: 'svg_majapahit',
  },

  // KERAJAAN BUDDHA (2)
  {
    id: 'sriwijaya',
    name: 'Kerajaan Sriwijaya',
    tradition: 'Buddha',
    region: 'Sumatra Selatan (Palembang, Sungai Musi)',
    era: 'Abad ke-7 hingga ke-13 M',
    keyFigures: [
      {
        name: 'Dapunta Hyang Sri Jayanasa',
        role: 'Pendiri Kerajaan Sriwijaya yang memimpin ekspedisi suci (Siddhayatra) untuk menyatukan wilayah Sumatra dan Selat Malaka.',
      },
      {
        name: 'Raja Balaputradewa',
        role: 'Membawa Sriwijaya ke puncak kejayaan sebagai kerajaan maritim terkuat dan pusat studi agama Buddha di Asia Tenggara.',
      },
    ],
    highlights:
      'Dijuluki Kerajaan Maritim karena armada lautnya menguasai jalur perdagangan internasional di Selat Malaka dan Selat Sunda.',
    backgroundStory:
      'Terletak di tepi Sungai Musi yang bermuara ke laut lepas. Para pelaut Sriwijaya sangat ahli membuat kapal kayu besar tanpa paku besi (teknik pasak kayu dan tali ijuk) untuk mengarungi lautan luas.',
    goldenAgeStory:
      'Pada masa Raja Balaputradewa, Sriwijaya menjadi persinggahan utama kapal dagang antara Tiongkok dan India. Biksu terkenal dari Tiongkok bernama I-Tsing tinggal bertahun-tahun di Sriwijaya untuk belajar bahasa Sanskerta dan ilmu agama Buddha bersama ribuan biksu lainnya.',
    economyAndCulture:
      'Pendapatan utama berasal dari bea cukai kapal dagang dan perdagangan kapur barus, gading, emas, dan rempah. Bahasa Melayu Kuno dipakai sebagai bahasa penghubung antarpulau.',
    relics: [
      'Prasasti Kedukan Bukit, Prasasti Talang Tuo, & Prasasti Kota Kapur',
      'Candi Muara Takus (Riau) & Situs Candi Muaro Jambi',
      'Arca Buddha Bukit Siguntang di Palembang',
    ],
    modernImpact:
      'Menginspirasi jati diri Indonesia sebagai Negara Maritim (Poros Maritim) dan mewariskan Bahasa Melayu Kuno yang berkembang menjadi Bahasa Indonesia!',
    visualKey: 'svg_sriwijaya',
  },
  {
    id: 'mataram-buddha',
    name: 'Kerajaan Mataram Buddha (Wangsa Sailendra)',
    tradition: 'Buddha',
    region: 'Jawa Tengah (Magelang, Kedu, dan Yogyakarta)',
    era: 'Abad ke-8 hingga ke-9 M',
    keyFigures: [
      {
        name: 'Raja Indra (Sanggramadhananjaya)',
        role: 'Raja Wangsa Sailendra yang memperluas pengaruh hingga Asia Tenggara.',
      },
      {
        name: 'Raja Samaratungga',
        role: 'Memprakarsai pembangunan Candi Borobudur yang megah sebagai monumen kebijaksanaan.',
      },
      {
        name: 'Pramodhawardhani',
        role: 'Putri Samaratungga yang menikah dengan Rakai Pikatan dan memperkuat persatuan Mataram Hindu-Buddha.',
      },
    ],
    highlights:
      'Dikenal sebagai wangsa pembangun candi-candi Buddha termegah di Asia dengan teknik susunan batu kunci tanpa semen.',
    backgroundStory:
      'Wangsa Sailendra berkuasa di kawasan subur dataran Kedu, Jawa Tengah, dan hidup berdampingan secara damai dengan Wangsa Sanjaya yang bercorak Hindu.',
    goldenAgeStory:
      'Di bawah Raja Samaratungga, ribuan seniman, pemahat, dan pekerja bergotong royong menyusun jutaan balok batu andesit dari Gunung Merapi menjadi Candi Borobudur lengkap dengan 2.672 panel relief dan 504 arca Buddha.',
    economyAndCulture:
      'Pertanian padi yang melimpah memungkinkan masyarakat mencurahkan tenaga pada seni pahat, arsitektur, musik, dan upacara keagamaan.',
    relics: [
      'Candi Borobudur (Candi Buddha terbesar di dunia)',
      'Candi Mendut, Candi Pawon, Candi Kalasan, & Candi Sewu',
      'Prasasti Karangtengah & Prasasti Kalasan',
    ],
    modernImpact:
      'Candi Borobudur diakui sebagai Situs Warisan Dunia UNESCO, menjadi kebanggaan arsitektur bangsa, tempat ibadah Hari Raya Waisak, serta tujuan wisata dunia.',
    visualKey: 'borobudur',
  },

  // KERAJAAN ISLAM (6)
  {
    id: 'samudra-pasai',
    name: 'Kerajaan Samudra Pasai',
    tradition: 'Islam',
    region: 'Aceh Utara (Lhokseumawe, Pesisir Selat Malaka)',
    era: 'Abad ke-13 hingga ke-16 M (Kerajaan Islam Pertama di Indonesia)',
    keyFigures: [
      {
        name: 'Sultan Malik Al-Saleh (Marah Silu)',
        role: 'Pendiri sekaligus sultan pertama Samudra Pasai yang membangun pusat perdagangan dan dakwah Islam di Sumatra.',
      },
      {
        name: 'Sultan Mahmud Malik Az-Zahir',
        role: 'Menjalin persahabatan dagang dengan India, Arab, dan Tiongkok hingga kisahnya dicatat penjelajah dunia Ibnu Battuta.',
      },
    ],
    highlights:
      'Kerajaan bercorak Islam pertama di Nusantara yang mencetak mata uang emas sendiri bernama Dirham dan menjadi pusat penyebaran Islam.',
    backgroundStory:
      'Berkembang di pesisir utara Aceh yang menjadi pintu masuk kapal-kapal dagang dari Gujarat (India), Persia, dan Arab menuju Selat Malaka.',
    goldenAgeStory:
      'Samudra Pasai ramai dikunjungi saudagar mancanegara yang membeli lada, kapur barus, dan sutra. Penjelajah terkenal Ibnu Battuta pada tahun 1345 memuji kecerdasan ulama serta keramahan Sultan Samudra Pasai.',
    economyAndCulture:
      'Perdagangan maritim menggunakan koin emas Dirham. Berkembang pesat penulisan sastra Islam berbahasa Melayu menggunakan aksara Arab-Melayu (Jawi).',
    relics: [
      'Makam Sultan Malik Al-Saleh berukir indah',
      'Koin Emas Dirham Samudra Pasai',
      'Kitab Hikayat Raja-Raja Pasai & Lonceng Cakra Donya',
    ],
    modernImpact:
      'Memperkenalkan aksara Arab-Melayu (Jawi) dalam khazanah sastra Nusantara dan tradisi jujur dalam berdagang di pesisir Sumatra.',
    visualKey: 'svg_samudra_pasai',
  },
  {
    id: 'aceh',
    name: 'Kerajaan Aceh Darussalam',
    tradition: 'Islam',
    region: 'Ujung Utara Pulau Sumatra (Banda Aceh)',
    era: 'Abad ke-16 hingga awal abad ke-20 M',
    keyFigures: [
      {
        name: 'Sultan Ali Mughayat Syah',
        role: 'Pendiri Kesultanan Aceh Darussalam yang berhasil menyatukan kerajaan-kerajaan kecil di Aceh.',
      },
      {
        name: 'Sultan Iskandar Muda',
        role: 'Membawa Aceh ke puncak keemasan: membangun armada laut tangguh, memajukan pendidikan Islam, dan menentang penjajah Portugis.',
      },
      {
        name: 'Laksamana Malahayati',
        role: 'Panglima armada laut perempuan pertama di dunia yang memimpin pasukan Inong Balee menjaga perairan Aceh.',
      },
    ],
    highlights:
      'Dikenal luas dengan julukan "Serambi Mekkah" karena menjadi pusat ilmu agama Islam dan tempat berkumpulnya jamaah haji dari berbagai pulau.',
    backgroundStory:
      'Setelah Malaka jatuh ke tangan Portugis tahun 1511, banyak pedagang Muslim beralih berlabuh ke Pelabuhan Aceh sehingga Kesultanan Aceh tumbuh pesat.',
    goldenAgeStory:
      'Di masa Sultan Iskandar Muda (1607–1636), Aceh menguasai perdagangan lada di Sumatra, memiliki istana megah Darud Dunya, taman indah Gunongan, serta angkatan laut besar yang ditakuti bangsa asing.',
    economyAndCulture:
      'Bertumpu pada ekspor lada, timah, dan emas. Karya sastra dan kitab ilmu pengetahuan ditulis ulama besar seperti Hamzah Fansuri dan Nuruddin ar-Raniri.',
    relics: [
      'Masjid Raya Baiturrahman (ikon Banda Aceh)',
      'Meriam Lada Sicupak, Gunongan, & Benteng Indra Patra',
      'Kitab Bustanus Salatin & Makam Sultan Iskandar Muda',
    ],
    modernImpact:
      'Tradisi keilmuan Islam, kepahlawanan perempuan seperti Laksamana Malahayati, serta seni tari Saman yang mendunia tetap lestari hingga kini.',
    visualKey: 'svg_aceh',
  },
  {
    id: 'demak',
    name: 'Kerajaan Demak',
    tradition: 'Islam',
    region: 'Jawa Tengah (Pesisir Utara Jawa)',
    era: 'Abad ke-15 hingga ke-16 M (Kerajaan Islam Pertama di Jawa)',
    keyFigures: [
      {
        name: 'Raden Patah',
        role: 'Pendiri dan sultan pertama Demak yang membangun pusat dakwah Islam di Pulau Jawa.',
      },
      {
        name: 'Pati Unus',
        role: 'Dijuluki "Pangeran Sabrang Lor" karena keberaniannya memimpin armada menyeberang laut melawan Portugis di Malaka.',
      },
      {
        name: 'Wali Songo (misalnya Sunan Kalijaga)',
        role: 'Para ulama bijaksana yang menyebarkan Islam secara damai lewat budaya lokal seperti wayang, gamelan, dan tembang.',
      },
    ],
    highlights:
      'Menjadi contoh indah penyebaran Islam secara damai melalui perpaduan budaya lokal (akulturasi) tanpa menghilangkan tradisi masyarakat.',
    backgroundStory:
      'Demak bermula sebagai kadipaten pesisir yang ramai oleh pedagang beras dan rempah-rempah. Setelah Majapahit melemah, Demak tumbuh menjadi kesultanan maritim terkuat di Jawa.',
    goldenAgeStory:
      'Pada masa Raden Patah dan Sultan Trenggana, Demak bersama Wali Songo membangun Masjid Agung Demak yang bertiang empat kayu jati raksasa (Soko Guru). Masjid ini memakai atap tumpang tiga khas Nusantara.',
    economyAndCulture:
      'Demak menjadi penghasil beras utama untuk ekspor ke Malaka dan Maluku, sekaligus melahirkan kesenian wayang dakwah, gamelan sekaten, dan ukiran Jepara.',
    relics: [
      'Masjid Agung Demak dengan Tiang Soko Guru',
      'Pintu Bledeg (pintu berukir petir karya Ki Ageng Selo)',
      'Tradisi Sekaten & Grebeg Maulud',
    ],
    modernImpact:
      'Arsitektur atap masjid tumpang tiga khas Indonesia dan perayaan rakyat Sekaten serta Grebeg masih dirayakan meriah setiap tahun di Yogyakarta, Solo, dan Demak.',
    visualKey: 'demak',
  },
  {
    id: 'banten',
    name: 'Kerajaan Banten',
    tradition: 'Islam',
    region: 'Ujung Barat Pulau Jawa (Serang, Banten)',
    era: 'Abad ke-16 hingga ke-19 M',
    keyFigures: [
      {
        name: 'Sultan Maulana Hasanuddin',
        role: 'Pendiri Kesultanan Banten yang memindahkan pusat pemerintahan ke Banten Lama dan menjadikannya pelabuhan lada terbesar.',
      },
      {
        name: 'Sultan Ageng Tirtayasa',
        role: 'Membawa Banten ke puncak kejayaan; membangun saluran irigasi pertanian, memajukan perdagangan bebas internasional, dan gigih melawan monopoli VOC Belanda.',
      },
    ],
    highlights:
      'Pelabuhan dagang lada bertaraf internasional di Selat Sunda yang ramai dikunjungi kapal dari Arab, Persia, India, Tiongkok, Inggris, hingga Belanda.',
    backgroundStory:
      'Letak Banten di tepi Selat Sunda sangat strategis sebagai pintu gerbang pelayaran dunia menuju Jawa dan Kepulauan Maluku.',
    goldenAgeStory:
      'Sultan Ageng Tirtayasa menolak keras paksaan VOC yang ingin memonopoli harga lada. Beliau membangun armada dagang Banten sendiri serta menggali kanal irigasi sehingga rakyat Banten menjadi makmur dan mandiri.',
    economyAndCulture:
      'Rakyat hidup dari kebun lada, sawah padi, dan perdagangan antarbangsa. Arsitektur Banten memadukan gaya Jawa, Islam, Tiongkok, dan Eropa.',
    relics: [
      'Masjid Agung Banten dengan menara mercusuar yang unik',
      'Keraton Surosowan & Keraton Kaibon',
      'Benteng Speelwijk & Danau Tasikardi',
    ],
    modernImpact:
      'Menara Masjid Agung Banten menjadi ikon wisata religi dan sejarah, sementara semangat kemandirian ekonomi Sultan Ageng Tirtayasa menjadi teladan generasi muda.',
    visualKey: 'svg_banten',
  },
  {
    id: 'ternate-tidore',
    name: 'Kerajaan Ternate dan Tidore',
    tradition: 'Islam',
    region: 'Maluku Utara (Kepulauan Rempah)',
    era: 'Abad ke-13 hingga ke-17 M',
    keyFigures: [
      {
        name: 'Sultan Zainal Abidin (Ternate)',
        role: 'Raja pertama yang menyebarkan syiar Islam secara luas di Maluku Utara dan mendirikan sekolah-sekolah agama.',
      },
      {
        name: 'Sultan Baabullah (Ternate)',
        role: 'Dikenal sebagai "Penguasa 72 Pulau"; berhasil menyatukan rakyat dan mengusir penjajah Portugis dari Maluku tahun 1575.',
      },
      {
        name: 'Sultan Nuku (Tidore)',
        role: 'Pemimpin cerdik dan pemberani yang menyatukan kekuatan Maluku dan Papua melawan penjajah asing.',
      },
    ],
    highlights:
      'Pusat penghasil rempah-rempah paling langka dan berharga di dunia (cengkih dan pala) yang menarik pelayar dari seluruh dunia.',
    backgroundStory:
      'Ternate dan Tidore adalah dua kesultanan bersaudara di pulau gunung api kembar di Maluku Utara. Sebelum bangsa Eropa datang, keduanya sudah berdagang cengkih dengan pelaut Jawa, Makassar, Arab, dan Tiongkok.',
    goldenAgeStory:
      'Di bawah Sultan Baabullah (Ternate) dan Sultan Nuku (Tidore), rakyat Maluku menunjukkan persatuan luar biasa mempertahankan kedaulatan tanah air dan kekayaan rempah mereka dari monopoli bangsa asing.',
    economyAndCulture:
      'Ekonomi bertumpu pada perkebunan cengkih dan pala, perikanan laut, serta pembuatan perahu kora-kora yang gesit.',
    relics: [
      'Kedaton (Istana) Kesultanan Ternate & Kedaton Tidore',
      'Benteng Tolukko, Benteng Kalamata, & Benteng Oranje',
      'Masjid Sultan Ternate & Al-Qur’an tulisan tangan kuno',
    ],
    modernImpact:
      'Indonesia hingga kini dikenal dunia sebagai Negeri Rempah; cengkih dan pala asal Maluku masih menjadi bumbu masakan khas Nusantara dan bahan jamu/obat.',
    visualKey: 'svg_ternate_tidore',
  },
  {
    id: 'gowa-tallo',
    name: 'Kerajaan Gowa-Tallo (Makassar)',
    tradition: 'Islam',
    region: 'Sulawesi Selatan (Makassar)',
    era: 'Abad ke-16 hingga ke-17 M',
    keyFigures: [
      {
        name: 'Sultan Alauddin',
        role: 'Raja Gowa pertama yang memeluk Islam dan menjadikan Makassar pelabuhan dagang terbuka bagi semua bangsa.',
      },
      {
        name: 'Sultan Hasanuddin',
        role: 'Dijuluki "Ayam Jantan dari Timur" karena keberaniannya memimpin perlawanan mempertahankan kebebasan pelayaran melawan VOC.',
      },
    ],
    highlights:
      'Kerajaan kembar pelaut ulung di Indonesia timur yang terkenal akan kehebatan kapal layar Phinisi dan hukum laut yang tegas.',
    backgroundStory:
      'Dua kerajaan bersaudara, Gowa dan Tallo, bersatu menjadi Kesultanan Makassar dengan semboyan "Rua Karaeng Se’re Ata" (Dua Raja, Satu Rakyat). Pelabuhan Somba Opu menjadi bandar niaga utama penghubung Malaka dan Maluku.',
    goldenAgeStory:
      'Pada masa Sultan Hasanuddin, Gowa-Tallo menolak perjanjian dagang tidak adil dari VOC karena meyakini bahwa laut adalah milik bersama bagi semua pelaut yang berdagang secara jujur.',
    economyAndCulture:
      'Masyarakat Bugis-Makassar unggul dalam pelayaran, perdagangan rempah serta beras, dan memiliki kode hukum pelayaran bernama Ade’ Allopiloping Bicaranna Pabbalu’e.',
    relics: [
      'Benteng Somba Opu & Benteng Fort Rotterdam (Ujung Pandang)',
      'Masjid Tua Katangka',
      'Warisan seni pembuatan Kapal Phinisi',
    ],
    modernImpact:
      'Seni pembuatan Kapal Phinisi Sulawesi Selatan telah diakui sebagai Warisan Budaya Takbenda Dunia UNESCO dan masih digunakan berlayar hingga sekarang!',
    visualKey: 'svg_gowa_tallo',
  },
];

export const HERITAGE_CATEGORIES: HeritageCategory[] = [
  {
    id: 'prasasti',
    title: 'Prasasti (Piagam Batu Kuno)',
    emoji: '🪨',
    traditionSpan: 'Masa Hindu & Buddha',
    description:
      'Tulisan resmi kerajaan yang dipahat di atas batu andesit atau lempengan tembaga untuk mencatat peristiwa penting, batas wilayah, saluran air, maupun kebaikan raja.',
    detailedHistory:
      'Sebelum ada kertas dan mesin cetak seperti sekarang, raja-raja Nusantara memerintahkan para ahli pahat menulis pengumuman di batu keras agar tahan ribuan tahun. Huruf yang umum dipakai pada awalnya adalah huruf Pallawa dengan bahasa Sanskerta, lalu berkembang memakai huruf Kawi dan bahasa Jawa Kuno serta Melayu Kuno.',
    culturalMeaning:
      'Prasasti membuktikan bahwa nenek moyang bangsa Indonesia sudah memiliki peradaban maju, kemampuan literasi (baca-tulis), serta tertib administrasi sejak abad ke-4 Masehi.',
    examples: [
      'Prasasti Yupa (Kutai, Kalimantan Timur) — huruf Pallawa',
      'Prasasti Ciaruteun & Tugu (Tarumanegara, Jawa Barat)',
      'Prasasti Kedukan Bukit (Sriwijaya, Sumatra Selatan) — bahasa Melayu Kuno',
    ],
    modernImpact:
      'Menjadi bukti sejarah paling tepercaya sehingga sejarawan dan pelajar masa kini mengetahui nama raja, bahasa kuno, serta kepedulian sosial masyarakat dahulu.',
    visualKey: 'prasasti_arca',
  },
  {
    id: 'candi',
    title: 'Candi & Bangunan Ibadah Bersejarah',
    emoji: '⛩️',
    traditionSpan: 'Masa Hindu, Buddha & Islam',
    description:
      'Bangunan megah dari batu vulkanik (Candi) atau kayu jati & bata (Masjid Kuno/Keraton) yang dibangun sebagai tempat ibadah, penghormatan leluhur, dan pusat kegiatan warga.',
    detailedHistory:
      'Candi Hindu (seperti Prambanan) umumnya berbentuk ramping menjulang tinggi dengan relief kisah Ramayana dan patung Trimurti. Candi Buddha (seperti Borobudur) berbentuk berundak dengan stupa lonceng. Pada masa Islam, dibangun masjid khas Nusantara beratap tumpang tiga (seperti Masjid Agung Demak) dan menara unik (seperti Masjid Agung Banten).',
    culturalMeaning:
      'Menunjukkan keahlian arsitektur, teknik sipil tahan gempa, serta semangat gotong royong ribuan pekerja yang hidup rukun membangun tempat ibadah bersama.',
    examples: [
      'Candi Prambanan & Kompleks Dieng (Corak Hindu)',
      'Candi Borobudur, Mendut & Muara Takus (Corak Buddha)',
      'Masjid Agung Demak, Masjid Banten & Masjid Baiturrahman (Corak Islam)',
    ],
    modernImpact:
      'Masih digunakan untuk beribadah hingga kini (seperti perayaan Waisak di Borobudur dan shalat berjamaah di masjid tua), menjadi Situs Warisan Dunia UNESCO, serta menggerakkan wisata daerah.',
    visualKey: 'borobudur',
  },
  {
    id: 'arca',
    title: 'Arca, Kaligrafi & Karya Sastra',
    emoji: '🗿',
    traditionSpan: 'Masa Hindu, Buddha & Islam',
    description:
      'Arca adalah patung batu atau perunggu yang menggambarkan tokoh dewa, Buddha, atau raja. Pada masa Islam berkembang pesat seni kaligrafi indah, ukiran kayu, serta kitab hikayat.',
    detailedHistory:
      'Seniman Nusantara memahat batu andesit dan mencetak perunggu dengan detail sangat halus menjadi arca (seperti Arca Ganesha dan Arca Prajnaparamita). Selain patung, para pujangga menulis kisah epik di atas daun lontar dan kertas daluang—mulai dari Kitab Sutasoma hingga Hikayat Raja-Raja Pasai.',
    culturalMeaning:
      'Mengajarkan kehalusan budi pekerti, imajinasi seni tingkat tinggi, serta pentingnya mencatat ilmu pengetahuan dalam bentuk buku atau kitab.',
    examples: [
      'Arca Ganesha & Arca Prajnaparamita (Singosari)',
      'Kitab Sutasoma (Mpu Tantular) & Kitab Bharatayuddha (Kediri)',
      'Kaligrafi batu nisan Samudra Pasai & Hikayat Raja-Raja Pasai',
    ],
    modernImpact:
      'Dari karya sastra Kitab Sutasoma lahirlah semboyan negara kita "Bhinneka Tunggal Ika", sedangkan seni ukir dan kaligrafi menjadi mata pencaharian perajin daerah hingga sekarang.',
    visualKey: 'prasasti_arca',
  },
  {
    id: 'tradisi',
    title: 'Tradisi Lokal & Pengaruh Budaya Kini',
    emoji: '🎭',
    traditionSpan: 'Akulturasi Hindu-Buddha & Islam',
    description:
      'Kebiasaan turun-temurun yang memadukan budaya asli Nusantara dengan ajaran Hindu, Buddha, dan Islam secara harmonis dalam kehidupan sehari-hari.',
    detailedHistory:
      'Ketika agama Hindu, Buddha, dan Islam datang ke Indonesia, masyarakat kita tidak membuang tradisi lama begitu saja, melainkan memadukannya (akulturasi). Contohnya, Wali Songo memakai pertunjukan wayang dan gamelan untuk mengajarkan kebaikan Islam, sementara tradisi selamatan dan gotong royong tetap dijaga.',
    culturalMeaning:
      'Membuktikan bahwa bangsa Indonesia adalah bangsa yang ramah, kreatif, terbuka terhadap hal baik, dan pandai menjaga kerukunan meski berbeda latar belakang.',
    examples: [
      'Sekaten & Grebeg di Yogyakarta, Solo, dan Demak',
      'Upacara Ngaben & Hari Raya Nyepi di Bali',
      'Wayang Kulit, Musik Gamelan, Tari Saman, dan Pembuatan Kapal Phinisi',
    ],
    modernImpact:
      'Mempererat persaudaraan antarwarga melalui gotong royong, menjaga identitas unik tiap daerah di Indonesia, dan menumbuhkan rasa bangga pada budaya sendiri.',
    visualKey: 'svg_tradisi',
  },
];

export const LEARNING_VIDEO_CHAPTERS: LearningVideoChapter[] = [
  {
    id: 'Hindu',
    title: 'Video Pembelajaran 1: Mengenal 7 Kerajaan Hindu Nusantara',
    subtitle: 'Dari Tepi Sungai Mahakam hingga Kejayaan Majapahit',
    durationLabel: '± 1 Menit 10 Detik · 4 Adegan',
    scenes: [
      {
        id: 'vh1',
        title: '1. Kutai & Tarumanegara: Awal Sejarah di Tepi Sungai',
        narration:
          'Sejarah kerajaan Hindu di Indonesia dimulai dari Kerajaan Kutai di Kalimantan Timur pada abad ke-4 Masehi, yang meninggalkan tujuh Prasasti Yupa pada masa Raja Mulawarman. Di Pulau Jawa, berdiri Kerajaan Tarumanegara dengan Raja Purnawarman yang membangun saluran air Sungai Gomati untuk mencegah banjir dan mengairi sawah rakyat.',
        highlightNote: 'Kata Kunci: Prasasti Yupa (Kutai) & Saluran Gomati (Tarumanegara)',
        visualKey: 'svg_kutai',
        durationSec: 16,
      },
      {
        id: 'vh2',
        title: '2. Kalingga & Mataram Kuno: Keadilan dan Toleransi',
        narration:
          'Di Jawa Tengah, Ratu Shima dari Kerajaan Kalingga terkenal sangat jujur dan menegakkan hukum tanpa pandang bulu. Selanjutnya pada masa Mataram Kuno, Raja Sanjaya dan Rakai Pikatan membangun kompleks Candi Prambanan dan hidup rukun berdampingan dengan wangsa Buddha.',
        highlightNote: 'Kata Kunci: Ratu Shima yang adil & Candi Prambanan (Mataram Kuno)',
        visualKey: 'prambanan',
        durationSec: 16,
      },
      {
        id: 'vh3',
        title: '3. Kediri & Singosari: Sastra Agung dan Kedaulatan',
        narration:
          'Kerajaan Kediri di Jawa Timur berkembang menjadi pusat sastra pada masa Raja Jayabaya dengan lahirnya Kitab Bharatayuddha. Kemudian Kerajaan Singosari muncul di Malang lewat tokoh Ken Arok dan Raja Kertanegara yang melancarkan Ekspedisi Pamalayu demi persatuan Nusantara.',
        highlightNote: 'Kata Kunci: Raja Jayabaya (Kediri) & Ekspedisi Pamalayu (Singosari)',
        visualKey: 'svg_singosari',
        durationSec: 16,
      },
      {
        id: 'vh4',
        title: '4. Majapahit: Sumpah Palapa dan Bhinneka Tunggal Ika',
        narration:
          'Puncak kejayaan kerajaan Hindu terjadi di Majapahit. Bersama Raja Hayam Wuruk dan Mahapatih Gajah Mada dengan Sumpah Palapa, Majapahit mempersatukan wilayah Nusantara. Dari Kitab Sutasoma karya Mpu Tantular di masa ini lahir semboyan negara kita: Bhinneka Tunggal Ika.',
        highlightNote: 'Warisan Kini: Bhinneka Tunggal Ika & Nusantara',
        visualKey: 'svg_majapahit',
        durationSec: 18,
      },
    ],
  },
  {
    id: 'Buddha',
    title: 'Video Pembelajaran 2: Kejayaan Kerajaan Bercorak Buddha',
    subtitle: 'Armada Maritim Sriwijaya & Mahakarya Borobudur',
    durationLabel: '± 50 Detik · 3 Adegan',
    scenes: [
      {
        id: 'vb1',
        title: '1. Sriwijaya: Kerajaan Maritim di Selat Malaka',
        narration:
          'Kerajaan Sriwijaya yang berpusat di Palembang, tepi Sungai Musi, merupakan kerajaan maritim bercorak Buddha terbesar di Asia Tenggara. Armada kapal layarnya menguasai jalur perdagangan internasional Selat Malaka.',
        highlightNote: 'Kata Kunci: Kerajaan Maritim & Jalur Pelayaran Selat Malaka',
        visualKey: 'svg_sriwijaya',
        durationSec: 16,
      },
      {
        id: 'vb2',
        title: '2. Balaputradewa & Pusat Ilmu Pengetahuan',
        narration:
          'Pada masa Raja Balaputradewa, Sriwijaya menjadi pusat pendidikan agama Buddha yang didatangi pelajar mancanegara seperti biksu I-Tsing dari Tiongkok. Bahasa Melayu Kuno dari masa Sriwijaya menjadi cikal bakal Bahasa Indonesia.',
        highlightNote: 'Warisan Kini: Bahasa Indonesia & Semangat Poros Maritim',
        visualKey: 'peta_kuno',
        durationSec: 16,
      },
      {
        id: 'vb3',
        title: '3. Mataram Buddha (Wangsa Sailendra): Candi Borobudur',
        narration:
          'Di Jawa Tengah, Raja Samaratungga dari Wangsa Sailendra memprakarsai pembangunan Candi Borobudur. Mahakarya ribuan balok batu tanpa semen ini kini diakui sebagai Warisan Dunia UNESCO dan kebanggaan Indonesia.',
        highlightNote: 'Kata Kunci: Wangsa Sailendra & Candi Borobudur',
        visualKey: 'borobudur',
        durationSec: 16,
      },
    ],
  },
  {
    id: 'Islam',
    title: 'Video Pembelajaran 3: Persebaran Kesultanan Islam Nusantara',
    subtitle: 'Perdagangan Damai dari Sumatra, Jawa, hingga Maluku & Sulawesi',
    durationLabel: '± 1 Menit 5 Detik · 4 Adegan',
    scenes: [
      {
        id: 'vi1',
        title: '1. Samudra Pasai & Aceh: Gerbang Islam di Sumatra',
        narration:
          'Samudra Pasai di Aceh Utara merupakan kerajaan Islam pertama di Indonesia yang didirikan Sultan Malik Al-Saleh dan mencetak mata uang emas Dirham. Selanjutnya Kesultanan Aceh Darussalam di bawah Sultan Iskandar Muda dijuluki Serambi Mekkah karena menjadi pusat ilmu dan perdagangan lada.',
        highlightNote: 'Kata Kunci: Koin Dirham Pasai & Julukan Serambi Mekkah',
        visualKey: 'svg_aceh',
        durationSec: 16,
      },
      {
        id: 'vi2',
        title: '2. Demak & Banten: Dakwah Budaya dan Pelabuhan Dunia',
        narration:
          'Kerajaan Demak menjadi kerajaan Islam pertama di Pulau Jawa. Para Wali Songo menyebarkan Islam secara damai lewat wayang, gamelan, dan Masjid Agung Demak beratap tumpang tiga. Di ujung barat Jawa, Sultan Ageng Tirtayasa memajukan irigasi dan pelabuhan Banten.',
        highlightNote: 'Kata Kunci: Masjid Agung Demak, Wali Songo & Sultan Ageng Tirtayasa',
        visualKey: 'demak',
        durationSec: 16,
      },
      {
        id: 'vi3',
        title: '3. Ternate-Tidore: Penjaga Kepulauan Rempah',
        narration:
          'Di Maluku Utara, Kesultanan Ternate dan Tidore terkenal ke seluruh penjuru dunia sebagai penghasil rempah cengkih dan pala. Sultan Baabullah dan Sultan Nuku gagah berani mempersatukan rakyat mengusir monopoli penjajah asing.',
        highlightNote: 'Kata Kunci: Rempah Cengkih & Pala, Sultan Baabullah, Sultan Nuku',
        visualKey: 'svg_ternate_tidore',
        durationSec: 16,
      },
      {
        id: 'vi4',
        title: '4. Gowa-Tallo: Ayam Jantan dari Timur & Kapal Phinisi',
        narration:
          'Di Sulawesi Selatan, Kerajaan Gowa-Tallo dipimpin Sultan Hasanuddin yang dijuluki Ayam Jantan dari Timur. Pelaut Makassar mewariskan seni membuat Kapal Phinisi yang hingga hari ini masih berlayar di lautan Nusantara.',
        highlightNote: 'Warisan Kini: Keberanian Sultan Hasanuddin & Kapal Phinisi UNESCO',
        visualKey: 'svg_gowa_tallo',
        durationSec: 16,
      },
    ],
  },
  {
    id: 'Peninggalan',
    title: 'Video Pembelajaran 4: Peninggalan Sejarah & Pengaruhnya Kini',
    subtitle: 'Menghubungkan Prasasti, Candi, Arca, dan Tradisi dengan Hidup Kita',
    durationLabel: '± 50 Detik · 3 Adegan',
    scenes: [
      {
        id: 'vp1',
        title: '1. Prasasti & Arca: Catatan Nyata Masa Lalu',
        narration:
          'Prasasti batu dan logam menjadi bukti tertulis sejarah bangsa kita sejak abad ke-4, sedangkan arca dan kitab lontar memperlihatkan tingginya seni pahat dan sastra nenek moyang.',
        highlightNote: 'Fungsi: Sumber Sejarah Terpercaya & Seni Budaya',
        visualKey: 'prasasti_arca',
        durationSec: 16,
      },
      {
        id: 'vp2',
        title: '2. Candi & Masjid Kuno: Bukti Toleransi & Arsitektur',
        narration:
          'Candi Prambanan, Candi Borobudur, hingga Masjid Agung Demak masih berdiri megah hingga hari ini. Bangunan-bangunan tersebut menjadi tempat ibadah, kebanggaan wisata, dan pengingat kerukunan umat beragama.',
        highlightNote: 'Fungsi: Tempat Ibadah, Wisata Budaya & Simbol Toleransi',
        visualKey: 'borobudur',
        durationSec: 16,
      },
      {
        id: 'vp3',
        title: '3. Tradisi Lokal: Warisan Hidup di Daerah Kita',
        narration:
          'Tradisi seperti Wayang Kulit, Gamelan, Sekaten, Ngaben, hingga semangat gotong royong dan Bhinneka Tunggal Ika terus hidup sampai sekarang. Tugas kita sebagai pelajar kelas 4 adalah menjaga dan melestarikannya!',
        highlightNote: 'Sikap Kita: Menjaga Kebersihan Situs & Bangga Budaya Daerah',
        visualKey: 'svg_tradisi',
        durationSec: 16,
      },
    ],
  },
];

export const TUG_OF_WAR_QUESTIONS: TugOfWarQuestion[] = [
  {
    id: 'tow1',
    question: 'Kerajaan Hindu tertua di Indonesia yang meninggalkan 7 Prasasti Yupa adalah...',
    options: ['Kutai', 'Majapahit', 'Sriwijaya', 'Demak'],
    correctIndex: 0,
    fact: 'Kerajaan Kutai di Kalimantan Timur berdiri sekitar abad ke-4 M.',
  },
  {
    id: 'tow2',
    question: 'Raja Tarumanegara yang membangun saluran irigasi Sungai Gomati bernama...',
    options: ['Mulawarman', 'Purnawarman', 'Hayam Wuruk', 'Balaputradewa'],
    correctIndex: 1,
    fact: 'Raja Purnawarman membangun saluran air untuk pertanian dan mencegah banjir.',
  },
  {
    id: 'tow3',
    question: 'Candi Borobudur dibangun pada masa kejayaan Kerajaan...',
    options: ['Kutai', 'Mataram Buddha (Sailendra)', 'Samudra Pasai', 'Kediri'],
    correctIndex: 1,
    fact: 'Wangsa Sailendra memprakarsai pembangunan Candi Borobudur di Jawa Tengah.',
  },
  {
    id: 'tow4',
    question: 'Mahapatih Majapahit yang mengucapkan Sumpah Palapa adalah...',
    options: ['Ken Arok', 'Gajah Mada', 'Raden Patah', 'Sultan Hasanuddin'],
    correctIndex: 1,
    fact: 'Gajah Mada bersumpah menyatukan Nusantara di bawah panji Majapahit.',
  },
  {
    id: 'tow5',
    question: 'Kerajaan maritim bercorak Buddha yang berpusat di Palembang adalah...',
    options: ['Sriwijaya', 'Tarumanegara', 'Banten', 'Ternate'],
    correctIndex: 0,
    fact: 'Sriwijaya menguasai jalur perdagangan laut Selat Malaka.',
  },
  {
    id: 'tow6',
    question: 'Sultan Hasanuddin yang dijuluki "Ayam Jantan dari Timur" memimpin Kerajaan...',
    options: ['Aceh', 'Gowa-Tallo', 'Demak', 'Kalingga'],
    correctIndex: 1,
    fact: 'Beliau memimpin Kerajaan Gowa-Tallo di Makassar melawan monopoli VOC.',
  },
  {
    id: 'tow7',
    question: 'Kerajaan bercorak Islam pertama di Nusantara yang mencetak koin Dirham adalah...',
    options: ['Samudra Pasai', 'Demak', 'Banten', 'Singosari'],
    correctIndex: 0,
    fact: 'Samudra Pasai didirikan oleh Sultan Malik Al-Saleh di Aceh Utara.',
  },
  {
    id: 'tow8',
    question: 'Semboyan "Bhinneka Tunggal Ika" tertulis di dalam kitab...',
    options: ['Kitab Sutasoma', 'Prasasti Ciaruteun', 'Hikayat Pasai', 'Prasasti Yupa'],
    correctIndex: 0,
    fact: 'Kitab Sutasoma ditulis oleh Mpu Tantular pada masa Kerajaan Majapahit.',
  },
  {
    id: 'tow9',
    question: 'Wali Songo ikut menyebarkan Islam secara damai lewat budaya pada masa Kerajaan...',
    options: ['Kediri', 'Demak', 'Kutai', 'Sriwijaya'],
    correctIndex: 1,
    fact: 'Kerajaan Demak menjadi pusat dakwah Islam pertama di Pulau Jawa.',
  },
  {
    id: 'tow10',
    question: 'Kepulauan Maluku (Ternate & Tidore) sejak masa kerajaan Islam terkenal sebagai penghasil...',
    options: ['Emas dan Perak', 'Rempah Cengkih & Pala', 'Batu Candi', 'Sutera'],
    correctIndex: 1,
    fact: 'Cengkih dan pala dari Ternate-Tidore dicari pedagang dari seluruh dunia.',
  },
];

export const DRAG_KINGDOM_ITEMS: DragKingdomItem[] = [
  { id: 'dk1', name: 'Kutai', region: 'Kalimantan Timur', correctTradition: 'Hindu' },
  { id: 'dk2', name: 'Sriwijaya', region: 'Sumatra Selatan', correctTradition: 'Buddha' },
  { id: 'dk3', name: 'Samudra Pasai', region: 'Aceh Utara', correctTradition: 'Islam' },
  { id: 'dk4', name: 'Tarumanegara', region: 'Jawa Barat', correctTradition: 'Hindu' },
  { id: 'dk5', name: 'Mataram Buddha (Sailendra)', region: 'Jawa Tengah', correctTradition: 'Buddha' },
  { id: 'dk6', name: 'Demak', region: 'Jawa Tengah', correctTradition: 'Islam' },
  { id: 'dk7', name: 'Majapahit', region: 'Jawa Timur', correctTradition: 'Hindu' },
  { id: 'dk8', name: 'Gowa-Tallo', region: 'Sulawesi Selatan', correctTradition: 'Islam' },
  { id: 'dk9', name: 'Kalingga', region: 'Jawa Tengah', correctTradition: 'Hindu' },
  { id: 'dk10', name: 'Ternate-Tidore', region: 'Maluku Utara', correctTradition: 'Islam' },
  { id: 'dk11', name: 'Singosari', region: 'Jawa Timur', correctTradition: 'Hindu' },
  { id: 'dk12', name: 'Aceh Darussalam', region: 'Banda Aceh', correctTradition: 'Islam' },
];

export const TYPING_PRACTICE_ITEMS: TypingPracticeItem[] = [
  {
    id: 'tp1',
    prompt: 'Batu bertulis berjumlah 7 tiang dari Kerajaan Kutai di Kalimantan Timur disebut Prasasti...',
    clue: 'Terdiri dari 4 huruf, diawali huruf Y.',
    acceptedAnswers: ['yupa', 'prasasti yupa'],
    displayAnswer: 'Yupa',
    visualKey: 'svg_kutai',
    explanation: 'Prasasti Yupa adalah tugu batu peringatan dari Kerajaan Kutai yang mencatat kedermawanan Raja Mulawarman.',
  },
  {
    id: 'tp2',
    prompt: 'Candi bercorak Buddha terbesar di dunia yang dibangun oleh Wangsa Sailendra adalah Candi...',
    clue: 'Berada di Magelang, Jawa Tengah (diawali huruf B).',
    acceptedAnswers: ['borobudur', 'candi borobudur'],
    displayAnswer: 'Borobudur',
    visualKey: 'borobudur',
    explanation: 'Candi Borobudur memiliki ratusan stupa berbentuk lonceng dan relief kisah kehidupan.',
  },
  {
    id: 'tp3',
    prompt: 'Kompleks candi Hindu termegah di Jawa Tengah yang dibangun masa Mataram Kuno disebut Candi...',
    clue: 'Sering dikaitkan dengan kisah Roro Jonggrang (diawali huruf P).',
    acceptedAnswers: ['prambanan', 'candi prambanan'],
    displayAnswer: 'Prambanan',
    visualKey: 'prambanan',
    explanation: 'Candi Prambanan adalah kompleks candi Hindu megah peninggalan Kerajaan Mataram Kuno.',
  },
  {
    id: 'tp4',
    prompt: 'Masjid bersejarah beratap tumpang tiga dengan tiang kayu Soko Guru peninggalan Kerajaan Islam pertama di Jawa berada di kota...',
    clue: 'Nama kerajaan sekaligus nama kabupaten di Jawa Tengah (diawali huruf D).',
    acceptedAnswers: ['demak', 'masjid agung demak', 'masjid demak'],
    displayAnswer: 'Demak',
    visualKey: 'demak',
    explanation: 'Masjid Agung Demak menjadi saksi dakwah para Wali Songo di Pulau Jawa.',
  },
  {
    id: 'tp5',
    prompt: 'Kitab karangan Mpu Tantular pada masa Majapahit yang memuat semboyan "Bhinneka Tunggal Ika" bernama Kitab...',
    clue: 'Terdiri dari 8 huruf, diawali huruf S.',
    acceptedAnswers: ['sutasoma', 'kitab sutasoma'],
    displayAnswer: 'Sutasoma',
    visualKey: 'svg_majapahit',
    explanation: 'Ungkapan Bhinneka Tunggal Ika di Kitab Sutasoma mengajarkan persatuan meski berbeda-beda.',
  },
  {
    id: 'tp6',
    prompt: 'Prasasti peninggalan Tarumanegara yang bergambar sepasang telapak kaki Raja Purnawarman adalah Prasasti...',
    clue: 'Diawali huruf C (Cia...).',
    acceptedAnswers: ['ciaruteun', 'prasasti ciaruteun'],
    displayAnswer: 'Ciaruteun',
    visualKey: 'svg_tarumanegara',
    explanation: 'Prasasti Ciaruteun ditemukan di tepi Sungai Ciaruteun, Bogor, Jawa Barat.',
  },
];

export const EVALUATION_QUESTIONS: EvalQuestion[] = [
  {
    id: 1,
    type: 'choice',
    missionTitle: 'Misi Rahasia 1: Sandi Tepi Sungai Mahakam',
    storyScenario:
      'Tim Penjelajah JELASENA menemukan tujuh tiang batu tua di tepi Sungai Mahakam, Kalimantan Timur. Di batu itu tertulis kisah raja yang menyedekahkan 20.000 ekor sapi kepada para Brahmana.',
    question:
      'Berdasarkan bukti sejarah tersebut, mengapakah Prasasti Yupa sangat berharga bagi ilmu pengetahuan sejarah Indonesia?',
    visualKey: 'svg_kutai',
    options: [
      'Menjadi bukti tertulis tertua berdirinya kerajaan bercorak Hindu di Indonesia (Kutai)',
      'Merupakan bangunan masjid tertua di tepi Sungai Mahakam',
      'Berisi aturan perdagangan rempah-rempah Kerajaan Ternate',
      'Menunjukkan lokasi istana Kerajaan Sriwijaya di Palembang',
    ],
    correctIndex: 0,
    correctFeedback: 'Hebat! Kamu berhasil memecahkan sandi Kutai—Prasasti Yupa adalah bukti tertulis tertua sejarah kerajaan Hindu di Nusantara!',
    wrongSuggestion:
      'Saran Perbaikan: Perhatikan lokasi Sungai Mahakam dan kata "Brahmana". Kerajaan Hindu tertua yang meninggalkan 7 Prasasti Yupa adalah Kutai.',
  },
  {
    id: 2,
    type: 'choice',
    missionTitle: 'Misi Rahasia 2: Misteri Saluran Air Raja Purnawarman',
    storyScenario:
      'Penduduk di sekitar Bogor dan Bekasi pada masa lampau sering mengalami banjir saat musim hujan dan kekeringan saat kemarau. Raja Purnawarman lalu memerintahkan penggalian saluran Sungai Gomati sepanjang ribuan tombak.',
    question:
      'Jika dikaitkan dengan kehidupan masyarakat masa kini, sikap teladan apakah yang dapat ditiru pemimpin daerah modern dari Raja Purnawarman?',
    visualKey: 'svg_tarumanegara',
    options: [
      'Membangun benteng tinggi agar warga tidak boleh keluar kota',
      'Memperhatikan tata kelola air (irigasi dan drainase) untuk kesejahteraan petani dan mencegah banjir',
      'Menghentikan seluruh kegiatan pertanian penduduk desa',
      'Memindahkan seluruh warga desa ke tengah laut',
    ],
    correctIndex: 1,
    correctFeedback: 'Hebat! Analisis HOTS kamu tepat: kepedulian Raja Purnawarman pada irigasi masih sangat relevan untuk mencegah banjir dan membantu petani masa kini!',
    wrongSuggestion:
      'Saran Perbaikan: Hubungkan penggalian saluran Sungai Gomati dengan masalah banjir dan pertanian. Itu adalah contoh kebijakan tata air untuk kesejahteraan rakyat.',
  },
  {
    id: 3,
    type: 'text',
    missionTitle: 'Misi Rahasia 3: Mengetik Nama Ratu Adil dari Kalingga',
    storyScenario:
      'Sebuah gulungan kuno mengisahkan seorang ratu dari Kerajaan Kalingga yang meletakkan pundi emas di jalanan untuk menguji kejujuran rakyatnya. Bahkan ketika anaknya sendiri menyentuh pundi itu tanpa izin, sang ratu tetap menegakkan hukum.',
    question: 'Ketikkan nama ratu terkenal dari Kerajaan Kalingga yang terkenal jujur dan adil tersebut! (2 kata)',
    visualKey: 'svg_kalingga',
    placeholder: 'Contoh: Ratu ...',
    acceptedAnswers: ['ratu shima', 'shima', 'ratu sima', 'sima'],
    displayAnswer: 'Ratu Shima',
    correctFeedback: 'Hebat! Ratu Shima memang pemimpin legendaris Kerajaan Kalingga yang sangat menjunjung tinggi keadilan dan kejujuran!',
    wrongSuggestion:
      'Saran Perbaikan: Coba ingat materi Kerajaan Kalingga (Holing) di Jawa Tengah. Pemimpin perempuannya bernama Ratu Shima.',
  },
  {
    id: 4,
    type: 'choice',
    missionTitle: 'Misi Rahasia 4: Rahasia Dua Candi Berdampingan',
    storyScenario:
      'Di tanah Jawa Tengah pada abad ke-9, berdiri dua kompleks bangunan megah yang letaknya tidak berjauhan: Candi Borobudur (Buddha) dan Candi Prambanan (Hindu). Pernikahan Rakai Pikatan dan Pramodhawardhani juga mempererat kedua wangsa.',
    question:
      'Apakah kesimpulan paling tepat tentang kehidupan sosial masyarakat Mataram Kuno dari fakta sejarah tersebut?',
    visualKey: 'prambanan',
    options: [
      'Masyarakat selalu bertengkar karena perbedaan keyakinan',
      'Terjalin sikap toleransi dan kerukunan hidup berdampingan antara umat Hindu dan Buddha',
      'Semua candi hanya boleh dikunjungi oleh pelaut asing',
      'Candi Borobudur dibangun jauh setelah masa kemerdekaan Indonesia',
    ],
    correctIndex: 1,
    correctFeedback: 'Hebat! Kamu menangkap nilai luhur toleransi yang diwariskan oleh masyarakat Mataram Kuno hingga Indonesia masa kini!',
    wrongSuggestion:
      'Saran Perbaikan: Berdirinya candi Hindu dan Buddha secara berdampingan dan damai membuktikan tingginya sikap toleransi antarumat beragama.',
  },
  {
    id: 5,
    type: 'drag-group',
    missionTitle: 'Misi Rahasia 5: Brankas Klasifikasi Empat Kerajaan',
    storyScenario:
      'Arsip Nusantara tercampur! Kamu harus memisahkan 4 dokumen kerajaan ini ke dalam dua peti yang benar: Peti Kerajaan Hindu dan Peti Kerajaan Islam.',
    question: 'Seret (atau klik) setiap nama kerajaan ke peti corak agama yang tepat!',
    visualKey: 'peta_kuno',
    groups: ['Kerajaan Hindu', 'Kerajaan Islam'],
    items: [
      { id: 'm5_1', label: 'Kediri', targetGroup: 'Kerajaan Hindu' },
      { id: 'm5_2', label: 'Singosari', targetGroup: 'Kerajaan Hindu' },
      { id: 'm5_3', label: 'Samudra Pasai', targetGroup: 'Kerajaan Islam' },
      { id: 'm5_4', label: 'Banten', targetGroup: 'Kerajaan Islam' },
    ],
    correctFeedback: 'Hebat! Semua arsip kerajaan berhasil kamu pisahkan dengan akurat!',
    wrongSuggestion:
      'Saran Perbaikan: Ingat kembali: Kediri dan Singosari adalah kerajaan Hindu di Jawa Timur, sedangkan Samudra Pasai dan Banten adalah kesultanan Islam.',
  },
  {
    id: 6,
    type: 'choice',
    missionTitle: 'Misi Rahasia 6: Mengapa Sriwijaya Disebut Kerajaan Maritim?',
    storyScenario:
      'Pelaut dari Tiongkok dan India sering singgah di Palembang sebelum melanjutkan perjalanan melewati Selat Malaka. Di Palembang mereka belajar bahasa dan ilmu agama Buddha sambil berdagang.',
    question:
      'Mengapakah letak Sriwijaya di tepi Sungai Musi dan dekat Selat Malaka membuat kerajaan ini menjadi sangat makmur?',
    visualKey: 'svg_sriwijaya',
    options: [
      'Karena berada di jalur pelayaran dan perdagangan laut internasional yang strategis',
      'Karena dikelilingi gurun pasir yang sangat luas',
      'Karena rakyatnya dilarang memiliki perahu atau kapal layar',
      'Karena berada di puncak gunung berapi yang terpencil',
    ],
    correctIndex: 0,
    correctFeedback: 'Hebat! Letak strategis di Selat Malaka menjadikan Sriwijaya pengendali perdagangan maritim sekaligus pusat ilmu di Asia Tenggara!',
    wrongSuggestion:
      'Saran Perbaikan: Pikirkan keuntungan wilayah yang dilewati kapal-kapal dagang antarnegara. Jalur laut strategis membawa ramai pedagang dan ilmuwan!',
  },
  {
    id: 7,
    type: 'text',
    missionTitle: 'Misi Rahasia 7: Mengurai Kode Sumpah Pemersatu',
    storyScenario:
      'Di ruang penyimpanan pusaka Majapahit, tertulis janji seorang mahapatih gagah berani yang tidak akan menikmati kemewahan sebelum wilayah Nusantara bersatu.',
    question: 'Ketikkan nama sumpah terkenal yang diucapkan Mahapatih Gajah Mada! (2 kata)',
    visualKey: 'svg_majapahit',
    placeholder: 'Contoh: Sumpah ...',
    acceptedAnswers: ['sumpah palapa', 'palapa'],
    displayAnswer: 'Sumpah Palapa',
    correctFeedback: 'Hebat! Sumpah Palapa adalah ikrar persatuan Nusantara yang terkenal dari era Majapahit!',
    wrongSuggestion:
      'Saran Perbaikan: Kata kuncinya adalah nama buah/rempah yang disebut dalam ikrar Gajah Mada: "Sumpah Palapa".',
  },
  {
    id: 8,
    type: 'choice',
    missionTitle: 'Misi Rahasia 8: Warisan Semboyan Bangsa Kita',
    storyScenario:
      'Di sekolahmu ada teman yang berbeda suku, daerah asal, dan agama, namun kalian tetap rukun bekerja bakti membersihkan kelas bersama.',
    question:
      'Nilai luhur dari Kitab Sutasoma peninggalan Majapahit yang tercermin pada perilaku rukun di kelas tersebut adalah...',
    visualKey: 'prasasti_arca',
    options: [
      'Bhinneka Tunggal Ika (berbeda-beda tetapi tetap satu jua)',
      'Monopoli perdagangan rempah',
      'Pelarangan bahasa daerah di sekolah',
      'Persaingan antardesa untuk menang sendiri',
    ],
    correctIndex: 0,
    correctFeedback: 'Hebat! Semboyan Bhinneka Tunggal Ika dari Mpu Tantular di masa Majapahit benar-benar hidup dalam persahabatan kita masa kini!',
    wrongSuggestion:
      'Saran Perbaikan: Perhatikan kata "berbeda suku dan agama tetapi tetap rukun bersatu". Itu persis arti dari Bhinneka Tunggal Ika!',
  },
  {
    id: 9,
    type: 'matching',
    missionTitle: 'Misi Rahasia 9: Menghubungkan Tokoh & Kerajaannya',
    storyScenario:
      'Komputer arsip sejarah membutuhkan pencocokan data antara 3 tokoh besar dengan kerajaan tempat mereka berperan.',
    question: 'Pasangkan setiap Tokoh Penting di sebelah kiri dengan Kerajaannya di sebelah kanan!',
    visualKey: 'penjelajah',
    pairs: [
      { id: 'p9_1', left: 'Raja Balaputradewa', right: 'Kerajaan Sriwijaya' },
      { id: 'p9_2', left: 'Raja Hayam Wuruk', right: 'Kerajaan Majapahit' },
      { id: 'p9_3', left: 'Sultan Malik Al-Saleh', right: 'Samudra Pasai' },
    ],
    correctFeedback: 'Hebat! Ketiga tokoh besar dari kerajaan Buddha, Hindu, dan Islam sudah terhubung dengan sempurna!',
    wrongSuggestion:
      'Saran Perbaikan: Cek lagi materi tokoh: Balaputradewa (Sriwijaya), Hayam Wuruk (Majapahit), dan Malik Al-Saleh (Samudra Pasai).',
  },
  {
    id: 10,
    type: 'choice',
    missionTitle: 'Misi Rahasia 10: Strategi Raja Kertanegara',
    storyScenario:
      'Ketika utusan penguasa Mongol meminta Singosari tunduk, Raja Kertanegara berani menolak dan justru menjalin persahabatan dengan kerajaan-kerajaan di Sumatra melalui Ekspedisi Pamalayu.',
    question:
      'Mengapakah Raja Kertanegara melakukan Ekspedisi Pamalayu sebelum menghadapi ancaman pasukan asing?',
    visualKey: 'svg_singosari',
    options: [
      'Untuk memperkuat persatuan dan pertahanan antarkerajaan di Nusantara',
      'Untuk mencari tempat liburan di gunung',
      'Agar rakyat Singosari lupa bercocok tanam',
      'Untuk menyerahkan wilayah Jawa kepada pasukan Mongol',
    ],
    correctIndex: 0,
    correctFeedback: 'Hebat! Ekspedisi Pamalayu adalah strategi cerdas Raja Kertanegara menyatukan kekuatan Nusantara!',
    wrongSuggestion:
      'Saran Perbaikan: Ingat bahwa menghadapi ancaman besar membutuhkan kerja sama dan persatuan antarkerajaan di Nusantara.',
  },
  {
    id: 11,
    type: 'choice',
    missionTitle: 'Misi Rahasia 11: Pesan Damai Masjid Agung Demak',
    storyScenario:
      'Perhatikan gambar Masjid Agung Demak! Atapnya berbentuk limas tumpang tiga seperti tradisi bangunan Jawa, bukan kubah besar seperti di Timur Tengah.',
    question:
      'Apa makna penting dari bentuk atap tumpang tiga Masjid Agung Demak pada masa penyebaran Islam di Jawa?',
    visualKey: 'demak',
    options: [
      'Bukti akulturasi (perpaduan damai) antara budaya lokal Nusantara dan ajaran Islam',
      'Karena orang Demak tidak mengenal kayu jati',
      'Tanda bahwa masjid dibangun oleh Kerajaan Kutai',
      'Agar bangunan hanya dipakai untuk menyimpan rempah',
    ],
    correctIndex: 0,
    correctFeedback: 'Hebat! Wali Songo dan Kerajaan Demak berhasil memadukan ajaran Islam dengan budaya lokal secara damai dan indah!',
    wrongSuggestion:
      'Saran Perbaikan: Perpaduan bentuk bangunan tradisional Nusantara dengan fungsi masjid disebut akulturasi budaya yang damai.',
  },
  {
    id: 12,
    type: 'text',
    missionTitle: 'Misi Rahasia 12: Mengetik Gelar Pemberani dari Makassar',
    storyScenario:
      'Di Benteng Somba Opu, ditemukan catatan tentang pemimpin Kerajaan Gowa-Tallo yang sangat ditakuti oleh VOC Belanda karena keberaniannya membela hak pelaut Nusantara.',
    question: 'Ketikkan nama sultan terkenal dari Kerajaan Gowa-Tallo tersebut! (2 kata)',
    visualKey: 'svg_gowa_tallo',
    placeholder: 'Contoh: Sultan ...',
    acceptedAnswers: ['sultan hasanuddin', 'hasanuddin'],
    displayAnswer: 'Sultan Hasanuddin',
    correctFeedback: 'Hebat! Sultan Hasanuddin sang Ayam Jantan dari Timur memang pahlawan kebanggaan Gowa-Tallo!',
    wrongSuggestion:
      'Saran Perbaikan: Ingat julukan "Ayam Jantan dari Timur" dari Makassar—beliau bernama Sultan Hasanuddin.',
  },
  {
    id: 13,
    type: 'choice',
    missionTitle: 'Misi Rahasia 13: Harta Hijau dari Ternate dan Tidore',
    storyScenario:
      'Kapal-kapal dari Eropa menempuh perjalanan berbulan-bulan mengarungi samudra menuju Maluku Utara hanya untuk mencari dua jenis tanaman berharga milik Kesultanan Ternate dan Tidore.',
    question:
      'Bagaimana pengaruh kekayaan rempah Kerajaan Ternate dan Tidore terhadap kehidupan masyarakat Indonesia masa kini?',
    visualKey: 'svg_ternate_tidore',
    options: [
      'Menjadikan cengkih dan pala warisan kebanggaan kuliner serta komoditas unggulan Indonesia hingga sekarang',
      'Membuat masyarakat Indonesia tidak lagi memasak menggunakan bumbu',
      'Menghilangkan seluruh pelabuhan di Indonesia timur',
      'Mengubah Kepulauan Maluku menjadi padang salju',
    ],
    correctIndex: 0,
    correctFeedback: 'Hebat! Rempah cengkih dan pala masih terus menjadi ciri khas masakan Nusantara dan kebanggaan petani Maluku!',
    wrongSuggestion:
      'Saran Perbaikan: Cengkih dan pala adalah rempah terkenal yang sampai hari ini melezatkan masakan dan minuman hangat khas Indonesia.',
  },
  {
    id: 14,
    type: 'drag-group',
    missionTitle: 'Misi Rahasia 14: Klasifikasi Artefak Lintas Zaman',
    storyScenario:
      'Museum Sejarah meminta bantuanmu menyortir 4 peninggalan berharga ini berdasarkan masa corak budayanya.',
    question: 'Kelompokkan setiap peninggalan sejarah ke kategori Hindu-Buddha atau Islam!',
    visualKey: 'prasasti_arca',
    groups: ['Peninggalan Hindu-Buddha', 'Peninggalan Islam'],
    items: [
      { id: 'm14_1', label: 'Candi Borobudur', targetGroup: 'Peninggalan Hindu-Buddha' },
      { id: 'm14_2', label: 'Prasasti Yupa', targetGroup: 'Peninggalan Hindu-Buddha' },
      { id: 'm14_3', label: 'Koin Dirham Pasai', targetGroup: 'Peninggalan Islam' },
      { id: 'm14_4', label: 'Masjid Agung Banten', targetGroup: 'Peninggalan Islam' },
    ],
    correctFeedback: 'Hebat! Kamu membedakan peninggalan masa Hindu-Buddha dan masa Islam dengan sangat teliti!',
    wrongSuggestion:
      'Saran Perbaikan: Candi dan Prasasti Yupa berasal dari masa Hindu-Buddha, sedangkan Koin Dirham dan Masjid Agung adalah warisan masa Islam.',
  },
  {
    id: 15,
    type: 'choice',
    missionTitle: 'Misi Rahasia 15: Mengapa Aceh Dijuluki Serambi Mekkah?',
    storyScenario:
      'Pada masa kepemimpinan Sultan Iskandar Muda, Kerajaan Aceh Darussalam menjadi pelabuhan persinggahan utama jamaah haji dari berbagai pulau Nusantara sekaligus pusat ulama besar.',
    question:
      'Apa dampak positif peran Kesultanan Aceh tersebut bagi perkembangan budaya di wilayah Aceh sampai sekarang?',
    visualKey: 'svg_aceh',
    options: [
      'Kuatnya tradisi keilmuan Islam, seni tari Saman yang religius, dan berdirinya Masjid Raya Baiturrahman',
      'Hilangnya seluruh tarian tradisional di Sumatra',
      'Masyarakat Aceh melarang kapal dagang berlabuh',
      'Aceh menjadi pusat pembangunan candi batu Hindu',
    ],
    correctIndex: 0,
    correctFeedback: 'Hebat! Warisan keilmuan dan seni budaya Aceh seperti Tari Saman masih mendunia hingga hari ini!',
    wrongSuggestion:
      'Saran Perbaikan: Ingat bahwa julukan Serambi Mekkah berkaitan erat dengan pusat pendidikan Islam dan Masjid Raya Baiturrahman di Aceh.',
  },
  {
    id: 16,
    type: 'text',
    missionTitle: 'Misi Rahasia 16: Sandi Nama Candi Megah Wangsa Sailendra',
    storyScenario:
      'Terdapat 72 stupa berlubang dan satu stupa induk besar di puncaknya. Ribuan panel relief batu menceritakan kisah kebijaksanaan hidup kepada para pengunjung.',
    question: 'Ketikkan nama candi bercorak Buddha terbesar di dunia yang ada di Jawa Tengah ini!',
    visualKey: 'borobudur',
    placeholder: 'Ketik nama candi...',
    acceptedAnswers: ['borobudur', 'candi borobudur'],
    displayAnswer: 'Candi Borobudur',
    correctFeedback: 'Hebat! Candi Borobudur adalah mahakarya Wangsa Sailendra yang diakui sebagai Situs Warisan Dunia!',
    wrongSuggestion:
      'Saran Perbaikan: Candi Buddha terbesar dengan ratusan stupa di Magelang bernama Candi Borobudur.',
  },
  {
    id: 17,
    type: 'matching',
    missionTitle: 'Misi Rahasia 17: Jodohkan Peninggalan dengan Daerahnya',
    storyScenario:
      'Peta pusaka Nusantara kehilangan label daerah asalnya. Bantu pasangkan peninggalan dengan wilayah asalnya!',
    question: 'Pasangkan setiap Peninggalan Sejarah dengan Daerah Asalnya!',
    visualKey: 'peta_kuno',
    pairs: [
      { id: 'p17_1', left: 'Prasasti Ciaruteun', right: 'Jawa Barat (Tarumanegara)' },
      { id: 'p17_2', left: 'Benteng Somba Opu', right: 'Sulawesi Selatan (Gowa-Tallo)' },
      { id: 'p17_3', left: 'Prasasti Kedukan Bukit', right: 'Sumatra Selatan (Sriwijaya)' },
    ],
    correctFeedback: 'Hebat! Peta sebaran peninggalan Nusantara dari Barat sampai Timur sudah kembali lengkap!',
    wrongSuggestion:
      'Saran Perbaikan: Ciaruteun di Bogor (Jawa Barat), Somba Opu di Makassar (Sulawesi Selatan), dan Kedukan Bukit di Palembang (Sumatra Selatan).',
  },
  {
    id: 18,
    type: 'choice',
    missionTitle: 'Misi Rahasia 18: Rahasia Pujangga Kerajaan Kediri',
    storyScenario:
      'Pada masa Kerajaan Kediri, Raja Jayabaya mendorong para pujangga seperti Mpu Sedah dan Mpu Panuluh menulis karya sastra indah berupa kitab kakawin.',
    question:
      'Mengapakah peninggalan berupa kitab sastra kuno sangat penting bagi masyarakat Indonesia masa kini?',
    visualKey: 'svg_kediri',
    options: [
      'Menjadi sumber cerita pertunjukan wayang, memperkaya kosakata bahasa, dan merekam kebijaksanaan masa lalu',
      'Hanya berguna untuk membungkus makanan di pasar',
      'Membuktikan bahwa masyarakat dahulu tidak mengenal bahasa',
      'Menggantikan seluruh buku pelajaran matematika modern',
    ],
    correctIndex: 0,
    correctFeedback: 'Hebat! Karya sastra masa Kediri memperkaya seni wayang, sastra, dan nilai budi pekerti bangsa hingga kini!',
    wrongSuggestion:
      'Saran Perbaikan: Pikirkan manfaat tulisan/kitab sastra bagi seni cerita (wayang) dan kekayaan bahasa di Indonesia sekarang.',
  },
  {
    id: 19,
    type: 'choice',
    missionTitle: 'Misi Rahasia 19: Meneladani Sultan Ageng Tirtayasa dari Banten',
    storyScenario:
      'Sultan Ageng Tirtayasa membangun irigasi pertanian di Banten dan membuka perdagangan bebas dengan banyak negara agar rakyat tidak bergantung pada satu pihak asing yang memaksa.',
    question:
      'Sikap apakah yang paling tepat kita teladani dari kepemimpinan Sultan Ageng Tirtayasa dalam kehidupan sehari-hari?',
    visualKey: 'svg_banten',
    options: [
      'Kemandirian, kerja keras membangun fasilitas warga, dan berani membela keadilan',
      'Menolak berteman dengan siapa pun dari daerah lain',
      'Membiarkan sawah kekeringan tanpa diurus',
      'Menjual hasil panen dengan cara curang',
    ],
    correctIndex: 0,
    correctFeedback: 'Hebat! Semangat kemandirian dan keberanian membela keadilan dari Sultan Ageng Tirtayasa sangat patut diteladani!',
    wrongSuggestion:
      'Saran Perbaikan: Sultan Ageng Tirtayasa membangun irigasi untuk rakyat dan menolak monopoli curang—itu adalah wujud kemandirian dan keberanian.',
  },
  {
    id: 20,
    type: 'choice',
    missionTitle: 'Misi Rahasia 20: Menjaga Warisan untuk Masa Depan',
    storyScenario:
      'Misi terakhirmu! Saat berwisata bersama kelas 4 ke situs candi atau masjid bersejarah, kamu melihat temanmu hendak mencoret batu prasasti dengan spidol dan membuang sampah sembarangan.',
    question:
      'Tindakan manakah yang paling tepat mencerminkan sikap seorang Penjelajah Sejarah Nusantara sejati?',
    visualKey: 'penjelajah',
    options: [
      'Mengingatkan teman dengan sopan bahwa peninggalan sejarah harus dijaga bersih dan utuh agar bisa dipelajari generasi berikutnya',
      'Ikut mencoret batu prasasti agar nama kelas terkenal',
      'Diam saja lalu membuang sampah di tangga candi',
      'Membawa pulang batu candi untuk dijadikan hiasan rumah',
    ],
    correctIndex: 0,
    correctFeedback: 'Hebat! Kamu resmi lulus semua 20 Misi Rahasia! Sikapmu menjaga kelestarian sejarah adalah cerminan pelajar Pancasila sejati!',
    wrongSuggestion:
      'Saran Perbaikan: Benda cagar budaya tidak boleh dicoret, dikotori, atau diambil. Ingatkan teman dengan santun untuk ikut menjaganya.',
  },
];
