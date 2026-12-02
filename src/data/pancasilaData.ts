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
      subtitle: 'BPUPK, Perbedaan Rumusan 3 Tokoh, Piagam Jakarta, Rengasdengklok, & Pengesahan PPKI',
      summary:
        'Pancasila lahir melalui musyawarah panjang para pendiri bangsa pada Sidang BPUPK I & II, Panitia Sembilan, hingga ditetapkan resmi oleh PPKI pada 18 Agustus 1945 sebagai dasar negara Indonesia merdeka.',
      numberedPoints: [
        {
          heading: '1. Latar Belakang & Pembentukan BPUPK (Dokuritsu Zyunbi Tyoosakai)',
          detail:
            'Pengertian:\nBPUPK adalah badan penyelidik usaha persiapan kemerdekaan yang dibentuk pemerintah Jepang pada 1 Maret 1945 dan diresmikan 29 April 1945 di Gedung Chuo Sangi In (Jakarta).\n\nSusunan Pimpinan & Anggota:\n1. Ketua: dr. K.R.T. Radjiman Wedyodiningrat.\n2. Wakil Ketua: Ichibangase Yosio (Jepang) dan R.P. Soeroso (Indonesia).\n3. Anggota: 62 tokoh bangsa Indonesia + 7 anggota istimewa Jepang (tanpa hak suara).',
        },
        {
          heading: '2. Sidang I BPUPK (29 Mei – 1 Juni 1945) & Perbedaan 3 Rumusan Tokoh',
          detail:
            '1. Moh. Yamin (29 Mei 1945):\n   Lisan: Peri Kebangsaan, Peri Kemanusiaan, Peri Ketuhanan, Peri Kerakyatan, Kesejahteraan Rakyat.\n   Tertulis: Ketuhanan YME, Kebangsaan Persatuan Indonesia, Rasa Kemanusiaan yang Adil dan Beradab, Kerakyatan yang Dipimpin Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan, Keadilan Sosial bagi Seluruh Rakyat Indonesia.\n2. Prof. Dr. Soepomo (31 Mei 1945):\n   Mengusulkan konsep negara integralistik (persatuan negara dengan seluruh rakyat): Persatuan, Kekeluargaan, Keseimbangan Lahir Batin, Musyawarah, dan Keadilan Rakyat.\n3. Ir. Soekarno (1 Juni 1945 — Hari Lahir Pancasila):\n   Mengusulkan 5 sila bernama "Pancasila" (Kebangsaan Indonesia, Internasionalisme/Perikemanusiaan, Mufakat/Demokrasi, Kesejahteraan Sosial, Ketuhanan yang Berkebudayaan) yang dapat diperas menjadi Trisila (Sosio-Nasionalisme, Sosio-Demokrasi, Ketuhanan) dan Ekasila (Gotong Royong).',
        },
        {
          heading: '3. Panitia Sembilan, Piagam Jakarta (22 Juni), & Sidang II BPUPK',
          detail:
            'Panitia Sembilan (22 Juni 1945):\n1. Anggota: Ir. Soekarno (Ketua), Moh. Hatta, A.A. Maramis, Abikoesno Tjokrosoejoso, Abdul Kahar Muzakir, H. Agus Salim, Achmad Soebardjo, K.H. Wahid Hasyim, dan Muh. Yamin.\n2. Hasil: Naskah rancangan mukadimah hukum dasar bernama Piagam Jakarta (Jakarta Charter).\n\nSidang II BPUPK (10–17 Juli 1945):\n1. Membentuk Panitia Perancang UUD (diketuai Ir. Soekarno).\n2. Menetapkan bentuk negara Republik, wilayah Nusantara, dan rancangan batang tubuh UUD 1945.',
        },
        {
          heading: '4. Penetapan Pancasila & 3 Keputusan PPKI (18 Agustus 1945)',
          detail:
            'Setelah BPUPK bubar (7 Agustus 1945), dibentuk PPKI (Dokuritsu Zyunbi Inkai) dan terjadi Proklamasi 17 Agustus 1945. Keesokannya pada 18 Agustus 1945, PPKI menetapkan:\n1. Mengesahkan UUD NRI Tahun 1945 dengan Pancasila di Pembukaan alinea ke-4 (tujuh kata Piagam Jakarta diubah menjadi "Ketuhanan Yang Maha Esa" atas usul Drs. Moh. Hatta demi persatuan bangsa).\n2. Memilih Ir. Soekarno sebagai Presiden dan Drs. Moh. Hatta sebagai Wakil Presiden.\n3. Membentuk Komite Nasional Indonesia Pusat (KNIP) untuk membantu Presiden sebelum MPR/DPR terbentuk.\n\nSikap Teladan Pendiri Bangsa:\nMengutamakan persatuan nasional, musyawarah mufakat, toleransi, dan rela berkorban di atas kepentingan golongan.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Tahapan Sejarah Kelahiran Pancasila (Bab 1)',
          caption: 'Tahapan sidang BPUPK, Panitia Sembilan, dan PPKI beserta rumusan resmi para pendiri bangsa.',
          illustrationType: 'pancasila',
          headers: ['Tahap Sejarah Pancasila', 'Pengertian & Lembaga Baku (Kemendikdasmen)', 'Ciri-Ciri Usulan & Tokoh Kunci', 'Hasil Dokumen & Penerapan SAS'],
          rows: [
            ['Sidang I BPUPK (29 Mei–1 Juni 1945)', 'Pengertian:\nSidang merumuskan dasar negara oleh 62+7 anggota.', 'Tokoh:\n1. M. Yamin (29 Mei).\n2. Soepomo (31 Mei, integralistik).\n3. Soekarno (1 Juni, Pancasila).', '1 Juni 1945 diperingati sebagai Hari Lahir Pancasila.'],
            ['Panitia Sembilan (22 Juni 1945)', 'Pengertian:\nPanitia kecil perumus asas kemerdekaan (diketuai Soekarno).', 'Ciri-ciri:\nMenjembatani aspirasi golongan kebangsaan dan Islam secara musyawarah.', 'Lahir naskah mukadimah bernama Piagam Jakarta (Jakarta Charter).'],
            ['Sidang II BPUPK (10–17 Juli 1945)', 'Pengertian:\nSidang merancang batang tubuh UUD, bentuk negara, dan wilayah.', 'Ciri-ciri:\nMenyepakati bentuk negara kesatuan Republik Indonesia.', 'Rancangan pembukaan dan pasal-pasal UUD NRI 1945 disetujui.'],
            ['Sidang I PPKI (18 Agustus 1945)', 'Pengertian:\nSidang penetapan konstitusi dan pemimpin negara merdeka.', 'Perubahan:\n7 kata Piagam Jakarta diganti menjadi "Ketuhanan Yang Maha Esa".', '1. Sah UUD 1945 & Pancasila.\n2. Pilih Presiden/Wapres.\n3. Bentuk KNIP.'],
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
        '1. 1 Juni 1945: Pidato Ir. Soekarno mengusulkan nama Pancasila.\n2. 22 Juni 1945: Piagam Jakarta oleh Panitia Sembilan.\n3. 18 Agustus 1945: Pengesahan resmi UUD 1945 & Pancasila oleh PPKI.',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Penerapan Nilai-Nilai Pancasila',
      subtitle: 'Kedudukan Pancasila (Dasar Negara, Pandangan Hidup, Ideologi), Garuda Pancasila, & Pengamalan Sila 1–5',
      summary:
        'Pancasila menjadi dasar penyelenggaraan negara, pandangan hidup bangsa, dan pedoman perilaku pelajar di keluarga, sekolah, masyarakat, bernegara, serta ruang digital.',
      numberedPoints: [
        {
          heading: '1. Tiga Kedudukan Pancasila & Makna Lambang Garuda Pancasila',
          detail:
            'Perbedaan 3 Kedudukan Pancasila:\n1. Dasar Negara: landasan menyelenggarakan negara dan sumber dari segala sumber hukum Indonesia.\n2. Pandangan Hidup Bangsa (Way of Life): petunjuk arah perilaku warga agar rukun dan bermartabat.\n3. Ideologi Nasional: cita-cita luhur dan pemersatu bangsa yang majemuk.\n\nMakna Garuda Pancasila:\n1. Jumlah bulu melambangkan Proklamasi 17-8-1945: 17 helai sayap, 8 ekor, 19 pangkal ekor, 45 leher.\n2. Simbol Perisai: Bintang (Sila 1), Rantai Baja persegi-bulat (Sila 2), Pohon Beringin (Sila 3), Kepala Banteng (Sila 4), Padi dan Kapas (Sila 5).\n3. Pita Semboyan: Bhinneka Tunggal Ika (berbeda-beda tetapi tetap satu jua).',
        },
        {
          heading: '2. Pengamalan Sila 1 dan Sila 2 (Keluarga, Sekolah, & Ruang Digital)',
          detail:
            'Sila ke-1 (Ketuhanan Yang Maha Esa):\n1. Rajin beribadah sesuai agama dan kepercayaan masing-masing.\n2. Saling menghormati kebebasan beragama (toleransi) dan tidak memaksakan agama.\n\nSila ke-2 (Kemanusiaan yang Adil dan Beradab):\n1. Mengakui persamaan derajat manusia tanpa membedakan suku/status.\n2. Berempati menolong korban bencana dan teman yang kesusahan.\n3. Menolak perundungan (bullying) baik di sekolah maupun ujaran kebencian di media sosial.',
        },
        {
          heading: '3. Pengamalan Sila 3, Sila 4, dan Sila 5',
          detail:
            'Sila ke-3 (Persatuan Indonesia):\n1. Gotong royong membersihkan lingkungan sekolah/kampung.\n2. Cinta tanah air dan bangga memakai produk lokal (seperti batik dan kerajinan Sidoarjo).\n\nSila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan...):\n1. Menyelesaikan masalah dengan musyawarah mufakat.\n2. Tidak memaksakan kehendak dan melaksanakan keputusan bersama dengan lapang dada.\n\nSila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia):\n1. Bersikap adil, menjaga keseimbangan hak dan kewajiban.\n2. Hidup hemat, rajin menabung, menghargai karya orang lain, dan merawat fasilitas umum.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Pemetaan Nilai & Pengamalan Sila Pancasila (Bab 2)',
          caption: 'Pengertian nilai baku, lambang perisai Garuda, ciri karakteristik, dan contoh nyata kehidupan pelajar.',
          illustrationType: 'pancasila',
          headers: ['Sila Pancasila & Lambang', 'Pengertian Nilai Baku (Kemendikdasmen)', 'Ciri-Ciri Karakteristik Utama', 'Contoh Pengamalan Nyata & Trik SAS'],
          rows: [
            ['Sila 1: Bintang Emas', 'Pengertian:\nKetuhanan Yang Maha Esa (fondasi spiritual & moral bangsa).', 'Ciri-ciri:\n1. Beriman kepada Tuhan YME.\n2. Toleransi & tidak memaksakan keyakinan.', 'Berdoa sebelum belajar, menghormati teman yang sedang berpuasa.'],
            ['Sila 2: Rantai Baja', 'Pengertian:\nKemanusiaan yang Adil dan Beradab (harkat & martabat manusia).', 'Ciri-ciri:\n1. Persamaan derajat.\n2. Tenggang rasa, anti-diskriminasi & anti-bullying.', 'Menolong korban bencana, bersikap santun dan anti-hoaks di media sosial.'],
            ['Sila 3: Pohon Beringin', 'Pengertian:\nPersatuan Indonesia (kesatuan dalam keberagaman NKRI).', 'Ciri-ciri:\n1. Cinta tanah air & rela berkorban.\n2. Bangga budaya & produk Nusantara.', 'Kerja bakti kelas, memakai batik Nusantara/Sidoarjo saat hari batik.'],
            ['Sila 4: Kepala Banteng', 'Pengertian:\nKerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan.', 'Ciri-ciri:\n1. Musyawarah mufakat.\n2. Menghargai pendapat orang lain & hasil rapat.', 'Pemilihan ketua OSIS/kelas demokratis, menerima keputusan rapat.'],
            ['Sila 5: Padi dan Kapas', 'Pengertian:\nKeadilan Sosial bagi Seluruh Rakyat Indonesia.', 'Ciri-ciri:\n1. Seimbang hak dan kewajiban.\n2. Adil, hidup hemat, menghargai karya orang lain.', 'Membagi tugas piket adil, rajin menabung, menjaga kebersihan taman sekolah.'],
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
        '1. Sila 1: Iman & toleransi agama.\n2. Sila 2: Kemanusiaan, empati & anti-perundungan.\n3. Sila 3: Cinta tanah air & persatuan.\n4. Sila 4: Musyawarah & hormati pendapat.\n5. Sila 5: Adil, hemat & jaga fasilitas umum.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Patuh Terhadap Norma & UUD NRI Tahun 1945',
      subtitle: 'Hakikat & 4 Jenis Norma, Keadilan, Tata Urutan Peraturan Perundang-undangan, & Hak-Kewajiban UUD 1945',
      summary:
        'Norma adalah aturan hidup bermasyarakat agar tercipta ketertiban dan keadilan. Bab III membahas 4 norma di Indonesia, hierarki peraturan perundang-undangan, serta hak dan kewajiban warga dalam UUD NRI Tahun 1945.',
      numberedPoints: [
        {
          heading: '1. Pengertian, Fungsi Norma, & Konsep Manusia Zoon Politikon',
          detail:
            'Pengertian:\nNorma adalah kaidah atau aturan hidup bermasyarakat berisi perintah dan larangan. Menurut Aristoteles, manusia adalah zoon politikon (makhluk yang selalu hidup bermasyarakat).\n\n4 Fungsi Utama Norma:\n1. Pedoman bertingkah laku yang baik.\n2. Pengendali sosial agar tidak terjadi benturan kepentingan.\n3. Penjaga ketertiban, keamanan, dan kedamaian masyarakat.\n4. Pelindung hak dan keadilan setiap warga negara.',
        },
        {
          heading: '2. Perbedaan Empat Jenis Norma di Indonesia (Sumber & Sanksi)',
          detail:
            '1. Norma Agama:\n   Sumber: Wahyu Tuhan YME dalam kitab suci.\n   Sanksi: Tidak langsung berupa dosa di akhirat.\n2. Norma Kesusilaan:\n   Sumber: Suara hati nurani manusia.\n   Sanksi: Batin berupa penyesalan, gelisah, dan rasa malu.\n3. Norma Kesopanan:\n   Sumber: Adat pergaulan/tata krama masyarakat setempat (relatif).\n   Sanksi: Teguran, celaan, atau pengucilan sosial.\n4. Norma Hukum:\n   Sumber: Peraturan tertulis resmi lembaga negara berwenang (UUD 1945, UU, Perda).\n   Sanksi: Paling tegas, nyata, dan memaksa di dunia (tilang, denda, kurungan/penjara).',
        },
        {
          heading: '3. Tata Urutan Peraturan Perundang-undangan (UU No. 12 Tahun 2011)',
          detail:
            'Hierarki Hukum Indonesia dari Tertinggi hingga Terbawah (Peraturan di bawah tidak boleh bertentangan dengan peraturan di atasnya):\n1. UUD Negara Republik Indonesia Tahun 1945 (Hukum Dasar Tertulis Tertinggi).\n2. Ketetapan MPR (Tap MPR).\n3. Undang-Undang (UU) / Peraturan Pemerintah Pengganti Undang-Undang (Perppu).\n4. Peraturan Pemerintah (PP).\n5. Peraturan Presiden (Perpres).\n6. Peraturan Daerah (Perda) Provinsi.\n7. Peraturan Daerah (Perda) Kabupaten/Kota.',
        },
        {
          heading: '4. Keseimbangan Hak, Kewajiban, & Pasal Kunci UUD NRI 1945',
          detail:
            'Pengertian:\nHak adalah segala sesuatu yang layak diterima secara sah, sedangkan Kewajiban adalah beban tugas yang harus dilaksanakan terlebih dahulu dengan penuh tanggung jawab.\n\nPasal Kunci UUD NRI Tahun 1945:\n1. Pasal 27 ayat (1): Persamaan kedudukan di dalam hukum dan pemerintahan.\n2. Pasal 28E & 29 ayat (2): Kebebasan memeluk agama dan beribadah menurut kepercayaannya.\n3. Pasal 30 ayat (1): Hak dan kewajiban ikut serta dalam usaha pertahanan dan keamanan negara.\n4. Pasal 31 ayat (1)–(2): Hak mendapat pendidikan dan kewajiban mengikuti pendidikan dasar.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Perbandingan Karakteristik Empat Norma di Indonesia (Bab 3)',
          caption: 'Pengertian baku, sumber aturan, ciri sanksi, dan contoh kepatuhan siswa di lingkungan sosial.',
          illustrationType: 'norma',
          headers: ['Jenis Norma & Landasan', 'Pengertian Baku (Kemendikdasmen)', 'Ciri-Ciri Sumber & Sifat Sanksi', 'Contoh Pelanggaran & Kepatuhan SAS'],
          rows: [
            ['Norma Agama', 'Pengertian:\nAturan hidup bersumber dari wahyu Tuhan YME dalam kitab suci.', 'Ciri-ciri:\n1. Bersifat mutlak dan abadi.\n2. Sanksi tidak langsung (dosa).', 'Meninggalkan ibadah (langgar) vs rajin beribadah tepat waktu (patuh).'],
            ['Norma Kesusilaan', 'Pengertian:\nAturan moral yang lahir dari suara hati nurani manusia.', 'Ciri-ciri:\n1. Bersifat universal.\n2. Sanksi batin: malu, gelisah, menyesal.', 'Menyontek saat ulangan (langgar) vs jujur mengerjakan sendiri (patuh).'],
            ['Norma Kesopanan', 'Pengertian:\nTata krama pergaulan yang disepakati masyarakat setempat.', 'Ciri-ciri:\n1. Bersifat lokal/relatif.\n2. Sanksi: teguran, celaan, pengucilan.', 'Berkata kasar ke guru (langgar) vs mengucap salam & permisi (patuh).'],
            ['Norma Hukum', 'Pengertian:\nPeraturan tertulis resmi buatan lembaga negara berwenang.', 'Ciri-ciri:\n1. Paling tegas, nyata, memaksa.\n2. Sanksi: tilang, denda, penjara.', 'Menerobos lampu merah (langgar) vs memakai helm & patuh UU (patuh).'],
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
      goldenRuleTitle: 'Kaidah Emas Bab 3: Ciri Pembeda Norma Hukum & Hierarki',
      goldenRuleText:
        '1. Hanya Norma Hukum dibuat resmi oleh negara dengan sanksi nyata dan memaksa di dunia.\n2. Hukum dasar tertulis tertinggi adalah UUD NRI Tahun 1945 (UU No. 12/2011).\n3. Tunaikan kewajiban sebelum menuntut hak.',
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
