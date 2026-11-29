import type { SubjectData } from '../types/exam';

export const bindoSubject: SubjectData = {
  id: 'bindo-7',
  code: 'BINDO-7',
  name: 'Bahasa Indonesia',
  shortName: 'Bahasa Indonesia',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Bahasa Indonesia (id-ID)',
  accentColor: '#c99e18',
  pixelBlockTheme: 'gold',
  description:
    'Modul pendamping lengkap SAS Ganjil Kelas 7 Kabupaten Sidoarjo (Kemendikbudristek): Bab I Jelajah Nusantara (Teks Deskripsi), Bab II Berkelana di Dunia Imajinasi (Puisi Rakyat & Cerita Fantasi), dan Bab III Hal yang Baik bagi Tubuh (Teks Prosedur).',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Jelajah Nusantara (Teks Deskripsi)',
      subtitle: 'Objek Khusus, Struktur 3 Bagian, Kalimat Perincian, Pancaindra, Majas, Imbuhan meN-, & EYD V',
      summary:
        'Bab I Kurikulum Merdeka mengajak siswa memahami teks deskripsi untuk menggambarkan objek khusus (seperti Pulau Lusi Sidoarjo, Pantan Terong, atau Candi Borobudur) secara konkret sehingga pembaca seolah melihat, mendengar, dan merasakannya langsung.',
      numberedPoints: [
        {
          heading: '1. Ciri Tujuan, Objek Khusus, & Struktur Teks Deskripsi',
          detail:
            'Objek teks deskripsi bersifat khusus/spesifik dan personal (bukan teori umum). Strukturnya terdiri atas 3 bagian: (a) Identifikasi / Gambaran Umum (memperkenalkan nama objek, lokasi, serta sejarah/gambaran awal); (b) Deskripsi Bagian (memerinci bagian-bagian objek berdasarkan ruang, anggota, atau proses); (c) Simpulan / Kesan Penutup (kesan umum penulis terhadap objek).'
        },
        {
          heading: '2. Kalimat Perincian & Citraan 5 Pancaindra',
          detail:
            'Kata umum diperjelas dengan kalimat perincian berisi kata konkret (contoh: "Pantai indah" diperinci menjadi "Langit jingga keemasan memantul di permukaan laut tenang disertai desiran ombak kecil menyapu pasir putih"). Cerapan pancaindra mencakup penglihatan (warna/bentuk), pendengaran (desiran ombak), penciuman ("aroma khas petis udang"), pengecapan ("sedapnya kuah lontong kupang"), dan perabaan.'
        },
        {
          heading: '3. Majas Personifikasi, Asosiasi, & Kata Sapaan',
          detail:
            'Majas personifikasi mengumpamakan benda mati atau tumbuhan seolah-olah hidup seperti manusia ("Angin pesisir Sidoarjo membelai lembut rambutku, pohon bakau menari-nari riang"). Teks deskripsi wisata/vlog juga akrab memakai kata sapaan kepada pembaca ("Hai, teman-teman!") serta kata berimbuhan meN- (kaidah peluluhan huruf K-T-S-P jika diikuti vokal, misal meN- + pesona -> memesona).'
        },
        {
          heading: '4. Kaidah EYD V: Kata Depan "di/ke/dari" & Huruf Kapital Geografi',
          detail:
            'Kata depan "di", "ke", dan "dari" yang menyatakan tempat/arah ditulis TERPISAH dari kata yang mengikutinya (contoh: "ke Pulau Lusi di Kabupaten Sidoarjo"). Berbeda dengan awalan imbuhan "di-" pembentuk kata kerja pasif yang ditulis SERANGKAI (dipotong, dibaca). Nama geografi yang diikuti nama diri ditulis huruf kapital pada awal setiap kata (Pulau Lusi, Sungai Porong, Kabupaten Sidoarjo).'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Panduan EYD V & Struktur Teks Deskripsi',
          caption: 'Membedakan penulisan kata depan tempat vs imbuhan pasif serta bagian struktur teks deskripsi.',
          illustrationType: 'deskripsi',
          headers: ['Kategori', 'Aturan Baku (EYD V / Modul)', 'Contoh Benar', 'Contoh Salah'],
          rows: [
            ['Kata Depan Tempat (di, ke)', 'Ditulis TERPISAH dari kata tempat', 'di Kabupaten Sidoarjo, ke Pulau Lusi', 'diKabupaten Sidoarjo, kepulau Lusi'],
            ['Imbuhan Pasif (di-)', 'Ditulis DIGABUNG dengan kata kerja', 'dibaca, dipotong, direbus', 'di baca, di potong'],
            ['Huruf Kapital Geografi', 'Huruf awal nama geografi + nama diri kapital', 'Pulau Lusi, Kecamatan Jabon', 'pulau lusi, kecamatan jabon'],
            ['Bagian Identifikasi', 'Memperkenalkan nama, lokasi & gambaran umum', 'Pulau Lusi terletak di muara Sungai Porong...', 'Langsung mengulas rasa makanan tanpa nama objek']
          ]
        }
      ],
      examples: [
        {
          caseTitle: 'Penerapan Identifikasi: Pulau Lusi Sidoarjo',
          exampleText:
            '"Pulau Lusi terletak di muara Sungai Porong, Kecamatan Jabon, Kabupaten Sidoarjo. Pulau wisata bahari yang terbentuk dari endapan lumpur ini menjadi destinasi ekowisata mangrove yang menawan."',
          sasApplication:
            'Paragraf ini memperkenalkan nama & letak objek sehingga termasuk bagian Identifikasi.'
        },
        {
          caseTitle: 'Penerapan Citraan Pancaindra Kuliner Daerah',
          exampleText:
            '"Aroma khas petis udang yang gurih berpadu dengan sedapnya kuah lontong kupang langsung menggugah selera makan."',
          sasApplication:
            '"Aroma khas" = indra penciuman; "gurih/sedapnya kuah" = indra pengecapan.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Objek = Khusus/Spesifik · Struktur = Identifikasi -> Deskripsi Bagian -> Simpulan · Personifikasi = Benda mati bertindak seperti manusia · Kata depan "di/ke" tempat = Selalu dipisah!'
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Berkelana di Dunia Imajinasi (Puisi Rakyat & Cerita Fantasi)',
      subtitle: 'Pantun, Syair, Gurindam, Karmina, Mantra serta Klasifikasi, Struktur, & Kebahasaan Fantasi',
      summary:
        'Bab II memadukan kekayaan sastra lama Nusantara (Puisi Rakyat: Pantun, Syair, Gurindam) dengan prosa imajinatif modern (Cerita Fantasi lintas waktu/sezaman dan total/irisan).',
      numberedPoints: [
        {
          heading: '1. Ciri Lengkap Puisi Rakyat (Pantun, Syair, Gurindam)',
          detail:
            'Pantun: 1 bait = 4 larik, 8–12 suku kata, rima silang a-b-a-b, larik 1–2 sampiran, larik 3–4 isi/pesan moral. Syair: 1 bait = 4 larik, 8–14 suku kata, rima kembar a-a-a-a, keempat larik seluruhnya merupakan isi/cerita (sering memakai konjungsi tujuan seperti "agar", "supaya"). Gurindam: 1 bait = 2 larik, rima a-a, larik 1 berisi syarat/sebab dan larik 2 berisi jawaban/akibat.'
        },
        {
          heading: '2. Pengelompokan Cerita Fantasi (Latar & Kesesuaian Dunia Nyata)',
          detail:
            'Berdasarkan latar waktu: (a) Fantasi Lintas Waktu memakai dua zaman berbeda atau lebih (contoh: pelajar SMP masa kini terlempar melalui cermin ajaib ke masa Kerajaan Majapahit); (b) Fantasi Sezaman hanya memakai satu latar zaman. Berdasarkan kesesuaian dengan kehidupan nyata: (a) Fantasi Total seluruh nama tokoh, benda, dan latar tempatnya rekaan murni pengarang (misal Narnia/Hogwarts); (b) Fantasi Irisan masih memadukan nama kota/peristiwa dunia nyata.'
        },
        {
          heading: '3. Struktur Alur & Unsur Kebahasaan Cerita Fantasi',
          detail:
            'Struktur alur: (1) Orientasi (pengenalan tokoh, watak, dan latar ajaib); (2) Komplikasi (munculnya masalah, konflik antartokoh, hingga puncak ketegangan/klimaks); (3) Resolusi (penyelesaian konflik). Ciri kebahasaan khasnya meliputi kata ganti, kata cerapan pancaindra, konjungsi urutan waktu, serta ungkapan keterkejutan ("Tiba-tiba...", "Seketika...") yang menggerakkan keajaiban cerita.'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Perbandingan 3 Jenis Puisi Rakyat Utama',
          caption: 'Perbedaan jumlah larik, pola rima akhir, dan susunan isi pada Pantun, Syair, serta Gurindam.',
          illustrationType: 'puisi',
          headers: ['Jenis Puisi Rakyat', 'Jumlah Baris/Bait', 'Pola Rima', 'Susunan & Fungsi Baris', 'Ciri Khas Tambahan'],
          rows: [
            ['Pantun', '4 larik', 'a-b-a-b', 'Baris 1–2 sampiran, Baris 3–4 isi/nasihat', 'Tiap baris 8–12 suku kata'],
            ['Syair', '4 larik', 'a-a-a-a', 'Seluruh 4 baris merupakan isi cerita', 'Memakai kata hubung tujuan (mis. "agar")'],
            ['Gurindam', '2 larik', 'a-a', 'Baris 1 syarat/sebab, Baris 2 akibat/jawaban', 'Berisi nasihat filosofis atau moral']
          ]
        }
      ],
      examples: [
        {
          caseTitle: 'Analisis Cepat Puisi Rakyat',
          exampleText:
            '"Jika hendak mengenal orang berilmu, / bertanya dan belajar tiadalah jemu."',
          sasApplication:
            'Terdiri atas 2 baris berima a-a dengan hubungan sebab-akibat ("Jika...") -> termasuk Gurindam.'
        },
        {
          caseTitle: 'Identifikasi Ungkapan Keterkejutan Cerita Fantasi',
          exampleText:
            '"Tiba-tiba, dari dalam buku kuno bersampul emas itu memancar cahaya biru menyilaukan yang menarik tubuh Raka masuk ke lembah naga!"',
          sasApplication:
            'Frasa "Tiba-tiba" merupakan penanda keterkejutan khas penggerak alur keajaiban cerita fantasi.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Pantun = 4 baris a-b-a-b (1-2 sampiran, 3-4 isi) · Syair = 4 baris a-a-a-a (semua isi) · Gurindam = 2 baris a-a (sebab-akibat) · Lintas Waktu = 2 zaman · Fantasi Total = 100% rekaan · Komplikasi = Masalah hingga klimaks.'
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Hal yang Baik bagi Tubuh (Teks Prosedur)',
      subtitle: '3 Jenis Prosedur, Struktur Wajib vs Opsional, Kalimat Imperatif, Adverbia, Temporal, & Elipsis',
      summary:
        'Bab III melatih keterampilan berpikir sistematis dan hidup sehat melalui teks prosedur: mulai dari membedakan jenis prosedur, menyusun langkah logis, hingga menyunting kalimat efektif dengan pelesapan (elipsis).',
      numberedPoints: [
        {
          heading: '1. Tujuan & 3 Jenis Teks Prosedur',
          detail:
            'Teks prosedur bertujuan memandu pembaca melakukan atau membuat sesuatu melalui urutan langkah yang tepat. Tiga jenisnya: (1) Cara Membuat Sesuatu (resep minuman jahe hangat, jus sayur, kerajinan); (2) Cara Melakukan Aktivitas (peregangan otot, mencuci tangan, menjaga posisi duduk); dan (3) Cara Menggunakan/Memainkan Alat (mesin blender, alat musik).'
        },
        {
          heading: '2. Struktur Teks Prosedur & Bagian Opsional',
          detail:
            'Struktur teks prosedur terdiri atas: (1) Judul; (2) Tujuan (pengantar umum & manfaat kegiatan, sering dibuka kalimat interogatif/tanya untuk menarik perhatian pembaca); (3) Alat dan Bahan (mencantumkan ukuran kuantitas akurat misal 200 gram, 300 ml agar hasil praktik tidak gagal — bagian ini BERSIFAT OPSIONAL pada prosedur cara melakukan aktivitas yang tidak membutuhkan perlengkapan); (4) Langkah-Langkah urut logis; dan (5) Penutup/Simpulan.'
        },
        {
          heading: '3. Kaidah Kebahasaan & Teknik Pelesapan (Elipsis)',
          detail:
            'Kebahasaan teks prosedur meliputi: (a) Kalimat imperatif/perintah dengan partikel "-lah"/"-kan" dan tanda seru ("Cucilah bayam!", "Potonglah buah apel!"); (b) Kalimat anjuran & larangan ("Sebaiknya jangan memanaskan sayur bayam berulang kali..."); (c) Konjungsi temporal urutan waktu (pertama, selanjutnya, kemudian, setelah itu, lalu, terakhir); (d) Kata keterangan (adverbia) cara ("secara perlahan"), alat ("menggunakan sendok kayu"), tujuan, serta ukuran; (e) Pelesapan (elipsis), yaitu menghilangkan pengulangan objek/subjek agar kalimat hemat namun bermakna utuh.'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Kebahasaan & Pelesapan (Elipsis) Teks Prosedur',
          caption: 'Contoh kalimat imperatif, jenis keterangan, dan perbaikan kalimat dengan teknik pelesapan.',
          illustrationType: 'prosedur',
          headers: ['Unsur Kebahasaan', 'Penjelasan Fungsi', 'Contoh Penerapan'],
          rows: [
            ['Kalimat Imperatif', 'Perintah halus/tegas memakai partikel -lah dan (!)', 'Cucilah bayam dengan air mengalir! Potonglah buah apel!'],
            ['Keterangan Cara & Alat', 'Memperjelas cara tindakan & alat yang dipakai', '"secara perlahan" (cara) · "menggunakan sendok kayu" (alat)'],
            ['Konjungsi Temporal', 'Menghubungkan tahapan langkah secara kronologis', 'pertama, selanjutnya, kemudian, setelah itu, lalu, terakhir'],
            ['Pelesapan (Elipsis)', 'Menghapus pengulangan kata agar kalimat efektif', 'Rebuslah air hingga mendidih, lalu masukkan potongan wortel!']
          ]
        }
      ],
      examples: [
        {
          caseTitle: 'Menyunting Kalimat dengan Pelesapan (Elipsis)',
          exampleText:
            'Sebelum: "Rebuslah air di dalam panci hingga mendidih. Setelah air di dalam panci mendidih, masukkan potongan wortel ke dalam air mendidih tersebut."',
          sasApplication:
            'Sesudah pelesapan: "Rebuslah air di dalam panci hingga mendidih, lalu masukkan potongan wortel!"'
        },
        {
          caseTitle: 'Mengurutkan Langkah Prosedur Acak',
          exampleText:
            'Cuci & memarkan jahe (2) -> Rebus 10 menit (4) -> Saring & tambah madu (1) -> Siap dinikmati (3).',
          sasApplication:
            'Selalu mulai dari tahap persiapan bahan mentah, proses memasak, penyaringan/finishing, lalu penyajian.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Alat & Bahan = Opsional pada aktivitas · Imperatif = Kata kerja + "-lah" + (!) · Temporal = Pertama, selanjutnya, kemudian, lalu, terakhir · Takaran Akurat = Agar hasil tepat · Elipsis = Hapus pengulangan kata.'
    }
  ],
  quickReviewPoints: [
    'Teks Deskripsi menggambarkan objek khusus (misal Pulau Lusi Sidoarjo) dengan struktur Identifikasi -> Deskripsi Bagian -> Simpulan.',
    'Majas personifikasi memanusiakan benda mati/tumbuhan; citraan pancaindra melibatkan lihat, dengar, cium, kecap, raba.',
    'Kata depan "di" dan "ke" untuk tempat selalu ditulis terpisah (di Kabupaten Sidoarjo, ke Pulau Lusi).',
    'Pantun (4 baris a-b-a-b, ada sampiran & isi), Syair (4 baris a-a-a-a, semua isi), Gurindam (2 baris a-a, syarat-akibat).',
    'Cerita Fantasi: Lintas waktu (2 zaman), Fantasi total (semua tokoh/latar rekaan murni), Komplikasi (muncul konflik hingga klimaks), ungkapan keterkejutan ("Tiba-tiba").',
    'Teks Prosedur: 3 jenis (membuat, melakukan aktivitas, memakai alat); Alat & Bahan bersifat opsional pada aktivitas.',
    'Kebahasaan Prosedur: kalimat imperatif (-lah), konjungsi temporal (lalu, kemudian), keterangan cara & alat, anjuran/larangan, pelesapan (elipsis), dan takaran akurat.'
  ],
  coreRules: [
    {
      title: 'Rumus 3 Puisi Rakyat',
      rule: 'Hitung jumlah baris + rima akhir: 2 baris (a-a) = Gurindam · 4 baris (a-b-a-b) = Pantun · 4 baris (a-a-a-a) = Syair.'
    },
    {
      title: 'Rumus Kata Depan "di" vs Imbuhan "di-"',
      rule: 'Jika diikuti nama tempat/arah (di sekolah, di Sidoarjo, ke pasar) = DIPISAH. Jika membentuk kata kerja pasif (dibaca, dipotong) = DIGABUNG.'
    },
    {
      title: 'Rumus Mengurutkan Langkah Teks Prosedur Acak',
      rule: 'Cari tahap persiapan bahan mentah (cuci/kupas/memarkan) -> proses pengolahan (rebus/aduk) -> penyaringan/penambahan pelengkap -> tahap penyajian siap dinikmati.'
    }
  ],
  sasTips: [
    {
      title: 'Trik Soal Kalimat Perincian Deskripsi',
      tip: 'Pilih opsi jawaban yang menghadirkan detail warna, suara, aroma, atau tekstur nyata yang bisa dibayangkan oleh pancaindra, bukan pernyataan informasi umum biasa.'
    },
    {
      title: 'Trik Soal Menentukan Isi Pantun vs Syair',
      tip: 'Pada pantun, langsung fokus membaca baris ke-3 dan ke-4 saja (baris 1–2 hanyalah sampiran). Pada syair, keempat barisnya merupakan satu kesatuan isi.'
    },
    {
      title: 'Trik Soal Pelesapan (Elipsis) Teks Prosedur',
      tip: 'Pilih kalimat gabungan yang ringkas menggunakan konjungsi "lalu/kemudian" tanpa mengulang objek yang sudah disebut di klausa sebelumnya.'
    }
  ],
  officialSources: [
    {
      title: 'Buku Siswa Bahasa Indonesia SMP Kelas VII (Kurikulum Merdeka)',
      publisher: 'Pusat Perbukuan Kemendikbudristek',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku paket resmi Bahasa Indonesia Kelas 7 (Bab I Jelajah Nusantara, Bab II Dunia Imajinasi, Bab III Hal Baik bagi Tubuh).'
    },
    {
      title: 'EYD V — Ejaan Bahasa Indonesia yang Disempurnakan Edisi Kelima',
      publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikbudristek',
      url: 'https://ejaan.kemdikbud.go.id/',
      description: 'Panduan resmi penulisan huruf kapital nama geografi dan kata depan di/ke sesuai EYD V.'
    },
    {
      title: 'KBBI VI Daring — Kamus Besar Bahasa Indonesia',
      publisher: 'Badan Bahasa Kemendikbudristek',
      url: 'https://kbbi.kemdikbud.go.id/',
      description: 'Rujukan baku kosakata, kata kerja imperatif, dan makna kata bahasa Indonesia.'
    }
  ],
  questions: [
    {
      id: 'bindo-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Jelajah Nusantara (Teks Deskripsi)',
      prompt:
        'Dalam Bab I tentang "Jelajah Nusantara", siswa mempelajari teks deskripsi yang bertujuan menggambarkan suatu objek wisata, benda, atau tokoh secara terperinci sehingga pembaca seolah-olah melihat, mendengar, dan merasakan langsung objek tersebut. Salah satu ciri utama objek dalam teks deskripsi adalah bersifat ....',
      options: [
        'umum dan abstrak berupa teori ilmu pengetahuan alam semata',
        'khusus atau spesifik (misalnya Pulau Lusi Sidoarjo atau Candi Borobudur)',
        'khayalan dunia sihir yang tidak mungkin dijumpai di dunia nyata',
        'langkah-langkah urutan cara memasak makanan tradisional daerah'
      ],
      correctIndex: 1,
      explanation:
        'Objek teks deskripsi bersifat khusus atau spesifik (seperti Pulau Lusi Sidoarjo atau Candi Borobudur).'
    },
    {
      id: 'bindo-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Jelajah Nusantara (Teks Deskripsi)',
      prompt:
        'Struktur teks deskripsi tersusun secara runtut agar pembaca memperoleh gambaran utuh mengenai objek yang dideskripsikan. Urutan struktur teks deskripsi yang paling tepat adalah ....',
      options: [
        'pernyataan umum -> deretan penjelas sebab-akibat -> interpretasi',
        'orientasi pengenalan -> komplikasi masalah -> resolusi akhir',
        'identifikasi (gambaran umum) -> deskripsi bagian -> simpulan/kesan',
        'tujuan kegiatan -> alat dan bahan -> langkah-langkah kerja'
      ],
      correctIndex: 2,
      explanation:
        'Struktur teks deskripsi: Identifikasi (gambaran umum) -> Deskripsi Bagian -> Simpulan/Kesan.'
    },
    {
      id: 'bindo-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Jelajah Nusantara (Teks Deskripsi)',
      prompt:
        'Perhatikan kutipan paragraf teks deskripsi berikut:\n"Pulau Lusi terletak di muara Sungai Porong, Kecamatan Jabon, Kabupaten Sidoarjo. Pulau wisata bahari yang terbentuk dari endapan lumpur ini menjadi destinasi ekowisata mangrove yang menawan di pesisir timur Sidoarjo."\nBerdasarkan struktur teks deskripsi, kutipan paragraf tersebut termasuk bagian ....',
      options: [
        'deskripsi bagian perincian sudut ruang',
        'simpulan dan kesan penutup penulis',
        'komplikasi puncak konflik cerita',
        'identifikasi (gambaran umum objek)'
      ],
      correctIndex: 3,
      explanation:
        'Paragraf tersebut memperkenalkan nama objek, lokasi, dan gambaran umum Pulau Lusi (bagian Identifikasi).'
    },
    {
      id: 'bindo-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Jelajah Nusantara (Teks Deskripsi)',
      prompt:
        'Untuk membuat gambaran objek menjadi hidup dan nyata di benak pembaca, penulis teks deskripsi menggunakan kalimat perincian yang menjelaskan kata umum menjadi kata konkret. Manakah di bawah ini kalimat perincian yang paling tepat untuk menjelaskan kalimat umum "Pantai itu sangat indah pada sore hari"?',
      options: [
        'Langit jingga keemasan memantul di permukaan air laut yang tenang disertai desiran ombak kecil menyapu pasir putih.',
        'Pantai itu merupakan salah satu tempat wisata terkenal yang dikunjungi banyak wisatawan setiap hari libur akhir pekan.',
        'Pemerintah daerah membangun berbagai fasilitas umum di sekitar kawasan pantai untuk kenyamanan pengunjung.',
        'Banyak pengunjung datang ke pantai bersama keluarga menggunakan kendaraan pribadi maupun angkutan umum.'
      ],
      correctIndex: 0,
      explanation:
        'Kalimat perincian memperjelas kata umum "indah" menjadi gambaran konkret yang diserap pancaindra.'
    },
    {
      id: 'bindo-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Jelajah Nusantara (Teks Deskripsi)',
      prompt:
        'Perhatikan kalimat berikut: "Angin pesisir Sidoarjo membelai lembut rambutku, sementara pohon-pohon bakau menari-nari riang menyambut datangnya pagi." Gaya bahasa (majas) yang digunakan pada kalimat tersebut dengan mengumpamakan angin dan pohon bakau seolah-olah berperilaku seperti manusia disebut majas ....',
      options: [
        'majas hiperbola',
        'majas personifikasi',
        'majas metafora',
        'majas ironi'
      ],
      correctIndex: 1,
      explanation:
        'Majas personifikasi mengumpamakan benda mati/tumbuhan ("angin membelai", "pohon bakau menari") seperti manusia.'
    },
    {
      id: 'bindo-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Jelajah Nusantara (Teks Deskripsi)',
      prompt:
        'Perhatikan kalimat berikut: "Aroma khas petis udang yang gurih berpadu dengan sedapnya kuah lontong kupang langsung menggugah selera makan siapa saja yang melintas di warung itu." Citraan atau cerapan pancaindra yang paling dominan digunakan penulis pada kalimat deskripsi tersebut adalah ....',
      options: [
        'indra penglihatan dan indra pendengaran',
        'indra perabaan kulit dan indra keseimbangan',
        'indra penciuman dan indra pengecapan',
        'indra pendengaran dan indra penglihatan'
      ],
      correctIndex: 2,
      explanation:
        '"Aroma khas petis udang" (penciuman) dan "sedapnya kuah lontong kupang" (pengecapan).'
    },
    {
      id: 'bindo-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Jelajah Nusantara (Teks Deskripsi)',
      prompt:
        'Perhatikan penulisan kata depan dan huruf kapital pada kalimat-kalimat di bawah ini. Kalimat yang penulisannya paling sesuai dengan kaidah ejaan bahasa Indonesia (EYD V) adalah ....',
      options: [
        'Wisatawan berkunjung kepulau Lusi dikabupaten Sidoarjo untuk melihat hutan mangrove.',
        'Wisatawan berkunjung ke pulau lusi di kabupaten sidoarjo untuk melihat hutan mangrove.',
        'Wisatawan berkunjung ke Pulau Lusi diKabupaten Sidoarjo untuk me lihat hutan mangrove.',
        'Wisatawan berkunjung ke Pulau Lusi di Kabupaten Sidoarjo untuk melihat hutan mangrove.'
      ],
      correctIndex: 3,
      explanation:
        'Kata depan "ke" dan "di" ditulis terpisah dari kata tempat, serta huruf kapital dipakai pada nama geografi (Pulau Lusi, Kabupaten Sidoarjo).'
    },
    {
      id: 'bindo-8',
      number: 8,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Dalam Bab II tentang "Berkelana di Dunia Imajinasi", siswa mempelajari tiga bentuk puisi rakyat warisan nenek moyang yaitu pantun, syair, dan gurindam. Perbedaan mencolok antara pantun dengan syair terletak pada pola rima akhir dan fungsi baris-barisnya, yaitu ....',
      options: [
        'pantun berima a-b-a-b (baris 1–2 sampiran, 3–4 isi), sedangkan syair berima a-a-a-a (semua baris isi)',
        'pantun terdiri atas 2 baris berima a-a, sedangkan syair terdiri atas 4 baris berima a-b-a-b',
        'pantun semua barisnya berupa cerita utuh, sedangkan syair memiliki sampiran pada baris pertama',
        'pantun berisi syarat dan akibat dalam dua larik, sedangkan syair berisi teka-teki jenaka'
      ],
      correctIndex: 0,
      explanation:
        'Pantun berima a-b-a-b (baris 1–2 sampiran, 3–4 isi), sedangkan syair berima a-a-a-a (semua baris merupakan isi).'
    },
    {
      id: 'bindo-9',
      number: 9,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Perhatikan puisi rakyat berikut:\n"Jika hendak mengenal orang berilmu,\nbertanya dan belajar tiadalah jemu."\nBerdasarkan ciri jumlah baris per bait (2 baris), pola rima kembar (a-a), serta hubungan sebab-akibat antara baris pertama dan baris kedua, puisi rakyat tersebut termasuk jenis ....',
      options: [
        'pantun nasihat',
        'gurindam',
        'syair sejarah',
        'karmina kilat'
      ],
      correctIndex: 1,
      explanation:
        'Gurindam terdiri atas 2 baris per bait, berima kembar a-a, dengan baris 1 syarat/sebab dan baris 2 jawaban/akibat.'
    },
    {
      id: 'bindo-10',
      number: 10,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Perhatikan bait pantun berikut:\n"Pergi ke pasar membeli pepaya,\npulangnya mampir membeli jamu.\nRajinlah belajar sepanjang masa,\nagar tercapai cita-citamu."\nPesan moral atau isi utama dari pantun tersebut terdapat pada baris ketiga dan keempat, yaitu anjuran untuk ....',
      options: [
        'pergi ke pasar membeli buah pepaya dan jamu tradisional',
        'selalu mampir ke rumah teman setiap pulang dari pasar',
        'rajin belajar sepanjang masa agar cita-cita dapat tercapai',
        'mengumpulkan berbagai jenis buah-buahan segar di rumah'
      ],
      correctIndex: 2,
      explanation:
        'Isi pantun terletak pada baris ke-3 dan ke-4, yaitu rajin belajar sepanjang masa agar tercapai cita-cita.'
    },
    {
      id: 'bindo-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Perhatikan kutipan syair berikut:\n"Wahai ananda dengarlah pesan,\nilmu dituntut janganlah bosan,\nbekal hidupmu di masa depan,\nagar selamat dalam kehidupan."\nBerdasarkan kutipan syair di atas, kalimat yang menggunakan konjungsi hubungan tujuan adalah baris keempat dengan kata penghubung ....',
      options: [
        'wahai',
        'dalam',
        'janganlah',
        'agar'
      ],
      correctIndex: 3,
      explanation:
        'Konjungsi hubungan tujuan pada kutipan syair tersebut adalah kata "agar".'
    },
    {
      id: 'bindo-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Cerita fantasi merupakan genre cerita fiksi yang menghadirkan keajaiban, keanehan, atau kemisteriusan yang tidak mungkin terjadi di dunia nyata. Apabila sebuah cerita fantasi menggunakan latar dua zaman yang berbeda (misalnya seorang pelajar SMP masa kini tiba-tiba terlempar melalui cermin ajaib ke masa Kerajaan Majapahit), cerita fantasi tersebut dikategorikan berdasarkan latar ceritanya sebagai ....',
      options: [
        'cerita fantasi latar lintas waktu',
        'cerita fantasi latar sezaman',
        'cerita fantasi total murni',
        'teks laporan observasi sejarah'
      ],
      correctIndex: 0,
      explanation:
        'Cerita fantasi dengan latar dua zaman berbeda (masa kini dan masa Kerajaan Majapahit) disebut fantasi latar lintas waktu.'
    },
    {
      id: 'bindo-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Sedangkan apabila seluruh nama tokoh, nama benda ajaib, dan nama negeri dalam sebuah cerita fantasi merupakan rekaan murni pengarang dan sama sekali tidak ada di dunia nyata (seperti Negeri Narnia atau Dunia Sihir Hogwarts), cerita fantasi tersebut termasuk kategori ....',
      options: [
        'cerita fantasi irisan',
        'cerita fantasi total',
        'teks biografi pahlawan',
        'teks deskripsi tempat wisata'
      ],
      correctIndex: 1,
      explanation:
        'Cerita fantasi total semua nama tokoh, benda, dan latar tempatnya merupakan rekaan murni pengarang.'
    },
    {
      id: 'bindo-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Struktur alur cerita fantasi terdiri atas orientasi, komplikasi, dan resolusi. Bagian dalam struktur cerita fantasi yang berisi munculnya permasalahan, pertentangan antar tokoh, hingga memuncaknya ketegangan cerita (klimaks) disebut ....',
      options: [
        'orientasi',
        'resolusi',
        'komplikasi',
        'identitas objek'
      ],
      correctIndex: 2,
      explanation:
        'Komplikasi berisi munculnya masalah hingga puncak konflik (klimaks) dalam cerita fantasi.'
    },
    {
      id: 'bindo-15',
      number: 15,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Perhatikan kutipan cerita fantasi berikut:\n"Tiba-tiba, dari dalam buku kuno bersampul emas itu memancar cahaya biru menyilaukan yang menarik tubuh Raka masuk ke sebuah lembah naga bersayap!"\nCiri kebahasaan cerita fantasi yang sangat menonjol pada penggalan kalimat tersebut untuk menggerakkan alur cerita adalah penggunaan ....',
      options: [
        'istilah teknis ilmiah dan data statistik hasil penelitian lapangan',
        'kalimat perintah langkah-langkah memasak makanan bergizi',
        'rima akhir bersilang a-b-a-b dengan pola delapan suku kata',
        'ungkapan keterkejutan ("Tiba-tiba") dan keajaiban latar fantasi'
      ],
      correctIndex: 3,
      explanation:
        'Kata "Tiba-tiba" merupakan ungkapan keterkejutan yang khas menggerakkan alur cerita fantasi.'
    },
    {
      id: 'bindo-16',
      number: 16,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Dalam Bab III tentang "Hal yang Baik bagi Tubuh", siswa mempelajari teks prosedur. Tujuan utama disusunnya sebuah teks prosedur adalah ....',
      options: [
        'memberikan panduan langkah-langkah secara urut dan tepat dalam membuat atau melakukan sesuatu',
        'menggambarkan keindahan suatu tempat wisata secara rinci dengan melibatkan pancaindra',
        'menghibur pembaca melalui kisah petualangan tokoh sakti di dunia imajinasi fantasi',
        'menjelaskan sebab-akibat terjadinya bencana alam seperti gempa bumi dan tsunami'
      ],
      correctIndex: 0,
      explanation:
        'Teks prosedur bertujuan memberikan panduan langkah-langkah secara urut dan tepat dalam membuat/melakukan sesuatu.'
    },
    {
      id: 'bindo-17',
      number: 17,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Teks prosedur dibedakan menjadi tiga jenis berdasarkan isinya, yaitu prosedur cara membuat sesuatu, prosedur cara melakukan aktivitas, dan prosedur cara menggunakan alat. Judul teks prosedur berikut yang termasuk jenis prosedur CARA MELAKUKAN AKTIVITAS adalah ....',
      options: [
        'Resep Cara Membuat Jus Sayuran Segar Penambah Daya Tahan Tubuh',
        'Langkah-Langkah Melakukan Peregangan Otot Sebelum Olahraga Pagi',
        'Panduan Cara Menggunakan Mesin Blender dengan Aman dan Awet',
        'Cara Membuat Kerajinan Tempat Pensil dari Stik Es Krim Bekas'
      ],
      correctIndex: 1,
      explanation:
        '"Langkah-Langkah Melakukan Peregangan Otot" merupakan teks prosedur cara melakukan aktivitas/gerakan.'
    },
    {
      id: 'bindo-18',
      number: 18,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Perhatikan struktur teks prosedur berikut:\n(1) Tujuan, (2) Alat dan Bahan, (3) Langkah-Langkah, (4) Penutup/Simpulan.\nPada teks prosedur jenis "Cara Melakukan Senam Pemanasan" atau "Cara Mencuci Tangan yang Benar", bagian struktur yang bersifat opsional (boleh tidak dicantumkan apabila tidak memerlukan perlengkapan khusus) adalah bagian ....',
      options: [
        'tujuan kegiatan',
        'langkah-langkah',
        'alat dan bahan',
        'judul teks prosedur'
      ],
      correctIndex: 2,
      explanation:
        'Bagian "Alat dan Bahan" bersifat opsional pada teks prosedur cara melakukan aktivitas yang tidak membutuhkan perlengkapan khusus.'
    },
    {
      id: 'bindo-19',
      number: 19,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Ciri kebahasaan paling utama yang membedakan teks prosedur dengan jenis teks lainnya adalah banyaknya penggunaan kalimat perintah (imperatif). Manakah di bawah ini contoh kalimat imperatif yang tepat digunakan dalam teks prosedur?',
      options: [
        'Sayuran hijau seperti bayam dan brokoli mengandung banyak vitamin dan zat besi bagi tubuh.',
        'Apakah kamu sudah mengonsumsi sayur dan buah segar setiap hari untuk menjaga kesehatan?',
        'Kemarin sore ibu membeli dua ikat bayam segar dan setengah kilogram wortel di pasar.',
        'Cucilah bayam dan wortel menggunakan air bersih yang mengalir hingga tidak ada tanah menempel!'
      ],
      correctIndex: 3,
      explanation:
        'Kalimat imperatif (perintah) ditandai dengan kata kerja berpartikel -lah ("Cucilah...") dan diakhiri tanda seru (!).'
    },
    {
      id: 'bindo-20',
      number: 20,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Perhatikan langkah-langkah teks prosedur membuat minuman jahe hangat yang masih acak berikut:\n(1) Saring air rebusan jahe ke dalam gelas dan tambahkan satu sendok makan madu murni.\n(2) Cuci bersih dua ruas jahe segar lalu memarkan hingga sedikit pipih.\n(3) Minuman jahe madu hangat siap dinikmati selagi hangat untuk menghangatkan tubuh.\n(4) Rebus jahe yang telah dimemarkan ke dalam 300 ml air bersih selama 10 menit hingga mendidih.\nUrutan langkah-langkah pembuatan minuman jahe hangat yang logis dan sistematis adalah ....',
      options: [
        '(2) - (4) - (1) - (3)',
        '(1) - (2) - (3) - (4)',
        '(2) - (1) - (4) - (3)',
        '(4) - (2) - (1) - (3)'
      ],
      correctIndex: 0,
      explanation:
        'Urutan logis membuat minuman jahe: cuci & memarkan jahe (2) -> rebus 10 menit (4) -> saring & tambah madu (1) -> siap dinikmati (3).'
    },
    {
      id: 'bindo-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Dalam teks prosedur sering digunakan kata keterangan (adverbia) untuk memperjelas cara, alat, tujuan, maupun ukuran kuantitas agar pembaca tidak salah mempraktikkan petunjuk. Perhatikan kalimat berikut: "Tuangkan 250 ml air hangat ke dalam gelas lalu aduk secara perlahan menggunakan sendok kayu." Jenis kata keterangan yang terdapat pada frasa "secara perlahan" dan "menggunakan sendok kayu" secara berurutan adalah ....',
      options: [
        'keterangan waktu dan keterangan tempat',
        'keterangan cara dan keterangan alat',
        'keterangan tujuan dan keterangan syarat',
        'keterangan sebab dan keterangan akibat'
      ],
      correctIndex: 1,
      explanation:
        '"Secara perlahan" adalah keterangan cara, sedangkan "menggunakan sendok kayu" adalah keterangan alat.'
    },
    {
      id: 'bindo-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Perhatikan kalimat berikut: "Sebaiknya jangan memanaskan sayur bayam berulang kali karena dapat merusak kandungan gizinya." Berdasarkan fungsinya dalam teks prosedur, kalimat tersebut merupakan jenis kalimat ....',
      options: [
        'kalimat tanya retoris',
        'kalimat berita fakta sejarah',
        'kalimat anjuran dan larangan',
        'kalimat seruan kekaguman'
      ],
      correctIndex: 2,
      explanation:
        'Kata "Sebaiknya jangan..." menunjukkan kalimat anjuran dan larangan.'
    },
    {
      id: 'bindo-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Untuk menghubungkan tahapan satu dengan tahapan berikutnya secara kronologis di dalam teks prosedur, penulis menggunakan konjungsi temporal (kata penghubung urutan waktu). Kelompok kata di bawah ini yang seluruhnya termasuk konjungsi temporal adalah ....',
      options: [
        'karena, sebab, oleh karena itu, akibatnya, sehingga',
        'meskipun, walaupun, biarpun, padahal, sedangkan',
        'dan, serta, atau, maupun, melainkan, tetapi',
        'pertama, selanjutnya, kemudian, setelah itu, lalu, terakhir'
      ],
      correctIndex: 3,
      explanation:
        'Pertama, selanjutnya, kemudian, setelah itu, lalu, dan terakhir adalah konjungsi temporal (urutan waktu).'
    },
    {
      id: 'bindo-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Perhatikan penggalan kalimat prosedur berikut:\n"Rebuslah air di dalam panci hingga mendidih. Setelah air di dalam panci mendidih, masukkan potongan wortel ke dalam air mendidih tersebut."\nApabila kalimat kedua diperbaiki menggunakan teknik pelesapan (elipsis) agar kalimat menjadi lebih efektif dan tidak mengulang kata yang sama secara berlebihan, perbaikan yang tepat adalah ....',
      options: [
        'Rebuslah air di dalam panci hingga mendidih, lalu masukkan potongan wortel!',
        'Rebuslah air di dalam panci hingga mendidih, kemudian air mendidih masukkan wortel!',
        'Rebuslah air di dalam panci hingga mendidih, panci masukkan potongan wortel!',
        'Air di dalam panci rebuslah mendidih, wortel masukkan air mendidih panci!'
      ],
      correctIndex: 0,
      explanation:
        'Pelesapan (elipsis) menghilangkan pengulangan bagian kalimat yang sama agar efektif tanpa mengubah makna.'
    },
    {
      id: 'bindo-25',
      number: 25,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Perhatikan kutipan teks berikut:\n"Setiap pagi, tubuh kita membutuhkan asupan nutrisi yang cukup setelah beristirahat semalaman. Sarapan sehat membantu meningkatkan konsentrasi belajar di sekolah serta menjaga stamina tubuh tetap bugar. Berikut ini panduan menyiapkan menu sarapan sehat dan praktis dalam waktu singkat."\nKutipan paragraf tersebut merupakan bagian struktur teks prosedur yaitu bagian ....',
      options: [
        'alat dan bahan yang diperlukan secara rinci',
        'tujuan (pengantar umum dan manfaat prosedur)',
        'langkah-langkah urutan kerja pembuatan makanan',
        'penutup berisi ucapan selamat menikmati hidangan'
      ],
      correctIndex: 1,
      explanation:
        'Paragraf pembuka tersebut berisi pengantar umum dan manfaat kegiatan (bagian Tujuan).'
    },
    {
      id: 'bindo-26',
      number: 26,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Perhatikan kalimat interogatif (kalimat tanya) pada awal sebuah teks prosedur berikut:\n"Sudahkah kalian menjaga kesehatan tulang belakang dengan posisi duduk yang benar saat belajar di kelas?"\nFungsi penggunaan kalimat interogatif pada bagian pembuka teks prosedur tersebut adalah ....',
      options: [
        'menguji kemampuan berhitung matematika pembaca sebelum memulai kegiatan',
        'membingungkan pembaca agar tidak melanjutkan membaca langkah-langkah berikutnya',
        'menarik perhatian dan mengarahkan pembaca pada topik prosedur yang akan dibahas',
        'menggantikan seluruh kalimat perintah pada bagian langkah-langkah kerja'
      ],
      correctIndex: 2,
      explanation:
        'Kalimat interogatif di awal teks prosedur berfungsi menarik perhatian dan mengarahkan pembaca pada topik pembahasan.'
    },
    {
      id: 'bindo-27',
      number: 27,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Perhatikan perbedaan mendasar antara Teks Deskripsi (Bab I) dengan Teks Prosedur (Bab III): Teks deskripsi bertujuan menggambarkan wujud suatu objek secara rinci agar pembaca seolah melihat langsung, sedangkan teks prosedur bertujuan ....',
      options: [
        'menceritakan kisah tokoh khayalan yang memiliki kekuatan sihir menembus ruang dan waktu',
        'menyampaikan nasihat kehidupan melalui baris sampiran dan isi berima silang a-b-a-b',
        'menjelaskan sejarah perjuangan pahlawan nasional dalam merebut kemerdekaan bangsa',
        'memandu pembaca melakukan atau membuat sesuatu melalui urutan langkah yang sistematis'
      ],
      correctIndex: 3,
      explanation:
        'Teks prosedur bertujuan memandu pembaca melakukan atau membuat sesuatu melalui urutan langkah sistematis.'
    },
    {
      id: 'bindo-28',
      number: 28,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Perhatikan kalimat berikut: "Potonglah buah apel menjadi beberapa bagian kecil dengan pisau tajam agar mudah dihaluskan!" Kata kerja dasar "potong" yang mendapat imbuhan partikel "-lah" pada kalimat tersebut berfungsi mengubah kata kerja menjadi bentuk ....',
      options: [
        'kata kerja imperatif (perintah halus namun tegas)',
        'kata benda abstrak penunjuk nama tempat',
        'kata sifat yang menyatakan perbandingan ukuran',
        'kata ganti orang ketiga jamak dalam dialog'
      ],
      correctIndex: 0,
      explanation:
        'Imbuhan partikel "-lah" pada kata kerja "potonglah" membentuk kata kerja imperatif (perintah).'
    },
    {
      id: 'bindo-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Di dalam penulisan teks prosedur resep makanan sehat, penulisan takaran bahan harus dicantumkan secara jelas dan akurat (misalnya: 200 gram dada ayam, 2 siung bawang putih, 1 sendok teh garam). Tujuan pencantuman ukuran kuantitas yang akurat tersebut adalah ....',
      options: [
        'agar pembaca kesulitan mencari bahan-bahan di pasar tradisional',
        'agar hasil makanan yang dibuat pembaca tepat takarannya dan tidak gagal',
        'untuk memperpanjang jumlah halaman buku resep agar terlihat tebal',
        'sebagai hiasan tulisan tanpa perlu diikuti saat mempraktikkan resep'
      ],
      correctIndex: 1,
      explanation:
        'Pencantuman ukuran kuantitas yang akurat (gram, ml, sendok) memastikan hasil praktik pembaca tepat dan berhasil.'
    },
    {
      id: 'bindo-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Melalui pembelajaran Bahasa Indonesia kelas tujuh semester ganjil (Teks Deskripsi Jelajah Nusantara, Puisi Rakyat & Cerita Fantasi, serta Teks Prosedur Hal yang Baik bagi Tubuh), keterampilan berbahasa yang dilatih bagi peserta didik adalah ....',
      options: [
        'kemampuan menghafal rumus kimia tanpa memahami isi bacaan berbahasa Indonesia',
        'kebiasaan menulis kalimat tidak baku dan mengabaikan tanda baca dalam karangan',
        'kemampuan mengamati lingkungan secara rinci, berimajinasi kreatif, dan bertindak sistematis',
        'kemampuan meniru karya tulisan orang lain tanpa mencantumkan sumber aslinya'
      ],
      correctIndex: 2,
      explanation:
        'Ketiga bab melatih kemampuan mengamati lingkungan secara rinci, berimajinasi kreatif, dan bekerja secara sistematis.'
    }
  ]
};
