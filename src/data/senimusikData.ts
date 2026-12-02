import type { SubjectData } from '../types/exam';

export const senimusikSubject: SubjectData = {
  id: 'senimusik-7',
  code: 'MUS-7',
  name: 'Seni Musik',
  shortName: 'Seni Musik',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Indonesia',
  accentColor: '#1f6f78',
  pixelBlockTheme: 'prismarine',
  description:
    'Modul resmi Seni Musik Kelas 7 TA 2026/2027 Kab. Sidoarjo sesuai Buku Edisi Revisi Kemendikdasmen (Caecillia Hardiarini & Andre Marino Jobs): Bab 1 Bernyanyi Solo, Bab 2 Bermain Alat Musik Sederhana, dan Bab 3 Bernyanyi Bersama.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Bernyanyi Solo (Teknik Vokal & Pernapasan)',
      subtitle: 'Sikap Tubuh, 3 Pernapasan, Artikulasi, Phrasering, Intonasi, Suara Kepala, & Ambitus Vokal',
      summary:
        'Bernyanyi solo memadukan sikap tubuh rileks, teknik pernapasan diafragma, ketepatan nada (intonasi), pengucapan (artikulasi), pemenggalan kalimat (phrasering), resonansi suara kepala/dada, vibrato, dan penghayatan ekspresi.',
      numberedPoints: [
        {
          heading: '1. Sikap Tubuh & Tiga Jenis Pernapasan dalam Teknik Vokal',
          detail:
            'Sikap Tubuh Bernyanyi:\n1. Berdiri tegak rileks, kedua kaki dibuka selebar bahu, pandangan ke depan, bahu tidak kaku.\n\nTiga Jenis Pernapasan:\n1. Pernapasan Bahu: mengangkat bahu, kapasitas udara sangat pendek -> cepat lelah.\n2. Pernapasan Dada: mengisi rongga dada atas -> napas kurang stabil untuk nada panjang.\n3. Pernapasan Diafragma: otot sekat perut mengembang saat menarik napas -> PALING IDEAL karena kapasitas udara besar dan suara mantap.',
        },
        {
          heading: '2. Intonasi, Artikulasi, Phrasering, Resonansi (Suara Kepala), & Vibrato',
          detail:
            'Lima Unsur Teknik Vokal:\n1. Intonasi: ketepatan tinggi rendahnya bunyi nada agar tidak sumbang/fals.\n2. Artikulasi: kejelasan pengucapan huruf vokal (a-i-u-e-o) dan konsonan dengan bentuk mulut tepat.\n3. Phrasering: pemenggalan kalimat lagu secara tepat agar keutuhan makna lirik terjaga.\n4. Resonansi (Dada, Mulut, & Suara Kepala/Head Voice): pemantulan bunyi di rongga kepala menghasilkan nada tinggi yang ringan dan merdu.\n5. Vibrato & Improvisasi Ringan: getaran halus teratur pada akhir nada panjang dan variasi hiasan melodi wajar.',
        },
        {
          heading: '3. Wilayah Suara Manusia (Ambitus) & Penampilan Solo',
          detail:
            'Klasifikasi Ambitus Suara Dewasa:\n1. Wanita: Sopran (tinggi), Mezzo-sopran (sedang), dan Alto (rendah).\n2. Pria: Tenor (tinggi), Bariton (sedang), dan Bas (rendah).\n3. Anak-Anak SMP Awal: suara tinggi anak dan suara rendah anak sebelum masa perubahan suara (mutasi).\n4. Penampilan Solo: memadukan teknik vokal dengan ekspresi wajah dan gestur alami sesuai karakter lagu.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Teknik Vokal Solo, Pernapasan, Resonansi, & Ambitus (Bab 1)',
          caption: 'Tiga teknik pernapasan, intonasi, artikulasi, phrasering, suara kepala/vibrato, dan pembagian ambitus.',
          illustrationType: 'musik',
          headers: ['Konsep Vokal Solo', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik / Kaidah', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            [
              'Pernapasan Diafragma',
              'Pengertian:\nPernapasan terbaik penyanyi memakai sekat rongga perut/diafragma.',
              'Ciri-Ciri:\n1. Perut mengembang saat tarik napas, bahu tetap rileks turun.\n2. Menampung udara paling banyak dan stabil.',
              'Latihan desis "sss..." selama 12 ketukan menjaga nada panjang tidak goyah',
            ],
            [
              'Intonasi & Artikulasi',
              'Pengertian:\nKetepatan tinggi nada (intonasi) dan kejelasan pelafalan kata (artikulasi).',
              'Perbedaan:\n1. Intonasi mencegah suara fals.\n2. Artikulasi melatih bentuk mulut vokal a-i-u-e-o dan konsonan.',
              'Solmisasi do-re-mi (intonasi) vs buka mulut bulat melafalkan lirik (artikulasi)',
            ],
            [
              'Phrasering, Resonansi & Vibrato',
              'Pengertian:\nPemenggalan kalimat (phrasering), gema rongga kepala, dan getaran nada (vibrato).',
              'Aturan:\n1. Napas diambil di jeda kalimat (tidak potong kata).\n2. Suara kepala (head voice) membantu nada tinggi tetap nyaring ringan.',
              'Mengambil napas setelah "Indonesia tanah airku", bukan di tengah kata',
            ],
            [
              'Ambitus Suara Manusia',
              'Pengertian:\nJangkauan wilayah nada terendah hingga tertinggi penyanyi.',
              'Pembagian:\n1. Wanita: Sopran (tinggi), Mezzo-sopran (sedang), Alto (rendah).\n2. Pria: Tenor (tinggi), Bariton (sedang), Bas (rendah).',
              'Memilih nada dasar lagu yang pas dengan jangkauan suara penyanyi solo',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Koreksi Phrasering Lagu Nasional',
          exampleText:
            'Pada lagu "Indonesia Raya", penyanyi mengambil napas setelah kata "Indonesia tanah airku" bukan memotong di tengah kata "tumpah darahku".',
          sasApplication:
            'Pemenggalan napas yang menjaga keutuhan makna kalimat lirik disebut phrasering.',
        },
        {
          caseTitle: 'Latihan Pernapasan Diafragma',
          exampleText:
            'Siswa SMP di Sidoarjo meletakkan telapak tangan di perut lalu menarik napas selama 4 ketukan sambil mendesis "sss..." selama 12 ketukan.',
          sasApplication:
            'Latihan ini melatih kontrol hembusan udara dari diafragma agar nada panjang tidak bergetar goyah.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: Diafragma, Intonasi, Artikulasi, & Phrasering',
      goldenRuleText:
        'Aturan Utama:\n1. Pernapasan terbaik bernyanyi = Diafragma (bukan bahu).\n2. Intonasi = tepat nada; Artikulasi = jelas kata; Phrasering = penggal kalimat lagu yang benar; Head voice = suara kepala untuk nada tinggi.',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Bermain Alat Musik Sederhana',
      subtitle: 'Fungsi Alat Musik, Sumber Bunyi, Notasi Angka & Notasi Balok Dasar, serta Birama 2/4–4/4',
      summary:
        'Permainan alat musik sederhana melatih kepekaan ritme, melodi, dan harmoni dengan mengenal fungsi instrumen, klasifikasi sumber bunyi Hornbostel-Sachs, pembacaan notasi angka, nilai ketukan notasi balok, serta tanda birama.',
      numberedPoints: [
        {
          heading: '1. Pengelompokan Alat Musik Berdasarkan Fungsi Musikalnya',
          detail:
            'Tiga Fungsi Alat Musik:\n1. Alat Musik Ritmis (tak bernada tetap, mengatur tempo/ketukan): kendang, tamborin, triangel, marakas, tifa.\n2. Alat Musik Melodis (membawakan rangkaian melodi utama do-re-mi): pianika, rekorder, suling, saron gamelan, biola.\n3. Alat Musik Harmonis (memainkan paduan nada/akor pengiring): gitar, piano/keyboard, ukulele, sasando, angklung.',
        },
        {
          heading: '2. Pengelompokan Sumber Bunyi (Hornbostel-Sachs)',
          detail:
            'Lima Sumber Bunyi Instrumen:\n1. Idiofon: badan alat bergetar sendiri (angklung, saron, triangel, gong).\n2. Membranofon: selaput kulit dipukul (kendang Jawa, rebana, drum).\n3. Kordofon: dawai/senar dipetik atau digesek (gitar, kecapi, biola, sasando).\n4. Aerofon: getaran kolom udara ditiup (rekorder, pianika, suling).\n5. Elektrofon: sumber bunyi listrik/elektronik (kibor elektrik).',
        },
        {
          heading: '3. Membaca Notasi Angka, Notasi Balok Dasar, & Tanda Birama',
          detail:
            'Notasi Angka (1=do s.d. 7=si):\n1. Titik di atas = oktaf tinggi; titik di bawah = oktaf rendah.\n2. Titik setelah angka = tambah 1 ketukan; garis atas dua angka = 1/2 ketuk; angka 0 = tanda diam.\n\nNotasi Balok Dasar (Nilai Ketukan dalam 4/4):\n1. Not Penuh (bulat kosong tanpa tangkai) = 4 ketukan.\n2. Not Setengah (bulat kosong bertangkai) = 2 ketukan.\n3. Not Seperempat (bulat penuh bertangkai) = 1 ketukan.\n4. Not Seperdelapan (bertangkai & 1 bendera) = 1/2 ketukan.\n\nTanda Birama Baku:\n1. 2/4 (2 ketukan/birama, ciri lagu mars cepat).\n2. 3/4 (3 ketukan/birama, ciri lagu waltz lembut).\n3. 4/4 (4 ketukan/birama, paling umum dipakai).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Klasifikasi Alat Musik, Notasi Angka & Balok, & Birama (Bab 2)',
          caption: 'Tiga fungsi alat musik, 5 sumber bunyi, aturan notasi angka, serta nilai notasi balok dan birama.',
          illustrationType: 'musik',
          headers: ['Konsep Alat Musik', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik / Kaidah', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            [
              'Fungsi Ritmis, Melodis, Harmonis',
              'Pengertian:\nPembagian instrumen sebagai pengatur irama, melodi, dan akor.',
              'Perbedaan:\n1. Ritmis: ketukan tanpa nada (kendang, tamborin).\n2. Melodis: melodi lagu (rekorder, pianika).\n3. Harmonis: akor pengiring (gitar, ukulele).',
              'Pianika mainkan melodi lagu, gitar mengiringi akor, kendang jaga tempo',
            ],
            [
              'Sumber Bunyi (Hornbostel)',
              'Pengertian:\nAsal getaran pembentuk bunyi pada instrumen musik.',
              'Lima Jenis:\n1. Idiofon (badan alat): angklung, gong.\n2. Membranofon (kulit): kendang, rebana.\n3. Kordofon (senar): gitar, sasando.\n4. Aerofon (udara): rekorder, suling.\n5. Elektrofon (listrik).',
              'Rekorder & pianika berbunyi dari getaran tiupan udara (Aerofon)',
            ],
            [
              'Notasi Angka & Birama',
              'Pengertian:\nLambang nada 1–7 serta pembagian jumlah ketukan tiap ruas birama.',
              'Aturan Nilai:\n1. Titik belakang = +1 ketuk; angka 0 = tanda diam.\n2. Birama: 2/4 (2 ketuk), 3/4 (3 ketuk/waltz), 4/4 (4 ketuk).',
              'Ruas 4/4 | 5 3 . 0 | = sol (1), mi (2 karena titik), diam (1)',
            ],
            [
              'Nilai Notasi Balok Dasar',
              'Pengertian:\nSimbol panjang pendek bunyi pada garis paranada.',
              'Nilai dalam Birama 4/4:\n1. Not Penuh = 4 ketuk.\n2. Not Setengah = 2 ketuk.\n3. Not Seperempat = 1 ketuk.\n4. Not Seperdelapan (1 bendera) = 1/2 ketuk.',
              'Satu not setengah (2 ketuk) setara dengan dua not seperempat (1+1)',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Membaca Tanda Titik & Angka Nol dalam Notasi',
          exampleText:
            'Terdapat potongan notasi angka dalam birama 4/4: | 5  3  .  0 |',
          sasApplication:
            'Nada sol (5) bernilai 1 ketuk, nada mi (3) diperpanjang titik menjadi 2 ketuk, dan angka 0 berarti berhenti 1 ketuk (total = 4 ketuk).',
        },
        {
          caseTitle: 'Teknik Penjarian Rekorder & Nilai Notasi Balok',
          exampleText:
            'Saat memainkan rekorder sopran, tangan kiri memegang lubang atas (ibu jari + jari 1, 2, 3), sementara pada partitur tertulis 1 not setengah dan 2 not seperempat.',
          sasApplication:
            'Menutup lubang rapat dengan bantalan ujung jari mencegah nada pecah; 1 not setengah (2 ketuk) + 2 not seperempat (2 ketuk) pas mengisi birama 4/4.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Fungsi Alat Musik & Nilai Not Angka/Balok',
      goldenRuleText:
        'Aturan Utama:\n1. Ritmis = irama (kendang/tamborin); Melodis = melodi (rekorder/pianika); Harmonis = akor (gitar).\n2. Not balok 4/4: penuh = 4, setengah = 2, seperempat = 1, seperdelapan = 1/2 ketuk; angka 0 = diam.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Bernyanyi Bersama & Ansambel Musik',
      subtitle: 'Unisono, Kanon, Paduan Suara, Dinamika, Tempo, Pola Aba-Aba Dirigen, & Ansambel Sejenis vs Campuran',
      summary:
        'Bernyanyi bersama dan bermain ansambel menuntut kekompakan menyanyi unisono/kanon, pengendalian dinamika dan tempo, kepatuhan pada pola aba-aba dirigen, serta harmoni ansambel sejenis maupun campuran.',
      numberedPoints: [
        {
          heading: '1. Bernyanyi Unisono, Kanon, dan Banyak Suara (SATB)',
          detail:
            'Perbedaan Bentuk Penyajian:\n1. Unisono: bernyanyi bersama-sama dalam SATU melodi pokok yang sama (contoh: menyanyikan lagu "Rek Ayo Rek" bersama satu kelas).\n2. Kanon: dua kelompok atau lebih menyanyikan lagu sama secara susul-menyusul pada ketukan berbeda.\n3. Paduan Suara / Vokal Grup: membagi harmoni menjadi 2, 3, atau 4 suara (SATB: Sopran, Alto, Tenor, Bas).',
        },
        {
          heading: '2. Dinamika dan Tempo sebagai Penjaga Kekompakan',
          detail:
            'Tanda Dinamika (Keras-Lembut Suara):\n1. piano (p) = lembut; mezzo-forte (mf) = agak keras; forte (f) = keras lantang; fortissimo (ff) = sangat keras.\n2. Crescendo (<) = makin lama makin keras.\n3. Decrescendo (>) = makin lama makin lembut.\n\nTanda Tempo (Cepat-Lambat Lagu):\n1. Largo / Lento: sangat lambat dan khidmat.\n2. Andante: sedang seperti orang berjalan santai.\n3. Moderato: sedang mantap.\n4. Allegro: cepat riang.\n5. Vivace / Presto: sangat cepat.',
        },
        {
          heading: '3. Pola Aba-Aba Dirigen & Ansambel Sejenis vs Campuran',
          detail:
            'Tugas & Pola Gerak Dirigen (Konduktor):\n1. Memberi aba-aba masuk (insetting), menjaga tempo, mengisyaratkan dinamika, dan menutup lagu bersama.\n2. Pola gerakan birama: 2/4 (turun–naik), 3/4 (segitiga: turun–kanan–naik), 4/4 (turun–kiri–kanan–naik).\n\nPerbedaan Jenis Ansambel Sekolah:\n1. Ansambel Sejenis: dimainkan oleh satu jenis/kelompok alat musik saja (misalnya ansambel rekorder saja atau angklung saja).\n2. Ansambel Campuran: perpaduan berbagai jenis alat musik ritmis, melodis, harmonis, dan vokal secara bersamaan.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Unisono, Dinamika-Tempo, Dirigen, & Jenis Ansambel (Bab 3)',
          caption: 'Perbedaan unisono vs kanon, tanda dinamika & tempo, pola aba-aba dirigen, dan ansambel sejenis vs campuran.',
          illustrationType: 'musik',
          headers: ['Konsep Musik Bersama', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik / Kaidah', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            [
              'Unisono vs Kanon vs Paduan Suara',
              'Pengertian:\nBernyanyi 1 melodi bersama (unisono), susul-menyusul (kanon), dan pecah suara (SATB).',
              'Perbedaan:\n1. Unisono: seluruh penyanyi nada sama serempak.\n2. Kanon: lagu sama dimulai berselisih beberapa ketukan.\n3. Paduan suara: Sopran, Alto, Tenor, Bas.',
              'Menyanyi lagu daerah "Rek Ayo Rek" bersama satu kelas = Unisono',
            ],
            [
              'Dinamika (p, mf, f, <, >)',
              'Pengertian:\nKeras lembutnya volume lagu untuk menumbuhkan emosi musik.',
              'Tanda & Arti:\n1. p (lembut), mf (agak keras), f (keras lantang).\n2. Crescendo (<) makin keras; Decrescendo (>) makin lembut.',
              'Tangan dirigen mengembang ke atas mengisyaratkan crescendo',
            ],
            [
              'Tempo & Pola Aba-Aba Dirigen',
              'Pengertian:\nKecepatan ketukan lagu dan arah gerakan tangan dirigen sesuai birama.',
              'Daftar Tempo & Pola:\n1. Largo (sangat lambat), Andante (sedang), Allegro (cepat).\n2. Pola 3/4 membentuk segitiga; 4/4 turun-kiri-kanan-naik.',
              'Lagu hening cipta bertempo Largo; lagu mars semangat bertempo Allegro',
            ],
            [
              'Ansambel Sejenis vs Campuran',
              'Pengertian:\nBermain musik bersama memakai alat seragam vs gabungan beragam instrumen.',
              'Perbedaan:\n1. Sejenis: satu macam instrumen (ansambel gitar saja / rekorder saja).\n2. Campuran: paduan ritmis, melodis, dan harmonis.',
              'Kolaborasi pianika, gitar, tamborin, dan drum di pentas kelas = Ansambel Campuran',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Latihan Kanon Lagu Daerah & Anak',
          exampleText:
            'Kelompok A mulai menyanyi bar 1; saat Kelompok A masuk bar 3, Kelompok B baru memulai lagu yang sama dari bar 1.',
          sasApplication:
            'Teknik susul-menyusul yang menghasilkan harmoni dua lapis ini disebut bernyanyi kanon.',
        },
        {
          caseTitle: 'Membaca Isyarat Dirigen & Ansambel Campuran',
          exampleText:
            'Dirigen menggerakkan tangan membentuk pola turun–kiri–kanan–naik sambil mengangkat lengan ke atas untuk mengarahkan gabungan pianika, gitar, dan tamborin.',
          sasApplication:
            'Pola turun-kiri-kanan-naik menandakan birama 4/4, gerakan ke atas mengisyaratkan crescendo, dan gabungan berbagai alat disebut ansambel campuran.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Unisono, Dinamika, Dirigen, & Ansambel',
      goldenRuleText:
        'Aturan Utama:\n1. Unisono = 1 suara bersama; Kanon = susul-menyusul; Ansambel Sejenis = 1 jenis alat vs Campuran = paduan alat.\n2. Dinamika = keras-lembut (p, f, crescendo); Tempo = cepat-lambat (Largo, Andante, Allegro).',
    },
  ],
  questions: [
    {
      id: 'mus-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bernyanyi Solo',
      prompt:
        'Di antara tiga jenis teknik pernapasan dalam bernyanyi, teknik manakah yang paling dianjurkan karena menghasilkan kapasitas udara terbesar serta suara yang stabil tanpa membuat bahu dan leher tegang?',
      options: [
        'Pernapasan dada atas dengan mengembangkan tulang rusuk',
        'Pernapasan diafragma dengan mengandalkan sekat rongga perut',
        'Pernapasan bahu atas dengan menarik kedua pundak tinggi',
        'Pernapasan tenggorokan dengan menahan udara di pangkal leher',
      ],
      correctIndex: 1,
      explanation:
        'Pernapasan diafragma memaksimalkan ruang paru-paru ke arah bawah tanpa mengangkat bahu sehingga napas panjang dan suara terdengar stabil.',
    },
    {
      id: 'mus-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bernyanyi Solo',
      prompt:
        'Ketika berlatih vokal di ruang musik SMP Negeri di Sidoarjo, pembina ekstrakurikuler meminta siswa membuka mulut secara bulat dan melafalkan huruf vokal a-i-u-e-o serta konsonan dengan jelas agar lirik terdengar utuh oleh pendengar. Unsur teknik vokal yang sedang dilatih adalah ....',
      options: [
        'intonasi agar tinggi rendah nada tepat',
        'phrasering agar pemenggalan kalimat lagu tepat',
        'artikulasi agar pengucapan setiap kata jelas',
        'resonansi agar gema rongga kepala maksimal',
      ],
      correctIndex: 2,
      explanation:
        'Artikulasi adalah kejelasan pengucapan kata, huruf vokal, maupun huruf konsonan saat menyanyikan lirik lagu.',
    },
    {
      id: 'mus-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bernyanyi Solo',
      prompt:
        'Perhatikan tabel hasil pengamatan latihan bernyanyi solo empat siswa kelas VII berikut! Berdasarkan ciri kesalahannya, siapakah siswa yang perlu memperbaiki penguasaan INTONASI?',
      questionTable: {
        title: 'Catatan Evaluasi Latihan Vokal Solo Kelas VII',
        subtitle: 'Pengamatan guru Seni Musik pada ujian praktik',
        illustrationVariant: 'lapis',
        headers: ['Nama Siswa', 'Catatan Pengamatan Guru Seni Musik'],
        rows: [
          ['Ardi', 'Memotong pengambilan napas tepat di tengah kata "mengabdi"'],
          ['Bella', 'Membidik nada tinggi masih sering meleset atau terdengar fals'],
          ['Cinta', 'Pelafalan huruf konsonan di akhir bait terdengar kurang jelas'],
          ['Dimas', 'Berdiri kaku sambil mengangkat kedua bahu tinggi saat tarik napas'],
        ],
      },
      options: [
        'Ardi karena pengambilan napas memutus kata',
        'Cinta karena pelafalan konsonan kurang jelas',
        'Dimas karena masih memakai pernapasan bahu',
        'Bella karena bidikan nada masih meleset fals',
      ],
      correctIndex: 3,
      explanation:
        'Intonasi berkaitan dengan ketepatan tinggi rendahnya nada agar tidak fals/sumbang, sehingga Bella yang perlu memperbaiki intonasi (Ardi=phrasering, Cinta=artikulasi, Dimas=sikap/pernapasan).',
    },
    {
      id: 'mus-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bernyanyi Solo',
      prompt:
        'Dalam sebuah lomba menyanyi solo tingkat kabupaten, seorang peserta menyanyikan kalimat lagu nasional dengan memutus napas di tengah kata "pahlawan" sehingga makna syair terdengar janggal. Kesalahan tersebut berkaitan langsung dengan aturan ....',
      options: [
        'phrasering atau pemenggalan kalimat lagu',
        'resonansi atau pemantulan bunyi kepala',
        'ambitus atau jangkauan wilayah suara',
        'intonasi atau ketepatan membidik nada',
      ],
      correctIndex: 0,
      explanation:
        'Phrasering adalah teknik pemenggalan kalimat musik dan lirik lagu secara tepat sehingga keutuhan makna tidak terputus di tengah kata.',
    },
    {
      id: 'mus-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bernyanyi Solo',
      prompt:
        'Wilayah suara (ambitus) penyanyi wanita dewasa yang memiliki jangkauan nada paling tinggi disebut ....',
      options: [
        'tenor pada jangkauan suara tinggi',
        'alto pada jangkauan suara rendah',
        'sopran pada jangkauan suara tinggi',
        'bariton pada jangkauan suara sedang',
      ],
      correctIndex: 2,
      explanation:
        'Wilayah suara wanita dewasa dari tinggi ke rendah adalah Sopran, Mezzo-sopran, dan Alto; sedangkan pria dewasa adalah Tenor, Bariton, dan Bas.',
    },
    {
      id: 'mus-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bernyanyi Solo',
      prompt:
        'Sikap tubuh yang paling tepat dan mendukung kerja otot pernapasan ketika tampil bernyanyi solo di atas panggung adalah ....',
      options: [
        'berdiri membungkuk agar mikrofon lebih dekat mulut',
        'duduk bersandar penuh sambil menyilangkan kedua kaki',
        'berdiri kaku sambil menaikkan kedua pundak setinggi telinga',
        'berdiri tegak rileks dengan kaki dibuka selebar bahu',
      ],
      correctIndex: 3,
      explanation:
        'Berdiri tegak namun tetap rileks dengan tumpuan kaki selebar bahu membantu diafragma mengembang bebas tanpa ketegangan otot leher.',
    },
    {
      id: 'mus-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bernyanyi Solo',
      prompt:
        'Proses pemanfaatan rongga dada, rongga mulut, dan rongga kepala untuk memantulkan gelombang suara sehingga suara penyanyi terdengar lebih bulat, nyaring, dan tidak cempreng disebut ....',
      options: [
        'resonansi suara manusia',
        'artikulasi huruf vokal',
        'vibrato getaran halus',
        'tempo kecepatan lagu',
      ],
      correctIndex: 0,
      explanation:
        'Resonansi adalah gejala ikut bergetarnya rongga tubuh (dada, mulut, hidung/kepala) guna memperkuat dan memperindah kualitas suara.',
    },
    {
      id: 'mus-8',
      number: 8,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bernyanyi Solo',
      prompt:
        'Mengapa latihan menyanyikan tangga nada naik dan turun secara perlahan (solfegio) sangat rutin dilakukan sebelum bernyanyi solo?',
      options: [
        'Untuk mempercepat tempo lagu menjadi sangat cepat',
        'Untuk memperpendek durasi tarikan napas di dada',
        'Untuk menghafalkan seluruh lirik lagu tanpa membaca',
        'Untuk melatih ketepatan intonasi dan kelenturan suara',
      ],
      correctIndex: 3,
      explanation:
        'Latihan tangga nada (solfegio) melatih kepekaan telinga dan ketepatan pita suara dalam membidik interval nada (intonasi) dengan akurat.',
    },
    {
      id: 'mus-9',
      number: 9,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bernyanyi Solo',
      prompt:
        'Bacalah cerita singkat berikut! Raka mendapat giliran menyanyi lagu "Syukur" bertempo lambat dan syahdu. Namun saat tampil, Raka bernyanyi sambil tertawa ceria dan melambaikan tangan cepat ke penonton seperti lagu pesta. Aspek penampilan apakah yang kurang tepat diterapkan Raka?',
      options: [
        'Ekspresi dan penjiwaan karakter lagu',
        'Ketepatan jarak mikrofon dari bibir',
        'Kebersihan pelafalan huruf konsonan akhir',
        'Keseimbangan posisi kedua kaki di panggung',
      ],
      correctIndex: 0,
      explanation:
        'Lagu "Syukur" memiliki karakter khidmat dan syahdu, sehingga ekspresi wajah dan gestur tubuh wajib selaras dengan suasana lagu.',
    },
    {
      id: 'mus-10',
      number: 10,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bernyanyi Solo',
      prompt:
        'Pasangan jenis suara pria dewasa berikut ini yang disusun berurutan dari wilayah nada tertinggi ke wilayah nada terendah adalah ....',
      options: [
        'Alto — Mezzo-sopran — Sopran',
        'Tenor — Bariton — Bas',
        'Bas — Bariton — Tenor',
        'Sopran — Bariton — Bas',
      ],
      correctIndex: 1,
      explanation:
        'Pembagian wilayah suara pria dewasa dari tinggi ke rendah secara berurutan adalah Tenor (tinggi), Bariton (sedang), dan Bas (rendah).',
    },
    {
      id: 'mus-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bermain Alat Musik Sederhana',
      prompt:
        'Dalam kegiatan ansambel musik sekolah, kelompok alat musik yang berfungsi mengatur kestabilan ketukan, tempo, dan pola irama lagu tanpa membawakan rangkaian nada melodi disebut alat musik ....',
      options: [
        'melodis utama',
        'harmonis akor',
        'ritmis pengatur',
        'orkestra gesek',
      ],
      correctIndex: 2,
      explanation:
        'Alat musik ritmis (seperti kendang, tamborin, triangel, dan marakas) berfungsi mengawal ketukan, tempo, dan pola irama musik.',
    },
    {
      id: 'mus-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bermain Alat Musik Sederhana',
      prompt:
        'Kelompok alat musik berikut ini yang seluruhnya termasuk jenis alat musik MELODIS yang umum dimainkan di kelas VII adalah ....',
      options: [
        'rekorder, pianika, dan saron',
        'kendang, rebana, dan marakas',
        'triangel, simbal, dan ketipung',
        'drum, tamborin, dan kastanyet',
      ],
      correctIndex: 0,
      explanation:
        'Rekorder, pianika, dan saron memiliki deretan nada bertangga nada sehingga mampu memainkan melodi pokok lagu.',
    },
    {
      id: 'mus-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bermain Alat Musik Sederhana',
      prompt:
        'Perhatikan tabel klasifikasi empat alat musik Nusantara dan sekolah menurut sumber bunyinya berikut! Manakah pasangan alat musik dan klasifikasi sumber bunyi yang BENAR seluruhnya?',
      questionTable: {
        title: 'Tabel Uji Klasifikasi Sumber Bunyi Instrumen Musik',
        subtitle: 'Sistem Hornbostel-Sachs dalam Seni Musik SMP Kelas VII',
        illustrationVariant: 'emerald',
        headers: ['Pasangan', 'Nama Alat Musik', 'Sumber Bunyi Tercatat'],
        rows: [
          ['Kelompok 1', 'Gitar & Sasando', 'Membranofon (selaput kulit)'],
          ['Kelompok 2', 'Rekorder & Suling', 'Aerofon (getaran kolom udara)'],
          ['Kelompok 3', 'Kendang & Angklung', 'Kordofon (getaran dawai)'],
          ['Kelompok 4', 'Triangel & Biola', 'Elektrofon (arus listrik)'],
        ],
      },
      options: [
        'Kelompok 1 karena gitar berdawai kulit',
        'Kelompok 3 karena kendang memiliki dawai',
        'Kelompok 2 karena keduanya bergetar lewat tiupan udara',
        'Kelompok 4 karena biola memerlukan arus listrik',
      ],
      correctIndex: 2,
      explanation:
        'Rekorder dan suling menghasilkan bunyi dari getaran kolom udara yang ditiup sehingga tergolong Aerofon (gitar/sasando=Kordofon; kendang=Membranofon; angklung/triangel=Idiofon).',
    },
    {
      id: 'mus-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bermain Alat Musik Sederhana',
      prompt:
        'Gitar akustik, ukulele, dan piano termasuk kelompok alat musik harmonis karena ketiga instrumen tersebut mampu ....',
      options: [
        'mengatur tempo lagu tanpa mengeluarkan nada',
        'membunyikan satu nada tiup berdurasi pendek',
        'memainkan paduan beberapa nada sekaligus sebagai akor',
        'menggantikan fungsi suara penyanyi solo sepenuhnya',
      ],
      correctIndex: 2,
      explanation:
        'Alat musik harmonis mampu membunyikan beberapa nada sekaligus (akor) untuk mengiringi dan memperindah melodi lagu.',
    },
    {
      id: 'mus-15',
      number: 15,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bermain Alat Musik Sederhana',
      prompt:
        'Dalam sistem penulisan notasi angka, keberadaan sebuah tanda titik tepat di ATAS angka nada (contoh: 1 dengan titik di atas) berfungsi menyatakan ....',
      options: [
        'nada oktaf lebih rendah daripada nada sedang',
        'nada diperpanjang dua ketuk penuh ke kanan',
        'nada berhenti sejenak selama setengah ketukan',
        'nada oktaf lebih tinggi daripada nada sedang',
      ],
      correctIndex: 3,
      explanation:
        'Titik di atas angka menandakan nada oktaf tinggi, titik di bawah angka menandakan oktaf rendah, sedangkan titik di sebelah kanan angka menambah panjang nilai ketukan.',
    },
    {
      id: 'mus-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bermain Alat Musik Sederhana',
      prompt:
        'Perhatikan potongan satu ruas birama 4/4 dalam notasi angka berikut:\n| 3  5  .  0 |\nBerapakah panjang nilai ketukan nada sol (angka 5) pada ruas birama tersebut?',
      options: [
        '1 ketuk karena hanya diikuti titik',
        '2 ketuk karena mendapat tambahan 1 titik',
        '3 ketuk karena sampai akhir garis birama',
        '4 ketuk karena berlaku untuk satu birama',
      ],
      correctIndex: 1,
      explanation:
        'Angka 5 bernilai 1 ketuk ditambah satu tanda titik di kanannya (+1 ketuk) = 2 ketuk, sementara angka 3 bernilai 1 ketuk dan 0 adalah tanda diam 1 ketuk (total 4 ketuk).',
    },
    {
      id: 'mus-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bermain Alat Musik Sederhana',
      prompt:
        'Pada saat meniup alat musik rekorder sopran, bunyi yang keluar sering terdengar melengking pecah atau sumbang. Hal ini umumnya disebabkan oleh ....',
      options: [
        'penggunaan tangan kiri di bagian lubang rekorder atas',
        'pembacaan partitur lagu daerah menggunakan notasi angka',
        'pemilihan posisi duduk tegak saat memainkan alat musik',
        'hembusan udara terlalu kuat serta lubang tidak tertutup rapat',
      ],
      correctIndex: 3,
      explanation:
        'Rekorder membutuhkan tiupan udara lembut ("tuuu") dan penutupan lubang yang rapat sempurna oleh bantalan jari agar nada keluar murni.',
    },
    {
      id: 'mus-18',
      number: 18,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bermain Alat Musik Sederhana',
      prompt:
        'Sebuah lagu memiliki tanda birama 3/4 di awal partiturnya. Arti musikal paling tepat dari tanda birama 3/4 adalah ....',
      options: [
        'lagu wajib dinyanyikan oleh 3 suara dan 4 alat',
        'setiap ruas birama memiliki 4 ketukan dengan nada dasar 3',
        'setiap ruas birama terdiri atas 3 ketukan dengan not seperempat',
        'lagu harus diulang 3 kali lalu berhenti 4 ketuk',
      ],
      correctIndex: 2,
      explanation:
        'Angka pembilang (3) menyatakan jumlah ketukan tiap birama, sedangkan penyebut (4) menyatakan nilai satuan ketukannya adalah not seperempat.',
    },
    {
      id: 'mus-19',
      number: 19,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bermain Alat Musik Sederhana',
      prompt:
        'Alat musik tradisional Nusantara angklung (Jawa Barat) dan saron gamelan (Jawa Timur/Tengah) menghasilkan bunyi dari getaran badan alat musik itu sendiri saat digoyangkan atau dipukul. Keduanya termasuk golongan ....',
      options: [
        'golongan alat musik membranofon',
        'golongan alat musik idiofon',
        'golongan alat musik kordofon',
        'golongan alat musik aerofon',
      ],
      correctIndex: 1,
      explanation:
        'Idiofon adalah alat musik yang sumber bunyinya berasal dari getaran badan alat musik itu sendiri tanpa memakai dawai maupun membran.',
    },
    {
      id: 'mus-20',
      number: 20,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bermain Alat Musik Sederhana',
      prompt:
        'Bacalah cerita singkat berikut! Kelas VII-C sedang menyiapkan pementasan lagu daerah Jawa Timur "Tanjung Perak". Nabila bermain pianika, Rafi memetik gitar, dan Bagus memukul rebana. Agar harmonis, peran utama Bagus dengan rebananya adalah ....',
      options: [
        'menjaga ketukan dan tempo lagu bersama kelompok',
        'memainkan melodi utama lagu agar terdengar nyaring',
        'mengiringi progresi akor nada mayor dan minor',
        'menentukan tangga nada dasar yang dinyanyikan kelas',
      ],
      correctIndex: 0,
      explanation:
        'Rebana adalah alat musik ritmis (membranofon), sehingga tugas utamanya menjaga stabilitas ketukan, tempo, dan pola irama.',
    },
    {
      id: 'mus-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Bernyanyi Bersama',
      prompt:
        'Dalam pembelajaran Seni Musik SMP, kegiatan bernyanyi bersama oleh banyak orang dengan hanya menyanyikan satu melodi pokok yang sama tanpa pembagian suara harmoni disebut bernyanyi secara ....',
      options: [
        'kanon bersahutan',
        'paduan suara SATB',
        'unisono satu suara',
        'solo vokal tunggal',
      ],
      correctIndex: 2,
      explanation:
        'Unisono berasal dari kata "uni" (satu) dan "sono" (suara), artinya bernyanyi bersama-sama dalam satu kesatuan melodi yang sama.',
    },
    {
      id: 'mus-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Bernyanyi Bersama',
      prompt:
        'Dua kelompok siswa kelas VII menyanyikan lagu "Anak Kambing Saya" dengan melodi identik, namun Kelompok 2 baru masuk menyanyi pada birama ketiga secara susul-menyusul sehingga terdengar saling bersahutan harmonis. Teknik bernyanyi bersama ini dinamakan ....',
      options: [
        'bernyanyi solo tunggal',
        'bernyanyi akapela bebas',
        'bernyanyi kanon bersahut',
        'bernyanyi unisono serempak',
      ],
      correctIndex: 2,
      explanation:
        'Bernyanyi kanon adalah teknik menyanyi bersama di mana dua kelompok atau lebih menyanyikan lagu yang sama secara bergantian susul-menyusul.',
    },
    {
      id: 'mus-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Bernyanyi Bersama',
      prompt:
        'Perhatikan tabel petunjuk ekspresi lagu pada partitur paduan suara sekolah berikut! Jika guru menginstruksikan menyanyi dengan simbol "Crescendo" pada bagian refrein, bagaimanakah cara menyanyikan bagian tersebut?',
      questionTable: {
        title: 'Tabel Istilah Dinamika & Tempo Lagu Wajib SMP',
        subtitle: 'Panduan tanda bacaan partitur untuk bernyanyi bersama',
        illustrationVariant: 'gold',
        headers: ['Istilah pada Partitur', 'Kategori', 'Petunjuk Pelaksanaan'],
        rows: [
          ['p (piano)', 'Dinamika', 'Dinyanyikan dengan suara lembut'],
          ['f (forte)', 'Dinamika', 'Dinyanyikan dengan suara keras lantang'],
          ['Crescendo (<)', 'Dinamika', 'Volume suara makin lama makin keras'],
          ['Andante', 'Tempo', 'Kecepatan sedang seperti orang berjalan'],
        ],
      },
      options: [
        'Menyanyikan melodi lebih lambat sampai berhenti',
        'Mengubah suara keras menjadi semakin lembut pelan',
        'Mempertahankan suara tetap pelan sepanjang bait',
        'Meningkatkan volume suara berangsur-angsur mengeras',
      ],
      correctIndex: 3,
      explanation:
        'Tanda dinamika crescendo (<) memerintahkan penyanyi untuk menaikkan keras suara secara bertahap dari lembut menuju keras.',
    },
    {
      id: 'mus-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Bernyanyi Bersama',
      prompt:
        'Lagu bertema kegembiraan seperti "Rek Ayo Rek" atau "Hari Merdeka" umumnya diberi tanda tempo ALLEGRO. Arti dari istilah tempo Allegro tersebut adalah ....',
      options: [
        'sangat lambat dan penuh rasa duka',
        'cepat, hidup, serta bernuansa riang',
        'sedang santai seperti orang berjalan',
        'makin lama makin dipercepat mendadak',
      ],
      correctIndex: 1,
      explanation:
        'Tempo Allegro menandakan lagu dimainkan atau dinyanyikan dengan kecepatan cepat, lincah, dan bersemangat gembira.',
    },
    {
      id: 'mus-25',
      number: 25,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Bernyanyi Bersama',
      prompt:
        'Saat menyanyikan lagu "Mengheningkan Cipta" pada upacara bendera hari Senin di sekolah Sidoarjo, irama lagu dibawakan sangat lambat dan khidmat. Istilah tempo lambat yang paling sesuai untuk karakter lagu tersebut adalah ....',
      options: [
        'Sangat cepat dan lincah (Presto)',
        'Cepat dan bersemangat (Vivace)',
        'Cepat gembira ceria (Allegro)',
        'Sangat lambat khidmat (Largo)',
      ],
      correctIndex: 3,
      explanation:
        'Largo (atau Lento) berarti sangat lambat, lebar, dan khidmat sehingga sesuai dengan suasana mengheningkan cipta.',
    },
    {
      id: 'mus-26',
      number: 26,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Bernyanyi Bersama',
      prompt:
        'Salah satu kendala terbesar ketika satu kelas bernyanyi unisono adalah adanya satu-dua siswa yang bersuara terlalu menonjol keras sehingga menutupi suara teman lainnya. Agar sajian terdengar kompak menyatu, hal utama yang harus dijaga ialah ....',
      options: [
        'keseimbangan volume dan keselarasan warna suara',
        'kecepatan perubahan gaya busana di atas panggung',
        'kemampuan setiap anggota berteriak sekeras mungkin',
        'kebebasan tiap siswa memakai tempo masing-masing',
      ],
      correctIndex: 0,
      explanation:
        'Kunci keberhasilan bernyanyi bersama (blending) ialah saling mendengarkan agar volume, tempo, dan warna suara tetap seimbang padu.',
    },
    {
      id: 'mus-27',
      number: 27,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Bernyanyi Bersama',
      prompt:
        'Dalam sebuah pertunjukan paduan suara sekolah yang terdiri atas kelompok Sopran, Alto, Tenor, dan Bas (SATB), siapakah pemimpin yang berdiri di depan kelompok untuk memberi aba-aba tempo, dinamika, dan masuknya lagu?',
      options: [
        'Aransemen atau penyusun harmoni musik',
        'Komponis pencipta lirik dan melodi lagu',
        'Dirigen atau konduktor pengarah sajian musik',
        'Solois atau penyanyi utama bagian intro',
      ],
      correctIndex: 2,
      explanation:
        'Dirigen (konduktor) memimpin dan menyatukan penyanyi melalui isyarat tangan mengenai ketukan awal, tempo, dinamika, dan akhir lagu.',
    },
    {
      id: 'mus-28',
      number: 28,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Bernyanyi Bersama',
      prompt:
        'Perhatikan bagian penutup sebuah bait lagu wajib yang diberi tanda dinamika "Decrescendo" (>). Sikap menyanyi yang benar sesuai tanda tersebut adalah ....',
      options: [
        'suara dimulai keras lalu melemah berangsur-angsur',
        'suara dimulai lembut lalu mengeras tiba-tiba',
        'tempo dipercepat dua kali lipat dari awal',
        'melodi dinaikkan satu oktaf lebih tinggi',
      ],
      correctIndex: 0,
      explanation:
        'Decrescendo (dilambangkan tanda >) merupakan kebalikan crescendo, yaitu suara berangsur-angsur mengecil atau melemah menuju akhir kalimat.',
    },
    {
      id: 'mus-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Bernyanyi Bersama',
      prompt:
        'Sajian musik bersama yang memadukan beberapa jenis alat musik berbeda (misalnya pianika, rekorder, gitar, dan tamborin) untuk memainkan satu lagu daerah secara terpadu di kelas disebut ....',
      options: [
        'ansambel sejenis murni',
        'ansambel musik campuran',
        'resital musik solo tunggal',
        'orkestra musik tiup logam',
      ],
      correctIndex: 1,
      explanation:
        'Ansambel campuran memadukan beragam golongan alat musik (ritmis, melodis, harmonis) secara bersamaan untuk membawakan satu komposisi musik.',
    },
    {
      id: 'mus-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Bernyanyi Bersama',
      prompt:
        'Bacalah cerita singkat berikut! Tim paduan suara SMP di Sidoarjo akan membawakan lagu perjuangan bertempo sedang mantap (Moderato) dengan karakter gagah tegas (Forte) pada bagian puncak lagu. Mengapa koordinasi mata penyanyi harus terus tertuju pada aba-aba dirigen?',
      options: [
        'Agar perubahan tempo, ketukan masuk, dan dinamika kompak',
        'Agar penyanyi dapat mengganti nada dasar sesuka hati',
        'Agar penonton menganggap dirigen sebagai penyanyi utama',
        'Agar suara kelompok bas otomatis berubah menjadi sopran',
      ],
      correctIndex: 0,
      explanation:
        'Mengamati dirigen menjamin seluruh kelompok masuk dan berhenti serempak serta mengikuti perubahan tempo dan dinamika secara akurat.',
    },
  ],
  quickReviewPoints: [
    'Teknik vokal solo: Pernapasan diafragma (paling stabil), Intonasi (ketepatan nada), Artikulasi (kejelasan pengucapan kata), Phrasering (pemenggalan kalimat lagu), dan Resonansi (gema rongga tubuh).',
    'Ambitus suara wanita: Sopran (tinggi), Mezzo-sopran (sedang), Alto (rendah). Ambitus suara pria: Tenor (tinggi), Bariton (sedang), Bas (rendah).',
    'Fungsi alat musik: Ritmis (pengatur ketukan/tempo: kendang, tamborin), Melodis (pembawa melodi: rekorder, pianika, saron), Harmonis (pengiring akor: gitar, piano, angklung).',
    'Sumber bunyi instrumen: Idiofon (badan alat bergetar), Membranofon (selaput kulit), Kordofon (dawai/senar), Aerofon (kolom udara tiup), Elektrofon (listrik).',
    'Notasi angka: titik di atas = oktaf tinggi; titik di bawah = oktaf rendah; titik di kanan nada = memperpanjang ketukan; angka 0 = tanda diam.',
    'Bernyanyi bersama: Unisono (satu suara sama), Kanon (menyanyi lagu sama secara susul-menyusul). Dinamika p/f/crescendo/decrescendo; Tempo Largo/Andante/Moderato/Allegro.',
  ],
  coreRules: [
    {
      title: 'Kunci Teknik Vokal & Diafragma',
      rule: 'Pernapasan diafragma menjaga napas panjang dan stabil tanpa mengangkat bahu. Artikulasi = kejelasan vokal/konsonan; Intonasi = ketepatan nada; Phrasering = pemenggalan kalimat lagu.',
    },
    {
      title: 'Klasifikasi Fungsi & Sumber Bunyi Musik',
      rule: 'Ritmis (irama: kendang/triangel), Melodis (nada melodi: rekorder/pianika), Harmonis (akor: gitar/ukulele). Udara = Aerofon, Dawai = Kordofon, Membran = Membranofon, Badan alat = Idiofon.',
    },
    {
      title: 'Tanda Dinamika & Tempo Bernyanyi Bersama',
      rule: 'p (lembut), mf (agak keras), f (keras), Crescendo (makin keras), Decrescendo (makin lembut). Largo (sangat lambat), Andante (sedang berjalan), Allegro (cepat gembira).',
    },
  ],
  sasTips: [
    {
      title: 'Jangan Tertukar Artikulasi, Intonasi, dan Phrasering',
      tip: 'Ingat kata kuncinya: huruf/kata jelas = Artikulasi; nada fals/tepat = Intonasi; putus napas/penggal lirik = Phrasering.',
    },
    {
      title: 'Hitung Ketukan Birama dengan Teliti',
      tip: 'Setiap angka nada berdiri sendiri bernilai 1 ketuk, tanda titik di kanan menambah 1 ketuk pada nada sebelumnya, dan angka 0 adalah ketukan diam.',
    },
  ],
  officialSources: [
    {
      title: 'Seni Musik untuk SMP/MTs Kelas VII Edisi Revisi (Caecillia Hardiarini & Andre Marino Jobs)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Kurikulum Resmi Edisi Revisi Terbaru TA 2026/2027 arahan Dindikbud Kab. Sidoarjo (Bab 1 Bernyanyi Solo, Bab 2 Bermain Alat Musik Sederhana, Bab 3 Bernyanyi Bersama).',
    },
    {
      title: 'Rangkuman Seni Musik Kelas 7: Teknik Vokal, Pernapasan, & Alat Musik',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping artikulasi-intonasi-phrasering, pernapasan diafragma, pembagian instrumen ritmis-melodis-harmonis, dan unisono.',
    },
    {
      title: 'Materi Lengkap Musik SMP: Notasi Angka, Tanda Birama, & Ansambel',
      publisher: 'Zenius Education Blog (zenius.net)',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel pengayaan hitung ketukan notasi angka, paduan suara kanon/akappela, dan klasifikasi alat musik tradisional Nusantara.',
    },
    {
      title: 'Portal Latihan Soal & Asesmen Literasi Seni Musik Pusmendik',
      publisher: 'Pusat Asesmen Pendidikan (Pusmendik) Kemendikdasmen',
      url: 'https://pusmendik.kemdikdasmen.go.id/',
      description: 'Referensi resmi bentuk soal literasi musik berbasis teks dan tabel konteks Nusantara untuk persiapan SAS SMP.',
    },
  ],
};
