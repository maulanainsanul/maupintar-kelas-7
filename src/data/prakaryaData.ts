import type { SubjectData } from '../types/exam';

export const prakaryaSubject: SubjectData = {
  id: 'prakarya-7',
  code: 'PKY-7',
  name: 'Prakarya (Kerajinan & Pengolahan)',
  shortName: 'Prakarya',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Indonesia',
  accentColor: '#3f6212',
  pixelBlockTheme: 'moss',
  description:
    'Modul lengkap Prakarya Kelas 7 TA 2026/2027 Kab. Sidoarjo sesuai Buku Edisi Revisi Kemendikdasmen: Bab 1 Kerajinan Bahan Serat Alam, Bab 2 Kerajinan Bahan Lunak Alam & Buatan, serta Bab 3 Pengolahan Bahan Pangan Buah dan Sayuran Segar.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Kerajinan Bahan Serat Alam',
      subtitle: 'Serat Tumbuhan & Hewan, Prinsip Pengolahan, dan Teknik Produksi Kerajinan',
      summary:
        'Indonesia kaya akan bahan serat alam ramah lingkungan dari tumbuhan maupun hewan yang dapat diolah menjadi karya kerajinan fungsional dan bernilai jual melalui teknik anyaman, tenun, makrame, hingga rajutan.',
      numberedPoints: [
        {
          heading: '1. Pengertian dan Pengelompokan Bahan Serat Alam',
          detail:
            'Bahan serat adalah bahan berwujud potongan-potongan komponen yang membentuk jaringan memanjang yang utuh. Serat alam dibagi menjadi dua kelompok besar: (1) Serat Tumbuhan (dari biji seperti kapas/kapuk, batang seperti rami/eceng gondok/anggrek, daun seperti pandan/mendong/nanas/agave, serta buah seperti sabut kelapa); dan (2) Serat Hewan (dari stapel/bulu domba menghasilkan wol, serta filamen/kepompong ulat sutera menghasilkan kain sutera).',
        },
        {
          heading: '2. Pengolahan Bahan Serat Sebelum Dikerjakan',
          detail:
            'Sebelum dibuat menjadi produk kerajinan, serat alam harus melewati proses pengolahan: Pemintalan benang (mengubah kapas/serat menjadi benang), Penggulungan benang, Pencelupan warna (pewarna alami atau sintetis agar menarik), dan Penenunan benang menjadi kain atau lembaran.',
        },
        {
          heading: '3. Teknik Pembuatan Kerajinan Serat dan Prinsip Kemasan',
          detail:
            'Teknik produksi kerajinan serat meliputi Menenun (pembuatan kain songket/ulos), Menjahit, Mengikat/Makrame (simpul tali seperti tas gantung), Menganyam (silang-menyilang helai daun pandan, eceng gondok, atau bambu menjadi tikar dan keranjang), serta Merajut. Karya dikemas rapi agar terlindung dari debu dan meningkatkan nilai estetika serta harga jual.',
        },
      ],
      visualTables: [
        {
          title: 'Klasifikasi Sumber Bahan Serat Alam dan Produk Kerajinannya',
          caption: 'Referensi resmi Buku Prakarya Kerajinan Kelas VII Kemendikbudristek.',
          illustrationType: 'kerajinan',
          headers: ['Konsep / Asal Serat', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik & Teknik', 'Contoh Produk Kerajinan & SAS'],
          rows: [
            ['Serat Tumbuhan Biji & Buah', 'Serat alami pembungkus biji atau serabut buah berdaging', 'Mengandung selulosa, mudah menyerap air, serat pendek-halus', 'Kapas (benang katun), sabut kelapa (keset ijuk & pot sabut Sidoarjo)'],
            ['Serat Tumbuhan Batang & Daun', 'Serat struktural jaringan batang atau pelepah daun tanaman', 'Ulet, berongga lentur setelah dikeringkan, tahan robek', 'Eceng gondok (anyaman tas & wadah tisu), pandan/mendong (tikar)'],
            ['Serat Hewan Stapel (Bulu)', 'Serat pendek berombak dari bulu binatang mamalia', 'Mengandung protein keratin, elastis tinggi, menghangatkan tubuh', 'Bulu domba/wol (rajutan baju hangat tebal, syal, selimut)'],
            ['Serat Hewan Filamen (Larva)', 'Serat panjang berkesinambungan kepompong ulat sutera', 'Permukaan sangat halus berkilau, kuat, menyerap keringat', 'Kepompong Bombyx mori (kain tenun sutera halus, selendang sutera)'],
            ['Teknik Anyam & Makrame', 'Teknik silang-menyilang vs menyimpul tali secara berulang', 'Anyam: bilah saling silang 90°; Makrame: aneka simpul manual tali', 'Anyam: keranjang bambu/pandan; Makrame: gantungan pot bunga & tas simpul'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Pemanfaatan Eceng Gondok di Wilayah Perairan Sidoarjo',
          exampleText:
            'Tumbuhan eceng gondok yang tumbuh subur di sungai dan rawa dikeringkan batangnya di bawah sinar matahari selama 7–10 hari.',
          sasApplication:
            'Batang eceng gondok kering kemudian dianyam menjadi tempat tisu, sandal hotel, atau keranjang serbaguna bernilai ekonomi tinggi.',
        },
        {
          caseTitle: 'Perbedaan Teknik Anyam dan Makrame',
          exampleText:
            'Pengrajin membuat tas belanja dari bilah daun pandan saling menyilang tegak lurus, sementara pengrajin lain menyimpul tali katun menjadi gantungan pot gantung.',
          sasApplication:
            'Menyilangkan bilah pipih disebut menganyam, sedangkan menyimpul tali secara berulang tanpa jarum disebut makrame.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: Dua Asal Serat Alam & Pengolahan Dasar',
      goldenRuleText:
        'Serat Tumbuhan = kapas, kapuk, sabut kelapa, eceng gondok, daun pandan (mengandung selulosa). Serat Hewan = bulu domba/wol (stapel) & kepompong ulat sutera (filamen, mengandung protein).',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Kerajinan Bahan Lunak (Alam & Buatan)',
      subtitle: 'Tanah Liat, Plastisin, Sabun, Lilin, Gips, Prinsip Ergonomis, & Teknik Pembentukan',
      summary:
        'Kerajinan bahan lunak memanfaatkan sifat material yang empuk dan mudah dibentuk baik dari bahan alam maupun olahan kimia buatan, dengan memerhatikan syarat ergonomis agar aman serta nyaman dipakai.',
      numberedPoints: [
        {
          heading: '1. Perbedaan Bahan Lunak Alam dan Bahan Lunak Buatan',
          detail:
            'Bahan lunak alam diperoleh langsung dari alam tanpa campuran zat kimia sintetis, contohnya: tanah liat (pembuatan gerabah/keramik, contoh sentra keramik Dinoyo atau gerabah tradisional), kulit hewan, getah nyatu, dan bubur tepung (flour clay). Bahan lunak buatan diolah manusia dengan campuran bahan kimia agar lunak dan mudah dibentuk, contohnya: lilin (parafin), sabun batang, gips (gypsum), fiberglass, serta polymer clay dan plastisin.',
        },
        {
          heading: '2. Syarat Perancangan Benda Kerajinan (Prinsip Ergonomis & Estetika)',
          detail:
            'Benda kerajinan yang berkualitas wajib memenuhi 5 syarat perancangan: (1) Kegunaan (utility — berfungsi praktis, misal cangkir bisa menampung air), (2) Kenyamanan (comfortable — pegangan pas di tangan), (3) Keluwesan (flexibility — keserasian wujud dengan fungsi), (4) Keamanan (safety — cat tidak beracun dan sudut tidak tajam melukai), dan (5) Keindahan (aesthetic — menarik dipandang).',
        },
        {
          heading: '3. Teknik Pembentukan Kerajinan Tanah Liat (Keramik) & Sabun',
          detail:
            'Empat teknik dasar kerajinan tanah liat: Teknik Pijit Tekan (pinch), Teknik Pilin (coil — memilin tanah seperti cacing lalu disusun melingkar), Teknik Lempengan (slab), Teknik Cetak (tuang/tekan), dan Teknik Putar (throwing memakai meja putar/kickwheel). Sementara bahan lunak sabun dan lilin dapat dibentuk dengan teknik mengukir (pahat) maupun mencairkan lalu mencetak.',
        },
      ],
      visualTables: [
        {
          title: 'Klasifikasi Bahan Lunak Alam vs Buatan & 5 Prinsip Ergonomis',
          caption: 'Pedoman Kerajinan Bahan Lunak Buku Prakarya Kemendikbudristek & SAS.',
          illustrationType: 'kerajinan',
          headers: ['Bahan Lunak & Asas', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik & 5 Syarat', 'Contoh Produk Kerajinan & SAS'],
          rows: [
            ['Bahan Lunak Alam', 'Bahan lunak langsung dari alam tanpa campuran kimia sintesis', 'Alami, mengeras setelah dikeringkan/dibakar, ramah lingkungan', 'Tanah liat (gerabah/keramik sentra Dinoyo), bubur tepung (flour clay), getah nyatu'],
            ['Bahan Lunak Buatan', 'Bahan olahan manusia campuran zat kimia buatan sintetis', 'Praktis, warna beragam cerah, tidak perlu tungku pembakaran tinggi', 'Sabun ukir batangan, lilin parafin, gips cetak hiasan dinding, plastisin mainan'],
            ['Kegunaan (Utility)', 'Benda kerajinan harus memiliki fungsi praktis nyata bagi pemakai', 'Bentuk dan ukuran pas sesuai fungsi wadah atau perlengkapan', 'Cangkir keramik mampu menampung teh hangat tanpa rembes atau pecah'],
            ['Kenyamanan & Keamanan', 'Benda nyaman digenggam serta aman bebas zat beracun (safety)', 'Ergonomis, tidak licin di tangan, pewarna non-toxic, tepi tidak tajam', 'Gagang mug tanah liat pas di jari jemari dan menggunakan glasir food-grade'],
            ['Teknik Pilin (Coil)', 'Membentuk tanah liat dengan memilin tali silinder bertumpuk', 'Dilakukan manual bertahap, tiap sambungan diratakan agar rapat', 'Membuat vas bunga atau kendi tradisional bertingkat tanpa meja putar'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Membuat Vas Bunga dengan Teknik Pilin (Coil)',
          exampleText:
            'Siswa menggulung tanah liat di atas papan kayu menjadi tali-tali silinder panjang, kemudian menumpuknya melingkar membentuk badan vas yang rapi.',
          sasApplication:
            'Teknik memilin tanah liat secara bertumpuk ini merupakan teknik coil yang paling mudah dipraktikkan di kelas tanpa meja putar listrik.',
        },
        {
          caseTitle: 'Penerapan Syarat Keamanan (Safety) pada Produk Anak',
          exampleText:
            'Perajin mainan plastisin dan cangkir keramik memilih cat pewarna bebas timbal (non-toxic) serta menghaluskan setiap bagian tepian.',
          sasApplication:
            'Tindakan ini menjamin produk aman digunakan sehari-hari sesuai syarat keamanan (safety) benda kerajinan.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Alam vs Buatan & 5 Syarat Ergonomis',
      goldenRuleText:
        'Lunak Alam = tanah liat, getah nyatu, kulit, flour clay. Lunak Buatan = sabun, lilin, gips, plastisin, polymer clay, fiberglass. Ingat 5 syarat karya: Kegunaan, Kenyamanan, Keluwesan, Keamanan, Keindahan.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Pengolahan Bahan Pangan Buah & Sayuran Segar',
      subtitle: 'Karakteristik Buah & Sayur, Kandungan Gizi, serta Teknik Pengolahan Panas Basah & Kering',
      summary:
        'Buah dan sayuran segar adalah sumber vitamin, mineral, dan serat pangan penting bagi remaja. Pengolahan yang tepat mempertahankan kandungan gizi sekaligus menghasilkan minuman dan makanan sehat higienis.',
      numberedPoints: [
        {
          heading: '1. Klasifikasi Buah Segar dan Sayuran',
          detail:
            'Berdasarkan musimnya: buah musiman (mangga, durian, rambutan) vs sepanjang tahun (pisang, pepaya, nanas). Berdasarkan iklim: buah tropis (nangka, jambu biji) vs subtropis (apel, stroberi). Berdasarkan proses pematangan: buah klimakterik (terus matang setelah dipetik karena menghasilkan gas etilen, misal pisang, mangga, alpukat) vs non-klimakterik (tidak matang lagi setelah dipetik, misal semangka, jeruk, anggur). Sementara sayuran dikelompokkan berdasarkan bagian yang dimakan: daun (bayam, kangkung), batang (rebung, asparagus), akar/umbi (wortel, kentang), bunga (brokoli), buah (tomat, terung), dan biji (kacang panjang, buncis).',
        },
        {
          heading: '2. Teknik Pengolahan Panas Basah (Moist Heat Cooking)',
          detail:
            'Teknik pengolahan yang memanfaatkan cairan (air, kaldu, santan, susu) atau uap panas sebagai penghantar panas: (1) Merebus/Boiling (memasak dalam cairan mendidih 100°C), (2) Mengukus/Steaming (memasak dengan uap air mendidih — sangat menjaga vitamin larut air pada sayuran agar tidak terbuang), (3) Mengetim (memasak memakai dua wadah bertumpuk), dan (4) Menumis/Braising (memakai sedikit cairan dengan api kecil).',
        },
        {
          heading: '3. Teknik Pengolahan Panas Kering (Dry Heat) & Pengolahan Tanpa Masak',
          detail:
            'Panas kering tidak memakai air sebagai penghantar panas: Menggoreng (minyak banyak/deep frying atau minyak sedikit/pan frying-sautéing), Memanggang (baking di oven), dan Membakar (grilling langsung di atas bara). Sedangkan pengolahan buah tanpa panas (jus, rujak buah, asinan, salad buah) sangat optimal mempertahankan Vitamin C yang mudah rusak oleh panas tinggi.',
        },
      ],
      visualTables: [
        {
          title: 'Klasifikasi Buah & Sayur serta Perbandingan Teknik Pengolahan Pangan',
          caption: 'Materi Pengolahan Pangan Segar Buku Prakarya Kelas VII Kemendikbudristek.',
          illustrationType: 'pengolahan',
          headers: ['Kelompok & Teknik Olah', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik & Suhu', 'Contoh Menu Segar & Kasus SAS'],
          rows: [
            ['Buah Klimakterik', 'Buah yang mengalami peningkatan respirasi & pematangan setelah dipetik', 'Mengeluarkan gas etilen alami, bertambah manis dan lunak saat disimpan', 'Pisang, mangga, alpukat, pepaya (bisa dipetik tua lalu diperam matang)'],
            ['Buah Non-Klimakterik', 'Buah yang berhenti proses pematangannya seketika setelah dipetik', 'Tidak menghasilkan peningkatan gas etilen, wajib dipetik saat sudah masak', 'Semangka, jeruk, anggur, nanas (jika dipetik muda rasa tetap masam)'],
            ['Merebus (Boiling)', 'Memasak bahan pangan dalam cairan mendidih hingga matang', 'Suhu cairan konstan 100°C dengan gelembung udara aktif di permukaan', 'Sayur bening bayam jagung manis, setup buah nanas rempah kayu manis'],
            ['Mengukus (Steaming)', 'Memasak bahan pangan dengan uap air panas dalam panci tertutup', 'Bahan tidak bersentuhan air rebusan, paling menjaga vitamin B & C larut air', 'Labu siam kukus lalapan, brokoli kukus segar, pisang kepok kukus'],
            ['Menumis (Sautéing)', 'Memasak bahan pangan dengan sedikit minyak goreng dan api sedang', 'Cepat matang, sayuran tetap renyah segar, bumbu meresap sempurna', 'Tumis kangkung terasi Sidoarjo, oseng buncis wortel sehat bergizi'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Menjaga Vitamin Sayuran Brokoli dan Wortel',
          exampleText:
            'Ibu mengolah potongan brokoli dan wortel dengan cara meletakkannya di atas saringan kukusan tertutup selama 5 menit.',
          sasApplication:
            'Mengukus (steaming) jauh lebih baik daripada merebus lama karena mencegah vitamin B dan C larut serta terbuang bersama air rebusan.',
        },
        {
          caseTitle: 'Menghindari Pencokelatan pada Apel/Pisang Kupas',
          exampleText:
            'Buah apel yang baru dikupas untuk salad buah langsung diolesi atau direndam sebentar dengan air perasan jeruk nipis.',
          sasApplication:
            'Asam sitrat pada jeruk nipis menghambat reaksi oksidasi enzimatis penyebab warna kecokelatan (browning) pada buah.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Mengukus Jaga Vitamin & Klimakterik vs Non-Klimakterik',
      goldenRuleText:
        'Steaming (mengukus) paling menjaga vitamin larut air sayuran. Buah klimakterik (pisang, mangga, alpukat) bisa diperam agar matang setelah dipetik; non-klimakterik (jeruk, semangka, anggur) harus dipetik saat sudah matang di pohon.',
    },
  ],
  questions: [
    {
      id: 'pky-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Kerajinan Serat Alam',
      prompt:
        'Berdasarkan asal bahannya, kelompok bahan serat alam yang seluruhnya berasal dari bagian tumbuhan adalah ....',
      options: [
        'bulu domba, sutera, dan kulit kelinci',
        'kapas, eceng gondok, dan sabut kelapa',
        'benang nilon, wol domba, dan dakron',
        'kawat tembaga, sutera, dan kapuk randu',
      ],
      correctIndex: 1,
      explanation:
        'Kapas (serat biji), eceng gondok (serat batang), dan sabut kelapa (serat buah) seluruhnya merupakan bahan serat alam dari tumbuhan.',
    },
    {
      id: 'pky-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Kerajinan Serat Alam',
      prompt:
        'Bahan serat alam mewah yang berasal dari kepompong ulat (filamen larva) dan memiliki tekstur halus berkilau serta sejuk dipakai adalah ....',
      options: ['serat wol domba', 'serat sabut kelapa', 'serat kain sutera', 'serat daun pandan'],
      correctIndex: 2,
      explanation:
        'Serat sutera dihasilkan oleh kepompong ulat sutera (Bombyx mori) yang berbentuk filamen protein panjang, halus, dan berkilau.',
    },
    {
      id: 'pky-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Kerajinan Serat Alam',
      prompt:
        'Tahapan awal pengolahan serat kapas sebelum dapat ditenun menjadi selembar kain yaitu memintal gumpalan serat kapas menjadi utas panjang yang disebut proses ....',
      options: ['pemintalan benang', 'penenunan kain', 'penganyaman bilah', 'pengukiran pola'],
      correctIndex: 0,
      explanation:
        'Pemintalan (spinning) adalah proses pengolahan bahan baku serat menjadi benang sebelum digulung, dicelup warna, dan ditenun.',
    },
    {
      id: 'pky-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Kerajinan Serat Alam',
      prompt:
        'Teknik pembuatan produk kerajinan tas atau gantungan pot dengan cara menyimpul dan mengikat tali-tali serat katun secara berulang tanpa menggunakan jarum disebut ....',
      options: ['teknik lempengan', 'teknik mengecor', 'teknik pahat kayu', 'teknik makrame'],
      correctIndex: 3,
      explanation:
        'Makrame adalah seni kerajinan merangkai tali atau benang melalui berbagai variasi simpul tangan tanpa memakai jarum atau alat tenun.',
    },
    {
      id: 'pky-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Kerajinan Serat Alam',
      prompt:
        'Perhatikan tabel pengelompokan serat tumbuhan berikut! Bagian tumbuhan yang tepat diisikan pada kolom kosong [X] untuk eceng gondok adalah ....',
      questionTable: {
        title: 'Identifikasi Sumber Serat Alam Tumbuhan Nusantara',
        subtitle: 'Bab 1 Kerajinan Bahan Serat Prakarya Kelas VII',
        illustrationVariant: 'emerald',
        headers: ['Nama Bahan Serat', 'Bagian Tumbuhan yang Diambil', 'Contoh Hasil Karya'],
        rows: [
          ['Kapas dan Kapuk', 'Serat Biji', 'Benang tenun dan pengisi bantal'],
          ['Daun Pandan Berduri', 'Serat Daun', 'Tikar anyam dan topi petani'],
          ['Eceng Gondok', '[ ... X ... ]', 'Tas anyaman, keranjang, sandal'],
        ],
      },
      options: ['Serat Biji Buah', 'Serat Akar Serabut', 'Serat Batang Eceng', 'Serat Kelopak Bunga'],
      correctIndex: 2,
      explanation:
        'Bagian tumbuhan eceng gondok yang dikeringkan dan dianyam sebagai bahan baku kerajinan adalah tangkai/batangnya (serat batang).',
    },
    {
      id: 'pky-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Kerajinan Serat Alam',
      prompt:
        'Bacalah cerita proyek kerajinan berikut!\nDi desa pesisir Sidoarjo, banyak perajin mengolah batang eceng gondok yang dulu dianggap gulma penyumbat sungai. Batang eceng gondok dipotong, dijemur sampai kering kecokelatan agar tidak berjamur, lalu dianyam rapat membentuk keranjang penyimpanan pakaian dan diberi pernis bening.\nManfaat ganda pengeringan batang eceng gondok hingga benar-benar kering sebelum dianyam adalah ....',
      options: [
        'membuat warna batang hijau basah lagi',
        'mencegah jamur dan memperpanjang daya tahan',
        'menambah bobot keranjang agar sulit diangkat',
        'menghilangkan sifat lentur saat proses menganyam',
      ],
      correctIndex: 1,
      explanation:
        'Pengeringan sempurna mengurangi kadar air dalam serat batang sehingga mencegah pelapukan serta serangan jamur pada hasil anyaman.',
    },
    {
      id: 'pky-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Kerajinan Serat Alam',
      prompt:
        'Selain melindungi produk kerajinan dari benturan dan kotoran selama pengiriman, fungsi ekonomis utama pemberian kemasan menarik dan label merek pada produk serat adalah ....',
      options: [
        'mengurangi kebersihan produk saat dipajang',
        'menyembunyikan kerusakan parah di dalam karya',
        'membuat produk cepat lapuk karena lembap',
        'meningkatkan daya tarik pembeli dan nilai jual',
      ],
      correctIndex: 3,
      explanation:
        'Kemasan yang rapi, aman, dan informatif menambah estetika produk, menjaga higienitas, serta meningkatkan nilai jual kerajinan.',
    },
    {
      id: 'pky-8',
      number: 8,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Kerajinan Serat Alam',
      prompt:
        'Produk kerajinan sederhana seperti keset kaki kasar dan sapu lantai sangat cocok memanfaatkan limbah alami dari buah kelapa berupa ....',
      options: ['serat sabut kelapa', 'air buah kelapa muda', 'bunga pohon kelapa', 'akar serabut kelapa'],
      correctIndex: 0,
      explanation:
        'Sabut kelapa (coir) memiliki serat kuat, kaku, dan tahan gesekan sehingga ideal untuk keset kaki, sapu, dan tali tambang.',
    },
    {
      id: 'pky-9',
      number: 9,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Kerajinan Bahan Lunak',
      prompt:
        'Pasangan bahan lunak berikut yang kedua-duanya tergolong bahan lunak alam (bukan hasil pengolahan zat kimia sintetis) adalah ....',
      options: [
        'sabun mandi dan lilin parafin',
        'tanah liat dan getah nyatu',
        'gips putih dan polymer clay',
        'plastisin warna dan fiberglass',
      ],
      correctIndex: 1,
      explanation:
        'Tanah liat, getah nyatu, kulit hewan, dan flour clay berasal langsung dari alam (bahan lunak alam), sedangkan sabun, lilin, gips, dan plastisin adalah bahan lunak buatan.',
    },
    {
      id: 'pky-10',
      number: 10,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Kerajinan Bahan Lunak',
      prompt:
        'Seorang perajin gerabah di Jawa Timur membuat teko dan pot bunga dari tanah liat dengan menggulung tanah liat memanjang seperti tali silinder lalu menyusunnya melingkar bertingkat ke atas. Teknik pembentukan ini disebut ....',
      options: [
        'teknik cetak tuang',
        'teknik pijat (pinch)',
        'teknik lempeng (slab)',
        'teknik pilin (coil)',
      ],
      correctIndex: 3,
      explanation:
        'Teknik pilin (coiling) membentuk badan keramik dengan menumpuk pilinan tanah liat berbentuk tali panjang secara melingkar bertingkat.',
    },
    {
      id: 'pky-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Kerajinan Bahan Lunak',
      prompt:
        'Ketika merancang cangkir teh dari tanah liat agar gagangnya nyaman digenggam jari tangan serta bibir cangkir terasa halus saat disentuh mulut, syarat perancangan yang paling diperhatikan ialah ....',
      options: [
        'prinsip kerumitan warna kontras',
        'prinsip kemewahan bahan mahal',
        'prinsip kenyamanan (comfortable)',
        'prinsip ketajaman sudut karya',
      ],
      correctIndex: 2,
      explanation:
        'Kenyamanan (comfortable) adalah bagian dari prinsip ergonomis agar produk kerajinan terasa pas, enak, dan nyaman saat digunakan manusia.',
    },
    {
      id: 'pky-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Kerajinan Bahan Lunak',
      prompt:
        'Syarat keamanan (safety) dalam pembuatan produk kerajinan bahan lunak berupa mangkuk makan atau mainan anak kelas VII mewajibkan perajin agar ....',
      options: [
        'memakai pewarna tidak beracun dan bebas bagian tajam',
        'menggunakan cat minyak keras agar baunya tahan lama',
        'membiarkan sisa pecahan kaca menempel di tepi mangkuk',
        'menghilangkan lapisan pelindung agar mudah retak pecah',
      ],
      correctIndex: 0,
      explanation:
        'Syarat keamanan (safety) menjamin karya kerajinan tidak mengandung bahan kimia berbahaya/beracun dan tidak melukai penggunanya.',
    },
    {
      id: 'pky-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Kerajinan Bahan Lunak',
      prompt:
        'Bahan lunak buatan berupa bubuk mineral putih yang ketika dicampur air dapat dicetak menjadi patung atau hiasan dinding, lalu cepat mengeras dan bertekstur halus mirip kapur disebut ....',
      options: ['bubur tisu', 'tanah liat', 'getah nyatu', 'bahan gips'],
      correctIndex: 3,
      explanation:
        'Gips (gypsum) berbentuk bubuk putih yang mengeras setelah dicampur air dan dituang ke dalam cetakan silikon atau plastik.',
    },
    {
      id: 'pky-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Kerajinan Bahan Lunak',
      prompt:
        'Perhatikan tabel perbandingan teknik kerajinan bahan lunak berikut! Pasangan bahan lunak buatan dan teknik pengolahan yang paling tepat untuk baris [Z] adalah ....',
      questionTable: {
        title: 'Panduan Bahan Lunak dan Teknik Pembentukan Karya',
        subtitle: 'Praktik Kerajinan Prakarya Kelas VII',
        illustrationVariant: 'copper',
        headers: ['Bahan Baku', 'Jenis Bahan', 'Teknik Pembentukan Utama'],
        rows: [
          ['Tanah Liat', 'Bahan Lunak Alam', 'Pijit (pinch), pilin (coil), putar, dan bakar'],
          ['Sabun Batang', '[ ... Z ... ]', 'Mengukir/memahat (carving) dengan butsir/pisau tumpul'],
          ['Lilin Parafin', 'Bahan Lunak Buatan', 'Mencairkan lalu menuangkan ke cetakan sumbu'],
        ],
      },
      options: ['Bahan Lunak Alam', 'Bahan Lunak Buatan', 'Bahan Keras Logam', 'Bahan Serat Batang'],
      correctIndex: 1,
      explanation:
        'Sabun batang diproduksi melalui proses kimia industri (saponifikasi) sehingga digolongkan sebagai Bahan Lunak Buatan.',
    },
    {
      id: 'pky-15',
      number: 15,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Kerajinan Bahan Lunak',
      prompt:
        'Salah satu keuntungan utama memanfaatkan bahan limbah rumah tangga atau adonan tepung terigu dengan lem putih (flour clay) sebagai bahan kerajinan gantungan kunci di sekolah adalah ....',
      options: [
        'aman, murah, serta ramah lingkungan',
        'harus dibakar dalam tungku bersuhu tinggi',
        'hanya bisa dibuat di pabrik logam besar',
        'menghasilkan asap kimia beracun saat dibentuk',
      ],
      correctIndex: 0,
      explanation:
        'Flour clay berbahan tepung mudah didapat, biaya murah, aman tidak beracun untuk siswa, dan cukup dikeringkan dengan diangin-anginkan.',
    },
    {
      id: 'pky-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Kerajinan Bahan Lunak',
      prompt:
        'Benda kerajinan berbahan tanah liat yang telah selesai dibentuk dan diangin-anginkan hingga kering sempurna (leather hard / bone dry) selanjutnya harus melalui proses pembakaran di tungku (kiln) agar ....',
      options: [
        'berubah menjadi bubuk putih yang mudah hancur',
        'kembali lunak seperti adonan lumpur basah',
        'menjadi keras, kuat, dan kedap air',
        'warnanya hilang seluruhnya saat terkena angin',
      ],
      correctIndex: 2,
      explanation:
        'Pembakaran pada suhu tinggi mengubah partikel mineral tanah liat sehingga menyatu keras, kuat, dan tidak mudah hancur saat terkena air.',
    },
    {
      id: 'pky-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Kerajinan Bahan Lunak',
      prompt:
        'Dalam proses membuat kerajinan ukir sabun batang bermotif kura-kura, sisa serpihan parutan sabun sebaiknya tidak dibuang ke selokan karena masih dapat dimanfaatkan kembali menjadi ....',
      options: [
        'bahan campuran adonan kue makanan ringan',
        'sabun cetak ulang dengan sedikit air hangat',
        'pupuk penyubur daun tanaman hias di taman',
        'pengganti tinta spidol hitam papan tulis',
      ],
      correctIndex: 1,
      explanation:
        'Serpihan sabun bersifat lunak dan mudah dicetak ulang jika dipanaskan atau dilunakkan dengan sedikit air hangat (prinsip zero waste).',
    },
    {
      id: 'pky-18',
      number: 18,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Kelompok buah yang masih dapat melanjutkan proses pematangan setelah dipetik dari pohon karena menghasilkan gas etilen (buah klimakterik) adalah ....',
      options: [
        'salak, ceri, dan buah naga',
        'semangka, anggur, dan jeruk',
        'kelengkeng, stroberi, dan nanas',
        'pisang, mangga, dan alpukat',
      ],
      correctIndex: 3,
      explanation:
        'Pisang, mangga, pepaya, dan alpukat merupakan buah klimakterik yang laju respirasinya meningkat sehingga dapat diperam hingga matang sempurna setelah dipetik.',
    },
    {
      id: 'pky-19',
      number: 19,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Sayuran hijau seperti kangkung, bayam, dan sawi sangat kaya akan zat besi dan klorofil, dan berdasarkan bagian tanamannya termasuk ke dalam kelompok ....',
      options: ['sayuran daun', 'sayuran umbi', 'sayuran batang', 'sayuran bunga'],
      correctIndex: 0,
      explanation:
        'Bayam, kangkung, dan sawi dimanfaatkan bagian helaian daunnya yang lembut serta kaya serat dan mineral sehingga disebut sayuran daun.',
    },
    {
      id: 'pky-20',
      number: 20,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Teknik pengolahan makanan yang tergolong teknik pengolahan pangan panas basah (moist heat cooking) adalah ....',
      options: [
        'menyangrai, mengasap, dan memanggang',
        'memanggang, membakar, dan menggoreng',
        'merebus, mengukus, dan mengetim',
        'menggoreng minyak banyak dan membakar',
      ],
      correctIndex: 2,
      explanation:
        'Panas basah (moist heat) memakai cairan atau uap air sebagai penghantar panas, seperti merebus (boiling), mengukus (steaming), dan mengetim.',
    },
    {
      id: 'pky-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Untuk mempertahankan kandungan Vitamin C dan Vitamin B pada sayuran brokoli dan wortel agar tidak larut terbuang bersama air, teknik memasak yang paling dianjurkan adalah ....',
      options: [
        'merendam potongan dalam air garam semalaman',
        'merebus berulang dengan air sangat banyak',
        'menggoreng dalam minyak sangat panas lama',
        'mengukus sebentar dalam panci tertutup',
      ],
      correctIndex: 3,
      explanation:
        'Mengukus (steaming) menggunakan uap air tanpa merendam bahan secara langsung dalam air mendidih sehingga vitamin larut air tetap terjaga.',
    },
    {
      id: 'pky-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Perhatikan tabel hasil pengelompokan sayuran di pasar tradisional berikut! Contoh bahan pangan yang paling tepat untuk mengisi kotak kosong [P] dan [Q] secara berurutan adalah ....',
      questionTable: {
        title: 'Klasifikasi Sayuran Berdasarkan Bagian Tanaman yang Dikonsumsi',
        subtitle: 'Materi Bab 3 Pengolahan Pangan Prakarya Kelas VII',
        illustrationVariant: 'gold',
        headers: ['Jenis Sayuran', 'Bagian Utama Dikonsumsi', 'Contoh Sayuran'],
        rows: [
          ['Sayuran Akar / Umbi', 'Bagian dalam tanah penyimpan cadangan', '[ ... P ... ]'],
          ['Sayuran Bunga', 'Kuntum bunga muda sebelum mekar penuh', 'Brokoli dan kembang kol'],
          ['Sayuran Buah', 'Bagian buah berdaging/berbiji', '[ ... Q ... ]'],
        ],
      },
      options: [
        'Bayam dan Buncis',
        'Wortel dan Tomat',
        'Rebung dan Kangkung',
        'Bawang Daun dan Sawi',
      ],
      correctIndex: 1,
      explanation:
        'Wortel (serta kentang/singkong) termasuk sayuran akar/umbi [P], sedangkan tomat (serta terung/mentimun) termasuk sayuran buah [Q].',
    },
    {
      id: 'pky-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Bacalah cerita praktik memasak kelas VII berikut!\nKelompok Sinta membuat minuman jus jambu biji merah segar tanpa dipanaskan. Sebelum memblender buah jambu, mereka mencuci buah di air mengalir bersih, mengupas kulit tipisnya, menyaring bijinya, dan menyajikannya dalam gelas bertutup rapat.\nAlasan paling tepat mengapa buah jambu biji sebaiknya diolah tanpa pemanasan tinggi adalah ....',
      options: [
        'menghilangkan seluruh serat halus dari buah',
        'membuat rasa jambu biji menjadi pahit pekat',
        'menjaga kandungan Vitamin C tidak mudah rusak',
        'memastikan warna merah buah cepat berubah hitam',
      ],
      correctIndex: 2,
      explanation:
        'Vitamin C sangat sensitif dan mudah terurai oleh suhu panas tinggi, sehingga pengolahan segar (jus/salad) menjaga gizinya optimal.',
    },
    {
      id: 'pky-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Ketika mengolah kentang atau potongan pisang menjadi keripik renyah menggunakan wajan penuh minyak goreng panas hingga bahan terendam seluruhnya, teknik tersebut dinamakan ....',
      options: [
        'deep frying (menggoreng terendam)',
        'steaming (mengukus uap panas)',
        'blanching (celup air mendidih)',
        'braising (memasak sedikit cairan)',
      ],
      correctIndex: 0,
      explanation:
        'Deep frying adalah teknik pengolahan panas kering yang merendam seluruh bahan dalam minyak panas agar menghasilkan tekstur kering dan renyah merata.',
    },
    {
      id: 'pky-25',
      number: 25,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Makanan berwarna alami ungu pada terung, kubis ungu, maupun buah anggur mengandung senyawa pigmen antioksidan penting bernama ....',
      options: ['klorofil', 'karotenoid', 'antosianin', 'glukosa'],
      correctIndex: 2,
      explanation:
        'Antosianin adalah pigmen alami pemberi warna ungu/merah tua/biru pada buah dan sayur yang berperan kuat sebagai antioksidan pelindung sel.',
    },
    {
      id: 'pky-26',
      number: 26,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Sayuran berwarna kuning cerah hingga jingga seperti wortel, labu kuning, dan buah pepaya kaya akan senyawa provitamin A bernama beta-karoten yang sangat bermanfaat bagi ....',
      options: [
        'penurunan kadar oksigen dalam paru',
        'pengerasan lapisan email gigi depan',
        'pertumbuhan warna rambut menjadi pirang',
        'kesehatan mata dan kekebalan tubuh',
      ],
      correctIndex: 3,
      explanation:
        'Beta-karoten (karotenoid) diubah tubuh menjadi Vitamin A untuk menjaga kesehatan penglihatan/mata, kulit, dan sistem imun.',
    },
    {
      id: 'pky-27',
      number: 27,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Bagian hasil samping (kulit atau biji) dari buah dan sayuran yang masih sering dimanfaatkan kembali oleh masyarakat menjadi produk pangan lezat maupun kompos organik contohnya adalah ....',
      options: [
        'kantong plastik pembungkus buah untuk tumisan',
        'kulit semangka muda untuk sayur atau asinan',
        'stiker harga buah untuk campuran sambal rujak',
        'tusuk gigi kayu bekas untuk rebusan kuah sup',
      ],
      correctIndex: 1,
      explanation:
        'Bagian putih kulit semangka (hasil samping pangan) kaya serat dan air sehingga aman diolah menjadi sayur tumis maupun asinan segar.',
    },
    {
      id: 'pky-28',
      number: 28,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Urutan persiapan higienis yang paling benar sebelum memotong dan mengolah sayuran segar di dapur adalah ....',
      options: [
        'mencuci tangan → menyortir → mencuci sayur utuh',
        'memotong sayur → mencuci sayur → mengeringkan talenan',
        'memasak sayur → menyortir daun → mencuci tangan',
        'mengupas sayur → menjemur daun → membuang wadah',
      ],
      correctIndex: 0,
      explanation:
        'Pencucian harus dilakukan dalam keadaan utuh di bawah air mengalir setelah tangan bersih agar kotoran tidak masuk ke bagian dalam potongan dan vitamin tidak larut.',
    },
    {
      id: 'pky-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Tujuan meneteskan sedikit air perasan jeruk nipis pada potongan buah apel yang disiapkan untuk hidangan salad buah adalah untuk ....',
      options: [
        'mengubah warna apel menjadi hijau pekat',
        'membuat potongan apel cepat hancur lembek',
        'mencegah permukaan apel berubah cokelat',
        'menghilangkan seluruh rasa manis buah',
      ],
      correctIndex: 2,
      explanation:
        'Kandungan asam sitrat dalam jeruk nipis memperlambat oksidasi enzimatis pada daging apel sehingga warnanya tetap cerah segar.',
    },
    {
      id: 'pky-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Pengolahan Buah & Sayuran',
      prompt:
        'Bacalah studi kasus kebersihan pangan berikut!\nSaat bazar sekolah, stan kelas VII-B menjual salad buah dalam cup plastik mika bertutup rapat yang disimpan di dalam kotak pendingin bersuhu sejuk, serta menyediakan sendok terbungkus plastik bersih.\nTindakan penyajian oleh kelas VII-B tersebut memenuhi standar pengolahan pangan yang baik karena mengutamakan ....',
      options: [
        'pencampuran bahan kadaluarsa dengan buah baru',
        'penambahan pewarna tekstil yang terang mencolok',
        'penyajian terbuka agar terkena debu lapangan',
        'kebersihan, keamanan, dan keawetan makanan',
      ],
      correctIndex: 3,
      explanation:
        'Kemasan food-grade bertutup rapat dan penyimpanan bersuhu dingin menjaga higienitas pangan, mencegah kontaminasi debu/lalat, dan menjaga kesegaran buah.',
    },
  ],
  quickReviewPoints: [
    'Serat Alam Tumbuhan: biji (kapas/kapuk), batang (eceng gondok/rami), daun (pandan/mendong), buah (sabut kelapa). Serat Hewan: wol (bulu domba) & sutera (kepompong ulat).',
    'Teknik produksi serat: memintal, menenun, menganyam (bilah pipih silang), makrame (simpul tali tanpa jarum), dan merajut.',
    'Bahan Lunak Alam: tanah liat, kulit, getah nyatu, flour clay. Bahan Lunak Buatan: sabun, lilin, gips, plastisin, polymer clay.',
    '5 Syarat Perancangan Kerajinan: Kegunaan (utility), Kenyamanan (comfortable), Keluwesan (flexibility), Keamanan (safety), Keindahan (aesthetic).',
    'Buah klimakterik (pisang, mangga, alpukat) matang setelah dipetik; non-klimakterik (semangka, jeruk, anggur) tidak matang lagi setelah dipetik.',
    'Teknik Panas Basah (boiling, steaming, mengetim) vs Panas Kering (deep frying, sautéing, baking, grilling). Steaming paling menjaga vitamin larut air.',
  ],
  coreRules: [
    {
      title: 'Prinsip Pengolahan Bahan Serat',
      rule: 'Pemintalan Serat → Penggulungan Benang → Pencelupan Warna → Penenunan / Penganyaman / Makrame.',
    },
    {
      title: 'Lima Syarat Ergonomis & Estetis Karya',
      rule: 'Karya wajib memenuhi Kegunaan, Kenyamanan, Keluwesan, Keamanan (non-toxic/tidak tajam), dan Keindahan.',
    },
    {
      title: 'Prinsip Higienitas Pengolahan Buah & Sayur',
      rule: 'Cuci sayuran dalam keadaan utuh di air mengalir sebelum dipotong; gunakan teknik kukus (steaming) untuk menjaga vitamin B dan C.',
    },
  ],
  sasTips: [
    {
      title: 'Jangan Tertukar Teknik Coil, Pinch, Slab, dan Makrame',
      tip: 'Pinch = pijit tekan; Coil = pilin melingkar; Slab = lempengan pipih; Makrame = teknik simpul tali serat.',
    },
    {
      title: 'Hafalkan Pasangan Warna Pigmen Sayur & Buah',
      tip: 'Hijau = klorofil (zat besi/vitamin); Jingga/kuning = beta-karoten (mata); Ungu = antosianin (antioksidan); Merah = likopen.',
    },
    {
      title: 'Bedakan Panas Basah vs Panas Kering',
      tip: 'Panas basah selalu memakai air/kaldu/uap air (rebus, kukus, tim). Panas kering memakai minyak atau udara/bara api (goreng, panggang, bakar).',
    },
  ],
  officialSources: [
    {
      title: 'Prakarya: Kerajinan & Pengolahan SMP/MTs Kelas VII Edisi Revisi (Dewi Sri Handayani N. & Suci Paresti, dkk.)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Resmi Edisi Revisi Terbaru TA 2026/2027 arahan Dindikbud Kab. Sidoarjo untuk Prakarya Kerajinan (Serat Alam & Bahan Lunak) dan Pengolahan (Buah & Sayur Segar).',
    },
    {
      title: 'Rangkuman Prakarya Kelas 7: Serat Alam, Bahan Lunak, & Pengolahan Pangan',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping contoh serat tumbuhan/hewan, 5 syarat ergonomis kerajinan bahan lunak, dan teknik masak panas basah vs kering.',
    },
    {
      title: 'Materi Lengkap Prakarya SMP: Anyaman, Keramik, & Pengolahan Buah Sayur',
      publisher: 'Zenius Education Blog (zenius.net)',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel pengayaan teknik pilin/slab tanah liat, pengelompokan buah klimakterik vs non-klimakterik, serta gizi sayuran segar.',
    },
    {
      title: 'Portal Asesmen Literasi Prakarya & Kewirausahaan Pusmendik',
      publisher: 'Pusat Asesmen Pendidikan (Pusmendik) Kemendikdasmen',
      url: 'https://pusmendik.kemdikdasmen.go.id/',
      description: 'Referensi soal literasi prosedur kerajinan serat, bahan lunak, dan pengolahan pangan SMP.',
    },
  ],
};
