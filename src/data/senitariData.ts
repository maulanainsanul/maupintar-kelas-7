import type { SubjectData } from '../types/exam';

export const senitariSubject: SubjectData = {
  id: 'senitari-7',
  code: 'TAR-7',
  name: 'Seni Tari',
  shortName: 'Seni Tari',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Indonesia',
  accentColor: '#822238',
  pixelBlockTheme: 'crimson',
  description:
    'Modul resmi Seni Tari Kelas 7 TA 2026/2027 Kab. Sidoarjo sesuai Buku Edisi Revisi Kemendikdasmen (Non Dwishiera Cahya Anasta, dkk.): Unit 1 Sejarah, Fungsi, & Jenis Tari Tradisional (termasuk Tari Banjar Kemuning Sidoarjo) dan Unit 2 Unsur Utama Gerak Tari.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Sejarah, Fungsi, & Jenis Tari Tradisional Nusantara',
      subtitle: 'Perkembangan Sejarah Tari, Tiga Fungsi Sosial Tari, dan Tari Tradisional Lokal Sidoarjo',
      summary:
        'Tari merupakan ungkapan ekspresi jiwa manusia melalui gerak tubuh berirama yang indah dan bermakna. Unit 1 mengupas perkembangan sejarah tari di Indonesia, tiga fungsi tari dalam masyarakat, serta jenis tari rakyat, klasik, dan kreasi baru.',
      numberedPoints: [
        {
          heading: '1. Perkembangan Sejarah Tari Nusantara Secara Singkat',
          detail:
            'Perkembangan tari di Nusantara berawal dari: (a) Masa Prasejarah (gerak sederhana menirukan alam dan ritus pemujaan roh leluhur untuk kesuburan atau penyembuhan); (b) Masa Hindu-Buddha/Kerajaan (tari mulai terstruktur rapi dengan pakem gerak di lingkungan istana/keraton, terekam pula pada relief Candi Borobudur dan Prambanan); (c) Masa Islam & Penjajahan (tumbuh tari bernuansa dakwah, kepahlawanan, serta perpaduan budaya pesisir); hingga (d) Masa Kemerdekaan & Modern (tumbuhnya tari kreasi baru yang tetap berpijak pada akar budaya daerah).',
        },
        {
          heading: '2. Tiga Fungsi Utama Tari dalam Kehidupan Masyarakat',
          detail:
            'Menurut Soedarsono dan buku paket Seni Tari Kelas VII, tari memiliki tiga fungsi utama: (1) Sarana Upacara/Ritual (berkaitan dengan kepercayaan adat atau keagamaan seperti Tari Bedhaya Ketawang, Tari Sanghyang, atau tari panen raya); (2) Sarana Hiburan/Pergaulan (untuk kegembiraan bersama masyarakat tanpa aturan panggung ketat, seperti Tayub atau tari pergaulan rakyat); dan (3) Seni Pertunjukan/Tontonan (digarap serius dari sisi kostum, tata cahaya, pola lantai, dan wiraga-wirama-wirasa untuk dinikmati penonton, seperti Tari Remo dan Tari Banjar Kemuning khas Sidoarjo).',
        },
        {
          heading: '3. Jenis Tari Berdasarkan Pola Garapan & Jumlah Penari',
          detail:
            'Berdasarkan garapannya, tari dibagi menjadi Tari Tradisional Rakyat (tumbuh di masyarakat pedesaan dengan gerak spontan dan kostum sederhana, contoh: Tari Gandrung), Tari Tradisional Klasik (berkembang di lingkungan istana dengan aturan pakem ketat dan tata rias mewah, contoh: Tari Serimpi), dan Tari Kreasi Baru (inovasi gerak baru yang berakar tradisi, contoh: Tari Banjar Kemuning dari Sidoarjo yang terinspirasi kehidupan istri nelayan desa pesisir Banjar Kemuning, Sedati). Menurut jumlah penarinya terdapat Tari Tunggal (solo), Tari Berpasangan (duet), dan Tari Kelompok (massal).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Fungsi & Klasifikasi Tari Tradisional Nusantara (Bab 1)',
          caption: 'Tiga fungsi sosial tari, perbedaan tari klasik vs rakyat, dan tari kreasi tradisi Banjar Kemuning Sidoarjo.',
          illustrationType: 'tari',
          headers: ['Konsep Tari Tradisional', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik / Kaidah', 'Contoh Nyata / Kasus SAS'],
          rows: [
            ['Fungsi Upacara / Ritual', 'Tari sakral sebagai sarana komunikasi religi dan ritus adat', 'Waktu dan tempat khusus, penari terpilih, iringan khusus, terdapat sesaji adat', 'Tari Bedhaya Ketawang (keraton), Tari Sanghyang (Bali), tari tolak bala'],
            ['Fungsi Hiburan / Pergaulan', 'Tari untuk kegembiraan bersama masyarakat tanpa tuntutan estetika ketat', 'Spontan, luwes, akrab, penonton diajak ikut menari bersama', 'Tari Tayub Jawa Timur, tari pergaulan rakyat desa saat pesta panen'],
            ['Fungsi Pertunjukan / Tontonan', 'Tari garapan artistik profesional yang disajikan khusus untuk dinikmati penonton', 'Koreografi matang, tata lampu, kostum artistik, wiraga-wirama-wirasa teratur', 'Tari Remo Jawa Timur dan Tari Banjar Kemuning khas Sidoarjo di festival'],
            ['Tari Klasik vs Rakyat', 'Klasik tumbuh di istana berpola pakem; Rakyat lahir di masyarakat desa', 'Klasik: gerak anggun dan rias mewah; Rakyat: gerak sederhana, lincah, dinamis', 'Tari Serimpi (klasik istana) vs Tari Kuda Lumping / Reog (rakyat)'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Analisis Tari Banjar Kemuning Khas Sidoarjo',
          exampleText:
            'Tari Banjar Kemuning diciptakan oleh Agustinus dengan gerak dinamis menyibak angin dan ombak tambak, dibawakan penari perempuan berkebaya khas pesisir Sedati, Sidoarjo.',
          sasApplication:
            'Tari ini termasuk tari kreasi berakar tradisi yang berfungsi sebagai seni pertunjukan bertema ketangguhan masyarakat pesisir.',
        },
        {
          caseTitle: 'Membedakan Fungsi Upacara dengan Seni Pertunjukan',
          exampleText:
            'Tari Bedhaya hanya dipentaskan pada penobatan raja dengan sesaji khusus, sedangkan Tari Remo dipentaskan di panggung festival budaya Sidoarjo untuk dinikmati masyarakat luas.',
          sasApplication:
            'Kesakralan aturan ritual menandai fungsi upacara; orientasi keindahan artistik panggung menandai fungsi pertunjukan.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: 3 Fungsi Tari & Ragam Jenis Tari',
      goldenRuleText:
        'Ingat 3 Fungsi Tari: Upacara (sakral/adat), Hiburan (gembira bersama), Pertunjukan (artistik panggung). Tari Klasik = pakem istana; Tari Rakyat = merakyat bebas; Tari Banjar Kemuning = ikon kreasi tradisi Sidoarjo.',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Unsur Utama Gerak Tari (Ruang, Tenaga, & Waktu)',
      subtitle: 'Tiga Elemen Gerak Dasar, Level Gerak, Pola Lantai, dan Kualitas Wiraga-Wirama-Wirasa',
      summary:
        'Gerak tari merupakan bahan baku utama seni tari yang telah mengalami proses stilisasi (penghalusan) dan distorsi. Setiap gerak tari dibentuk oleh kesatuan unsur Ruang, Tenaga, dan Waktu.',
      numberedPoints: [
        {
          heading: '1. Unsur Ruang (Pribadi, Umum, Level, dan Pola Lantai)',
          detail:
            'Ruang dalam tari mencakup ruang pribadi (jangkauan gerak penari di tempat tanpa berpindah) dan ruang umum (area panggung tempat penari berpindah posisi). Unsur ruang diwujudkan melalui Level Gerak (level tinggi seperti melompat/jinjit, level sedang seperti berdiri/membungkuk, level rendah seperti duduk bersimpuh atau berguling) serta Pola Lantai (garis imajiner lintasan penari: garis lurus/vertikal/horizontal/diagonal memberi kesan kokoh sederhana; garis lengkung/lingkaran memberi kesan lembut dinamis).',
        },
        {
          heading: '2. Unsur Tenaga (Intensitas, Aksen, dan Kualitas)',
          detail:
            'Tenaga mengatur seberapa kuat, lembut, atau tajamnya suatu gerakan tari. Tiga hal terkait tenaga adalah Intensitas (banyak sedikitnya tenaga yang dikeluarkan, misalnya gerak mengentakkan kaki bertenaga kuat vs gerak melambaikan selendang lembut), Aksen/Tekanan (gerak tiba-tiba dan kontras), serta Kualitas (cara penyaluran tenaga menjadi gerak patah-patah tegas atau mengalir gemulai).',
        },
        {
          heading: '3. Unsur Waktu (Tempo, Ritme, dan Durasi) serta Wiraga-Wirama-Wirasa',
          detail:
            'Unsur waktu meliputi Tempo (cepat atau lambatnya gerak dilakukan), Ritme (ketukan ketepatan perubahan gerak dengan iringan musik), dan Durasi (lama waktu keseluruhan sajian tari). Penilaian keutuhan tari Nusantara bertumpu pada trilogi Wiraga (keterampilan gerak tubuh yang terampil), Wirama (kesesuaian gerak dengan ketukan irama/musik pengiring), dan Wirasa (penghayatan ekspresi jiwa penari).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Tiga Unsur Gerak Tari & Trilogi Penilaian Nusantara (Bab 2)',
          caption: 'Unsur Ruang (level/pola lantai), Tenaga (intensitas/aksen), Waktu (tempo), serta Wiraga-Wirama-Wirasa.',
          illustrationType: 'tari',
          headers: ['Unsur Gerak & Penilaian', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik / Kaidah', 'Contoh Nyata / Kasus SAS'],
          rows: [
            ['Unsur Ruang & Level', 'Area gerak penari (ruang pribadi & umum) serta tinggi-rendah posisi tubuh', 'Level tinggi (jinjit/lompat), level sedang (berdiri/jongkok), level rendah (bersimpuh/duduk)', 'Penari depan duduk bersimpuh (rendah), penari belakang melompat (tinggi)'],
            ['Pola Lantai (Floor Pattern)', 'Garis imajiner lintasan penari di atas panggung saat bergerak berpindah', 'Garis lurus (vertikal/horizontal/diagonal) kesan kokoh; lengkung/lingkaran kesan luwes', 'Tari Saman garis lurus sejajar; Tari Kecak lingkaran lengkung keakraban'],
            ['Unsur Tenaga & Waktu', 'Tenaga = kekuatan penyaluran gerak; Waktu = tempo dan ketukan irama gerak', 'Tenaga kuat (gedrug kaki/aksen) vs lemah lembut (lambaian); tempo lambat-sedang-cepat', 'Gerakan kaki menghentak cepat mengikuti tempo pukulan kendang dinamis'],
            ['Wiraga, Wirama, Wirasa', 'Trilogi penilaian keutuhan karya seni tari tradisional Indonesia', 'Wiraga = keterampilan raga; Wirama = ketepatan irama musik; Wirasa = penghayatan jiwa', 'Penari Remo menari gagah, tepat ketukan gending, dan memancarkan wibawa ksatria'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Mengubah Level Gerak untuk Dinamika Panggung',
          exampleText:
            'Dalam tarian kelompok, dua penari di barisan depan berlutut (level rendah), penari tengah berdiri (level sedang), dan penari belakang mengangkat tangan tinggi sambil berjinjit (level tinggi).',
          sasApplication:
            'Variasi level tinggi-sedang-rendah membuat komposisi tari kelompok terlihat hidup dan berdimensi.',
        },
        {
          caseTitle: 'Makna Pola Lantai Lurus vs Lengkung',
          exampleText:
            'Tari Saman memakai garis lurus horizontal sejajar, sedangkan Tari Kecak memakai lingkaran melengkung besar.',
          sasApplication:
            'Pola lantai garis lurus melambangkan kekompakan kokoh; pola lengkung memunculkan kesan luwes serta keakraban.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Ruang, Tenaga, Waktu & 3W',
      goldenRuleText:
        '3 Unsur Gerak = Ruang (volume/level/pola lantai), Tenaga (kuat-lemah/aksen), Waktu (tempo/ritme). 3 Nilai Tari = Wiraga (gerak raga), Wirama (keselarasan irama), Wirasa (ekspresi/jiwa).',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Teknik Gerak Tari Tradisional & Nilai Budaya',
      subtitle: 'Gerak Murni vs Gerak Maknawi, Gerak Dasar Kepala-Tangan-Badan-Kaki, dan Unsur Pendukung Tari',
      summary:
        'Setiap gerak tari tradisional memiliki bentuk dasar pada anggota tubuh serta perbedaan tujuan antara gerak murni (keindahan) dan gerak maknawi (berarti khusus), yang disempurnakan oleh tata rias, busana, properti, dan iringan.',
      numberedPoints: [
        {
          heading: '1. Gerak Murni vs Gerak Maknawi dan Proses Stilisasi-Distorsi',
          detail:
            'Gerak tari dibentuk melalui Stilisasi (gerak keseharian diperhalus atau diperindah) dan Distorsi (gerak dirombak dilebih-lebihkan agar artistik). Berdasarkan maknanya, gerak terbagi dua: (a) Gerak Murni (Pure Movement), yaitu gerak yang diciptakan semata-mata demi keindahan bentuk tanpa mengandung arti tertentu (contoh: lenggak-lenggok leher atau putaran pergelangan tangan ukel); dan (b) Gerak Maknawi (Gesture), yaitu gerak yang sudah diolah untuk melambangkan makna atau cerita tertentu (contoh: gerak ulap-ulap menengok jauh, gerak mendayung perahu, atau gerak menyembah).',
        },
        {
          heading: '2. Ragam Gerak Dasar Tari Daerah (Jawa Timur/Nusantara)',
          detail:
            'Gerak tari terbagi menurut bagian tubuh: (a) Kepala (pacak gulu/toleh kanan-kiri tegas, anggukan); (b) Tangan (ukel memutar pergelangan, nyempurit ujung ibu jari bertemu telunjuk, ngepel, ngithing, selendang/sampur); (c) Badan (mendak menekuk lutut merendahkan pusat gravitasi, hoyog condong samping); dan (d) Kaki (tanjak posisi kuda-kuda kokoh, srisig berjalan cepat berjinjit, gedrug mengentakkan ujung telapak kaki ke lantai).',
        },
        {
          heading: '3. Unsur Pendukung Tari: Iringan, Tata Rias-Busana, & Properti',
          detail:
            'Keindahan tari dilengkapi unsur pendukung: (1) Musik Iringan, terbagi menjadi Iringan Internal (berasal dari tubuh penari sendiri seperti tepuk tangan Tari Saman, nyanyian, atau gongseng gelang kaki Tari Remo) dan Iringan Eksternal (alat musik dari luar tubuh seperti seperangkat gamelan atau kendang); (2) Tata Rias dan Tata Busana (memperkuat karakter tokoh dan asal daerah); serta (3) Properti Tari (benda pelengkap yang dimainkan penari, seperti sampur/selendang, keris, kipas, topeng, atau tombak).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Gerak Murni vs Maknawi & Elemen Pendukung Tari (Bab 3)',
          caption: 'Stilisasi-distorsi gerak, gerak murni vs maknawi, ragam gerak tubuh, dan iringan internal vs eksternal.',
          illustrationType: 'tari',
          headers: ['Konsep Gerak & Pendukung', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik / Kaidah', 'Contoh Nyata / Kasus SAS'],
          rows: [
            ['Gerak Murni (Pure Movement)', 'Gerak yang digarap semata-mata demi keindahan bentuk tanpa simbol arti', 'Mengutamakan nilai artistik dan estetika visual gerak tubuh', 'Gerak ukel memutar pergelangan tangan, goyangan bahu, sabetan sampur'],
            ['Gerak Maknawi (Gesture)', 'Gerak tubuh yang telah distilisasi untuk menyampaikan pesan atau makna cerita', 'Mengandung lambang arti: meniru aktivitas alam (mimesis) atau watak tokoh', 'Gerak ulap-ulap (melihat jauh ke laut), gerak sembahan (hormat), mendayung'],
            ['Iringan Internal vs Eksternal', 'Internal = bunyi dari tubuh penari; Eksternal = musik dari instrumen luar', 'Internal: nyanyian penari, tepukan dada, gemerincing gongseng kaki penari', 'Tepuk dada Tari Saman & gongseng Tari Remo (internal) vs gamelan (eksternal)'],
            ['Tata Rias, Busana, & Properti', 'Unsur visual penguat karakter tokoh dan benda pelengkap yang dimainkan', 'Rias korektif/karakter (gagah/halus); properti dimainkan tangan penari', 'Sampur (selendang), kipas, topeng, kuda kepang, keris sebagai properti tari'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Identifikasi Properti & Iringan Tari Remo Jawa Timur',
          exampleText:
            'Penari Tari Remo memakai gelang kaki berlonceng (gongseng) yang berbunyi tiap kali kaki digedrug, sampur di pinggang, dan diiringi gamelan Jawatimuran.',
          sasApplication:
            'Gongseng menghasilkan iringan internal dari gerakan kaki penari, gamelan adalah iringan eksternal, dan sampur berfungsi sebagai properti tari.',
        },
        {
          caseTitle: 'Membedakan Gerak Murni dengan Gerak Maknawi',
          exampleText:
            'Saat menari Banjar Kemuning, penari menangkupkan tangan di atas mata memandang ke laut luas (ulap-ulap) lalu memutar pergelangan tangan (ukel).',
          sasApplication:
            'Gerak ulap-ulap (memandang laut) = gerak maknawi; gerak ukel semata estetika tangan = gerak murni.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Murni vs Maknawi & Iringan Internal vs Eksternal',
      goldenRuleText:
        'Gerak Murni = hanya demi keindahan (ukel); Gerak Maknawi = mengandung makna/cerita (ulap-ulap, sembah). Iringan Internal = dari tubuh penari (tepuk, suara, gongseng); Eksternal = dari alat musik luar (gamelan).',
    },
  ],
  questions: [
    {
      id: 'tar-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah, Fungsi, & Jenis Tari',
      prompt:
        'Pada masa prasejarah di Nusantara, tari-tarian awal lahir dengan pola gerak sederhana untuk tujuan ritus pemujaan roh leluhur, kesuburan panen, atau penyembuhan. Dalam pengelompokan fungsi tari, tarian tersebut berfungsi sebagai ....',
      options: [
        'sarana upacara dan ritual adat',
        'sarana hiburan pergaulan remaja',
        'tontonan festival panggung komersial',
        'media latihan kebugaran olahraga',
      ],
      correctIndex: 0,
      explanation:
        'Tari yang dilaksanakan secara sakral mengikuti tata aturan adat dan kepercayaan guna tujuan penyembuhan atau kesuburan berfungsi sebagai sarana upacara/ritual.',
    },
    {
      id: 'tar-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah, Fungsi, & Jenis Tari',
      prompt:
        'Perbedaan paling mendasar antara jenis Tari Tradisional Klasik dan Tari Tradisional Rakyat dalam khazanah budaya Indonesia terletak pada ....',
      options: [
        'tari rakyat wajib ditarikan oleh lebih dari sepuluh penari saja',
        'tari klasik terikat pakem aturan istana sedangkan rakyat lebih bebas',
        'tari rakyat memakai kostum emas mewah sedangkan klasik memakai kain polos',
        'tari klasik sama sekali tidak pernah diiringi alat musik daerah',
      ],
      correctIndex: 1,
      explanation:
        'Tari klasik tumbuh di lingkungan keraton/istana dengan aturan pakem ketat dan tata rias halus, sedangkan tari rakyat lahir di masyarakat luas dengan gerak lebih spontan luwes.',
    },
    {
      id: 'tar-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah, Fungsi, & Jenis Tari',
      prompt:
        'Perhatikan tabel ciri-ciri empat pertunjukan tari di Jawa Timur dan Nusantara berikut! Tarian manakah yang mencerminkan fungsi tari sebagai SENI PERTUNJUKAN (Tontonan)?',
      questionTable: {
        title: 'Tabel Identifikasi Fungsi Empat Pertunjukan Tari',
        subtitle: 'Pengamatan kegiatan budaya daerah Jawa Timur dan Nusantara',
        illustrationVariant: 'copper',
        headers: ['Sajian Tari', 'Waktu & Lokasi', 'Ciri Pelaksanaan'],
        rows: [
          ['Tari A', 'Malam penobatan adat sakral', 'Penari pilihan berpuasa, lengkap dengan sesaji khusus'],
          ['Tari B', 'Alun-alun Sidoarjo saat festival', 'Tata lampu megah, kostum artistik, ditonton ratusan warga'],
          ['Tari C', 'Pesta syukuran panen desa', 'Warga bebas menari bergiliran tanpa tata rias khusus'],
          ['Tari D', 'Ritual tolak bala gunung', 'Dipimpin tetua adat memakai aturan pantangan ketat'],
        ],
      },
      options: [
        'Tari A karena terdapat syarat sesaji adat sakral',
        'Tari C karena semua warga ikut bergiliran bebas',
        'Tari D karena dipimpin tetua adat dengan pantangan',
        'Tari B karena dikemas artistik khusus untuk penonton',
      ],
      correctIndex: 3,
      explanation:
        'Tari fungsi pertunjukan/tontonan (seperti Tari B) dirancang secara artistik (kostum, lampu, koreografi) demi kepuasan estetis penonton (Tari A & D=upacara; Tari C=hiburan).',
    },
    {
      id: 'tar-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah, Fungsi, & Jenis Tari',
      prompt:
        'Tari Banjar Kemuning merupakan tarian khas asal Kecamatan Sedati, Kabupaten Sidoarjo yang menggambarkan ketangguhan serta keluwesan istri nelayan menghadapi angin laut dan tambak. Berdasarkan pola garapannya, tarian tersebut termasuk ....',
      options: [
        'tari kreasi baru berakar tradisi lokal',
        'tari klasik peninggalan keraton Mataram',
        'tari upacara pemujaan masa prasejarah',
        'tari pergaulan modern tanpa unsur daerah',
      ],
      correctIndex: 0,
      explanation:
        'Tari Banjar Kemuning adalah tari kreasi baru yang diciptakan dengan menggali budaya, kostum, dan gerak tradisi pesisir Kabupaten Sidoarjo.',
    },
    {
      id: 'tar-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah, Fungsi, & Jenis Tari',
      prompt:
        'Pada masa kejayaan kerajaan Hindu-Buddha di Nusantara, bukti sejarah bahwa seni tari sudah berkembang pesat dan memiliki pakem gerak yang teratur dapat ditemukan langsung pada ....',
      options: [
        'catatan rekaman video digital pertunjukan rakyat',
        'daftar lagu populer radio daerah modern',
        'pahat relief batu pada candi-candi bersejarah',
        'naskah panduan senam kebugaran jasmani sekolah',
      ],
      correctIndex: 2,
      explanation:
        'Pahatan relief di dinding candi masa Hindu-Buddha (seperti Borobudur dan Prambanan) merekam beragam pose penari beserta alat musik pengiringnya.',
    },
    {
      id: 'tar-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah, Fungsi, & Jenis Tari',
      prompt:
        'Tari Tayub atau tari joged bersama dalam acara syukuran warga desa tanpa batasan gerakan yang rumit sehingga siapa saja bisa ikut bersukacita menari termasuk fungsi tari sebagai ....',
      options: [
        'sarana upacara pemujaan dewa gunung',
        'sarana ujian sertifikasi penari istana',
        'sarana latihan baris-berbaris pasukan',
        'sarana hiburan dan pergaulan masyarakat',
      ],
      correctIndex: 3,
      explanation:
        'Tari hiburan bertujuan memberi kegembiraan pribadi dan keakraban sosial di mana penonton pun dapat ikut serta menari.',
    },
    {
      id: 'tar-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah, Fungsi, & Jenis Tari',
      prompt:
        'Dilihat dari jumlah penarinya, Tari Bedhaya, Tari Saman, dan Tari Kecak yang dibawakan secara kompak serentak oleh belasan orang di panggung dikelompokkan sebagai ....',
      options: [
        'tari tunggal solo',
        'tari berpasangan duet',
        'tari kelompok massal',
        'tari pantomim tunggal',
      ],
      correctIndex: 2,
      explanation:
        'Tari yang ditarikan lebih dari dua orang penari secara bersama-sama membentuk komposisi tertentu disebut tari kelompok.',
    },
    {
      id: 'tar-8',
      number: 8,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah, Fungsi, & Jenis Tari',
      prompt:
        'Dalam pentas peringatan Hari Jadi Kabupaten Sidoarjo, enam siswi kelas VII menampilkan Tari Remo Putri dengan tata rias gagah cantik serta pola lantai rapi. Perbedaan Tari Remo dari Tari Kreasi Modern bebas adalah ....',
      options: [
        'Tari Remo tidak boleh menggunakan iringan musik gamelan sama sekali',
        'Tari Remo hanya boleh dibawakan oleh satu orang saja tanpa musik',
        'Tari Remo memiliki pijakan pakem gerak dan budaya Jawa Timur',
        'Tari Remo tidak mengenal perbedaan level tinggi maupun level rendah',
      ],
      correctIndex: 2,
      explanation:
        'Tari Remo memiliki akar tradisi Jawa Timur yang kuat dengan pakem gerak khas (gedrug, sabetan, gongseng) serta rias busana tradisional.',
    },
    {
      id: 'tar-9',
      number: 9,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah, Fungsi, & Jenis Tari',
      prompt:
        'Bacalah cerita singkat berikut! Desa Pesisir merayakan tradisi petik laut. Sebelum perahu berlayar, penari membawakan tarian khusus berbusana putih mengikuti urutan doa tetua adat tanpa ada tepuk tangan penonton. Ciri apakah yang tampak dari peristiwa tari tersebut?',
      options: [
        'Kebebasan penuh mengubah gerak sesuka hati sebagai hiburan',
        'Kompetisi memperebutkan piala juara sebagai tari pertunjukan',
        'Pertunjukan komedi jenaka untuk mengundang tawa tamu undangan',
        'Kesakralan dan keterikatan waktu adat sebagai fungsi upacara',
      ],
      correctIndex: 3,
      explanation:
        'Adanya syarat adat, waktu khusus petik laut, serta suasana khidmat tanpa tepuk tangan menandakan fungsi upacara/ritual.',
    },
    {
      id: 'tar-10',
      number: 10,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah, Fungsi, & Jenis Tari',
      prompt:
        'Tari Serimpi dan Tari Bedhaya dari keraton Jawa merupakan contoh kuat Tari Klasik karena ciri utamanya ialah ....',
      options: [
        'geraknya spontan bebas tanpa ada guru tari khusus',
        'memiliki aturan pakem gerak baku dan nilai filosofis luhur',
        'selalu diiringi suara musik elektronik dan lampu sorot disko',
        'diciptakan untuk mengiringi olahraga senam pagi sekolah',
      ],
      correctIndex: 1,
      explanation:
        'Tari klasik diwariskan secara turun-temurun di lingkungan istana dengan patokan aturan gerak (pakem) baku serta nilai estetika tinggi.',
    },
    {
      id: 'tar-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Unsur Utama Gerak Tari',
      prompt:
        'Tiga unsur pokok yang membentuk keutuhan setiap gerak tari Nusantara sehingga dapat diamati keindahannya di atas pentas adalah ....',
      options: [
        'panggung, mikrofon, dan cahaya',
        'ruang, tenaga, dan waktu',
        'kertas, cat air, dan kuas',
        'lirik, intonasi, dan artikulasi',
      ],
      correctIndex: 1,
      explanation:
        'Dalam ilmu seni tari (Labans / Buku Siswa Kemendikbudristek), tiga unsur utama gerak adalah Ruang, Tenaga, dan Waktu.',
    },
    {
      id: 'tar-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Unsur Utama Gerak Tari',
      prompt:
        'Ketika menari di panggung, seorang penari melakukan gerak melompat tinggi lalu segera turun bersimpuh rendah menyentuh lantai panggung. Perubahan ketinggian posisi tubuh penari ini termasuk pengolahan unsur ruang yang disebut ....',
      options: [
        'tempo irama tari',
        'aksen tenaga tari',
        'level gerak tari',
        'tata rias wajah',
      ],
      correctIndex: 2,
      explanation:
        'Level gerak adalah tingkatan tinggi-rendahnya posisi tubuh penari dalam ruang (level tinggi saat melompat/jinjit, level sedang saat berdiri, level rendah saat duduk/bersimpuh).',
    },
    {
      id: 'tar-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Unsur Utama Gerak Tari',
      prompt:
        'Perhatikan tabel pengamatan unsur gerak empat kelompok tari kelas VII berikut! Kelompok manakah yang menerapkan POLA LANTAI GARIS LURUS dengan LEVEL SEDANG secara tepat?',
      questionTable: {
        title: 'Tabel Komposisi Ruang Empat Kelompok Tari Kelas VII',
        subtitle: 'Observasi latihan ujian praktik Seni Tari semester ganjil',
        illustrationVariant: 'emerald',
        headers: ['Kelompok', 'Formasi Lintasan Penari', 'Posisi Tinggi Tubuh'],
        rows: [
          ['Kelompok A', 'Membentuk lingkaran memutar besar', 'Duduk bersimpuh di lantai'],
          ['Kelompok B', 'Berbaris lurus horizontal sejajar', 'Berdiri menekuk lutut (mendak)'],
          ['Kelompok C', 'Melengkung membentuk huruf S', 'Melompat tinggi bergantian'],
          ['Kelompok D', 'Lingkaran kecil saling berhadapan', 'Berbaring telentang di lantai'],
        ],
      },
      options: [
        'Kelompok A karena berbaris lurus sambil duduk',
        'Kelompok C karena melompat pada garis lurus',
        'Kelompok B karena berbaris horizontal dan mendak',
        'Kelompok D karena melingkar sambil telentang',
      ],
      correctIndex: 2,
      explanation:
        'Berbaris horizontal sejajar merupakan pola lantai garis lurus, dan posisi berdiri sambil menekuk lutut (mendak) berada pada level sedang.',
    },
    {
      id: 'tar-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Unsur Utama Gerak Tari',
      prompt:
        'Dalam menari Tari Kelompok, pola lantai garis lengkung (seperti lingkaran, lengkung ke depan, atau angka delapan) pada umumnya memberikan kesan suasana ....',
      options: [
        'kaku, keras, dan sangat mengancam',
        'lembut, luwes, dan saling terhubung',
        'kokoh, tegak, dan disiplin militer',
        'kacau, semrawut, dan tanpa arah',
      ],
      correctIndex: 1,
      explanation:
        'Pola lantai garis lengkung memunculkan kesan lembut, dinamis, dan akrab, sedangkan pola garis lurus memberi kesan kokoh sederhana dan tegas.',
    },
    {
      id: 'tar-15',
      number: 15,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Unsur Utama Gerak Tari',
      prompt:
        'Seorang penari Tari Remo tiba-tiba mengentakkan kakinya dengan keras di tengah gerakan tangan yang sebelumnya melambai sangat lembut. Perubahan kekuatan tiba-tiba pada gerak tari ini berkaitan dengan unsur tenaga berupa ....',
      options: [
        'durasi lama pementasan',
        'jarak ruang antarpenari',
        'warna kain busana tari',
        'aksen atau tekanan gerak',
      ],
      correctIndex: 3,
      explanation:
        'Aksen atau tekanan terjadi ketika gerakan dilakukan secara tiba-tiba dan kontras dalam penggunaan tenaga agar tarian tidak monoton.',
    },
    {
      id: 'tar-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Unsur Utama Gerak Tari',
      prompt:
        'Perhatikan pernyataan tentang unsur WAKTU dalam tari berikut!\n"Penari melakukan gerakan berputar cepat mengikuti bunyi kendang yang dipercepat, lalu melambatkan langkah tangan saat suling berbunyi mendayu."\nAspek unsur waktu yang paling tampak pada peristiwa tersebut adalah ....',
      options: [
        'perubahan tempo dan ritme gerak',
        'perbedaan tinggi badan antarpenari',
        'penggunaan tata rias karakter tokoh',
        'ukuran luas panggung gedung seni',
      ],
      correctIndex: 0,
      explanation:
        'Cepat lambatnya gerakan mengikuti perubahan ketukan musik mencerminkan unsur waktu berupa tempo dan ritme tari.',
    },
    {
      id: 'tar-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Unsur Utama Gerak Tari',
      prompt:
        'Dalam penilaian mutu sajian tari tradisional Nusantara, kemampuan penari menghafal dan membawakan keterampilan gerak teknik tubuh secara benar dari awal hingga akhir disebut ....',
      options: [
        'wirasa dalam penghayatan karakter',
        'wiraga dalam keterampilan gerak tubuh',
        'wirama dalam ketepatan irama musik',
        'wirupa dalam keserasian tata busana',
      ],
      correctIndex: 1,
      explanation:
        'Wiraga menilai penguasaan keterampilan fisik/gerak tubuh, Wirama menilai ketepatan irama musik, dan Wirasa menilai penjiwaan ekspresi.',
    },
    {
      id: 'tar-18',
      number: 18,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Unsur Utama Gerak Tari',
      prompt:
        'Meskipun gerakan kaki dan tangan Nadia sangat luwes terampil, juri menilai penampilannya masih terasa "dingin" karena Nadia terus menunduk tanpa senyum atau tatapan sesuai karakter ceria tariannya. Komponen apakah yang perlu ditingkatkan Nadia?',
      options: [
        'Wiraga atau kelenturan otot kaki',
        'Wirama atau kecepatan ketukan gong',
        'Wirasa atau penghayatan ekspresi jiwa',
        'Pola lantai atau jarak berdiri penari',
      ],
      correctIndex: 2,
      explanation:
        'Wirasa berkaitan erat dengan penjiwaan, ekspresi wajah, dan penghayatan karakter tokoh sehingga tarian terasa hidup menyentuh penonton.',
    },
    {
      id: 'tar-19',
      number: 19,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Unsur Utama Gerak Tari',
      prompt:
        'Saat melakukan gerak melangkah lebar dengan merentangkan kedua lengan penuh di area panggung yang luas, penari tersebut sedang memanfaatkan ruang bervolume ....',
      options: [
        'sempit dan tertutup',
        'statis tanpa pindah',
        'luas dan lebar',
        'rendah dekat lantai',
      ],
      correctIndex: 2,
      explanation:
        'Jangkauan gerak yang lebar dengan langkah besar menggunakan volume ruang luas, sedangkan gerak kecil di tempat menggunakan volume sempit.',
    },
    {
      id: 'tar-20',
      number: 20,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Unsur Utama Gerak Tari',
      prompt:
        'Bacalah cerita berikut! Tim tari SMPN di Sidoarjo berlatih tarian bertema panen padi. Pada bagian awal mereka bergerak lembut pelan menanam benih, lalu di bagian tengah bergerak cepat tegas mengusir burung pipit. Bagaimanakah kombinasi TENAGA dan TEMPO pada bagian tengah tarian tersebut?',
      options: [
        'Tenaga sangat lemah dengan tempo sangat lambat',
        'Tenaga tanpa aksen dengan posisi diam mematung',
        'Tenaga sangat ringan dengan irama hampir berhenti',
        'Tenaga kuat bertenaga dengan tempo gerak cepat',
      ],
      correctIndex: 3,
      explanation:
        'Menggambarkan gerakan tegas mengusir burung pipit membutuhkan intensitas tenaga kuat/sedang beraksen dipadukan dengan tempo cepat dinamis.',
    },
    {
      id: 'tar-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Teknik Gerak & Nilai Budaya',
      prompt:
        'Gerak keseharian manusia seperti berjalan, menyapu, atau memetik bunga sebelum menjadi gerak tari yang indah terlebih dahulu mengalami proses penghalusan agar terlihat estetis. Proses penghalusan gerak ini disebut ....',
      options: [
        'stilisasi gerak tari',
        'improvisasi bebas spontan',
        'eksplorasi ruang panggung',
        'irigasi iringan gamelan',
      ],
      correctIndex: 0,
      explanation:
        'Stilisasi adalah proses memperhalus atau memperindah gerak alami/keseharian menjadi gerak tari yang berestetika, sedangkan distorsi ialah perombakan/pelebihan gerak.',
    },
    {
      id: 'tar-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Teknik Gerak & Nilai Budaya',
      prompt:
        'Pada tari tradisional Jawa Timur maupun Nusantara, gerak memutar pergelangan tangan dengan luwes yang tidak memiliki arti cerita khusus melainkan hanya untuk keindahan bentuk gerak termasuk jenis ....',
      options: [
        'gerak maknawi',
        'gerak murni',
        'gerak pantulan',
        'gerak upacara',
      ],
      correctIndex: 1,
      explanation:
        'Gerak murni (pure movement) adalah gerak yang diolah semata-mata untuk memperoleh bentuk artistik/keindahan tanpa melambangkan makna tertentu.',
    },
    {
      id: 'tar-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Teknik Gerak & Nilai Budaya',
      prompt:
        'Perhatikan tabel gerakan empat penari daerah berikut ini! Pasangan gerakan manakah yang semuanya tergolong GERAK MAKNAWI (memiliki arti atau simbol cerita)?',
      questionTable: {
        title: 'Tabel Identifikasi Jenis Gerak dalam Tari Nusantara',
        subtitle: 'Membedakan gerak murni estetis dan gerak maknawi simbolis',
        illustrationVariant: 'gold',
        headers: ['Kode Gerak', 'Contoh Nama / Wujud Gerak Tari', 'Keterangan'],
        rows: [
          ['Gerak 1', 'Ukel (memutar pergelangan tangan)', 'Keindahan gerak tangan semata'],
          ['Gerak 2', 'Ulap-ulap (tangan di atas alis menengok)', 'Menggambarkan melihat ke kejauhan'],
          ['Gerak 3', 'Trisig / srisig (berjalan cepat jinjit)', 'Perpindahan posisi yang indah'],
          ['Gerak 4', 'Sembahan (menangkupkan telapak tangan)', 'Melambangkan sikap hormat tulus'],
        ],
      },
      options: [
        'Gerak 1 dan Gerak 3',
        'Gerak 1 dan Gerak 4',
        'Gerak 2 dan Gerak 3',
        'Gerak 2 dan Gerak 4',
      ],
      correctIndex: 3,
      explanation:
        'Ulap-ulap (melambangkan memandang jauh) dan sembahan (melambangkan rasa hormat) mempunyai arti tertentu sehingga keduanya tergolong gerak maknawi.',
    },
    {
      id: 'tar-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Teknik Gerak & Nilai Budaya',
      prompt:
        'Gerakan dasar kaki dalam tari Jawa maupun Tari Remo yang dilakukan dengan menghentakkan ujung telapak atau tumit kaki ke lantai hingga menimbulkan suara ritmis tegas disebut ....',
      options: [
        'ukel pergelangan',
        'gedrug kaki',
        'hoyog badan',
        'nyempurit jari',
      ],
      correctIndex: 1,
      explanation:
        'Gedrug adalah teknik mengentakkan kaki ke lantai secara tegas berirama; pada Tari Remo bunyinya diperkuat oleh gelang kaki gongseng.',
    },
    {
      id: 'tar-25',
      number: 25,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Teknik Gerak & Nilai Budaya',
      prompt:
        'Dalam Tari Saman dari Aceh, seluruh irama musik pengiring berupa tepukan tangan, tepukan dada, dan nyanyian vokal bersumber langsung dari tubuh para penarinya sendiri tanpa memakai alat musik tambahan. Jenis iringan tersebut disebut ....',
      options: [
        'iringan eksternal',
        'iringan gamelan',
        'iringan internal',
        'iringan rekaman',
      ],
      correctIndex: 2,
      explanation:
        'Iringan internal adalah bunyi-bunyian ritmis yang dihasilkan langsung dari tubuh atau nyanyian penari sendiri saat menari.',
    },
    {
      id: 'tar-26',
      number: 26,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Teknik Gerak & Nilai Budaya',
      prompt:
        'Gelang lonceng kecil (gongseng) yang dipasang di pergelangan kaki penari Tari Remo berfungsi ganda sebagai aksesori busana sekaligus penghasil iringan internal, sementara seperangkat gamelan Jawa Timur di belakang panggung merupakan ....',
      options: [
        'iringan internal tubuh',
        'properti tangan penari',
        'iringan eksternal tari',
        'tata rias wajah tokoh',
      ],
      correctIndex: 2,
      explanation:
        'Musik yang dimainkan oleh pemusik atau alat musik dari luar tubuh penari (seperti gamelan atau kendang) termasuk iringan eksternal.',
    },
    {
      id: 'tar-27',
      number: 27,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Teknik Gerak & Nilai Budaya',
      prompt:
        'Posisi dasar tubuh dalam tari tradisional Nusantara yang menekuk kedua lutut agar titik berat tubuh rendah, stabil, dan siap melakukan gerak perpindahan dengan kokoh disebut sikap ....',
      options: [
        'pacak gulu menggerakkan leher',
        'ngithing merapatkan ibu jari',
        'ulap-ulap menengok jauh',
        'mendak merendahkan lutut',
      ],
      correctIndex: 3,
      explanation:
        'Mendak adalah sikap dasar menekuk kedua lutut dengan punggung tetap tegak sehingga penari memiliki keseimbangan kokoh dan luwes.',
    },
    {
      id: 'tar-28',
      number: 28,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Teknik Gerak & Nilai Budaya',
      prompt:
        'Selendang (sampur) pada Tari Banjar Kemuning, kipas pada Tari Pakarena, serta kuda anyaman bambu pada Tari Jaranan tergolong sebagai unsur pendukung pertunjukan tari berupa ....',
      options: [
        'pola lantai panggung',
        'properti alat tari',
        'iringan suara vokal',
        'level gerak rendah',
      ],
      correctIndex: 1,
      explanation:
        'Properti tari adalah perlengkapan benda fisik yang dipegang, dimainkan, atau digerakkan langsung oleh penari sebagai bagian dari koreografi.',
    },
    {
      id: 'tar-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Teknik Gerak & Nilai Budaya',
      prompt:
        'Selain menumbuhkan kelenturan fisik, nilai karakter budaya luhur apa yang paling utama dilatih saat siswa SMP di Sidoarjo mempraktikkan tari tradisional kelompok bersama teman-temannya?',
      options: [
        'Semangat kerja sama, saling menghargai, dan cinta budaya daerah',
        'Keinginan tampil lebih mencolok daripada penari lainnya di pentas',
        'Kebiasaan meninggalkan latihan demi bermain gawai sendirian',
        'Sikap menganggap remeh kesenian tradisi yang berasal dari desa',
      ],
      correctIndex: 0,
      explanation:
        'Tari kelompok membutuhkan kekompakan rasa, gotong royong berlatih, saling menghormati teman, sekaligus melestarikan warisan budaya lokal.',
    },
    {
      id: 'tar-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Teknik Gerak & Nilai Budaya',
      prompt:
        'Bacalah cerita singkat berikut! Saat berlatih Tari Banjar Kemuning di aula sekolah, kelompok melati lupa membawa selendang (sampur) sehingga bagian gerak menyibak selendang menjadi kurang jelas maknanya. Unsur pendukung tari manakah yang paling memengaruhi kejadian tersebut?',
      options: [
        'Kekurangan properti tari sebagai media pendukung gerak',
        'Kelebihan jumlah lampu sorot yang menyorot dari atas panggung',
        'Perubahan luas ukuran panggung aula dari persegi ke bundar',
        'Ketidakcocokan antara tempo gendang dengan warna lantai aula',
      ],
      correctIndex: 0,
      explanation:
        'Sampur merupakan properti tari utama yang dimainkan dalam koreografi untuk menegaskan gerak menyibak angin dan keindahan garis tangan.',
    },
  ],
  quickReviewPoints: [
    'Sejarah tari berawal dari masa Prasejarah (ritus alam), Hindu-Buddha (relief candi & istana), Islam/Pesisir, hingga Kemerdekaan (tari kreasi baru).',
    '3 Fungsi Tari: Upacara/Ritual (sakral, sesaji), Hiburan/Pergaulan (spontan, akrab), Pertunjukan/Tontonan (artistik panggung seperti Tari Remo & Banjar Kemuning Sidoarjo).',
    '3 Unsur Utama Gerak: Ruang (volume gerak, level tinggi-sedang-rendah, pola lantai lurus/lengkung), Tenaga (intensitas, aksen, kualitas), dan Waktu (tempo, ritme, durasi).',
    'Trilogi penilaian tari Nusantara: Wiraga (keterampilan gerak tubuh), Wirama (ketepatan dengan musik pengiring), dan Wirasa (penjiwaan/ekspresi karakter).',
    'Gerak Murni (semata keindahan, contoh: ukel) vs Gerak Maknawi (punya arti simbolis, contoh: ulap-ulap, sembahan). Proses gerak: Stilisasi (diperhalus) & Distorsi (dirombak).',
    'Unsur pendukung tari: Iringan Internal (dari tubuh penari, seperti tepuk Saman & gongseng) vs Iringan Eksternal (alat musik luar seperti gamelan), Tata Rias/Busana, dan Properti Tari (sampur, kipas, keris).',
  ],
  coreRules: [
    {
      title: '3 Unsur Gerak Tari & Trilogi Wiraga-Wirama-Wirasa',
      rule: 'Gerak tari = Ruang (level & pola lantai) + Tenaga (intensitas & aksen) + Waktu (tempo & ritme). Mutu tari dinilai dari Wiraga (gerak), Wirama (irama musik), dan Wirasa (penghayatan ekspresi).',
    },
    {
      title: 'Gerak Murni vs Gerak Maknawi',
      rule: 'Gerak Murni hanya mengejar keindahan bentuk (contoh: ukel pergelangan tangan). Gerak Maknawi menyimbolkan arti atau peristiwa nyata (contoh: ulap-ulap melihat jauh, sembahan).',
    },
    {
      title: 'Iringan Internal vs Iringan Eksternal & Properti',
      rule: 'Internal = suara/bunyi langsung dari tubuh penari (tepuk dada, nyanyian, gongseng). Eksternal = instrumen dari luar (gamelan, rekaman). Properti = benda yang dimainkan penari (sampur, kipas, topeng).',
    },
  ],
  sasTips: [
    {
      title: 'Bedakan Fungsi Tari dari Tujuannya',
      tip: 'Cek kata kunci pada soal: ada sesaji/pantangan/sakral = Upacara; warga ikut menari bebas = Hiburan; tata lampu/kostum untuk ditonton = Pertunjukan.',
    },
    {
      title: 'Hafalkan Tari Khas Sidoarjo & Jawa Timur',
      tip: 'Tari Banjar Kemuning (Sedati, Sidoarjo) menggambarkan ketangguhan istri nelayan pesisir dengan properti sampur; Tari Remo memakai properti gongseng di kaki.',
    },
  ],
  officialSources: [
    {
      title: 'Seni Tari untuk SMP/MTs Kelas VII Edisi Revisi (Non Dwishiera Cahya Anasta, dkk.)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Kurikulum Resmi Edisi Revisi Terbaru TA 2026/2027 arahan Dindikbud Kab. Sidoarjo (Unit 1 Sejarah & Fungsi Tari dan Unit 2 Unsur Utama & Teknik Gerak Tari).',
    },
    {
      title: 'Warisan Budaya Takbenda Jawa Timur (Tari Banjar Kemuning Sidoarjo)',
      publisher: 'Dinas Pendidikan & Kebudayaan Provinsi Jawa Timur',
      url: 'https://dindik.jatimprov.go.id/',
      description: 'Rujukan resmi konteks tari tradisional Kabupaten Sidoarjo dan Jawa Timur (Tari Banjar Kemuning & Tari Remo) pada Kurikulum Merdeka.',
    },
    {
      title: 'Rangkuman Seni Tari Kelas 7: Fungsi Tari & Unsur Tenaga, Ruang, Waktu',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping klasifikasi tari upacara-hiburan-pertunjukan, level gerak, pola lantai lurus/lengkung, serta properti tari daerah.',
    },
    {
      title: 'Materi Lengkap Tari Tradisional SMP & Literasi Pusmendik',
      publisher: 'Zenius Education Blog (zenius.net)',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel penguatan analisis wiraga-wirama-wirasa, iringan internal/eksternal tari, dan contoh soal tabel budaya Nusantara.',
    },
  ],
};
