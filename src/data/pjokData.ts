import type { SubjectData } from '../types/exam';

export const pjokSubject: SubjectData = {
  id: 'pjok-7',
  code: 'PJOK-7',
  name: 'PJOK (Olahraga & Kesehatan)',
  shortName: 'PJOK',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Indonesia',
  accentColor: '#b45309',
  pixelBlockTheme: 'copper',
  description:
    'Modul resmi PJOK Kelas 7 TA 2026/2027 Kab. Sidoarjo sesuai Buku Edisi Revisi Kemendikdasmen (Muhajir & Ebta Heri S.): Permainan Bola Besar (Sepak Bola, Voli, Basket), Bola Kecil (Bulu Tangkis, Tenis Meja, Kasti), Atletik, dan Pencak Silat.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Permainan Invasi & Net: Bola Besar',
      subtitle: 'Gerak Spesifik Sepak Bola, Bola Voli, Bola Basket, dan Bola Tangan (Handball)',
      summary:
        'Permainan invasi dan net pada Kurikulum Merdeka Kelas 7 melatih gerak spesifik (menendang, mengoper, memantulkan, servis, menembak) pada sepak bola, bola voli, bola basket, dan bola tangan.',
      numberedPoints: [
        {
          heading: '1. Gerak Spesifik Permainan Sepak Bola (11 Pemain)',
          detail:
            'Empat Teknik Dasar Sepak Bola:\n1. Menendang (Passing/Shooting): kaki bagian dalam untuk operan pendek akurat; punggung kaki untuk tendangan keras ke gawang; kaki bagian luar untuk umpan melengkung.\n2. Menghentikan Bola (Controlling): menggunakan telapak kaki, kaki bagian dalam, paha, atau dada.\n3. Menggiring Bola (Dribbling): membawa bola dengan sentuhan kaki terkontrol melewati lawan.\n4. Menyundul (Heading): menggunakan dahi depan saat bola melambung.',
        },
        {
          heading: '2. Gerak Spesifik Permainan Bola Voli (6 Pemain)',
          detail:
            'Empat Teknik Dasar Bola Voli:\n1. Servis Bawah & Servis Atas: pukulan awal dari luar garis belakang untuk memulai permainan.\n2. Passing Bawah: kedua lengan lurus rapat sejajar di depan badan dengan lutut mengeper untuk menerima servis/bola rendah.\n3. Passing Atas: jari-jari tangan terbuka lentur di atas dahi untuk mengumpan (set-up).\n4. Smash: pukulan keras menukik tajam ke area lawan.',
        },
        {
          heading: '3. Gerak Spesifik Bola Basket (5 Pemain) & Bola Tangan (7 Pemain)',
          detail:
            'Tiga Operan Dasar Bola Basket:\n1. Chest Pass: operan lurus setinggi dada yang cepat dan akurat.\n2. Bounce Pass: operan pantul ke lantai untuk melewati penjagaan lawan yang tinggi.\n3. Overhead Pass: operan dari atas kepala untuk jarak jauh.\n4. Dribbling (pantul satu telapak tangan terbuka, larangan traveling) & Shooting/Lay-up.\n\nPermainan Invasi Bola Tangan (Handball):\n1. Dimainkan 7 pemain per regu dengan mengoper, menggiring, dan melempar bola masuk ke gawang lawan.\n2. Memakai teknik lempar tangkap cepat (passing dada/samping) dan tembakan melompat (jump shot) dari luar area kiper.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Gerak Spesifik & Peraturan Permainan Bola Besar (Bab 1)',
          caption: 'Jumlah pemain, teknik sepak bola, passing voli, variasi operan basket, serta permainan bola tangan.',
          illustrationType: 'bolabesar',
          headers: ['Cabang Olahraga Bola Besar', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Gerak Spesifik & Kaidah', 'Contoh Nyata / Kasus SAS'],
          rows: [
            [
              'Sepak Bola (11 Pemain)',
              'Pengertian:\nPermainan invasi beregu menendang bola ke gawang lawan secara sportif.',
              'Teknik Kunci:\n1. Kaki bagian dalam: operan pendek akurat.\n2. Punggung kaki: tendangan keras ke gawang.\n3. Dahi depan: menyundul bola (heading).',
              'Menyundul memakai dahi depan karena tulang kuat dan arah pandang jelas',
            ],
            [
              'Bola Voli (6 Pemain)',
              'Pengertian:\nPermainan net memantulkan bola melewati net agar jatuh di area lawan.',
              'Perbedaan Passing:\n1. Passing bawah: lengan lurus rapat, lutut mengeper.\n2. Passing atas: jari-jari terbuka lentur di atas dahi.',
              'Passing bawah untuk menerima servis keras; passing atas untuk mengumpan smash',
            ],
            [
              'Bola Basket (5 Pemain)',
              'Pengertian:\nPermainan invasi memasukkan bola ke ring lawan melalui dribble dan passing.',
              'Tiga Jenis Passing:\n1. Chest pass: setinggi dada.\n2. Bounce pass: memantul ke lantai.\n3. Overhead pass: dari atas kepala.',
              'Bounce pass paling ampuh melewati penjagaan lawan bertubuh tinggi',
            ],
            [
              'Bola Tangan & Aturan Dribble',
              'Pengertian:\nPermainan invasi melempar bola ke gawang (7 pemain) serta aturan membawa bola.',
              'Ciri-Ciri:\n1. Handball: menggiring, mengoper cepat, dan jump shot.\n2. Basket: dilarang bawa lari bola tanpa pantul (traveling).',
              'Memantulkan bola dengan satu telapak tangan terkontrol tanpa memukul',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Memilih Operan Tepat Saat Bermain Basket',
          exampleText:
            'Raka dijaga ketat oleh pemain bertahan bertubuh lebih tinggi yang mengangkat kedua tangannya ke atas.',
          sasApplication:
            'Operan paling efektif melewati penjagaan atas adalah Bounce Pass (operan pantul ke lantai di sela ruang kosong menuju rekan).',
        },
        {
          caseTitle: 'Sikap Lengan pada Passing Bawah Voli',
          exampleText:
            'Saat bola datang rendah dan cepat dari servis lawan, kedua lengan dirapatkan lurus ke depan dengan ibu jari sejajar serta lutut ditekuk.',
          sasApplication:
            'Perkenaan bola tepat di lengan bagian dalam di atas pergelangan tangan membuat pantulan stabil dan tidak liar.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: Kaki Dalam Akurat, Bounce Pass Pantul',
      goldenRuleText:
        'Aturan Utama:\n1. Sepak bola: kaki dalam = operan akurat; punggung kaki = tembakan keras; dahi = menyundul.\n2. Voli: lengan lurus + lutut mengeper = passing bawah.\n3. Basket: chest pass (dada), bounce pass (pantul), overhead pass (atas kepala).',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Permainan Net & Lapangan: Bola Kecil',
      subtitle: 'Gerak Spesifik Bulu Tangkis, Tenis Meja, dan Kasti/Rounders',
      summary:
        'Permainan net dan lapangan bola kecil melatih kelincahan reaksi mata dan tangan, variasi pegangan raket/bet (grip), jenis pukulan serangan & bertahan, serta kerja sama regu dalam permainan kasti.',
      numberedPoints: [
        {
          heading: '1. Gerak Spesifik Bulu Tangkis (Badminton)',
          detail:
            'Cara Memegang Raket (Grip):\n1. Forehand Grip: seperti berjabat tangan, ibu jari dan telunjuk membentuk huruf V.\n2. Backhand Grip: ibu jari menempel di sisi lebar gagang raket untuk pukulan punggung tangan.\n\nEmpat Pukulan Dasar:\n1. Servis Pendek & Servis Panjang (membuka reli).\n2. Lob: pukulan melambung tinggi jauh ke garis belakang lawan.\n3. Dropshot: pukulan halus menukik tipis jatuh tepat di depan net.\n4. Smash: pukulan keras menukik tajam ke area lawan.',
        },
        {
          heading: '2. Gerak Spesifik Tenis Meja (Pingpong)',
          detail:
            'Cara Memegang Bet:\n1. Shakehand Grip: seperti berjabat tangan (populer di Eropa, mudah untuk forehand & backhand).\n2. Penhold Grip: seperti memegang pena (dominan gaya Asia).\n\nTiga Pukulan Dasar:\n1. Push: dorongan datar untuk bertahan.\n2. Drive: pukulan serangan cepat bertenaga menghasilkan topspin.\n3. Chop: tebasan bertahan menghasilkan putaran bawah (backspin).',
        },
        {
          heading: '3. Gerak Spesifik Permainan Kasti (12 Pemain per Regu)',
          detail:
            'Tiga Teknik Dasar Kasti:\n1. Melempar Bola: lemparan melambung (jarak jauh), mendatar (membidik pelari lawan cepat), dan menyusur tanah.\n2. Menangkap Bola: kedua telapak tangan membuka membentuk corong lalu ditarik mengikuti arah bola untuk meredam benturan.\n3. Memukul Bola: memukul dengan tongkat kayu ke area kosong lalu berlari menuju tiang hinggap.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Gerak Spesifik & Pegangan Raket Bola Kecil (Bab 2)',
          caption: 'Pegangan grip bulu tangkis & tenis meja, perbedaan pukulan lob/dropshot, serta teknik melempar-menangkap kasti.',
          illustrationType: 'bolabesar',
          headers: ['Cabang Olahraga Bola Kecil', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Pegangan & Gerak Kunci', 'Contoh Nyata / Trik Ujian SAS'],
          rows: [
            [
              'Bulu Tangkis (Badminton)',
              'Pengertian:\nPermainan net memukul kok menggunakan raket senar.',
              'Grip & Pukulan:\n1. Forehand (berjabat tangan V) vs Backhand (jempol di sisi lebar).\n2. Lob (melambung ke belakang) vs Dropshot (menukik tipis dekat net).',
              'Lawan di garis belakang diserang memakai Dropshot tipis dekat net',
            ],
            [
              'Tenis Meja (Pingpong)',
              'Pengertian:\nPermainan net memukul bola seluloid ringan di atas meja.',
              'Pegangan & Pukulan:\n1. Shakehand grip (jabat tangan) vs Penhold grip (pegang pena).\n2. Pukulan Drive (serangan topspin), Push (dorong), Chop (tebasan).',
              'Shakehand grip memudahkan pemain beralih cepat dari forehand ke backhand',
            ],
            [
              'Permainan Kasti (12 Pemain)',
              'Pengertian:\nPermainan lapangan beregu memukul bola kayu dan berlari ke tiang hinggap.',
              'Peran Regu:\n1. Regu pemukul: memukul dan berlari aman ke tiang hinggap.\n2. Regu penjaga: menangkap bola dan mematikan pelari.',
              'Menangkap bola melambung dengan dua tangan membentuk corong',
            ],
            [
              'Lemparan Bola Kasti',
              'Pengertian:\nTiga teknik melempar bola kecil sesuai sasaran jarak dan tinggi.',
              'Jenis & Fungsi:\n1. Melambung: operan jarak jauh melengkung.\n2. Mendatar: lemparan cepat tepat ke badan pelari lawan.\n3. Menyusur tanah: bola menggelinding.',
              'Lemparan mendatar dipakai mematikan pelari yang sedang berlari antar-tiang',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Strategi Serangan Net pada Bulu Tangkis',
          exampleText:
            'Lawan berdiri jauh di garis belakang lapangan untuk mengantisipasi pukulan lob.',
          sasApplication:
            'Pemain melakukan pukulan Dropshot pelan yang jatuh menukik tipis di dekat net agar lawan sulit menjangkau.',
        },
        {
          caseTitle: 'Menangkap Bola Melambung dalam Kasti',
          exampleText:
            'Pemukul memukul bola tinggi ke arah lapangan tengah tempat penjaga bersiap.',
          sasApplication:
            'Penjaga membuka kedua telapak tangan membentuk corong menghadap datangnya bola dan menarik lengan mengikuti arah bola untuk meredam benturan.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Forehand Berjabat Tangan, Lob vs Dropshot',
      goldenRuleText:
        'Aturan Utama:\n1. Shakehand/Forehand = posisi berjabat tangan; Penhold = seperti memegang pena.\n2. Di bulu tangkis: Lob melambung jauh ke garis belakang, sedangkan Dropshot jatuh tipis tepat di depan net.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Atletik, Bela Diri Pencak Silat, Senam Lantai, & Kebugaran',
      subtitle: 'Jalan Cepat, Start Jongkok, Lompat Jauh, Tolak Peluru, Pencak Silat, Senam Lantai, & Gizi Seimbang',
      summary:
        'Materi mencakup nomor atletik (jalan cepat, sprint start jongkok, lompat jauh, tolak peluru dasar), bela diri Pencak Silat, senam lantai dasar (guling depan/belakang), serta kebugaran jasmani, pemanasan-pendinginan, dan pola gizi seimbang.',
      numberedPoints: [
        {
          heading: '1. Jalan Cepat vs Lari Jarak Pendek (Start Jongkok)',
          detail:
            'Perbedaan Utama:\n1. Jalan Cepat: salah satu kaki WAJIB selalu menapak tanah (tanpa fase melayang), jika melayang terkena pelanggaran/diskualifikasi.\n2. Lari Jarak Pendek (Sprint 100–400 m): terdapat fase melayang dan memakai Start Jongkok.\n\nTiga Aba-Aba Start Jongkok:\n1. "Bersedia!": berlutut di balok start, tangan membentuk V terbalik di belakang garis.\n2. "Siap!": lutut terangkat, pinggul dinaikkan sedikit lebih tinggi dari bahu.\n3. "Ya!" / Letusan: menolak kuat melesat ke depan.',
        },
        {
          heading: '2. Lompat Jauh & Tolak Peluru Dasar',
          detail:
            'Empat Tahap Lompat Jauh:\n1. Awalan: lari cepat terkontrol menuju papan tumpu.\n2. Tolakan: menolak kuat memakai SATU kaki terkuat tepat di papan.\n3. Melayang: gaya jongkok, menggantung, atau berjalan di udara.\n4. Mendarat: DUA kaki bersamaan, lutut mengeper, badan condong ke depan.\n\nTolak Peluru Dasar:\n1. Peluru diletakkan menempel di pangkal leher/bahu (bukan dilempar seperti bola).\n2. Didorong/ditolak kuat ke depan-atas sudut ~45° dengan lecutan pergelangan tangan.',
        },
        {
          heading: '3. Pencak Silat & Senam Lantai Dasar (Guling Depan & Belakang)',
          detail:
            'Gerak Spesifik Pencak Silat:\n1. Kuda-kuda (depan, belakang, tengah, samping) untuk kestabilan pijakan.\n2. Perbedaan Belaan: Tangkisan (menahan serangan dengan kontak badan) vs Elakan/Hindaran (memindahkan badan tanpa kontak serangan).\n\nSenam Lantai Dasar:\n1. Guling Depan (Forward Roll): tumpuan kedua telapak tangan di matras, dagu ditempelkan ke dada agar bagian tengkuk/pundak yang menyentuh matras terlebih dahulu (bukan ubun-ubun).\n2. Guling Belakang (Backward Roll): badan membulat mengguling ke belakang, kedua telapak tangan menolak di samping telinga.',
        },
        {
          heading: '4. Kebugaran Jasmani, Pemanasan-Pendinginan, & Gizi Seimbang',
          detail:
            'Komponen Kebugaran Jasmani:\n1. Kekuatan (push-up/sit-up), Daya Tahan Jantung-Paru (jogging), Kelincahan (shuttle run/zig-zag), Kelenturan (stretching).\n\nPrinsip Latihan & Pola Makan Sehat:\n1. Pemanasan (Warming Up) sebelum olahraga menaikkan suhu otot dan mencegah cedera; Pendinginan (Cooling Down) menormalkan detak jantung.\n2. Gizi Seimbang Remaja: konsumsi seimbang karbohidrat, protein, sayur-buah, cukup air putih, serta rutin beraktivitas fisik.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Atletik, Pencak Silat, Senam Lantai & Kebugaran (Bab 3)',
          caption: 'Jalan cepat vs sprint, lompat jauh & tolak peluru, pencak silat, guling depan/belakang, dan kebugaran.',
          illustrationType: 'atletik',
          headers: ['Nomor Atletik & Bela Diri', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Tahapan Gerak / Sikap', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            [
              'Jalan Cepat vs Sprint',
              'Pengertian:\nJalan cepat wajib kontak tanah terus; Lari sprint memakai Start Jongkok.',
              'Aturan & Aba-Aba:\n1. Jalan cepat: tidak boleh melayang.\n2. Start "Siap!": pinggul diangkat sedikit lebih tinggi dari bahu.',
              'Melompat saat jalan cepat mengakibatkan kartu peringatan/diskualifikasi',
            ],
            [
              'Lompat Jauh & Tolak Peluru',
              'Pengertian:\nNomor lompat bak pasir dan nomor lempar mendorong peluru logam.',
              'Tahapan Kunci:\n1. Lompat jauh: Awalan -> Tolak 1 kaki -> Melayang -> Mendarat 2 kaki condong depan.\n2. Tolak peluru: peluru menempel di pangkal leher lalu ditolak (bukan dilempar).',
              'Mendarat lompat jauh dengan lutut mengeper agar badan tidak jatuh ke belakang',
            ],
            [
              'Pencak Silat & Senam Lantai',
              'Pengertian:\nBela diri Nusantara (kuda-kuda & belaan) serta guling depan/belakang di matras.',
              'Perbedaan & Teknik:\n1. Silat: Tangkisan (kontak langsung) vs Elakan (hindar tanpa kontak).\n2. Guling Depan: dagu tempel dada, tumpuan di tengkuk/pundak.',
              'Menghindari tendangan dengan memiringkan badan tanpa sentuh = Elakan',
            ],
            [
              'Kebugaran & Gizi Seimbang',
              'Pengertian:\nDaya tahan tubuh, pencegahan cedera olahraga, dan asupan nutrisi remaja.',
              'Komponen & Tahapan:\n1. Kekuatan (push-up), Kelincahan (shuttle run), Daya tahan (jogging).\n2. Wajib Pemanasan (cegah cedera) -> Latihan Inti -> Pendinginan.',
              'Lari zig-zag mengitari cone melatih kelincahan dan koordinasi kaki',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Menghindari Diskualifikasi Jalan Cepat & Cedera Guling Depan',
          exampleText:
            'Pelari jalan cepat melompat hingga kedua kakinya melayang, sementara di senam lantai siswa menempelkan ubun-ubun alih-alih tengkuk saat guling depan.',
          sasApplication:
            'Melayang melanggar aturan kontak tanah jalan cepat; pada guling depan, dagu wajib ditempel ke dada agar tengkuk menjadi tumpuan aman.',
        },
        {
          caseTitle: 'Perbedaan Tangkisan dan Elakan di Pencak Silat',
          exampleText:
            'Pesilat A melangkah mundur atau memiringkan tubuh menghindari tendangan lawan tanpa menyentuh kaki lawan.',
          sasApplication:
            'Memindahkan posisi tubuh tanpa kontak langsung dengan serangan lawan disebut elakan/hindaran, sedangkan tangkisan menahan langsung serangan lawan.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Kontak Jalan Cepat, Pinggul Start, & Tengkuk Guling Depan',
      goldenRuleText:
        'Aturan Utama:\n1. Jalan cepat = selalu ada kaki sentuh tanah; Sprint "Siap!" = pinggul sedikit lebih tinggi dari bahu.\n2. Lompat jauh = tolak 1 kaki, mendarat 2 kaki condong depan; Tolak peluru = didorong dari pangkal leher.\n3. Guling depan = dagu tempel dada (tengkuk ke matras); Elakan = tanpa kontak badan.',
    },
  ],
  questions: [
    {
      id: 'pjok-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bola Besar',
      prompt:
        'Bagian kaki yang paling tepat digunakan seorang pemain sepak bola saat ingin mengirim umpan pendek mendatar yang terukur akurat kepada rekan setim di dekatnya adalah ....',
      options: [
        'tumit bagian belakang',
        'kaki bagian dalam',
        'ujung jari kaki depan',
        'bagian tulang kering',
      ],
      correctIndex: 1,
      explanation:
        'Permukaan kaki bagian dalam memiliki bidang sentuh lebar dan datar sehingga menghasilkan arah umpan pendek yang sangat akurat.',
    },
    {
      id: 'pjok-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bola Besar',
      prompt:
        'Ketika bola lambung datang setinggi kepala dari umpan tendangan sudut, teknik menyundul bola (heading) dalam sepak bola dilakukan menggunakan bagian ....',
      options: [
        'ubun-ubun kepala',
        'belakang tengkuk leher',
        'dahi bagian depan',
        'pelipis bagian samping',
      ],
      correctIndex: 2,
      explanation:
        'Menyundul bola dilakukan memakai dahi karena tulangnya kuat, aman dari cedera, serta memudahkan pengarah pandangan ke sasaran.',
    },
    {
      id: 'pjok-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bola Besar',
      prompt:
        'Jumlah pemain inti dalam satu regu permainan bola voli yang berada di dalam lapangan saat pertandingan resmi berlangsung berjumlah ....',
      options: ['6 orang', '5 orang', '9 orang', '11 orang'],
      correctIndex: 0,
      explanation:
        'Satu regu bola voli dimainkan oleh 6 pemain di lapangan (3 posisi baris depan dekat net dan 3 posisi baris belakang).',
    },
    {
      id: 'pjok-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bola Besar',
      prompt:
        'Teknik dasar dalam permainan bola voli yang digunakan sebagai pembuka permainan dengan memukul bola melintasi net menuju area lawan disebut ....',
      options: ['teknik passing', 'teknik smash', 'teknik blocking', 'teknik servis'],
      correctIndex: 3,
      explanation:
        'Servis (bawah atau atas) merupakan pukulan awal dari luar garis belakang untuk memulai suatu reli permainan bola voli.',
    },
    {
      id: 'pjok-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bola Besar',
      prompt:
        'Perhatikan tabel jenis operan permainan bola basket berikut! Nama jenis operan yang tepat untuk mengisi kolom kosong bertanda [X] adalah ....',
      questionTable: {
        title: 'Klasifikasi Teknik Operan Dasar Bola Basket',
        subtitle: 'Materi Gerak Spesifik Bola Besar PJOK Kelas VII',
        illustrationVariant: 'copper',
        headers: ['Nama Operan', 'Arah Lontaran Bola', 'Situasi Penggunaan Ideal'],
        rows: [
          ['Chest Pass', 'Lurus mendatar dari depan dada', 'Umpan cepat saat ruang depan terbuka bebas'],
          ['[ ... X ... ]', 'Dipantulkan ke lantai 2/3 jarak penerima', 'Melewati pemain bertahan jangkung yang merentangkan tangan'],
          ['Overhead Pass', 'Dilontarkan dari atas kepala', 'Umpan jarak jauh melampaui kerumunan pemain'],
        ],
      },
      options: ['Pivot Turn', 'Lay-up Shoot', 'Bounce Pass', 'Jump Ball'],
      correctIndex: 2,
      explanation:
        'Bounce pass adalah operan pantul ke lantai yang bertujuan menghindari jangkauan tangan pemain bertahan yang tinggi.',
    },
    {
      id: 'pjok-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bola Besar',
      prompt:
        'Bacalah pengamatan pertandingan bola voli berikut!\nDalam turnamen antar-kelas SMP Sidoarjo, tim VII-A menerima servis keras yang meluncur rendah ke arah garis belakang. Pemain pengambil bola segera menekuk kedua lutut, merapatkan kedua lengan lurus ke depan badan, lalu mengayunkannya ke atas hingga bola memantul teratur menuju pengumpan (tosser).\nGerakan yang diperagakan pemain penerima servis pada cerita tersebut adalah ....',
      options: [
        'passing atas dua tangan',
        'passing bawah dua lengan',
        'servis lompat bertenaga',
        'smash keras di atas net',
      ],
      correctIndex: 1,
      explanation:
        'Merapatkan kedua lengan lurus di depan badan dengan lutut menekuk untuk menerima bola servis rendah adalah ciri khas teknik passing bawah bola voli.',
    },
    {
      id: 'pjok-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bola Besar',
      prompt:
        'Pada saat melakukan gerakan menggiring bola (dribbling) dalam permainan bola basket, bagian tangan yang menyentuh bola agar pantulannya terkendali adalah ....',
      options: [
        'siku lengan bagian dalam',
        'kepalan tinju tertutup rapat',
        'punggung telapak tangan luar',
        'telapak dan jari lentur',
      ],
      correctIndex: 3,
      explanation:
        'Dribbling bola basket dilakukan dengan mendorong bola memakai jari-jari dan telapak tangan secara lentur, tidak dipukul atau ditepuk keras.',
    },
    {
      id: 'pjok-8',
      number: 8,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bola Besar',
      prompt:
        'Gerakan memutar badan ke segala arah dalam permainan bola basket dengan bertumpu pada satu kaki sebagai poros sementara kaki lainnya melangkah disebut ....',
      options: ['gerak pivot', 'gerak passing', 'gerak dribbling', 'gerak rebound'],
      correctIndex: 0,
      explanation:
        'Pivot adalah gerakan memutar tubuh dengan satu kaki tetap menjadi poros di lantai guna melindungi bola dari rebutan lawan tanpa melakukan pelanggaran traveling.',
    },
    {
      id: 'pjok-9',
      number: 9,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bola Besar',
      prompt:
        'Dalam permainan bola voli, teknik pukulan cepat dengan kedua ujung jari terbuka membentuk mangkuk di atas dahi untuk memberi umpan matang kepada pemukul smash adalah ....',
      options: ['passing bawah', 'passing atas', 'servis bawah', 'bendungan net'],
      correctIndex: 1,
      explanation:
        'Passing atas menggunakan jari-jari lentur di atas dahi dan berfungsi utama sebagai umpan akurat (set-up) sebelum smash.',
    },
    {
      id: 'pjok-10',
      number: 10,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bola Besar',
      prompt:
        'Upaya dua pemain bertahan di depan net yang melompat bersamaan sambil mengangkat kedua lengan lurus ke atas untuk menahan serangan smash lawan disebut ....',
      options: ['servis atas melambung', 'shooting jarak jauh', 'dribbling cepat maju', 'blocking (bendungan)'],
      correctIndex: 3,
      explanation:
        'Blocking (bendungan) dilakukan pemain garis depan dekat net untuk membendung laju bola hasil smash lawan.',
    },
    {
      id: 'pjok-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bola Kecil',
      prompt:
        'Cara memegang raket bulu tangkis yang posisinya menyerupai sikap tangan berjabat tangan dengan huruf V antara ibu jari dan jari telunjuk disebut pegangan ....',
      options: ['backhand grip', 'penhold grip', 'forehand grip', 'american grip'],
      correctIndex: 2,
      explanation:
        'Forehand grip (English grip) dipegang seperti posisi berjabat tangan, membentuk celah huruf V antara pangkal ibu jari dan telunjuk.',
    },
    {
      id: 'pjok-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bola Kecil',
      prompt:
        'Pukulan dalam permainan bulu tangkis yang dilakukan dengan melambungkan kok setinggi-tingginya agar jatuh jauh di dekat garis belakang lapangan lawan disebut ....',
      options: ['pukulan lob', 'pukulan dropshot', 'pukulan smash', 'pukulan drive'],
      correctIndex: 0,
      explanation:
        'Pukulan lob bertujuan menerbangkan kok melambung tinggi ke daerah belakang lapangan lawan untuk mengatur tempo atau mengembalikan serangan.',
    },
    {
      id: 'pjok-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bola Kecil',
      prompt:
        'Dalam olahraga tenis meja, teknik memegang bet yang bentuk pegangannya mirip seperti seseorang sedang memegang pena atau sumpit disebut ....',
      options: [
        'shakehand grip',
        'western grip',
        'backhand grip',
        'penhold grip',
      ],
      correctIndex: 3,
      explanation:
        'Penhold grip menempatkan ibu jari dan jari telunjuk melingkari leher gagang bet layaknya memegang alat tulis pena.',
    },
    {
      id: 'pjok-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bola Kecil',
      prompt:
        'Perhatikan tabel jenis pukulan bulu tangkis berikut! Jenis pukulan apakah yang tepat mengisi kolom kosong bertanda [Y]?',
      questionTable: {
        title: 'Klasifikasi Pukulan Serangan dan Bertahan Bulu Tangkis',
        subtitle: 'Modul Gerak Spesifik Bola Kecil Kelas VII',
        illustrationVariant: 'emerald',
        headers: ['Jenis Pukulan', 'Lintasan Kok di Udara', 'Tujuan Taktis'],
        rows: [
          ['Pukulan Smash', 'Menukik keras dan sangat cepat', 'Mematikan lawan secara langsung'],
          ['[ ... Y ... ]', 'Melayang pelan lalu jatuh tipis di depan net', 'Memaksa lawan berlari maju ke depan'],
          ['Pukulan Drive', 'Mendatar cepat sejajar di atas net', 'Menjaga tempo permainan cepat'],
        ],
      },
      options: ['Pukulan Lob Tinggi', 'Pukulan Dropshot Tipis', 'Servis Panjang Belakang', 'Pukulan Backhand Jauh'],
      correctIndex: 1,
      explanation:
        'Pukulan dropshot mengarahkan kok secara pelan dan menukik tajam tepat di seberang net area depan lawan.',
    },
    {
      id: 'pjok-15',
      number: 15,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bola Kecil',
      prompt:
        'Bacalah cerita latihan kasti berikut!\nPada jam pelajaran PJOK, regu pemukul bergantian menghadapi pelempar bola. Ketika giliran Gilang memukul, ia mengayunkan kayu pemukul mendatar ke area sisi lapangan yang sepi penjaga, lalu langsung berlari cepat melewati tiang hinggap pertama hingga kembali ke ruang bebas dengan selamat.\nSikap sportivitas dan kerjasama utama yang dilatih lewat permainan kasti di sekolah tersebut adalah ....',
      options: [
        'menghargai peran teman dan mematuhi aturan wasit',
        'memukul bola ke arah badan teman dengan keras',
        'menyalahkan rekan satu tim saat bola tertangkap',
        'menolak bergantian posisi antara regu pemukul',
      ],
      correctIndex: 0,
      explanation:
        'Permainan beregu kasti menanamkan sikap sportif, kerja sama tim antara pelari dan pemukul, serta kepatuhan terhadap keputusan wasit.',
    },
    {
      id: 'pjok-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bola Kecil',
      prompt:
        'Jika dalam permainan kasti seorang rekan berdiri cukup jauh di seberang lapangan dan kita harus mengoper bola melewati atas kepala pemain lawan, maka jenis lemparan yang tepat dipakai adalah ....',
      options: [
        'lemparan bola memantul dinding',
        'lemparan bola menyusur tanah',
        'lemparan bola melambung',
        'lemparan bola ke belakang badan',
      ],
      correctIndex: 2,
      explanation:
        'Lemparan melambung menghasilkan lintasan parabolik tinggi yang ideal untuk mengoper bola ke jarak jauh melewati jangkauan lawan.',
    },
    {
      id: 'pjok-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bola Kecil',
      prompt:
        'Saat hendak melakukan servis pendek (short service) pada pertandingan bulu tangkis ganda, tinggi kepala raket ketika memukul kok tidak boleh melampaui ....',
      options: [
        'batas lutut bagian bawah pemain',
        'batas pinggang / aturan resmi servis',
        'ketinggian net bagian atas tengah',
        'tinggi bahu sebelah kiri pemain',
      ],
      correctIndex: 1,
      explanation:
        'Sesuai peraturan servis bulu tangkis, perkenaan kok dengan kepala raket dilakukan dari bawah ke atas di bawah ketinggian batas pinggang/1,15 meter.',
    },
    {
      id: 'pjok-18',
      number: 18,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bola Kecil',
      prompt:
        'Dalam permainan tenis meja, gaya memegang bet yang paling fleksibel memudahkan pemain melakukan pukulan forehand maupun backhand tanpa memutar posisi tangan adalah ....',
      options: [
        'teknik reverse grip',
        'teknik penhold grip',
        'teknik claw grip',
        'teknik shakehand grip',
      ],
      correctIndex: 3,
      explanation:
        'Shakehand grip menggunakan kedua sisi permukaan karet bet secara alami sehingga mudah melakukan pukulan forehand dan backhand bergantian.',
    },
    {
      id: 'pjok-19',
      number: 19,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bola Kecil',
      prompt:
        'Tujuan utama melakukan latihan pendinginan (cooling down) setelah bermain bulu tangkis atau kasti selesai dilaksanakan adalah untuk ....',
      options: [
        'menurunkan detak jantung secara bertahap',
        'meningkatkan kelelahan otot kaki tiba-tiba',
        'membuat suhu tubuh naik semakin tinggi',
        'menggantikan fungsi pemanasan di awal',
      ],
      correctIndex: 0,
      explanation:
        'Pendinginan membantu mengembalikan frekuensi detak jantung dan suhu tubuh ke kondisi normal secara bertahap serta mengurangi kekakuan otot.',
    },
    {
      id: 'pjok-20',
      number: 20,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Atletik & Bela Diri',
      prompt:
        'Perbedaan paling prinsip antara teknik jalan cepat dengan cabang lari terletak pada aturan gerakan kakinya, yaitu pada jalan cepat ....',
      options: [
        'lutut selalu tertekuk sepanjang langkah',
        'kedua kaki harus melompat bersamaan',
        'selalu ada satu kaki menyentuh tanah',
        'peserta berjalan mundur di garis akhir',
      ],
      correctIndex: 2,
      explanation:
        'Dalam jalan cepat (race walking), sekurang-kurangnya satu kaki wajib selalu kontak dengan lintasan sehingga tidak pernah ada fase melayang seperti lari.',
    },
    {
      id: 'pjok-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Atletik & Bela Diri',
      prompt:
        'Jenis start resmi yang wajib digunakan oleh seluruh pelari dalam perlombaan lari jarak pendek (sprint 100 meter) adalah ....',
      options: ['start berdiri', 'start melayang', 'start berbalik', 'start jongkok'],
      correctIndex: 3,
      explanation:
        'Pelari jarak pendek (100 m, 200 m, 400 m) wajib menggunakan start jongkok (crouch start) untuk menghasilkan tolakan awal yang eksplosif.',
    },
    {
      id: 'pjok-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Atletik & Bela Diri',
      prompt:
        'Pada aba-aba "Siap!" dalam start jongkok lari jarak pendek, posisi pinggul pelari yang benar sebelum mendengar aba-aba "Ya!" adalah ....',
      options: [
        'diturunkan menempel rapat di atas lintasan',
        'diangkat sedikit lebih tinggi dari bahu',
        'didorong mundur menjauhi garis start',
        'dimiringkan ke sisi kiri lintasan lari',
      ],
      correctIndex: 1,
      explanation:
        'Pada aba-aba "Siap!", lutut kaki belakang diangkat dari tanah dan pinggul diangkat sedikit lebih tinggi daripada bahu agar siap melesat ke depan.',
    },
    {
      id: 'pjok-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Atletik & Bela Diri',
      prompt:
        'Dalam nomor atletik lompat jauh, kaki yang digunakan untuk melakukan tolakan kuat di atas papan tumpuan tepat sebelum melayang ke udara adalah ....',
      options: [
        'bagian lutut kaki kiri saja',
        'kedua kaki secara bersamaan',
        'satu kaki yang paling kuat',
        'ujung tumit kaki kanan pelan',
      ],
      correctIndex: 2,
      explanation:
        'Berbeda dengan mendarat yang memakai dua kaki bersamaan, tolakan di papan tumpu lompat jauh dilakukan menggunakan satu kaki terkuat.',
    },
    {
      id: 'pjok-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Atletik & Bela Diri',
      prompt:
        'Agar hasil lompatan jauh terukur maksimal dan tubuh pelompat tidak jatuh terduduk ke belakang ketika menyentuh bak pasir, sikap badan yang benar saat mendarat adalah ....',
      options: [
        'lutut mengeper dan badan condong depan',
        'kaki lurus kaku dan badan tegak belakang',
        'tangan diayun ke belakang menyentuh pasir',
        'kepala menengadah ke langit sambil berdiri',
      ],
      correctIndex: 0,
      explanation:
        'Menekuk kedua lutut (mengeper) disertai dorongan tubuh condong ke depan membuat titik jatuh bagian tubuh terbelakang berada paling depan sehingga hasil lompatan jauh.',
    },
    {
      id: 'pjok-25',
      number: 25,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Atletik & Bela Diri',
      prompt:
        'Perhatikan tabel hasil pengukuran tes kebugaran jasmani siswa kelas VII-D berikut! Berdasarkan tabel tersebut, nama siswa yang perlu memprioritaskan latihan daya tahan jantung-paru (seperti jogging teratur) adalah ....',
      questionTable: {
        title: 'Catatan Uji Kebugaran Jasmani SMP Kelas VII',
        subtitle: 'Penilaian Kekuatan, Kelincahan, dan Daya Tahan',
        illustrationVariant: 'lapis',
        headers: ['Nama Siswa', 'Push-Up 30 Detik', 'Shuttle Run (Kelincahan)', 'Lari Daya Tahan 800 m'],
        rows: [
          ['Bagas', '24 kali (Baik)', '16 detik (Baik)', '3 menit 40 detik (Baik)'],
          ['Tio', '21 kali (Baik)', '17 detik (Baik)', '6 menit 15 detik (Kurang)'],
          ['Fajar', '23 kali (Baik)', '15 detik (Baik)', '3 menit 50 detik (Baik)'],
        ],
      },
      options: [
        'Fajar karena shuttle run paling cepat',
        'Bagas karena push-up sudah sangat banyak',
        'Tio karena waktu tempuh 800 m lambat',
        'Bagas karena lari 800 m tercepat',
      ],
      correctIndex: 2,
      explanation:
        'Dari tabel, kekuatan (push-up) dan kelincahan Tio sudah baik, tetapi daya tahan lari 800 meternya tercatat lambat (6 menit 15 detik / Kurang) sehingga perlu latihan aerobik/jogging.',
    },
    {
      id: 'pjok-26',
      number: 26,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Atletik & Bela Diri',
      prompt:
        'Dalam seni bela diri Pencak Silat, sikap dasar memposisikan kedua kaki menapak kuat di tanah dengan lutut ditekuk guna menjaga keseimbangan tubuh saat menyerang maupun bertahan disebut ....',
      options: ['pukulan lurus', 'sikap hormat', 'gerakan sapuan', 'sikap kuda-kuda'],
      correctIndex: 3,
      explanation:
        'Kuda-kuda merupakan posisi dasar kaki untuk memperkukuh pijakan serta menjaga keseimbangan dalam seluruh teknik Pencak Silat.',
    },
    {
      id: 'pjok-27',
      number: 27,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Atletik & Bela Diri',
      prompt:
        'Usaha pembelaan diri dalam Pencak Silat dengan cara memindahkan sasaran tubuh ke samping atau belakang menghindari serangan lawan tanpa menyentuh tubuh lawan disebut ....',
      options: ['tangkisan', 'elakan', 'kuncian', 'bantingan'],
      correctIndex: 1,
      explanation:
        'Elakan (hindaran) menghindari serangan dengan menggeser posisi tubuh tanpa kontak fisik, berbeda dengan tangkisan yang membenturkan lengan/kaki terhadap serangan.',
    },
    {
      id: 'pjok-28',
      number: 28,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Atletik & Bela Diri',
      prompt:
        'Bacalah cerita latihan bela diri berikut!\nSelama berlatih Pencak Silat di halaman sekolah, pelatih selalu mengingatkan seluruh peserta bahwa jurus tendangan dan tangkisan hanya boleh digunakan untuk berolahraga, menjaga kesehatan, serta membela diri jika terpaksa dalam bahaya.\nNilai luhur utama yang ditanamkan dalam ajaran Pencak Silat sesuai bacaan tersebut adalah ....',
      options: [
        'pengendalian diri dan tidak bersikap sombong',
        'kebiasaan menantang teman di luar sekolah',
        'penggunaan kekuatan fisik untuk memaksa orang',
        'keengganan membantu teman yang sedang jatuh',
      ],
      correctIndex: 0,
      explanation:
        'Pencak silat bukan sekadar olah fisik, melainkan pendidikan akhlak yang menekankan pengendalian diri, kerendahan hati, dan menjauhi kekerasan.',
    },
    {
      id: 'pjok-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Atletik & Bela Diri',
      prompt:
        'Bentuk latihan jasmani yang paling efektif untuk mengukur serta melatih kelincahan tubuh (agility) dalam mengubah arah gerak secara cepat tanpa kehilangan keseimbangan adalah ....',
      options: [
        'duduk tenang menarik napas dalam',
        'sikap lilin statis di matras',
        'lari bolak-balik cepat (shuttle run)',
        'berdiri satu kaki memejamkan mata',
      ],
      correctIndex: 2,
      explanation:
        'Shuttle run (lari bolak-balik memindahkan objek) atau lari zig-zag melatih kemampuan tubuh mengubah arah gerak secara cepat dan lincah.',
    },
    {
      id: 'pjok-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Atletik & Bela Diri',
      prompt:
        'Bagian tubuh seorang pelari jarak pendek yang menjadi penentu sah ketika melewati garis finis untuk dinyatakan mencapai garis akhir perlombaan adalah ....',
      options: [
        'tumit kaki bagian paling belakang',
        'ujung jari tangan yang menjulur',
        'ujung topi yang dipakai pelari',
        'bagian dada/togok tubuhnya',
      ],
      correctIndex: 3,
      explanation:
        'Menurut peraturan atletik resmi, seorang pelari dinyatakan menyentuh garis finis saat bagian togok/dadanya (bukan kepala, leher, lengan, atau kaki) melampaui bidang vertikal garis finis.',
    },
  ],
  quickReviewPoints: [
    'Sepak bola: kaki dalam (operan akurat), punggung kaki (tendangan keras), dahi (menyundul).',
    'Bola voli (6 pemain): servis memulai game, passing bawah (lengan lurus + lutut mengeper), passing atas (jari di atas dahi), smash, blocking.',
    'Bola basket (5 pemain): chest pass (dada), bounce pass (pantul lantai lewati lawan tinggi), overhead pass (atas kepala), pivot (1 kaki poros).',
    'Bulu tangkis & Tenis Meja: forehand/shakehand grip (jabat tangan), penhold (seperti pena); lob (lambung belakang) vs dropshot (tipis depan net).',
    'Atletik: jalan cepat wajib selalu ada kaki menapak tanah; lari 100 m memakai start jongkok ("Siap!" = pinggul lebih tinggi dari bahu); lompat jauh tolakan 1 kaki, mendarat 2 kaki condong depan.',
    'Pencak silat: kuda-kuda menjaga keseimbangan; tangkisan (kontak menahan) vs elakan (menghindar tanpa kontak).',
  ],
  coreRules: [
    {
      title: 'Tiga Aba-Aba Start Jongkok',
      rule: '"Bersedia" (lutut menempel tanah, jari V terbalik) → "Siap" (pinggul lebih tinggi dari bahu) → "Ya!" (menolak kuat ke depan).',
    },
    {
      title: 'Perbedaan Mutlak Jalan Cepat vs Lari',
      rule: 'Jalan cepat selalu memiliki kontak salah satu kaki di lintasan (tidak ada fase melayang). Lari memiliki saat melayang di udara.',
    },
    {
      title: 'Urutan 4 Fase Lompat Jauh',
      rule: 'Awalan (lari cepat) → Tolakan (1 kaki terkuat di papan) → Melayang di udara → Mendarat (2 kaki rapat, lutut mengeper, badan condong depan).',
    },
  ],
  sasTips: [
    {
      title: 'Bedakan Fungsi Jenis Operan Bola Basket',
      tip: 'Ruang kosong terbuka = Chest Pass; Lawan jangkung menutup atas = Bounce Pass; Operan jauh melintas kerumunan = Overhead Pass.',
    },
    {
      title: 'Ingat Aturan Garis Finis Lari & Sikap Mendarat Lompat Jauh',
      tip: 'Garis finis ditentukan bagian dada/togok (bukan tangan/kaki). Mendarat lompat jauh harus condong ke depan agar jarak tidak berkurang.',
    },
    {
      title: 'Pahami Beda Tangkisan dan Elakan di Pencak Silat',
      tip: 'Tangkisan ada kontak fisik menahan serangan; elakan memindahkan sasaran tubuh agar serangan tidak mengenai badan.',
    },
  ],
  officialSources: [
    {
      title: 'Pendidikan Jasmani, Olahraga, dan Kesehatan SMP/MTs Kelas VII Edisi Revisi (Muhajir & Ebta Heri Susanto)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Panduan Resmi Edisi Revisi Terbaru TA 2026/2027 arahan Dindikbud Kab. Sidoarjo (Permainan Invasi, Net, Lapangan, Atletik, Pencak Silat, & Kebugaran).',
    },
    {
      title: 'Rangkuman PJOK Kelas 7: Bola Besar, Bola Kecil, Atletik, & Pencak Silat',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping teknik passing sepak bola-voli-basket, grip bulu tangkis/tenis meja, start jongkok, lompat jauh, serta bela diri.',
    },
    {
      title: 'Materi Lengkap Olahraga & Kebugaran Jasmani SMP',
      publisher: 'Zenius Education Blog (zenius.net)',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel penjelasan perbedaan jalan cepat vs lari, tangkisan vs elakan pencak silat, serta komponen tes kebugaran jasmani.',
    },
    {
      title: 'Portal Asesmen Literasi PJOK & Kebugaran Pusmendik',
      publisher: 'Pusat Asesmen Pendidikan (Pusmendik) Kemendikdasmen',
      url: 'https://pusmendik.kemdikdasmen.go.id/',
      description: 'Referensi soal literasi jasmani, tabel tes kebugaran, dan teknik permainan olahraga SMP.',
    },
  ],
};
