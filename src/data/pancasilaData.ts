import type { SubjectData } from '../types/exam';

export const pancasilaSubject: SubjectData = {
  id: 'pancasila-7',
  code: 'PPKN-7',
  name: 'Pendidikan Pancasila',
  shortName: 'Pend. Pancasila',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Indonesia',
  accentColor: '#9e2323',
  pixelBlockTheme: 'redstone',
  description:
    'Modul resmi Pendidikan Pancasila Kelas 7 TA 2026/2027 Kab. Sidoarjo sesuai Buku Edisi Revisi Kemendikdasmen (Yayat Suryatna, dkk.): Sejarah Kelahiran Pancasila, Penerapan Nilai-Nilai Pancasila, dan Kepatuhan terhadap Norma serta UUD NRI Tahun 1945.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Sejarah Kelahiran Pancasila',
      subtitle: 'BPUPK, Perumusan Dasar Negara, Piagam Jakarta, dan Pengesahan PPKI',
      summary:
        'Pancasila lahir melalui proses musyawarah panjang para pendiri bangsa pada sidang BPUPK hingga ditetapkan secara resmi oleh PPKI pada 18 Agustus 1945 sebagai dasar negara Indonesia merdeka.',
      numberedPoints: [
        {
          heading: '1. Pembentukan BPUPK (Dokuritsu Zyunbi Tyoosakai)',
          detail:
            'Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan (BPUPK) diumumkan pembentukannya oleh pemerintah Jepang pada 1 Maret 1945 dan diresmikan pada 29 April 1945 di Gedung Chuo Sangi In. Ketuanya adalah dr. K.R.T. Radjiman Wedyodiningrat dengan dua wakil ketua, yaitu Ichibangase Yosio dan R.P. Soeroso, beranggotakan 62 tokoh bangsa Indonesia serta 7 anggota istimewa dari Jepang tanpa hak suara.',
        },
        {
          heading: '2. Sidang Pertama BPUPK (29 Mei – 1 Juni 1945) & Tiga Rumusan Tokoh',
          detail:
            'Sidang pertama membahas dasar negara Indonesia merdeka. Tiga tokoh menyampaikan gagasan berurutan: (a) Mohammad Yamin (29 Mei) menyampaikan 5 asas lisan (Peri Kebangsaan, Peri Kemanusiaan, Peri Ketuhanan, Peri Kerakyatan, Kesejahteraan Rakyat) dan 5 asas tertulis; (b) Prof. Dr. Soepomo (31 Mei) mengemukakan konsep negara integralistik (persatuan negara dengan rakyat) berisi Persatuan, Kekeluargaan, Keseimbangan Lahir Batin, Musyawarah, dan Keadilan Rakyat; (c) Ir. Soekarno (1 Juni) mengusulkan 5 sila bernama "Pancasila" (Kebangsaan Indonesia, Internasionalisme/Perikemanusiaan, Mufakat/Demokrasi, Kesejahteraan Sosial, Ketuhanan yang Berkebudayaan) yang dapat diperas menjadi Trisila dan Ekasila (Gotong Royong).',
        },
        {
          heading: '3. Panitia Sembilan, Piagam Jakarta (22 Juni), & Sidang II BPUPK',
          detail:
            'Panitia Sembilan yang diketuai Ir. Soekarno bersama Moh. Hatta, A.A. Maramis, Abikoesno Tjokrosoejoso, Abdul Kahar Muzakir, H. Agus Salim, Achmad Soebardjo, K.H. Wahid Hasyim, dan Muh. Yamin merumuskan naskah rancangan pembukaan hukum dasar bernama Piagam Jakarta (Jakarta Charter) pada 22 Juni 1945. Selanjutnya pada Sidang Kedua BPUPK (10–17 Juli 1945), dibentuk Panitia Perancang UUD yang merumuskan rancangan batang tubuh UUD, bentuk negara republik, dan wilayah Indonesia.',
        },
        {
          heading: '4. Penetapan Pancasila & Tiga Keputusan PPKI (18 Agustus 1945)',
          detail:
            'Setelah BPUPK dibubarkan dan diganti PPKI (7 Agustus 1945), pada 18 Agustus 1945 PPKI menggelar sidang pertama dan menetapkan tiga keputusan penting: (1) mengesahkan UUD NRI Tahun 1945 dengan Pancasila resmi tercantum pada Pembukaan alinea ke-4—di mana tujuh kata sila pertama Piagam Jakarta diubah menjadi "Ketuhanan Yang Maha Esa" atas usul Drs. Moh. Hatta demi persatuan bangsa; (2) memilih Ir. Soekarno sebagai Presiden dan Drs. Moh. Hatta sebagai Wakil Presiden; serta (3) membentuk Komite Nasional Indonesia Pusat (KNIP) untuk membantu Presiden sebelum MPR/DPR terbentuk.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Tahapan Sejarah Kelahiran Pancasila (Bab 1)',
          caption: 'Tahapan sidang BPUPK, Panitia Sembilan, dan PPKI beserta rumusan resmi para pendiri bangsa.',
          illustrationType: 'pancasila',
          headers: ['Tahap Sejarah Pancasila', 'Pengertian & Lembaga Baku (Kemendikbud)', 'Ciri-Ciri Usulan & Tokoh Kunci', 'Hasil Dokumen & Penerapan Ujian SAS'],
          rows: [
            ['Sidang I BPUPK (29 Mei–1 Juni 1945)', 'Sidang membahas dasar negara Indonesia merdeka oleh 67 anggota', 'M. Yamin (5 asas lisan/tulis), Soepomo (integralistik), Soekarno (Pancasila 1 Juni)', 'Lahir istilah "Pancasila" pada 1 Juni 1945 sebagai Hari Lahir Pancasila'],
            ['Panitia Sembilan (22 Juni 1945)', 'Panitia kecil perumus asas dan tujuan kemerdekaan diketuai Ir. Soekarno', 'Menjembatani pandangan kelompok kebangsaan dan kelompok Islam secara musyawarah', 'Naskah Mukadimah hukum dasar: "Piagam Jakarta" (Jakarta Charter)'],
            ['Sidang II BPUPK (10–17 Juli 1945)', 'Sidang merancang undang-undang dasar, bentuk negara, dan wilayah', 'Membahas bentuk republik, wilayah nusantara, dan rancangan batang tubuh UUD', 'Rancangan pembukaan dan pasal-pasal UUD NRI Tahun 1945 disetujui'],
            ['Sidang I PPKI (18 Agustus 1945)', 'Sidang penetapan konstitusi dan kepemimpinan negara merdeka', '7 kata Piagam Jakarta diubah menjadi "Ketuhanan Yang Maha Esa" demi persatuan', 'Mengesahkan UUD 1945 (Pancasila resmi), memilih Presiden/Wapres, membentuk KNIP'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Contoh Sikap Pendiri Bangsa',
          exampleText:
            'Para tokoh Panitia Sembilan menyepakati perubahan tujuh kata pada sila pertama di Piagam Jakarta menjadi "Ketuhanan Yang Maha Esa" pada 18 Agustus 1945.',
          sasApplication:
            'Peristiwa ini mencerminkan nilai musyawarah mufakat, toleransi, dan mengutamakan persatuan bangsa di atas kepentingan golongan.',
        },
        {
          caseTitle: 'Penerapan di Kelas',
          exampleText:
            'Saat pemilihan ketua kelas VII-B terjadi perbedaan pendapat antara dua kelompok pendukung calon yang berbeda.',
          sasApplication:
            'Siswa meneladani semangat sidang BPUPK/PPKI dengan bermusyawarah secara damai dan menerima keputusan bersama.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: Tiga Tanggal Kunci Pancasila',
      goldenRuleText:
        'Ingat tiga tonggak utama: 1 Juni 1945 (pidato Ir. Soekarno mengusulkan nama Pancasila), 22 Juni 1945 (Piagam Jakarta oleh Panitia Sembilan), dan 18 Agustus 1945 (pengesahan resmi UUD 1945 & Pancasila oleh PPKI).',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Penerapan Nilai-Nilai Pancasila',
      subtitle: 'Kedudukan Pancasila sebagai Dasar Negara, Pandangan Hidup, dan Pengamalan Sila 1–5',
      summary:
        'Pancasila bukan sekadar teks hafalan, melainkan pedoman sikap dan perbuatan sehari-hari di lingkungan keluarga, sekolah, masyarakat, serta ruang digital.',
      numberedPoints: [
        {
          heading: '1. Pancasila sebagai Dasar Negara, Pandangan Hidup, & Lambang Negara',
          detail:
            'Sebagai dasar negara, Pancasila menjadi landasan penyelenggaraan negara dan sumber dari segala sumber hukum. Sebagai pandangan hidup bangsa (way of life), Pancasila menuntun perilaku warga agar rukun dan bermartabat. Lambang negara Garuda Pancasila memuat jumlah bulu bermakna proklamasi (17 sayap, 8 ekor, 19 pangkal ekor, 45 leher), semboyan Bhinneka Tunggal Ika, serta perisai bersimbol Bintang (Sila 1), Rantai Baja persegi-bulat (Sila 2), Pohon Beringin (Sila 3), Kepala Banteng (Sila 4), dan Padi Kapas (Sila 5).',
        },
        {
          heading: '2. Pengamalan Sila Pertama dan Sila Kedua (Termasuk Ruang Digital)',
          detail:
            'Sila ke-1 (Ketuhanan Yang Maha Esa) diwujudkan dengan rajin beribadah sesuai agama masing-masing, tidak memaksakan keyakinan, dan menghormati teman yang beribadah. Sila ke-2 (Kemanusiaan yang Adil dan Beradab) diwujudkan melalui empati, menolong korban bencana, mengakui persamaan derajat manusia, serta menolak perundungan (bullying) baik di sekolah maupun di media sosial (berkomentar santun dan anti-ujaran kebencian).',
        },
        {
          heading: '3. Pengamalan Sila Ketiga, Keempat, dan Kelima',
          detail:
            'Sila ke-3 (Persatuan Indonesia) tampak dari gotong royong, menjaga keutuhan NKRI, serta bangga memakai produk lokal seperti kerajinan Sidoarjo/Indonesia. Sila ke-4 (Kerakyatan...) diwujudkan lewat musyawarah mufakat, menghargai pendapat berbeda, dan melaksanakan keputusan bersama dengan lapang dada. Sila ke-5 (Keadilan Sosial...) diterapkan melalui sikap adil, gemar menabung, hidup hemat, menghargai hasil karya orang lain, dan merawat fasilitas umum.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Pemetaan Nilai & Pengamalan Sila Pancasila (Bab 2)',
          caption: 'Pengertian nilai baku, lambang perisai Garuda, ciri karakteristik, dan contoh nyata kehidupan pelajar.',
          illustrationType: 'pancasila',
          headers: ['Sila Pancasila & Lambang', 'Pengertian Nilai Baku (Kemendikbud)', 'Ciri-Ciri Karakteristik Utama', 'Contoh Pengamalan Nyata & Trik SAS'],
          rows: [
            ['Sila 1: Bintang Emas', 'Ketuhanan Yang Maha Esa (fondasi spiritual & moral)', 'Keyakinan kepada Tuhan YME, toleransi, tidak memaksakan agama', 'Rajin beribadah, menghormati teman yang puasa, doa bersama di kelas'],
            ['Sila 2: Rantai Baja', 'Kemanusiaan yang Adil dan Beradab (harkat & martabat)', 'Persamaan derajat, tenggang rasa, anti-diskriminasi & anti-bullying', 'Menolong korban bencana, membela teman yang diejek, etika bermedsos'],
            ['Sila 3: Pohon Beringin', 'Persatuan Indonesia (kesatuan di tengah keragaman)', 'Cinta tanah air, rela berkorban, bangga budaya Nusantara/Sidoarjo', 'Gotong royong kerja bakti, memakai batik, menjaga kerukunan antarsuku'],
            ['Sila 4: Kepala Banteng', 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan...', 'Musyawarah mufakat, kedaulatan rakyat, menghargai suara orang lain', 'Pemilihan ketua kelas secara demokratis, menerima keputusan bersama'],
            ['Sila 5: Padi dan Kapas', 'Keadilan Sosial bagi Seluruh Rakyat Indonesia', 'Keseimbangan hak dan kewajiban, keadilan, hidup hemat, gotong royong', 'Gemar menabung, adil membagi tugas piket, menjaga sarana sekolah'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Penerapan Sila Kedua di Sekolah',
          exampleText:
            'Dafa menengahi temannya yang diejek karena logat daerahnya berbeda lalu mengajak seluruh siswa kelas VII bekerja kelompok bersama.',
          sasApplication:
            'Menolak diskriminasi dan menjunjung martabat sesama manusia merupakan pengamalan Sila ke-2 dan mendukung Sila ke-3.',
        },
        {
          caseTitle: 'Penerapan Sila Kelima di Lingkungan Rumah',
          exampleText:
            'Nadia membagi tugas piket menyiram tanaman secara adil bersama adiknya serta menyisihkan uang saku untuk ditabung.',
          sasApplication:
            'Bersikap adil terhadap hak dan kewajiban serta hidup hemat mencerminkan nilai Sila ke-5.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Kunci Membedakan Pengamalan Sila 1–5',
      goldenRuleText:
        'Sila 1 = iman & toleransi beragama; Sila 2 = kemanusiaan & anti-perundungan; Sila 3 = cinta tanah air & persatuan; Sila 4 = musyawarah & menghargai pendapat; Sila 5 = adil, hemat, & peduli kesejahteraan bersama.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Patuh Terhadap Norma',
      subtitle: 'Hakikat Norma, Empat Jenis Norma, Hak dan Kewajiban, serta Kepatuhan pada UUD 1945',
      summary:
        'Norma adalah kaidah atau aturan hidup bermasyarakat yang berisi perintah dan larangan agar tercipta ketertiban, keamanan, dan keadilan bersama.',
      numberedPoints: [
        {
          heading: '1. Pengertian dan Fungsi Norma dalam Masyarakat',
          detail:
            'Menurut Aristoteles, manusia adalah zoon politikon (makhluk yang selalu hidup bermasyarakat dan berinteraksi). Agar kehidupan bersama berjalan tertib, damai, dan tidak terjadi benturan kepentingan, dibutuhkan norma sebagai pedoman bertingkah laku, pengendali sosial, pemberi arah keadilan, dan pelindung hak setiap warga.',
        },
        {
          heading: '2. Empat Macam Norma di Indonesia (Sumber, Sanksi, & Contoh)',
          detail:
            'Empat jenis norma meliputi: (a) Norma Agama bersumber dari kitab suci dan wahyu Tuhan Yang Maha Esa dengan sanksi tidak langsung berupa dosa; (b) Norma Kesusilaan bersumber dari suara hati nurani manusia dengan sanksi batin berupa penyesalan, gelisah, dan rasa malu; (c) Norma Kesopanan bersumber dari adat pergaulan/tata krama masyarakat setempat dengan sanksi teguran, celaan, atau pengucilan sosial; (d) Norma Hukum bersumber dari peraturan tertulis lembaga berwenang negara (UUD 1945, UU, Perda) dengan sanksi paling tegas, nyata, dan memaksa (tilang, denda, kurungan/penjara).',
        },
        {
          heading: '3. Keseimbangan Hak, Kewajiban, & Pasal Kunci UUD NRI Tahun 1945',
          detail:
            'UUD NRI Tahun 1945 merupakan hukum dasar tertulis tertinggi di Indonesia. Hak (sesuatu yang layak diterima) dan kewajiban (sesuatu yang wajib ditunaikan) diatur seimbang dalam UUD 1945: Pasal 27 ayat (1) tentang persamaan kedudukan di depan hukum dan pemerintahan; Pasal 28E dan 29 ayat (2) tentang kebebasan memeluk agama dan beribadah; Pasal 30 ayat (1) tentang hak dan kewajiban bela negara; serta Pasal 31 ayat (1)–(2) tentang hak mendapat pendidikan dan kewajiban mengikuti pendidikan dasar. Wujud kepatuhan pelajar: belajar tekun, mematuhi tata tertib sekolah, menjaga lingkungan, serta tertib berlalu lintas.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Perbandingan Karakteristik Empat Norma di Indonesia (Bab 3)',
          caption: 'Pengertian baku, sumber aturan, ciri sanksi, dan contoh kepatuhan siswa di lingkungan sosial.',
          illustrationType: 'norma',
          headers: ['Jenis Norma & Landasan', 'Pengertian Baku Sosiologi/Hukum', 'Ciri-Ciri Sumber & Sifat Sanksi', 'Contoh Pelanggaran & Solusi Kepatuhan'],
          rows: [
            ['Norma Agama', 'Aturan hidup bersumber dari wahyu Tuhan YME dalam kitab suci', 'Bersifat mutlak/abadi; sanksi tidak langsung berupa dosa di akhirat', 'Meninggalkan ibadah; patuh dengan menjalankan perintah agama'],
            ['Norma Kesusilaan', 'Aturan moral yang lahir dari suara hati nurani manusia', 'Universal di semua manusia; sanksi batin berupa rasa malu, gelisah, sesal', 'Menyontek saat ujian; patuh dengan jujur mengerjakan sendiri'],
            ['Norma Kesopanan', 'Tata krama pergaulan yang disepakati masyarakat daerah setempat', 'Bersifat lokal/relatif; sanksi berupa teguran, celaan, pengucilan warga', 'Berkata kasar ke orang tua/guru; patuh dengan mengucap salam & permisi'],
            ['Norma Hukum', 'Peraturan tertulis resmi yang dibuat lembaga negara yang berwenang', 'Paling tegas, nyata, dan memaksa; sanksi berupa tilang, denda, kurungan', 'Menerobos lampu merah; patuh dengan tertib memakai helm dan patuh UU'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Analisis Kasus Pelanggaran Norma',
          exampleText:
            'Seorang pengendara menerobos lampu merah di persimpangan Alun-Alun Sidoarjo sehingga membahayakan pengguna jalan lain.',
          sasApplication:
            'Peristiwa ini melanggar Norma Hukum (UU Lalu Lintas) dan dapat dikenai sanksi tilang/denda resmi oleh polisi.',
        },
        {
          caseTitle: 'Sinergi Norma Kesusilaan dan Agama',
          exampleText:
            'Rafi menemukan dompet terjatuh di koridor sekolah lalu menyerahkannya ke ruang guru tanpa mengambil isinya.',
          sasApplication:
            'Perilaku jujur bersumber dari suara hati nurani (kesusilaan) sekaligus ajaran kebaikan (norma agama).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Ciri Pembeda Norma Hukum',
      goldenRuleText:
        'Hanya Norma Hukum yang dibuat resmi oleh lembaga negara berwenang serta memiliki sanksi paling tegas, nyata, dan bersifat memaksa di dunia (tilang, denda, kurungan/penjara).',
    },
  ],
  questions: [
    {
      id: 'pkn-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah Kelahiran Pancasila',
      prompt:
        'Bacalah kutipan sejarah berikut! Pemerintah pendudukan Jepang mengumumkan pembentukan BPUPK pada 1 Maret 1945 dan meresmikannya pada 29 April 1945 untuk menyelidiki persiapan kemerdekaan Indonesia. Siapakah tokoh bangsa Indonesia yang ditunjuk sebagai Ketua BPUPK?',
      options: [
        'Ir. Soekarno selaku pemimpin panitia perumus naskah',
        'Dr. Radjiman Wedyodiningrat selaku ketua sidang utama',
        'Drs. Mohammad Hatta selaku wakil ketua pemerintahan',
        'R.P. Soeroso selaku kepala sekretariat badan penyelidik',
      ],
      correctIndex: 1,
      explanation:
        'BPUPK diketuai oleh dr. K.R.T. Radjiman Wedyodiningrat dengan dua wakil ketua yaitu Ichibangase Yosio dan R.P. Soeroso.',
    },
    {
      id: 'pkn-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah Kelahiran Pancasila',
      prompt:
        'Dalam sidang pertama BPUPK tanggal 29 Mei sampai 1 Juni 1945, tiga tokoh merumuskan gagasan dasar negara. Tokoh yang mengusulkan istilah "Pancasila" pada tanggal 1 Juni 1945 adalah...',
      options: [
        'Prof. Dr. Soepomo dalam pidato negara integralistik',
        'Mohammad Yamin dalam pidato hari pertama sidang',
        'Ir. Soekarno dalam pidato di gedung Chuo Sangi In',
        'Ki Bagus Hadikusumo dalam rapat perumusan dasar',
      ],
      correctIndex: 2,
      explanation:
        'Pada 1 Juni 1945, Ir. Soekarno berpidato tanpa teks mengusulkan lima prinsip dasar negara dengan nama Pancasila.',
    },
    {
      id: 'pkn-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah Kelahiran Pancasila',
      prompt:
        'Perhatikan tabel linimasa sejarah perumusan Pancasila di bawah ini! Berdasarkan tabel tersebut, peristiwa penting apakah yang tepat mengisi huruf (X) pada tanggal 22 Juni 1945?',
      questionTable: {
        title: 'Tabel Linimasa Lahirnya Dasar Negara Tahun 1945',
        subtitle: 'Urutan sidang dan hasil keputusan para pendiri bangsa',
        illustrationVariant: 'copper',
        headers: ['Tanggal', 'Lembaga / Panitia', 'Keputusan Penting'],
        rows: [
          ['1 Juni 1945', 'Sidang Pertama BPUPK', 'Ir. Soekarno mengusulkan nama Pancasila'],
          ['22 Juni 1945', 'Panitia Sembilan', '( X )'],
          ['18 Agustus 1945', 'Sidang Pertama PPKI', 'Pengesahan UUD 1945 dan Pancasila'],
        ],
      },
      options: [
        'Penandatanganan naskah rancangan Piagam Jakarta',
        'Pembacaan teks Proklamasi Kemerdekaan Indonesia',
        'Pembubaran seluruh organisasi bentukan pemerintah Jepang',
        'Pemilihan Ir. Soekarno sebagai Presiden Republik Indonesia',
      ],
      correctIndex: 0,
      explanation:
        'Pada 22 Juni 1945, Panitia Sembilan berhasil merumuskan naskah rancangan mukadimah hukum dasar yang dinamai Piagam Jakarta (Jakarta Charter).',
    },
    {
      id: 'pkn-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah Kelahiran Pancasila',
      prompt:
        'Menjelang sidang PPKI tanggal 18 Agustus 1945, muncul usulan perubahan tujuh kata pada sila pertama Piagam Jakarta demi menjaga keutuhan bangsa Indonesia yang majemuk. Sikap tokoh pendiri bangsa saat menerima perubahan tersebut menunjukkan keteladanan...',
      options: [
        'Mengubah seluruh isi rancangan dasar negara secara sepihak',
        'Memaksakan kehendak kelompok mayoritas kepada seluruh rakyat',
        'Menunda pengesahan undang-undang dasar demi batas wilayah',
        'Mengutamakan persatuan nasional di atas kepentingan golongan',
      ],
      correctIndex: 3,
      explanation:
        'Para tokoh Islam dan nasionalis berjiwa besar mengubah kalimat sila pertama menjadi "Ketuhanan Yang Maha Esa" demi menjaga persatuan bangsa Indonesia.',
    },
    {
      id: 'pkn-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah Kelahiran Pancasila',
      prompt:
        'Rumusan Pancasila yang sah dan mengikat secara konstitusional sebagai dasar negara Indonesia tercantum di dalam...',
      options: [
        'Dokumen rancangan Piagam Jakarta tanggal 22 Juni 1945',
        'Naskah pidato Mohammad Yamin tanggal 29 Mei 1945',
        'Pembukaan UUD NRI Tahun 1945 pada alinea keempat',
        'Risalah rapat sidang kedua BPUPK bulan Juli 1945',
      ],
      correctIndex: 2,
      explanation:
        'Rumusan resmi dan sah Pancasila sebagai dasar negara ditetapkan oleh PPKI pada 18 Agustus 1945 dan tercantum pada alinea keempat Pembukaan UUD NRI Tahun 1945.',
    },
    {
      id: 'pkn-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah Kelahiran Pancasila',
      prompt:
        'Bacalah cerita singkat berikut! Dalam rapat kerja OSIS SMPN di Sidoarjo, dua kelompok siswa berselisih pendapat mengenai tema kegiatan bakti sosial. Ketua OSIS mengajak semua anggota duduk bersama mendengarkan alasan tiap pihak hingga dicapai kata sepakat. Semangat pendiri bangsa yang diteladani Ketua OSIS tersebut adalah...',
      options: [
        'Sikap menyerahkan semua keputusan kepada pembina sekolah saja',
        'Semangat musyawarah mufakat dalam menyelesaikan perbedaan bersama',
        'Tindakan memisahkan anggota yang berbeda pendapat dari panitia',
        'Keputusan membatalkan program bakti sosial agar tidak berdebat',
      ],
      correctIndex: 1,
      explanation:
        'Musyawarah untuk mencapai mufakat sambil menghargai setiap pendapat merupakan teladan utama para perumus Pancasila di BPUPK dan PPKI.',
    },
    {
      id: 'pkn-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah Kelahiran Pancasila',
      prompt:
        'Pada sidang pertama BPUPK tanggal 31 Mei 1945, Prof. Dr. Soepomo menyampaikan gagasan dasar negara yang menekankan konsep...',
      options: [
        'Negara serikat yang dikelola langsung oleh badan persekutuan',
        'Negara federasi yang membagi wilayah menjadi negara bagian',
        'Negara sekuler yang memisahkan adat dari aturan bermasyarakat',
        'Negara integralistik yang menyatukan rakyat dan pemerintahnya',
      ],
      correctIndex: 3,
      explanation:
        'Pada 31 Mei 1945, Soepomo mengemukakan teori negara integralistik (paham persatuan antara negara dan seluruh golongan rakyat).',
    },
    {
      id: 'pkn-8',
      number: 8,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah Kelahiran Pancasila',
      prompt:
        'Siapakah tokoh nasional yang menyampaikan usulan perubahan sila pertama Piagam Jakarta kepada tokoh-tokoh Islam menjelang sidang PPKI tanggal 18 Agustus 1945?',
      options: [
        'Drs. Mohammad Hatta setelah menerima aspirasi Indonesia timur',
        'Ahmad Soebardjo setelah menyusun naskah proklamasi malam hari',
        'Dr. Radjiman Wedyodiningrat setelah memimpin sidang pembukaan',
        'Abikoesno Tjokrosoejoso setelah menandatangani Piagam Jakarta',
      ],
      correctIndex: 0,
      explanation:
        'Drs. Mohammad Hatta menyampaikan keberatan wakil Indonesia bagian timur kepada Ki Bagus Hadikusumo, K.H. Wahid Hasyim, Mr. Kasman Singodimedjo, dan Mr. Teuku Mohammad Hasan.',
    },
    {
      id: 'pkn-9',
      number: 9,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah Kelahiran Pancasila',
      prompt:
        'Alasan utama pemerintah membentuk PPKI pada tanggal 7 Agustus 1945 menggantikan BPUPK yang telah menyelesaikan tugasnya adalah untuk...',
      options: [
        'Mengubah nama lembaga pemerintahan sekutu di kota Jakarta',
        'Mempersiapkan seluruh keperluan pelaksanaan kemerdekaan Indonesia',
        'Membentuk angkatan perang khusus di luar pulau Jawa dan Bali',
        'Menyelidiki batas pulau yang masih belum terpetakan lengkap',
      ],
      correctIndex: 1,
      explanation:
        'Setelah BPUPK selesai menyusun rancangan dasar negara dan UUD, dibentuk PPKI (Dokuritsu Zyunbi Inkai) untuk mempersiapkan teknis pelaksanaan kemerdekaan Indonesia.',
    },
    {
      id: 'pkn-10',
      number: 10,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Sejarah Kelahiran Pancasila',
      prompt:
        'Perhatikan tokoh berikut: Ir. Soekarno, Drs. Moh. Hatta, A.A. Maramis, Abikoesno Tjokrosoejoso, Abdul Kahar Muzakir, H. Agus Salim, Achmad Soebardjo, K.H. Wahid Hasyim, dan Muh. Yamin. Kesembilan tokoh tersebut tergabung dalam...',
      options: [
        'Panitia Persiapan Kemerdekaan Indonesia di gedung Pejambon',
        'Panitia Delapan yang menampung usulan tertulis seluruh peserta',
        'Panitia Kecil Perancang Hukum Dasar dan Keuangan Republik baru',
        'Panitia Sembilan yang bertugas merumuskan mukadimah dasar negara',
      ],
      correctIndex: 3,
      explanation:
        'Kesembilan tokoh tersebut merupakan anggota Panitia Sembilan yang menghasilkan Piagam Jakarta pada 22 Juni 1945.',
    },
    {
      id: 'pkn-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Penerapan Nilai-Nilai Pancasila',
      prompt:
        'Kedudukan Pancasila sebagai sumber dari segala sumber hukum di negara Indonesia menunjukkan fungsi Pancasila sebagai...',
      options: [
        'Perjanjian dagang antarprovinsi dalam bidang ekonomi nasional',
        'Semboyan adat yang hanya berlaku pada upacara kenegaraan saja',
        'Dasar negara yang mengatur seluruh penyelenggaraan pemerintahan',
        'Dokumen sejarah yang disimpan sebagai arsip perpustakaan saja',
      ],
      correctIndex: 2,
      explanation:
        'Sebagai dasar negara, Pancasila menjadi landasan tertinggi pembentukan peraturan perundang-undangan dan penyelenggaraan negara.',
    },
    {
      id: 'pkn-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Penerapan Nilai-Nilai Pancasila',
      prompt:
        'Bacalah kisah literasi berikut! Setiap Minggu pagi, warga Perumahan Pondok Jati bergotong royong membersihkan saluran air agar tidak banjir saat musim hujan. Kegiatan ini diikuti warga dari berbagai suku dan agama dengan penuh keakraban. Perilaku warga tersebut paling kuat mencerminkan pengamalan sila...',
      options: [
        'Ketiga Pancasila yaitu Persatuan Indonesia dalam kehidupan sosial',
        'Pertama Pancasila yaitu kewajiban beribadah di tempat masing-masing',
        'Keempat Pancasila yaitu pemilihan ketua RT melalui pemungutan suara',
        'Kedua Pancasila yaitu pengiriman bantuan pangan ke wilayah terpencil',
      ],
      correctIndex: 0,
      explanation:
        'Gotong royong lintas suku dan agama demi kepentingan bersama memperkukuh kerukunan dan mencerminkan pengamalan Sila ke-3, Persatuan Indonesia.',
    },
    {
      id: 'pkn-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Penerapan Nilai-Nilai Pancasila',
      prompt:
        'Perhatikan tabel hasil pengamatan perilaku siswa kelas VII di sekolah! Berdasarkan tabel tersebut, siswa manakah yang mengamalkan nilai Sila Keempat Pancasila?',
      questionTable: {
        title: 'Tabel Catatan Perilaku Positif Siswa Kelas VII',
        subtitle: 'Pengamatan kegiatan sekolah selama satu pekan',
        illustrationVariant: 'emerald',
        headers: ['Nama Siswa', 'Tindakan di Sekolah'],
        rows: [
          ['Bima', 'Mengajak teman menengok siswa yang sedang sakit di rumah sakit'],
          ['Citra', 'Memimpin rapat kelas dan mencatat seluruh usulan teman sebelum memutuskan'],
          ['Dimas', 'Mengingatkan teman agar tenang saat teman lain sedang berdoa'],
          ['Eka', 'Menjaga kebersihan taman sekolah dengan menyapu sampah setiap pagi'],
        ],
      },
      options: [
        'Eka karena menjaga kelestarian lingkungan taman di halaman sekolah',
        'Bima karena menunjukkan kepedulian kepada teman yang sedang sakit',
        'Dimas karena menghormati teman yang sedang melaksanakan doa bersama',
        'Citra karena mengutamakan musyawarah sebelum mengambil keputusan',
      ],
      correctIndex: 3,
      explanation:
        'Sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) diwujudkan melalui musyawarah menghargai usulan semua peserta rapat seperti yang dilakukan Citra.',
    },
    {
      id: 'pkn-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Penerapan Nilai-Nilai Pancasila',
      prompt:
        'Di media sosial kelas, terdapat seorang siswa yang menyebarkan komentar mengejek penampilan fisik teman sekelasnya. Jika berpedoman pada Sila Kedua Pancasila, sikap tepat yang harus dilakukan teman lainnya adalah...',
      options: [
        'Ikut menyebarkan komentar tersebut supaya grup kelas menjadi ramai',
        'Mengingatkan pelaku dengan santun dan mendukung korban perundungan',
        'Membiarkan saja peristiwa tersebut karena terjadi di media sosial',
        'Membalas pelaku dengan kata-kata kasar agar segera merasa jera',
      ],
      correctIndex: 1,
      explanation:
        'Sila ke-2 mengajarkan pengakuan persamaan derajat dan penghargaan terhadap martabat manusia sehingga kita wajib menolak segala bentuk perundungan.',
    },
    {
      id: 'pkn-15',
      number: 15,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Penerapan Nilai-Nilai Pancasila',
      prompt:
        'Pengamalan nilai Sila Pertama Pancasila di lingkungan sekolah yang beragam keyakinan ditunjukkan oleh perilaku...',
      options: [
        'Memberi kesempatan teman berbeda agama beribadah dengan tenang',
        'Mengajak teman mengikuti ibadah agama kita setiap akhir pekan',
        'Memilih anggota kelompok belajar hanya dari satu keyakinan saja',
        'Membahas perbedaan tata cara ibadah sebagai bahan candaan kelas',
      ],
      correctIndex: 0,
      explanation:
        'Sila ke-1 menuntut sikap toleransi beragama, saling menghormati kebebasan beribadah, dan tidak memaksakan agama kepada orang lain.',
    },
    {
      id: 'pkn-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Penerapan Nilai-Nilai Pancasila',
      prompt:
        'Membeli produk kerajinan tas kulit dari pengrajin Tanggulangin Sidoarjo serta bangga mengenakan batik daerah saat acara sekolah merupakan bentuk pengamalan Pancasila sila...',
      options: [
        'Keempat karena mengikuti instruksi pemimpin pasar secara langsung',
        'Pertama karena menghargai tradisi doa sebelum memulai pekerjaan',
        'Ketiga karena menumbuhkan cinta tanah air dan produk dalam negeri',
        'Kedua karena memberi hadiah gratis kepada seluruh teman sekelas',
      ],
      correctIndex: 2,
      explanation:
        'Cinta tanah air dan bangga menggunakan produk karya anak bangsa merupakan bagian penting pengamalan Sila ke-3, Persatuan Indonesia.',
    },
    {
      id: 'pkn-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Penerapan Nilai-Nilai Pancasila',
      prompt:
        'Dalam rapat panitia pentas seni, usulan Fajar tidak terpilih karena mayoritas peserta menyepakati usulan lain setelah musyawarah. Sikap Fajar yang mencerminkan jiwa Sila Keempat Pancasila adalah...',
      options: [
        'Meninggalkan ruang rapat lebih awal sambil menolak tugas panitia',
        'Menerima hasil musyawarah dengan lapang dada dan ikut menyukseskan',
        'Meminta rapat diulang kembali sampai usulannya sendiri disetujui',
        'Mengajak teman dekatnya agar tidak menghadiri acara pentas seni',
      ],
      correctIndex: 1,
      explanation:
        'Hasil musyawarah yang telah disepakati bersama harus diterima dan dilaksanakan dengan penuh tanggung jawab meskipun usulan pribadi belum terpilih.',
    },
    {
      id: 'pkn-18',
      number: 18,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Penerapan Nilai-Nilai Pancasila',
      prompt:
        'Contoh perilaku siswa kelas VII di rumah yang sesuai dengan nilai Sila Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia) adalah...',
      options: [
        'Meminta tambahan uang jajan setiap hari meski tidak ada keperluan',
        'Menghabiskan seluruh uang saku untuk membeli barang mewah bermerek',
        'Menyerahkan seluruh pekerjaan rumah kepada saudara yang lebih muda',
        'Menyisihkan sebagian uang saku secara rutin dan tidak bersikap boros',
      ],
      correctIndex: 3,
      explanation:
        'Hidup hemat, rajin menabung, bekerja keras, dan menghargai hak orang lain merupakan wujud nyata pengamalan Sila ke-5.',
    },
    {
      id: 'pkn-19',
      number: 19,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Penerapan Nilai-Nilai Pancasila',
      prompt:
        'Bacalah cerita berikut! Saat banjir melanda beberapa desa di wilayah Sidoarjo, pengurus OSIS SMP mengumpulkan sumbangan alat tulis, selimut, dan makanan layak pakai untuk disalurkan kepada siswa terdampak. Aksi kemanusiaan tersebut merupakan penerapan nyata nilai sila...',
      options: [
        'Kedua karena mengedepankan rasa empati dan kepedulian antarsesama',
        'Keempat karena mewajibkan setiap kelas menyetor iuran secara paksa',
        'Pertama karena hanya membantu warga yang berasal dari satu masjid',
        'Ketiga karena melarang sekolah lain ikut membuka posko bantuan',
      ],
      correctIndex: 0,
      explanation:
        'Membantu sesama yang tertimpa musibah dengan penuh ketulusan merupakan wujud Sila ke-2, Kemanusiaan yang Adil dan Beradab.',
    },
    {
      id: 'pkn-20',
      number: 20,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Penerapan Nilai-Nilai Pancasila',
      prompt:
        'Mengapa Pancasila disebut sebagai pandangan hidup bangsa Indonesia (way of life)?',
      options: [
        'Karena aturannya hanya berlaku bagi pegawai lembaga pemerintahan saja',
        'Karena teksnya hanya dibaca oleh petugas upacara pada hari Senin pagi',
        'Karena nilai-nilainya menjadi pedoman sikap dan pemecahan masalah hidup',
        'Karena isinya berubah mengikuti pergantian pemimpin negara tiap periode',
      ],
      correctIndex: 2,
      explanation:
        'Sebagai pandangan hidup bangsa, Pancasila menjadi penuntun cara berpikir, bersikap, dan bertindak seluruh rakyat Indonesia dalam kehidupan sehari-hari.',
    },
    {
      id: 'pkn-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Patuh Terhadap Norma',
      prompt:
        'Aristoteles menyebut manusia sebagai "zoon politikon". Makna istilah tersebut berkaitan erat dengan perlunya norma di masyarakat karena manusia...',
      options: [
        'Memiliki perbedaan bahasa sehingga tidak dapat saling bekerja sama',
        'Mampu memenuhi seluruh kebutuhan hidupnya sendiri tanpa bantuan orang',
        'Bebas berbuat sesuka hati tanpa memikirkan kepentingan warga sekitar',
        'Selalu hidup bermasyarakat sehingga perlu aturan agar tertib bersama',
      ],
      correctIndex: 3,
      explanation:
        'Sebagai makhluk sosial (zoon politikon), manusia berinteraksi satu sama lain dan membutuhkan norma untuk mencegah konflik serta menjaga ketertiban.',
    },
    {
      id: 'pkn-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Patuh Terhadap Norma',
      prompt:
        'Perhatikan tabel jenis norma dan contoh perilaku berikut! Pasangan norma dan sanksi yang tepat pada kolom (Y) di tabel tersebut adalah...',
      questionTable: {
        title: 'Tabel Identifikasi Norma dan Sanksi',
        subtitle: 'Klasifikasi aturan sosial berdasarkan Buku Paket Pendidikan Pancasila Kelas VII',
        illustrationVariant: 'lapis',
        headers: ['Jenis Norma', 'Sumber Aturan', 'Bentuk Sanksi'],
        rows: [
          ['Norma Agama', 'Wahyu Tuhan YME', 'Sanksi tidak langsung berupa dosa'],
          ['Norma Kesusilaan', 'Hati nurani manusia', '( Y )'],
          ['Norma Hukum', 'Lembaga berwenang negara', 'Tegas dan memaksa (denda/penjara)'],
        ],
      },
      options: [
        'Denda uang tunai yang dibayarkan kepada petugas daerah',
        'Rasa menyesal, gelisah, dan malu pada diri sendiri',
        'Hukuman kurungan penjara dalam jangka waktu tertentu',
        'Surat peringatan resmi tertulis dari kepala sekolah',
      ],
      correctIndex: 1,
      explanation:
        'Norma kesusilaan bersumber dari hati nurani manusia, sehingga pelanggarannya menimbulkan sanksi batin berupa penyesalan, rasa malu, dan gelisah.',
    },
    {
      id: 'pkn-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Patuh Terhadap Norma',
      prompt:
        'Ketika berjalan melewati bapak dan ibu guru yang sedang duduk di teras sekolah, Ardi membungkukkan badan sedikit sambil mengucap "Permisi, Pak/Bu". Tindakan Ardi mencerminkan kepatuhan terhadap norma...',
      options: [
        'Ekonomi yang mengatur tata cara jual beli di kantin sekolah',
        'Hukum yang diatur secara tertulis di dalam kitab undang-undang',
        'Kesopanan yang bersumber dari tata pergaulan masyarakat setempat',
        'Teknologi yang mengatur etika penggunaan komputer laboratorium',
      ],
      correctIndex: 2,
      explanation:
        'Bertutur kata halus dan memberi hormat saat melintas di depan orang tua atau guru merupakan aturan tata krama dalam Norma Kesopanan.',
    },
    {
      id: 'pkn-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Patuh Terhadap Norma',
      prompt:
        'Mengapa norma hukum memiliki daya ikat paling kuat dibandingkan ketiga norma lainnya dalam kehidupan bernegara?',
      options: [
        'Karena dibuat lembaga resmi dengan sanksi tegas serta bersifat memaksa',
        'Karena aturannya selalu berubah setiap minggu mengikuti keinginan warga',
        'Karena pelanggarnya hanya mendapat teguran lisan dari tetangga sekitar',
        'Karena aturan hukum hanya berlaku bagi penduduk wilayah perkotaan besar',
      ],
      correctIndex: 0,
      explanation:
        'Norma hukum dibuat oleh negara melalui lembaga berwenang dan memiliki aparat penegak hukum sehingga sanksinya tegas, nyata, dan memaksa.',
    },
    {
      id: 'pkn-25',
      number: 25,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Patuh Terhadap Norma',
      prompt:
        'Bacalah cerita berikut! Saat ulangan harian IPS berlangsung, Riko sempat tergoda membuka buku catatan di bawah meja. Namun, hatinya berbisik bahwa perbuatan itu curang dan tidak jujur sehingga ia mengurungkan niatnya. Norma yang mencegah Riko menyontek dalam cerita tersebut adalah norma...',
      options: [
        'Lalu lintas karena berkaitan dengan tata tertib perjalanan pulang',
        'Kesopanan karena Riko takut ditegur teman sebangku di sebelahnya',
        'Kesusilaan karena dorongan kejujuran berasal dari suara hati nurani',
        'Adat istiadat karena mengatur tata cara upacara penyambutan tamu',
      ],
      correctIndex: 2,
      explanation:
        'Suara hati nurani yang menuntun seseorang berbuat jujur dan menolak kecurangan adalah wujud nyata Norma Kesusilaan.',
    },
    {
      id: 'pkn-26',
      number: 26,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Patuh Terhadap Norma',
      prompt:
        'Pelaksanaan hak dan kewajiban warga negara harus berjalan seimbang. Contoh pelaksanaan kewajiban seorang pelajar sebelum menuntut hak memperoleh nilai rapor yang baik adalah...',
      options: [
        'Menuntut jam istirahat lebih panjang sebelum pelajaran dimulai guru',
        'Meminta tambahan nilai rapor meski tidak pernah mengumpulkan tugas',
        'Menggunakan fasilitas perpustakaan tanpa mencatat buku yang dipinjam',
        'Belajar tekun, menaati tata tertib, dan mengerjakan tugas tepat waktu',
      ],
      correctIndex: 3,
      explanation:
        'Kewajiban siswa adalah belajar bersungguh-sungguh, menaati tata tertib, dan menyelesaikan tugas sebelum menuntut hak hasil belajar.',
    },
    {
      id: 'pkn-27',
      number: 27,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Patuh Terhadap Norma',
      prompt:
        'Perhatikan tabel perbandingan kepatuhan aturan di jalan raya berikut! Berdasarkan tabel, pengendara manakah yang memenuhi kewajiban norma hukum dengan tepat?',
      questionTable: {
        title: 'Tabel Pengamatan Kepatuhan Berkendara di Jalan Raya',
        subtitle: 'Simulasi evaluasi tertib lalu lintas bagi warga',
        illustrationVariant: 'gold',
        headers: ['Pengendara', 'Kelengkapan', 'Perilaku di Persimpangan'],
        rows: [
          ['Pak Hadi', 'Memakai helm SNI dan membawa SIM/STNK', 'Berhenti di belakang garis saat lampu merah'],
          ['Sdr. Doni', 'Tidak memakai helm SNI', 'Menerobos lampu merah saat jalan sepi'],
          ['Sdr. Yudi', 'Memakai helm tanpa membawa SIM', 'Parkir di atas trotoar pejalan kaki'],
        ],
      },
      options: [
        'Sdr. Doni karena berusaha mempercepat perjalanan saat jalanan sepi',
        'Pak Hadi karena lengkap suratnya dan menaati rambu lalu lintas',
        'Sdr. Yudi karena sudah memakai helm meskipun tanpa membawa SIM',
        'Semua pengendara karena ketiganya telah melewati persimpangan jalan',
      ],
      correctIndex: 1,
      explanation:
        'Pak Hadi memenuhi seluruh unsur kepatuhan hukum lalu lintas: mengenakan helm SNI, membawa SIM/STNK sah, dan berhenti di belakang garis saat lampu merah.',
    },
    {
      id: 'pkn-28',
      number: 28,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Patuh Terhadap Norma',
      prompt:
        'Hukum dasar tertulis yang menjadi sumber hukum tertinggi bagi seluruh peraturan perundang-undangan di Indonesia adalah...',
      options: [
        'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
        'Peraturan Daerah Kabupaten tentang Ketertiban Umum Daerah',
        'Tata Tertib Sekolah Menengah Pertama Negeri dan Swasta',
        'Keputusan Musyawarah Pengurus Karang Taruna Tingkat Desa',
      ],
      correctIndex: 0,
      explanation:
        'UUD NRI Tahun 1945 adalah konstitusi atau hukum dasar tertulis tertinggi di Indonesia; semua peraturan di bawahnya tidak boleh bertentangan dengannya.',
    },
    {
      id: 'pkn-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Patuh Terhadap Norma',
      prompt:
        'Akibat yang akan terjadi apabila masyarakat tidak mematuhi norma-norma yang berlaku dalam kehidupan sehari-hari adalah...',
      options: [
        'Meningkatnya kepercayaan antarwarga dalam kegiatan kerja bakti',
        'Terwujudnya suasana lingkungan yang semakin tertib dan harmonis',
        'Timbulnya perselisihan, kekacauan, dan hilangnya rasa aman bersama',
        'Berkurangnya pelanggaran tata tertib di lingkungan sekolah dan desa',
      ],
      correctIndex: 2,
      explanation:
        'Tanpa kepatuhan terhadap norma, interaksi sosial menjadi tidak terkendali sehingga memicu konflik, ketidakadilan, dan kekacauan.',
    },
    {
      id: 'pkn-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Patuh Terhadap Norma',
      prompt:
        'Salah satu contoh kepatuhan siswa terhadap norma di lingkungan masyarakat sekitar tempat tinggalnya adalah...',
      options: [
        'Mencoret dinding pos keamanan lingkungan dengan cat semprot bebas',
        'Membunyikan klakson motor keras-keras saat malam hari sudah larut',
        'Mengabaikan jadwal ronda keamanan kampung ketika keluarga piket',
        'Menjaga ketenangan lingkungan dan membuang sampah pada tempatnya',
      ],
      correctIndex: 3,
      explanation:
        'Menjaga ketenangan dan kebersihan lingkungan merupakan wujud kepatuhan warga terhadap norma kesopanan dan aturan ketertiban masyarakat.',
    },
  ],
  quickReviewPoints: [
    'BPUPK diketuai dr. K.R.T. Radjiman Wedyodiningrat; sidang I (29 Mei–1 Juni 1945) membahas dasar negara oleh M. Yamin, Soepomo, dan Ir. Soekarno.',
    '1 Juni 1945 diperingati sebagai Hari Lahir Pancasila; 22 Juni 1945 menghasilkan Piagam Jakarta oleh Panitia Sembilan; 18 Agustus 1945 PPKI mengesahkan UUD 1945 & Pancasila resmi.',
    'Perubahan tujuh kata sila pertama Piagam Jakarta menjadi "Ketuhanan Yang Maha Esa" atas usul Drs. Moh. Hatta menunjukkan jiwa besar demi persatuan bangsa.',
    'Pancasila berkedudukan sebagai Dasar Negara (landasan hukum/pemerintahan) sekaligus Pandangan Hidup Bangsa (pedoman sikap sehari-hari).',
    'Empat jenis norma: Agama (wahyu Tuhan, sanksi dosa), Kesusilaan (hati nurani, sanksi menyesal/malu), Kesopanan (pergaulan/adat, sanksi cemooh), dan Hukum (negara, sanksi tegas & memaksa).',
    'UUD NRI Tahun 1945 adalah hukum dasar tertulis tertinggi di Indonesia.',
  ],
  coreRules: [
    {
      title: 'Rumus 3 Tanggal Kunci Kelahiran Pancasila',
      rule: '1 Juni 1945 (Nama Pancasila oleh Ir. Soekarno) -> 22 Juni 1945 (Piagam Jakarta oleh Panitia Sembilan) -> 18 Agustus 1945 (Sah dalam Pembukaan UUD 1945 oleh PPKI).',
    },
    {
      title: 'Rumus Pembeda 4 Norma',
      rule: 'Agama = Wahyu/Dosa | Kesusilaan = Hati Nurani/Menyesal | Kesopanan = Adat Pergaulan/Teguran Sosial | Hukum = Peraturan Negara/Sanksi Tegas Memaksa.',
    },
    {
      title: 'Prinsip Hak dan Kewajiban',
      rule: 'Kewajiban dan hak harus berjalan seimbang; dahulukan melaksanakan kewajiban secara bertanggung jawab saat menuntut hak.',
    },
  ],
  sasTips: [
    {
      title: 'Bedakan BPUPK, Panitia Sembilan, dan PPKI',
      tip: 'BPUPK bertugas menyelidiki & merancang; Panitia Sembilan menyusun Piagam Jakarta; PPKI mengesahkan UUD 1945 dan memilih Presiden/Wapres.',
    },
    {
      title: 'Analisis Soal Cerita Pengamalan Sila',
      tip: 'Cari kata kunci cerita: ibadah/toleransi (Sila 1), empati/anti-bullying (Sila 2), gotong royong/cinta tanah air (Sila 3), rapat/mufakat (Sila 4), adil/hemat (Sila 5).',
    },
  ],
  officialSources: [
    {
      title: 'Pendidikan Pancasila SMP/MTs Kelas VII Edisi Revisi (Yayat Suryatna, Ai Tin Sumartini, Devita Puspa Sari, Dwi Indah Mustiko Ningrum)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Teks Utama Edisi Revisi Terbaru TA 2026/2027 arahan Dindikbud Kab. Sidoarjo (Bab 1 Sejarah Kelahiran Pancasila, Bab 2 Penerapan Nilai Pancasila, Bab 3 Patuh Terhadap Norma).',
    },
    {
      title: 'Portal Resmi Badan Pembinaan Ideologi Pancasila (BPIP RI)',
      publisher: 'BPIP Republik Indonesia',
      url: 'https://bpip.go.id/',
      description: 'Referensi resmi sejarah sidang BPUPK, Panitia Sembilan, Piagam Jakarta, pengesahan UUD 1945 oleh PPKI, dan pengamalan sila.',
    },
    {
      title: 'Rangkuman Pendidikan Pancasila Kelas 7: Perumusan Pancasila & Norma',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping perbandingan rumusan tokoh (Yamin, Soepomo, Soekarno), ciri-ciri 4 norma, dan contoh hak serta kewajiban.',
    },
    {
      title: 'Materi Lengkap PPKn/Pancasila SMP & Literasi Pusmendik',
      publisher: 'Zenius Education Blog (zenius.net)',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel penguatan logika nilai-nilai sila Pancasila, tata urutan norma hukum, dan pembahasan soal kontekstual SMP.',
    },
  ],
};
