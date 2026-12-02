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
      subtitle: 'Sikap Tubuh, Tiga Teknik Pernapasan, Artikulasi, Phrasering, Intonasi, dan Ekspresi Vokal',
      summary:
        'Bernyanyi solo adalah penyajian vokal oleh satu orang penyanyi yang membutuhkan penguasaan organ pernapasan, ketepatan nada (intonasi), kejelasan pengucapan kata (artikulasi), pemenggalan kalimat lagu (phrasering), dan penghayatan ekspresi.',
      numberedPoints: [
        {
          heading: '1. Tiga Jenis Pernapasan dalam Teknik Vokal',
          detail:
            'Bernyanyi membutuhkan suplai udara stabil yang diatur tiga teknik pernapasan: (a) Pernapasan Bahu (mengangkat bahu, kapasitas udara sangat pendek sehingga cepat lelah); (b) Pernapasan Dada (mengisi rongga dada atas, napas kurang stabil untuk nada panjang); dan (c) Pernapasan Diafragma (otot diafragma di bawah rongga dada mengembang menekan perut ke luar saat menarik napas, paling ideal karena menghasilkan kapasitas udara besar dan suara mantap tanpa ketegangan leher).',
        },
        {
          heading: '2. Teknik Vokal Inti: Intonasi, Artikulasi, Phrasering, & Resonansi',
          detail:
            'Intonasi adalah ketepatan tinggi rendahnya bunyi nada agar tidak fals (sumbang). Artikulasi adalah kejelasan pengucapan huruf hidup (vokal a-i-u-e-o) dan huruf mati (konsonan) dengan bentuk mulut tepat. Phrasering adalah aturan pemenggalan kalimat lagu yang benar agar pesan lirik utuh dan tempat ambil napas tepat. Resonansi adalah pemantulan suara pada rongga dada, mulut, atau kepala agar suara bulat bergema. Sikap tubuh bernyanyi yang baik adalah berdiri tegak rileks, kaki dibuka selebar bahu, pandangan lurus, dan bahu tidak kaku.',
        },
        {
          heading: '3. Wilayah Suara Manusia (Ambitus) & Penampilan Solo',
          detail:
            'Berdasarkan ambitus (jangkauan nada), suara wanita dewasa dibagi menjadi Sopran (tinggi), Mezzo-sopran (sedang), dan Alto (rendah); suara pria dewasa dibagi menjadi Tenor (tinggi), Bariton (sedang), dan Bas (rendah); sedangkan suara anak-anak SMP awal umumnya masih masuk kategori suara tinggi anak dan rendah anak. Selain teknik vokal, penyanyi solo memadukan ekspresi wajah dan gestur wajar sesuai karakter lagu.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Teknik Vokal Solo, Pernapasan, & Wilayah Suara (Bab 1)',
          caption: 'Tiga teknik pernapasan, intonasi, artikulasi, phrasering, dan pembagian ambitus suara manusia.',
          illustrationType: 'musik',
          headers: ['Konsep Vokal Solo', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik / Kaidah', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            ['Pernapasan Diafragma', 'Pernapasan ideal memanfaatkan sekat rongga badan (diafragma)', 'Rongga perut mengembang saat tarik napas, bahu tidak naik kaku; udara banyak & stabil', 'Latihan desis "sss..." selama 12 ketukan menjaga kestabilan nada panjang'],
            ['Intonasi & Artikulasi', 'Intonasi = ketepatan tinggi nada; Artikulasi = kejelasan pengucapan lirik', 'Intonasi mencegah nada sumbang/fals; Artikulasi melatih bentuk mulut vokal a-i-u-e-o', 'Latihan solmisasi do-re-mi (intonasi); membuka mulut bulat melafalkan lirik (artikulasi)'],
            ['Phrasering & Resonansi', 'Phrasering = pemenggalan kalimat lagu; Resonansi = gema rongga tubuh', 'Napas diambil di jeda antarkalimat (tidak memotong kata di tengah); suara bulat bergema', 'Mengambil napas setelah kata "Indonesia tanah airku", bukan di tengah kata'],
            ['Ambitus Suara Manusia', 'Jangkauan nada terendah hingga tertinggi yang dapat dicapai penyanyi', 'Wanita: Sopran (tinggi), Mezzo-sopran, Alto (rendah); Pria: Tenor (tinggi), Bariton, Bas', 'Penyanyi solo memilih nada dasar lagu sesuai jangkauan ambitus pita suaranya'],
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
        'Pernapasan terbaik bernyanyi = Diafragma (bukan bahu). Intonasi = ketepatan nada. Artikulasi = kejelasan ucapan kata. Phrasering = pemenggalan kalimat lagu yang tepat.',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Bermain Alat Musik Sederhana',
      subtitle: 'Alat Musik Ritmis, Melodis, Harmonis, Sumber Bunyi, serta Membaca Notasi Angka & Balok',
      summary:
        'Permainan alat musik sederhana di kelas VII melatih kepekaan ritme, melodi, dan harmoni menggunakan instrumen sekolah seperti pianika, rekorder, gitar, maupun alat musik tradisional Nusantara dan perkusi ritmis.',
      numberedPoints: [
        {
          heading: '1. Pengelompokan Alat Musik Berdasarkan Fungsi Musikalnya',
          detail:
            'Berdasarkan fungsinya dalam sajian musik, alat musik terbagi tiga: (a) Alat Musik Ritmis (tidak memiliki nada melodis tertentu, berfungsi mengatur tempo, ketukan, dan irama — contoh: kendang, tamborin, triangel, marakas, tifa, ketipung); (b) Alat Musik Melodis (menghasilkan rangkaian nada do-re-mi untuk membawakan melodi utama lagu — contoh: pianika, rekorder, suling, saron gamelan, biola, seruling bambu); dan (c) Alat Musik Harmonis (memainkan paduan beberapa nada sekaligus/akor sebagai pengiring — contoh: gitar, piano/keyboard, ukulele, sasando, angklung).',
        },
        {
          heading: '2. Pengelompokan Berdasarkan Sumber Bunyi (Hornbostel-Sachs)',
          detail:
            'Menurut sumber bunyinya, instrumen diklasifikasikan menjadi: Idiofon (badan alat bergetar sendiri seperti angklung, saron, triangel, gong), Membranofon (selaput kulit/membran dipukul seperti kendang Jawa, rebana, drum), Kordofon (dawai/senar dipetik atau digesek seperti gitar, kecapi, biola, sasando), Aerofon (getaran kolom udara yang ditiup seperti rekorder, pianika, suling), dan Elektrofon (sumber bunyi listrik seperti kibor elektrik).',
        },
        {
          heading: '3. Membaca Notasi Angka, Nilai Ketukan, dan Birama',
          detail:
            'Dalam notasi angka (1=do, 2=re, 3=mi, 4=fa, 5=sol, 6=la, 7=si), titik di atas angka menandakan oktaf tinggi, titik di bawah angka menandakan oktaf rendah, tanda titik setelah angka menambah 1 ketukan, garis mendatar di atas dua angka membagi nilai menjadi 1/2 ketukan, dan angka 0 menandakan tanda diam (istirahat). Tanda birama seperti 4/4 berarti setiap ruas birama berisi 4 ketukan, sedangkan 3/4 berisi 3 ketukan (biasa pada lagu berirama waltz atau lagu daerah bertempo 3 hitungan).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Klasifikasi Alat Musik: Fungsi, Sumber Bunyi, & Notasi (Bab 2)',
          caption: 'Tiga fungsi musik, klasifikasi sumber bunyi Hornbostel-Sachs, dan aturan tanda ketukan notasi angka.',
          illustrationType: 'musik',
          headers: ['Konsep Alat Musik', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik / Kaidah', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            ['Fungsi Ritmis, Melodis, Harmonis', 'Ritmis = pengatur tempo; Melodis = pembawa melodi nada; Harmonis = pengiring akor', 'Ritmis tak bernada tetap; Melodis nada do-re-mi; Harmonis paduan beberapa nada sekaligus', 'Ritmis: kendang/tamborin; Melodis: rekorder/pianika; Harmonis: gitar/ukulele'],
            ['Sumber Bunyi (Hornbostel)', 'Klasifikasi asal getaran pembentuk suara pada instrumen musik', 'Aerofon (udara ditiup), Kordofon (senar/dawai), Membranofon (kulit), Idiofon (badan alat)', 'Aerofon: pianika/suling; Kordofon: gitar; Membranofon: kendang; Idiofon: angklung/triangel'],
            ['Membaca Notasi Angka', 'Sistem penulisan nada memakai lambang angka 1 sampai 7 (1=do ... 7=si)', 'Titik atas = nada tinggi; titik bawah = rendah; titik kanan = tambah 1 ketuk; angka 0 = diam', 'Ruas birama | 5 3 . 0 | = sol (1 ketuk), mi (2 ketuk karena titik), diam (1 ketuk)'],
            ['Teknik Penjarian Instrumen', 'Posisi penjarian tangan menutup lubang rekorder sopran atau tuts pianika', 'Tangan kiri pegang lubang atas (jempol + jari 1-2-3); tangan kanan lubang bawah', 'Bantalan ujung jari wajib menutup rapat lubang agar nada tidak melengking pecah'],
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
          caseTitle: 'Teknik Penjarian Rekorder & Pianika',
          exampleText:
            'Saat memainkan rekorder sopran, tangan kiri memegang lubang bagian atas (ibu jari + jari 1, 2, 3) dan tangan kanan memegang lubang bawah.',
          sasApplication:
            'Menutup lubang secara rapat sempurna dengan bantalan ujung jari mencegah suara melengking pecah.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Fungsi Alat Musik & Nilai Ketukan',
      goldenRuleText:
        'Ritmis = ketukan/irama (kendang, tamborin); Melodis = melodi nada (rekorder, pianika); Harmonis = akor pengiring (gitar, ukulele). Titik di belakang not angka = perpanjangan nada; angka 0 = tanda diam.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Bernyanyi Bersama (Unisono & Vokal Grup/Paduan Suara)',
      subtitle: 'Menyanyi Unisono, Paduan Suara Kanon & Dua Suara, Dinamika, Tempo, dan Ansambel Sekolah',
      summary:
        'Bernyanyi bersama menuntut kekompakan tempo, kesamaan dinamika, keseimbangan volume suara antarteman, dan kepekaan terhadap aba-aba dirigen (konduktor).',
      numberedPoints: [
        {
          heading: '1. Pengertian Bernyanyi Unisono vs Bernyanyi Kanon & Banyak Suara',
          detail:
            'Bernyanyi secara unisono (satu suara) adalah bernyanyi bersama-sama dalam satu kesatuan melodi pokok yang sama oleh banyak orang, misalnya saat menyanyikan lagu wajib atau lagu daerah Jawa Timur "Rek Ayo Rek" bersama satu kelas. Sebaliknya, vokal grup atau paduan suara membagi suara ke dalam beberapa lapis harmoni (2 suara, 3 suara, atau 4 suara SATB: Sopran, Alto, Tenor, Bas). Bentuk peralihan menuju banyak suara yang mudah dipraktikkan siswa SMP ialah bernyanyi kanon, yaitu dua kelompok atau lebih menyanyikan lagu yang sama secara susul-menyusul pada ketukan tertentu.',
        },
        {
          heading: '2. Dinamika dan Tempo sebagai Penjaga Kekompakan',
          detail:
            'Dinamika adalah keras lembutnya bunyi lagu untuk menumbuhkan kesan emosional: piano/p (lembut), mezzo-forte/mf (agak keras), forte/f (keras/lantang), crescendo (makin lama makin keras), dan decrescendo (makin lama makin lembut). Tempo adalah cepat lambatnya lagu: Largo/Lento (sangat lambat khidmat), Andante (sedang seperti orang berjalan), Moderato (sedang mantap), Allegro (cepat riang), dan Vivace/Presto (sangat cepat).',
        },
        {
          heading: '3. Peran Dirigen (Konduktor) & Ansambel Campuran Sederhana',
          detail:
            'Dalam sajian bersama maupun ansambel musik campuran (gabungan alat ritmis, melodis, harmonis, dan vokal), seorang dirigen bertugas memberi aba-aba masuk lagu (insetting), menjaga kestabilan tempo, mengisyaratkan perubahan dinamika, serta memberi tanda berakhirnya lagu secara serempak.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Sajian Bernyanyi Bersama, Dinamika, & Tempo Musik (Bab 3)',
          caption: 'Perbedaan unisono vs kanon vs paduan suara, simbol perubahan dinamika, dan tanda tempo baku.',
          illustrationType: 'musik',
          headers: ['Konsep Musik Bersama', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik / Kaidah', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            ['Unisono & Kanon', 'Unisono = bernyanyi bersama 1 melodi suara; Kanon = bernyanyi susul-menyusul', 'Unisono seluruh kelas menyanyikan nada sama kompak; Kanon berselisih ketukan', 'Menyanyi lagu daerah "Rek Ayo Rek" bersama (unisono); lagu kanon susul 2 bar'],
            ['Dinamika (p, mf, f)', 'Keras lembutnya bunyi suara untuk mengungkapkan rasa emosi lagu', 'p (piano, lembut), mf (agak keras), f (forte, keras lantang), ff (fortissimo)', 'Bagian refrain lagu perjuangan dinyanyikan forte (keras bersemangat)'],
            ['Crescendo & Decrescendo', 'Tanda perubahan keras-lembut bunyi secara berangsur-angsur', 'Crescendo (<) makin lama makin keras; Decrescendo (>) makin lama makin lembut', 'Aba-aba tangan dirigen mengembang ke atas mengisyaratkan crescendo'],
            ['Tempo Lagu (Largo, Andante, Allegro)', 'Ukuran kecepatan ketukan irama dalam memainkan atau menyanyikan lagu', 'Largo (sangat lambat khidmat), Andante (sedang langkah jalan), Allegro (cepat riang)', 'Lagu nasional hening cipta bertempo Largo; lagu mars bertempo Allegro'],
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
          caseTitle: 'Membaca Isyarat Tangan Dirigen',
          exampleText:
            'Saat dirigen mengangkat kedua tangan perlahan sambil melebarkan gerakan, penyanyi di kelas VII-B serempak menaikkan volume suara.',
          sasApplication:
            'Gerakan tangan mengembang ke atas mengisyaratkan dinamika crescendo (makin lama makin keras).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Unisono, Kanon, Dinamika, & Tempo',
      goldenRuleText:
        'Unisono = menyanyi bersama 1 suara (melodi sama). Kanon = menyanyi lagu sama secara susul-menyusul. Dinamika = keras-lembut suara (p, f, crescendo). Tempo = cepat-lambat lagu (Largo, Andante, Allegro).',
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
