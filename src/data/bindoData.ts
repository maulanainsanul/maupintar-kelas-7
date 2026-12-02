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
    'Modul pendamping lengkap SAS Ganjil Kelas 7 TA 2026/2027 Kab. Sidoarjo sesuai Buku Siswa Bahasa Indonesia Edisi Revisi Kemendikdasmen (Bab I–III): Bab I Jelajah Nusantara (Teks Deskripsi), Bab II Berkelana di Dunia Imajinasi (Puisi Rakyat & Cerita Fantasi), dan Bab III Hal yang Baik bagi Tubuh (Teks Prosedur).',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Jelajah Nusantara (Teks Deskripsi)',
      subtitle: 'Objek Khusus, Struktur Teks, Kata Konkret & Perincian, Pancaindra, Majas, Kaidah meN- (KPST), & EYD V',
      summary:
        'Bab I Kurikulum Merdeka mengajak peserta didik memahami teks deskripsi untuk melukiskan objek khusus secara nyata dan terperinci (seperti Pantan Terong di Takengon, Aceh, maupun Pulau Lusi di Sidoarjo) sehingga pembaca seolah-olah melihat, mendengar, dan merasakannya langsung.',
      numberedPoints: [
        {
          heading: '1. Ciri Tujuan, Objek Khusus, dan Struktur Teks Deskripsi',
          detail:
            'Teks deskripsi bertujuan menggambarkan suatu objek (tempat wisata, benda, makanan, atau orang) secara jelas dan terperinci. Ciri utama objek teks deskripsi ialah bersifat khusus/spesifik dan personal (misalnya Pulau Lusi Sidoarjo, Bukit Pantan Terong, atau Candi Borobudur), bukan bahasan teori umum. Strukturnya terdiri atas: (a) Judul; (b) Identifikasi / Gambaran Umum (memperkenalkan nama objek, lokasi, dan gambaran awal); (c) Deskripsi Bagian (memerinci bagian-bagian objek berdasarkan ruang, ciri fisik, atau suasana); serta (d) Simpulan / Kesan (bersifat opsional, berisi kesan umum dan pendapat penulis terhadap objek).'
        },
        {
          heading: '2. Kata Konkret, Kalimat Perincian, dan Cerapan Pancaindra',
          detail:
            'Kata konkret adalah kata yang acuannya dapat diserap oleh pancaindra (misalnya kabut, pasir putih, ombak, aroma petis). Kata umum diperjelas dengan kalimat perincian yang memuat detail konkret, misalnya kalimat umum "Pantai itu indah" diperinci menjadi "Langit jingga keemasan memantul di permukaan laut tenang disertai desiran ombak kecil menyapu pasir putih". Cerapan pancaindra meliputi penglihatan (warna/bentuk), pendengaran (desiran ombak), penciuman ("aroma khas petis udang"), pengecapan ("sedapnya kuah lontong kupang"), dan perabaan.'
        },
        {
          heading: '3. Majas Personifikasi, Majas Asosiasi (Simile), & Peluluhan meN- (KPST)',
          detail:
            'Majas personifikasi mengumpamakan benda mati atau tumbuhan seolah-olah hidup seperti manusia ("Angin pesisir Sidoarjo membelai lembut rambutku, pohon bakau menari-nari riang"), sedangkan majas asosiasi/simile membandingkan dua hal berbeda dengan kata pembanding langsung seperti "bagai", "laksana", atau "seperti" ("Air danau tenang laksana cermin kaca"). Perhatikan pula sinonim (persamaan makna), antonim (lawan makna), kata sapaan ("Hai, teman-teman!"), serta kaidah awalan meN-: huruf awal K, P, S, T LULUH jika diikuti vokal pada kata 2+ suku kata (memesona, memengaruhi, menulis), namun TIDAK luluh jika diikuti gugus konsonan (memproses, mengkritik, mentraktir); kata bersuku satu memakai menge- (mengecat, mengetik).'
        },
        {
          heading: '4. Kaidah EYD V: Kata Depan "di/ke/dari", Huruf Kapital Geografi, & Tanda Koma',
          detail:
            'Sesuai EYD Edisi V, kata depan "di", "ke", dan "dari" yang menyatakan tempat atau arah ditulis TERPISAH dari kata yang mengikutinya (contoh: "berkunjung ke Pulau Lusi di Kabupaten Sidoarjo"). Sebaliknya, awalan imbuhan "di-" pembentuk kata kerja pasif ditulis SERANGKAI (dibaca, dipotong, dilihat). Huruf kapital dipakai pada huruf pertama nama diri geografi beserta jenisnya (Pulau Lusi, Sungai Porong, Kabupaten Sidoarjo, Bukit Pantan Terong). Tanda koma dipakai di antara unsur perincian serta sebelum kata penghubung pertentangan seperti "tetapi", "melainkan", dan "sedangkan".'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Pemetaan Konsep Teks Deskripsi & Kaidah EYD V (Bab 1)',
          caption: 'Pengertian teks deskripsi, ciri objek khusus, cerapan pancaindra, peluluhan meN-, dan penulisan kata depan.',
          illustrationType: 'deskripsi',
          headers: ['Kategori Kaidah Deskripsi', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri & Aturan EYD V', 'Contoh Baku & Trik Ujian SAS'],
          rows: [
            ['Teks Deskripsi & Struktur', 'Teks melukiskan objek tertentu agar pembaca seolah melihat dan merasakan', 'Objek khusus/spesifik; struktur: Identifikasi -> Deskripsi Bagian -> Simpulan', 'Melukiskan keindahan Pulau Lusi Sidoarjo dan Pantan Terong'],
            ['Cerapan Pancaindra', 'Penggunaan kata konkret yang merangsang indra manusia secara nyata', 'Melibatkan penglihatan, pendengaran, penciuman, pengecapan, dan perabaan', '"Aroma petis udang gurih" (penciuman & kecap), "desir ombak" (dengar)'],
            ['Peluluhan meN- (K-P-S-T)', 'Awalan meN- meluluhkan huruf K, P, S, T jika diikuti vokal pada kata dasar 2+ suku', 'Luluh jika fonem vokal (K-P-S-T hilang); tetap utuh jika gugus konsonan', 'meN+pesona = memesona; meN+proses = memproses (konsonan kluster)'],
            ['Kata Depan vs Imbuhan', 'Kata depan penunjuk tempat/arah ditulis TERPISAH; awalan pasif SERANGKAI', '"di/ke/dari" pisah jika tempat; "di-" sambung jika kata kerja pasif', '"di Kabupaten Sidoarjo, ke pantai" vs "dibaca, dilihat, dipotong"'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Teks Paket Kemendikbud: "Pantan Terong yang Instagramable" & Pulau Lusi Sidoarjo',
          exampleText:
            '"Di Bukit Pantan Terong, Takengon, kabut pagi perlahan tersibak menyapa Danau Laut Tawar; sementara di muara Sungai Porong, Kecamatan Jabon, Kabupaten Sidoarjo, Pulau Lusi membentangkan ekowisata mangrove yang menawan."',
          sasApplication:
            'Paragraf ini melukiskan objek wisata khusus beserta lokasinya (Pantan Terong di Aceh & Pulau Lusi di Sidoarjo) sehingga menempati bagian Identifikasi.'
        },
        {
          caseTitle: 'Penerapan Cerapan Pancaindra Kuliner Daerah',
          exampleText:
            '"Aroma khas petis udang yang gurih berpadu dengan sedapnya kuah lontong kupang langsung menggugah selera makan."',
          sasApplication:
            '"Aroma khas" menyerap indra penciuman; "gurih dan sedapnya kuah" menyerap indra pengecapan.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Objek = Khusus/Spesifik · Struktur = Identifikasi -> Deskripsi Bagian -> Simpulan (opsional) · Personifikasi = Benda mati bertindak seperti manusia · Kata depan "di/ke" = Dipisah · Imbuhan "di-" = Digabung · meN+pesona = memesona.'
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Berkelana di Dunia Imajinasi (Puisi Rakyat & Cerita Fantasi)',
      subtitle: 'Pantun, Syair, Gurindam, Karmina, Mantra serta Klasifikasi, Struktur Alur, & Kebahasaan Cerita Fantasi',
      summary:
        'Bab II memadukan pengenalan sastra lama Nusantara berupa puisi rakyat (pantun, syair, gurindam, dan mantra) dengan teks naratif fiksi imajinatif berupa cerita fantasi (lintas waktu/sezaman dan total/irisan).',
      numberedPoints: [
        {
          heading: '1. Ciri Lengkap Puisi Rakyat (Pantun, Syair, Gurindam, Karmina, & Mantra)',
          detail:
            'Puisi rakyat adalah puisi lama yang terikat aturan bait, larik, suku kata, dan rima. (a) Pantun: 1 bait terdiri atas 4 larik (baris), 8–12 suku kata per larik, rima silang a-b-a-b, larik 1–2 disebut sampiran (pengantar rima) dan larik 3–4 merupakan isi/pesan moral. (b) Syair: 1 bait terdiri atas 4 larik, 8–14 suku kata per larik, rima kembar a-a-a-a, keempat larik seluruhnya merupakan isi cerita/nasihat (tidak ada sampiran, kerap memakai konjungsi tujuan "agar" atau "supaya"). (c) Gurindam: 1 bait terdiri atas 2 larik, umumnya 10–14 suku kata per larik, rima a-a, larik 1 berisi soal/syarat/sebab dan larik 2 berisi jawaban/akibat/perjanjian (contoh terkenal: Gurindam Dua Belas karya Raja Ali Haji). Selain itu terdapat Karmina (pantun kilat 2 larik a-a: baris 1 sampiran, baris 2 isi) serta Mantra (puisi tua dalam tradisi lisan yang dianggap memiliki daya magis/ritual).'
        },
        {
          heading: '2. Pengelompokan Cerita Fantasi (Latar Waktu & Kesesuaian Dunia Nyata)',
          detail:
            'Cerita fantasi merupakan teks narasi fiksi yang menghadirkan peristiwa ajaib, aneh, dan imajinatif yang tidak dapat ditemui di dunia nyata. Berdasarkan latar waktu ceritanya, cerita fantasi dibagi menjadi: (a) Fantasi Lintas Waktu, yaitu menggunakan dua latar zaman berbeda atau lebih (contoh: pelajar SMP masa kini terlempar melalui cermin ajaib ke zaman Kerajaan Majapahit); dan (b) Fantasi Sezaman, yaitu hanya menggunakan satu latar waktu saja. Berdasarkan kesesuaian dengan kehidupan nyata: (a) Fantasi Total, yaitu seluruh nama tokoh, benda ajaib, dan latar tempatnya merupakan rekaan murni pengarang (misal Negeri Narnia atau Hogwarts); dan (b) Fantasi Irisan, yaitu cerita berunsur keajaiban yang masih memadukan nama kota atau peristiwa dunia nyata.'
        },
        {
          heading: '3. Struktur Alur dan Ciri Kebahasaan Cerita Fantasi',
          detail:
            'Struktur alur cerita fantasi tersusun atas: (1) Orientasi (bagian pembuka berisi pengenalan tokoh, watak, latar tempat/waktu/suasana, dan awal menuju konflik); (2) Komplikasi (munculnya permasalahan, hubungan sebab-akibat antarkonflik, hingga memuncaknya ketegangan atau klimaks); dan (3) Resolusi (penyelesaian masalah atau akhir konflik, baik berakhir bahagia maupun sedih). Ciri kebahasaan khasnya mencakup penggunaan kata ganti orang, kata bermakna cerapan pancaindra untuk melukiskan latar ajaib, konjungsi penanda urutan waktu ("kemudian", "setelah itu"), kalimat langsung berdialog, serta ungkapan keterkejutan ("Tiba-tiba...", "Seketika...", "Tanpa diduga...") untuk menggerakkan keajaiban alur.'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Karakteristik Puisi Rakyat & Cerita Fantasi (Bab 2)',
          caption: 'Pengertian resmi, ciri jumlah larik/baris, pola rima, susunan isi, dan klasifikasi teks fantasi.',
          illustrationType: 'puisi',
          headers: ['Jenis Puisi Rakyat & Fantasi', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Pola, Rima, & Struktur Alur', 'Contoh Teks & Pembahasan SAS'],
          rows: [
            ['Pantun', 'Puisi lama terikat aturan bait yang berisi nasihat atau hiburan', '4 larik/bait, 8–12 suku kata, rima silang a-b-a-b, baris 1-2 sampiran, baris 3-4 isi', 'Dua baris awal pembayang bunyi; pesan budi pekerti di dua baris akhir'],
            ['Syair', 'Puisi lama berakar sastra Arab berisi cerita panjang atau petuah', '4 larik/bait, 8–14 suku kata, rima kembar a-a-a-a, semua larik berisi cerita utuh', 'Tidak ada sampiran; sering memakai konjungsi tujuan "supaya/agar"'],
            ['Gurindam', 'Puisi lama dua seuntai berisi nasihat moral dan nilai agama', '2 larik/bait, 10–14 suku kata, rima a-a, baris 1 syarat/sebab, baris 2 akibat', 'Gurindam 12 karya Raja Ali Haji: "Jika hendak mengenal orang berilmu..."'],
            ['Cerita Fantasi', 'Teks narasi fiksi imajinatif memuat keajaiban di luar kenyataan', 'Alur: Orientasi -> Komplikasi -> Resolusi; jenis: lintas waktu/sezaman & total/irisan', 'Cerita "Bola-Bola Waktu" (lintas waktu) & "Kue-Kue Mao" (fantasi total)'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Analisis Cepat Puisi Rakyat: Gurindam Dua Belas (Raja Ali Haji)',
          exampleText:
            '"Jika hendak mengenal orang berilmu, / bertanya dan belajar tiadalah jemu."',
          sasApplication:
            'Terdiri atas 2 larik berima kembar a-a ("-mu", "-mu") dengan hubungan syarat-akibat -> termasuk Gurindam (bukan karmina).'
        },
        {
          caseTitle: 'Bacaan Buku Paket Kemendikbud: "Bola-Bola Waktu" & "Kue-Kue Mao"',
          exampleText:
            '"Dalam cerita Bola-Bola Waktu, Ivan terlempar ke masa depan lewat kue ajaib untuk menolong ayahnya; sedangkan dalam Kue-Kue Mao, Mao belajar percaya diri melewati ujian sihir peri bersama Piru."',
          sasApplication:
            '"Bola-Bola Waktu" mencontohkan fantasi lintas waktu & irisan; "Kue-Kue Mao" mencontohkan fantasi total dengan tokoh peri rekaan pengarang.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Pantun = 4 larik a-b-a-b (1-2 sampiran, 3-4 isi) · Syair = 4 larik a-a-a-a (semua isi) · Gurindam = 2 larik a-a (syarat-akibat) · Lintas Waktu = 2+ zaman · Fantasi Total = 100% rekaan · Komplikasi = Masalah hingga klimaks.'
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Hal yang Baik bagi Tubuh (Teks Prosedur)',
      subtitle: '3 Jenis Prosedur, Struktur Wajib vs Opsional, Kalimat Imperatif, Adverbia, Temporal, & Pelesapan (Elipsis)',
      summary:
        'Bab III melatih peserta didik memahami dan menyusun teks prosedur bertema pola hidup sehat: mengenali jenis prosedur, menentukan bagian struktur wajib dan opsional, mengurutkan langkah logis, serta menyunting kalimat efektif dengan teknik pelesapan.',
      numberedPoints: [
        {
          heading: '1. Tujuan dan 3 Jenis Teks Prosedur',
          detail:
            'Teks prosedur bertujuan memandu pembaca melakukan atau membuat sesuatu melalui urutan langkah yang sistematis dan tepat. Berdasarkan isinya, teks prosedur terbagi atas tiga jenis: (1) Cara Membuat Sesuatu (seperti resep minuman jahe hangat, jus sayuran sehat, atau kerajinan tangan); (2) Cara Melakukan Suatu Aktivitas (seperti langkah peregangan otot, senam pagi, atau menjaga posisi duduk yang benar); dan (3) Cara Menggunakan/Memainkan Suatu Alat (seperti cara mengoperasikan blender atau memainkan angklung).'
        },
        {
          heading: '2. Struktur Teks Prosedur dan Bagian yang Bersifat Opsional',
          detail:
            'Struktur teks prosedur tersusun atas: (1) Judul; (2) Tujuan (pengantar umum dan manfaat kegiatan, kerap dibuka dengan kalimat interogatif/tanya untuk menarik perhatian pembaca); (3) Alat dan Bahan (memuat daftar perlengkapan beserta ukuran/kuantitas akurat seperti 200 gram atau 300 ml agar hasil praktik tepat dan tidak gagal — bagian ini BERSIFAT OPSIONAL pada prosedur cara melakukan aktivitas yang tidak membutuhkan perlengkapan khusus, misalnya peregangan otot atau menjaga posisi duduk); (4) Langkah-Langkah (tahapan urut secara kronologis); dan (5) Penutup/Simpulan (bersifat opsional, berisi ucapan selamat atau ajakan mempraktikkan).'
        },
        {
          heading: '3. Kaidah Kebahasaan, Kalimat Aktif–Pasif, & Teknik Pelesapan (Elipsis)',
          detail:
            'Unsur kebahasaan teks prosedur meliputi: (a) Kalimat perintah (imperatif) berpola predikat-objek menggunakan kata kerja dasar berpartikel "-lah", "-kan", atau "-i" diakhiri tanda seru ("Cucilah bayam!", "Potonglah buah apel!"); (b) Kalimat aktif-pasif serta kalimat anjuran dan larangan ("Sebaiknya jangan memanaskan bayam berulang kali")—bedakan pernyataan fakta (takaran/data terukur: "200 gram jahe") dengan opini/kesan ("rasanya paling nikmat"); (c) Konjungsi temporal urutan waktu (pertama, selanjutnya, kemudian, setelah itu, lalu, terakhir); (d) Kata keterangan (adverbia) cara ("secara perlahan"), alat ("menggunakan sendok kayu"), tujuan ("agar halus"), dan kuantitas; serta (e) Pelesapan (elipsis), yaitu menghilangkan pengulangan frasa yang sama pada kalimat majemuk agar kalimat efektif.'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Struktur & Ciri Kebahasaan Teks Prosedur (Bab 3)',
          caption: 'Pengertian baku, ciri kalimat imperatif, jenis adverbia, konjungsi temporal, dan teknik pelesapan (elipsis).',
          illustrationType: 'prosedur',
          headers: ['Unsur Teks Prosedur', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Kaidah Bahasa & Syarat', 'Contoh Kalimat Efektif & Trik SAS'],
          rows: [
            ['Teks Prosedur & Struktur', 'Teks memandu pembaca membuat atau melakukan sesuatu secara runtut', 'Struktur: Judul, Tujuan, Alat & Bahan (opsional pada aktivitas gerak), Langkah, Penutup', 'Panduan peregangan otot kelas tidak memerlukan alat bahan khusus'],
            ['Kalimat Imperatif', 'Kalimat perintah/instruksi tindakan yang tegas dan lugas', 'Memakai kata kerja dasar berakhiran partikel -lah, -kan, -i dan diakhiri tanda seru (!)', '"Rebuslah air hingga mendidih!", "Potonglah buah apel!"'],
            ['Konjungsi Temporal & Adverbia', 'Kata penghubung urutan waktu dan kata keterangan pelengkap', 'Menunjukkan kronologi langkah dan keterangan alat, cara, tujuan, takaran akurat', '"Pertama, selanjutnya, kemudian", "secara perlahan", "200 gram"'],
            ['Pelesapan (Elipsis)', 'Teknik menghilangkan kata/frasa yang berulang pada kalimat majemuk', 'Mencegah kalimat bertele-tele tanpa mengubah keutuhan maksud instruksi', '"Rebus air hingga mendidih, lalu masukkan wortel!" (kata air dilesapkan)'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Bacaan Buku Paket Kemendikbud: "Tip Sehat dan Bugar" & "Tetap Rileks Saat di Kelas"',
          exampleText:
            '"Pada teks Tip Sehat dan Bugar pada Masa Remaja serta panduan peregangan otot Tetap Rileks Saat di Kelas, pembaca dipandu melakukan aktivitas sehat tanpa bahan masakan rumit."',
          sasApplication:
            'Karena memandu aktivitas fisik/kebiasaan sehat tanpa perlengkapan khusus, bagian Alat dan Bahan bersifat opsional pada teks prosedur tersebut.'
        },
        {
          caseTitle: 'Menyunting Kalimat dengan Pelesapan (Elipsis)',
          exampleText:
            'Sebelum disunting: "Rebuslah air di dalam panci hingga mendidih. Setelah air di dalam panci mendidih, masukkan potongan wortel ke dalam air mendidih tersebut."',
          sasApplication:
            'Sesudah pelesapan: "Rebuslah air di dalam panci hingga mendidih, lalu masukkan potongan wortel!"'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Alat & Bahan = Opsional pada aktivitas tanpa alat · Imperatif = Kata kerja + "-lah" + (!) · Temporal = Pertama, selanjutnya, kemudian, lalu, terakhir · Takaran Akurat = Hasil tepat · Elipsis = Hilangkan pengulangan kata.'
    }
  ],
  quickReviewPoints: [
    'Teks Deskripsi melukiskan objek khusus/spesifik (seperti Pantan Terong dan Pulau Lusi Sidoarjo) dengan struktur Judul -> Identifikasi -> Deskripsi Bagian -> Simpulan (opsional).',
    'Kalimat perincian memperjelas kata umum melalui kata konkret yang dapat diserap pancaindra (penglihatan, pendengaran, penciuman, pengecapan, perabaan).',
    'Majas personifikasi memanusiakan benda mati/tumbuhan; huruf awal K, P, S, T luluh dengan awalan meN- jika diikuti vokal pada kata 2+ suku kata (memesona, memengaruhi), tetapi utuh jika diikuti gugus konsonan (memproses).',
    'Kata depan "di", "ke", dan "dari" untuk tempat/arah ditulis terpisah (di Kabupaten Sidoarjo, ke Pulau Lusi), sedangkan imbuhan pasif "di-" ditulis serangkai (dibaca, dipotong).',
    'Puisi Rakyat: Pantun (4 larik a-b-a-b, 8–12 suku kata, 1–2 sampiran & 3–4 isi), Syair (4 larik a-a-a-a, 8–14 suku kata, semua isi), Gurindam (2 larik a-a, 10–14 suku kata, syarat-akibat).',
    'Cerita Fantasi: Lintas waktu (2+ zaman) vs Sezaman; Fantasi total (rekaan murni) vs Irisan; Struktur Orientasi -> Komplikasi -> Resolusi; serta ciri ungkapan keterkejutan ("Tiba-tiba").',
    'Teks Prosedur: 3 jenis (cara membuat, melakukan aktivitas, memakai alat); bagian Alat & Bahan bersifat opsional pada aktivitas tanpa perlengkapan khusus; memakai kalimat imperatif (-lah), temporal, adverbia cara/alat, anjuran/larangan, takaran akurat, dan pelesapan (elipsis).'
  ],
  coreRules: [
    {
      title: 'Rumus Cepat Membedakan 3 Puisi Rakyat',
      rule: 'Hitung jumlah larik + pola rima akhir: 2 larik berima a-a (hubungan sebab-akibat) = Gurindam · 4 larik berima a-b-a-b (baris 1–2 sampiran, 3–4 isi) = Pantun · 4 larik berima a-a-a-a (semua isi) = Syair.'
    },
    {
      title: 'Rumus Kata Depan "di" vs Imbuhan Pasif "di-"',
      rule: 'Jika diikuti nama tempat atau arah (di sekolah, di Kabupaten Sidoarjo, ke Pulau Lusi) = DIPISAH. Jika membentuk kata kerja pasif yang bisa diubah menjadi meN- (dibaca -> membaca, dipotong -> memotong) = DIGABUNG.'
    },
    {
      title: 'Rumus Mengurutkan Langkah Teks Prosedur Acak',
      rule: 'Ikuti alur kronologis: persiapan bahan mentah (cuci/kupas/memarkan) -> proses pengolahan (rebus/aduk/masak) -> penyaringan atau penambahan pelengkap -> tahap penyajian siap dinikmati.'
    }
  ],
  sasTips: [
    {
      title: 'Trik Soal Kalimat Perincian & Pancaindra Deskripsi',
      tip: 'Pilih kalimat yang menghadirkan detail konkret berupa warna, suara, aroma, rasa, atau sentuhan nyata yang bisa dibayangkan langsung oleh pembaca, bukan pernyataan informasi umum biasa.'
    },
    {
      title: 'Trik Soal Menentukan Pesan Pantun vs Syair vs Gurindam',
      tip: 'Pada pantun, fokuslah membaca larik ke-3 dan ke-4 saja karena larik 1–2 hanyalah sampiran. Pada syair dan gurindam, seluruh lariknya adalah isi yang saling berkaitan.'
    },
    {
      title: 'Trik Soal Pelesapan (Elipsis) dalam Teks Prosedur',
      tip: 'Pilih kalimat majemuk gabungan yang ringkas menggunakan konjungsi urutan ("lalu" atau "kemudian") dengan menghilangkan frasa objek/tempat yang berulang-ulang.'
    }
  ],
  officialSources: [
    {
      title: 'Bahasa Indonesia untuk SMP/MTs Kelas VII Edisi Revisi (Eugenia Rakhma Subarna, Sofie Dewayani, Cicilia Erni Setyowati)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Paket Resmi Edisi Revisi Terbaru TA 2026/2027 arahan Dindikbud Kab. Sidoarjo (Bab I Jelajah Nusantara, Bab II Berkelana di Dunia Imajinasi, Bab III Hal yang Baik bagi Tubuh).'
    },
    {
      title: 'EYD V — Ejaan Bahasa Indonesia yang Disempurnakan Edisi Kelima',
      publisher: 'Badan Pengembangan dan Pembinaan Bahasa Kemendikbudristek',
      url: 'https://ejaan.kemdikbud.go.id/',
      description: 'Panduan resmi huruf kapital nama geografi, tanda koma, kata depan (di, ke, dari), awalan meN-, dan pelesapan kalimat.'
    },
    {
      title: 'Rangkuman Bahasa Indonesia Kelas 7: Teks Deskripsi, Puisi Rakyat, & Prosedur',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping struktur teks deskripsi, ciri pantun/syair/gurindam, majas asosiasi/personifikasi, cerita fantasi, dan teks prosedur.'
    },
    {
      title: 'Materi Kebahasaan SMP & Literasi AKM Pusmendik',
      publisher: 'Zenius Education Blog (zenius.net)',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel pengayaan analisis struktur teks, kalimat inversi/ajakan, infografik gizi, serta latihan soal literasi membaca.'
    }
  ],
  questions: [
    {
      id: 'bindo-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Jelajah Nusantara (Teks Deskripsi)',
      prompt:
        'Dalam Bab I tentang "Jelajah Nusantara", peserta didik mempelajari teks deskripsi yang bertujuan menggambarkan suatu objek wisata, benda, atau tokoh secara terperinci sehingga pembaca seolah-olah melihat, mendengar, dan merasakan langsung objek tersebut. Salah satu ciri utama objek dalam teks deskripsi adalah bersifat ....',
      options: [
        'umum dan abstrak berupa teori ilmu pengetahuan alam murni',
        'khusus serta spesifik seperti Pulau Lusi atau Candi Borobudur',
        'khayalan dunia sihir yang tidak dijumpai di dunia nyata',
        'langkah berurutan cara memasak makanan tradisional daerah Nusantara'
      ],
      correctIndex: 1,
      explanation:
        'Sesuai Buku Siswa Bahasa Indonesia Kelas VII Bab I, objek yang digambarkan dalam teks deskripsi bersifat khusus/spesifik dan personal (seperti Pantan Terong di Aceh atau Pulau Lusi di Sidoarjo), bukan gagasan umum atau langkah prosedural.'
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
        'Struktur teks deskripsi terdiri atas Identifikasi (gambaran umum tentang nama/lokasi objek), Deskripsi Bagian (perincian ciri fisik atau suasana objek), dan Simpulan/Kesan penutup. (Catatan: pernyataan umum-deretan penjelas adalah teks eksplanasi; orientasi-komplikasi-resolusi adalah teks narasi; tujuan-alat-langkah adalah teks prosedur).'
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
        'Paragraf tersebut baru memperkenalkan nama objek (Pulau Lusi), letak geografisnya (Kecamatan Jabon, Kabupaten Sidoarjo), serta gambaran umum asal terbentuknya, sehingga termasuk bagian Identifikasi.'
    },
    {
      id: 'bindo-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Jelajah Nusantara (Teks Deskripsi)',
      prompt:
        'Untuk membuat gambaran objek menjadi hidup dan nyata di benak pembaca, penulis teks deskripsi menggunakan kalimat perincian yang menjelaskan kata umum menjadi kata konkret. Manakah di bawah ini kalimat perincian yang paling tepat untuk menjelaskan kalimat umum "Pantai itu sangat indah pada sore hari"?',
      options: [
        'Langit jingga keemasan memantul di air laut tenang disertai debur ombak lembut menyapu pasir.',
        'Pantai itu merupakan destinasi wisata populer yang selalu ramai dikunjungi warga setiap akhir pekan.',
        'Pemerintah daerah membangun berbagai sarana fasilitas umum di sekitar kawasan wisata untuk pengunjung.',
        'Banyak wisatawan datang berlibur bersama keluarga menuju pantai memakai kendaraan pribadi maupun bus.'
      ],
      correctIndex: 0,
      explanation:
        'Kalimat perincian memperjelas kata umum ("indah") menggunakan kata-kata konkret yang dapat diserap pancaindra: warna ("langit jingga keemasan", "pasir") dan suara ("debur ombak lembut"). Pilihan lain hanya memaparkan informasi umum tentang kunjungan wisata dan fasilitas.'
    },
    {
      id: 'bindo-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Jelajah Nusantara (Teks Deskripsi)',
      prompt:
        'Perhatikan kalimat berikut: "Angin pesisir Sidoarjo membelai lembut rambutku, sementara pohon-pohon bakau menari-nari riang menyambut datangnya pagi." Gaya bahasa (majas) yang digunakan pada kalimat tersebut dengan mengumpamakan angin dan pohon bakau seolah-olah berperilaku seperti manusia disebut ....',
      options: [
        'majas hiperbola',
        'majas personifikasi',
        'majas metafora',
        'majas litotes'
      ],
      correctIndex: 1,
      explanation:
        'Majas personifikasi adalah gaya bahasa yang menggambarkan benda mati atau tumbuhan seolah-olah memiliki sifat, perasaan, atau perilaku manusia, seperti "angin membelai lembut" dan "pohon bakau menari-nari riang".'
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
        'Frasa "aroma khas petis udang" menggambarkan cerapan indra penciuman (pembau), sedangkan "yang gurih" dan "sedapnya kuah lontong kupang" menggambarkan cerapan indra pengecapan (perasa lidah).'
    },
    {
      id: 'bindo-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Jelajah Nusantara (Teks Deskripsi)',
      prompt:
        'Perhatikan tabel suntingan kaidah EYD Edisi V pada kalimat deskripsi di bawah ini! Kalimat nomor berapakah yang seluruh penulisan kata depan, imbuhan, dan huruf kapital geografisnya SUDAH BENAR?',
      questionTable: {
        title: 'Uji Sunting Ejaan EYD V — Bab 1 Jelajah Nusantara',
        subtitle: 'Cek Kata Depan (di/ke), Imbuhan Pasif (di-), dan Kapital Geografi',
        illustrationVariant: 'gold',
        headers: ['Kode', 'Kalimat Hasil Suntingan'],
        rows: [
          ['Kalimat 1', 'Wisatawan berkunjung kepulau Lusi dikabupaten Sidoarjo untuk me lihat bakau.'],
          ['Kalimat 2', 'Wisatawan berkunjung ke pulau lusi di kabupaten sidoarjo untuk melihat bakau.'],
          ['Kalimat 3', 'Wisatawan berkunjung ke Pulau Lusi diKabupaten Sidoarjo untuk di lihat bakau.'],
          ['Kalimat 4', 'Wisatawan berkunjung ke Pulau Lusi di Kabupaten Sidoarjo untuk melihat bakau.'],
        ],
      },
      options: [
        'Kalimat 1 sesuai EYD V',
        'Kalimat 2 sesuai EYD V',
        'Kalimat 3 sesuai EYD V',
        'Kalimat 4 sesuai EYD V'
      ],
      correctIndex: 3,
      explanation:
        'Sesuai EYD V: kata depan "ke" dan "di" ditulis terpisah ("ke Pulau Lusi", "di Kabupaten Sidoarjo"), huruf kapital dipakai pada nama diri geografi beserta jenisnya ("Pulau Lusi", "Kabupaten Sidoarjo"), dan awalan "me-" ditulis serangkai ("melihat").'
    },
    {
      id: 'bindo-8',
      number: 8,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Dalam Bab II tentang "Berkelana di Dunia Imajinasi", peserta didik mempelajari tiga bentuk puisi rakyat warisan sastra Nusantara, yaitu pantun, syair, dan gurindam. Perbedaan mencolok antara pantun dengan syair terletak pada pola rima akhir dan fungsi baris-barisnya, yaitu ....',
      options: [
        'pantun berima a-b-a-b (baris 1–2 sampiran, 3–4 isi), syair berima a-a-a-a (semua baris isi)',
        'pantun terdiri atas 2 baris berima a-a, sedangkan syair terdiri atas 4 baris berima a-b-a-b',
        'pantun semua barisnya berupa cerita utuh, sedangkan syair memiliki sampiran di baris awal',
        'pantun berisi syarat dan akibat dalam dua larik, sedangkan syair berisi teka-teki jenaka'
      ],
      correctIndex: 0,
      explanation:
        'Baik pantun maupun syair sama-sama terdiri atas 4 larik per bait. Perbedaannya: pantun berima silang a-b-a-b dengan larik 1–2 sebagai sampiran dan larik 3–4 sebagai isi, sedangkan syair berima kembar a-a-a-a dan keempat lariknya seluruhnya merupakan isi cerita/nasihat.'
    },
    {
      id: 'bindo-9',
      number: 9,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Perhatikan puisi rakyat berikut:\n"Jika hendak mengenal orang berilmu,\nbertanya dan belajar tiadalah jemu."\nBerdasarkan ciri jumlah baris per bait (2 larik), pola rima kembar (a-a), serta hubungan sebab-akibat antara baris pertama dan baris kedua, puisi rakyat tersebut termasuk jenis ....',
      options: [
        'pantun nasihat',
        'gurindam nasihat',
        'syair sejarah',
        'karmina kilat'
      ],
      correctIndex: 1,
      explanation:
        'Kutipan dari Gurindam Dua Belas karya Raja Ali Haji tersebut termasuk gurindam karena terdiri atas 2 larik berima kembar a-a ("-mu", "-mu"), dengan larik pertama berisi syarat/sebab ("Jika hendak...") dan larik kedua berisi jawaban/akibat. (Pada karmina, larik pertama hanya sampiran, bukan syarat-akibat).'
    },
    {
      id: 'bindo-10',
      number: 10,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Perhatikan tabel perbandingan ciri tiga jenis puisi rakyat di bawah ini! Isian yang paling tepat untuk kolom bertanda [X] pada jenis Pantun adalah ....',
      questionTable: {
        title: 'Tabel Ciri Baku Puisi Rakyat Nusantara',
        subtitle: 'Bab 2 Bahasa Indonesia Kurikulum Merdeka',
        illustrationVariant: 'emerald',
        headers: ['Jenis Puisi Rakyat', 'Jumlah Larik', 'Pola Rima', 'Susunan Isi & Sampiran'],
        rows: [
          ['Pantun', '4 larik / bait', 'a-b-a-b', '[ ... X ... ]'],
          ['Syair', '4 larik / bait', 'a-a-a-a', 'Keempat larik seluruhnya merupakan isi cerita'],
          ['Gurindam', '2 larik / bait', 'a-a', 'Larik 1 syarat/sebab; larik 2 jawaban/akibat'],
        ],
      },
      options: [
        'Larik 1–2 isi cerita; larik 3–4 sampiran',
        'Larik 1–2 syarat; larik 3–4 akibat hukum',
        'Larik 1–2 sampiran; larik 3–4 isi amanat',
        'Keempat lariknya bebas tanpa aturan rima'
      ],
      correctIndex: 2,
      explanation:
        'Pada pantun, larik ke-1 dan ke-2 berfungsi sebagai sampiran pengantar rima, sedangkan pesan atau isi pantun terdapat pada larik ke-3 dan ke-4.'
    },
    {
      id: 'bindo-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Perhatikan kutipan syair berikut:\n"Wahai ananda dengarlah pesan,\nilmu dituntut janganlah bosan,\nbekal hidupmu di masa depan,\nagar selamat dalam kehidupan."\nBerdasarkan kutipan syair di atas, baris keempat menggunakan konjungsi (kata penghubung) hubungan tujuan berupa kata ....',
      options: [
        'kata seru: wahai',
        'kata depan: dalam',
        'larangan: janganlah',
        'kata tujuan: agar'
      ],
      correctIndex: 3,
      explanation:
        'Kata "agar" (seperti halnya "supaya" dan "untuk") merupakan konjungsi hubungan tujuan dalam Bahasa Indonesia. Adapun "wahai" ialah kata seru/sapaan, "dalam" ialah kata depan, dan "janganlah" ialah kata larangan.'
    },
    {
      id: 'bindo-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Cerita fantasi merupakan genre cerita fiksi yang menghadirkan keajaiban, keanehan, atau kemisteriusan yang tidak terjadi di dunia nyata. Apabila sebuah cerita fantasi menggunakan latar dua zaman yang berbeda (misalnya seorang pelajar SMP masa kini tiba-tiba terlempar melalui cermin ajaib ke masa Kerajaan Majapahit), cerita fantasi tersebut dikategorikan berdasarkan latar waktunya sebagai ....',
      options: [
        'cerita fantasi latar lintas waktu',
        'cerita fantasi latar sezaman',
        'cerita fantasi total murni',
        'teks laporan observasi sejarah'
      ],
      correctIndex: 0,
      explanation:
        'Berdasarkan latar waktu dalam Buku Paket Bahasa Indonesia Kelas VII, cerita fantasi dibagi menjadi latar sezaman (satu latar waktu) dan latar lintas waktu (menggunakan dua latar zaman berbeda atau lebih, seperti masa kini dan masa Kerajaan Majapahit).'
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
        'Berdasarkan kesesuaiannya dengan kehidupan nyata, cerita fantasi terbagi menjadi fantasi total (seluruh nama tokoh, objek, dan latar tempat merupakan rekaan murni pengarang) dan fantasi irisan (masih memakai nama tempat atau peristiwa yang ada di dunia nyata).'
    },
    {
      id: 'bindo-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Berkelana di Dunia Imajinasi (Puisi Rakyat & Fantasi)',
      prompt:
        'Struktur alur cerita fantasi terdiri atas orientasi, komplikasi, dan resolusi. Bagian dalam struktur cerita fantasi yang berisi munculnya permasalahan, pertentangan antartokoh, hingga memuncaknya ketegangan cerita (klimaks) disebut ....',
      options: [
        'orientasi awal',
        'resolusi akhir',
        'komplikasi alur',
        'identifikasi objek'
      ],
      correctIndex: 2,
      explanation:
        'Orientasi adalah bagian pengenalan tokoh dan latar; Komplikasi adalah bagian berkembangnya masalah dan konflik hingga mencapai klimaks; dan Resolusi adalah penyelesaian masalah pada akhir cerita.'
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
        'Salah satu ciri kebahasaan utama cerita fantasi adalah penggunaan kata atau ungkapan keterkejutan ("Tiba-tiba", "Seketika") untuk memicu peristiwa ajaib serta menggerakkan alur cerita ke dalam konflik.'
    },
    {
      id: 'bindo-16',
      number: 16,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Dalam Bab III tentang "Hal yang Baik bagi Tubuh", peserta didik mempelajari teks prosedur. Tujuan utama disusunnya sebuah teks prosedur adalah ....',
      options: [
        'memberikan panduan langkah urut dalam membuat atau melakukan suatu hal',
        'menggambarkan keindahan suatu wisata alam secara rinci memakai pancaindra',
        'menghibur pembaca lewat petualangan tokoh sakti di dunia imajinasi',
        'menjelaskan sebab-akibat peristiwa bencana alam seperti gempa bumi dan tsunami'
      ],
      correctIndex: 0,
      explanation:
        'Teks prosedur disusun untuk membimbing atau memandu pembaca melakukan suatu kegiatan, membuat sesuatu, atau mengoperasikan alat melalui tahapan langkah yang urut, jelas, dan tepat.'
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
        '"Langkah-Langkah Melakukan Peregangan Otot Sebelum Olahraga Pagi" memandu cara melakukan suatu aktivitas fisik/kegiatan. (Opsi A dan D merupakan prosedur cara membuat sesuatu, sedangkan opsi C merupakan prosedur cara menggunakan alat).'
    },
    {
      id: 'bindo-18',
      number: 18,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Perhatikan struktur teks prosedur berikut:\n(1) Tujuan, (2) Alat dan Bahan, (3) Langkah-Langkah, (4) Penutup/Simpulan.\nPada teks prosedur jenis "Cara Melakukan Senam Pemanasan" atau "Cara Menjaga Posisi Duduk yang Benar", bagian struktur yang bersifat opsional (boleh tidak dicantumkan apabila tidak memerlukan perlengkapan khusus) adalah bagian ....',
      options: [
        'tujuan kegiatan',
        'langkah-langkah',
        'alat dan bahan',
        'judul teks prosedur'
      ],
      correctIndex: 2,
      explanation:
        'Pada teks prosedur cara melakukan aktivitas yang tidak membutuhkan bahan olahan atau peralatan khusus (seperti senam pemanasan dan menjaga posisi duduk), bagian "Alat dan Bahan" (serta "Penutup") bersifat opsional, berbeda dari resep masakan atau pembuatan kerajinan.'
    },
    {
      id: 'bindo-19',
      number: 19,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Ciri kebahasaan paling utama yang membedakan teks prosedur dengan jenis teks lainnya adalah banyaknya penggunaan kalimat perintah (imperatif). Manakah di bawah ini contoh kalimat imperatif yang tepat digunakan dalam teks prosedur?',
      options: [
        'Sayuran hijau seperti bayam dan brokoli mengandung banyak vitamin bagi kesehatan tubuh.',
        'Apakah kamu rutin mengonsumsi buah dan sayuran segar setiap pagi sebelum berangkat?',
        'Kemarin sore ibu membeli dua ikat bayam segar dan wortel di pasar tradisional.',
        'Cucilah bayam dan wortel memakai air mengalir hingga tidak ada tanah menempel!'
      ],
      correctIndex: 3,
      explanation:
        'Kalimat imperatif (perintah) pada teks prosedur umumnya berpola inversi dengan kata kerja dasar berpartikel "-lah" ("Cucilah...") serta diakhiri tanda seru (!). Pilihan lain berturut-turut ialah kalimat deklaratif/berita (A & C) dan interogatif/tanya (B).'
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
        'Urutan logis pembuatan minuman jahe dimulai dari persiapan bahan (2: cuci dan memarkan jahe), perebusan (4: rebus selama 10 menit), penyaringan & penambahan madu (1), hingga tahap akhir penyajian (3: siap dinikmati).'
    },
    {
      id: 'bindo-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Perhatikan tabel analisis unsur kebahasaan teks prosedur di bawah ini! Jenis adverbia (kata keterangan) yang tepat untuk mengisi kotak [P] dan [Q] secara berurutan adalah ....',
      questionTable: {
        title: 'Identifikasi Kata Keterangan (Adverbia) Teks Prosedur',
        subtitle: 'Bab 3 Hal yang Baik bagi Tubuh Kelas VII',
        illustrationVariant: 'copper',
        headers: ['Frasa dalam Kalimat Prosedur', 'Fungsi Penjelas', 'Jenis Keterangan'],
        rows: [
          ['"aduk adonan secara perlahan"', 'Menjelaskan cara melakukan langkah', '[ ... P ... ]'],
          ['"menggunakan sendok kayu bersih"', 'Menjelaskan benda sarana pengaduk', '[ ... Q ... ]'],
          ['"selama sepuluh menit tepat"', 'Menjelaskan durasi lama waktu', 'Keterangan waktu'],
        ],
      },
      options: [
        'keterangan waktu dan keterangan tempat',
        'keterangan cara dan keterangan alat',
        'keterangan tujuan dan keterangan syarat',
        'keterangan sebab dan keterangan akibat'
      ],
      correctIndex: 1,
      explanation:
        'Frasa "secara perlahan" menjawab pertanyaan "bagaimana cara mengaduknya" (keterangan cara), sedangkan "menggunakan sendok kayu" menunjukkan sarana/benda yang dipakai untuk melakukan tindakan (keterangan alat).'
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
        'Penggunaan kata "sebaiknya" menunjukkan anjuran/saran, sedangkan kata "jangan" menyatakan larangan agar pembaca menghindari kesalahan yang merugikan hasil praktik.'
    },
    {
      id: 'bindo-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Untuk menghubungkan tahapan satu dengan tahapan berikutnya secara kronologis di dalam teks prosedur, penulis menggunakan konjungsi temporal (kata penghubung urutan waktu). Kelompok kata di bawah ini yang seluruhnya termasuk konjungsi temporal adalah ....',
      options: [
        'karena, sebab, akibatnya, dan sehingga',
        'meskipun, walaupun, padahal, dan sedangkan',
        'dan, serta, maupun, dan tetapi',
        'pertama, selanjutnya, kemudian, dan terakhir'
      ],
      correctIndex: 3,
      explanation:
        'Kata "pertama, selanjutnya, kemudian, setelah itu, lalu, terakhir" merupakan penanda urutan waktu (konjungsi temporal). Adapun "karena/sebab" adalah konjungsi kausalitas (sebab-akibat), dan "meskipun/walaupun" adalah konjungsi konsesif (pertentangan).'
    },
    {
      id: 'bindo-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Perhatikan penggalan kalimat prosedur berikut:\n"Rebuslah air di dalam panci hingga mendidih. Setelah air di dalam panci mendidih, masukkan potongan wortel ke dalam air mendidih tersebut."\nApabila kalimat kedua diperbaiki menggunakan teknik pelesapan (elipsis) agar kalimat menjadi lebih efektif dan tidak mengulang kata yang sama secara berlebihan, perbaikan yang paling tepat adalah ....',
      options: [
        'Rebuslah air di dalam panci hingga mendidih, lalu masukkan potongan wortel!',
        'Rebuslah air di dalam panci hingga mendidih, kemudian air mendidih masukkan wortel!',
        'Rebuslah air di dalam panci hingga mendidih, panci masukkan potongan wortel!',
        'Air di dalam panci rebuslah mendidih, wortel masukkan air mendidih panci!'
      ],
      correctIndex: 0,
      explanation:
        'Pelesapan (elipsis) menghilangkan unsur kalimat yang diulang-ulang ("air di dalam panci mendidih" dan "ke dalam air mendidih tersebut") karena maknanya sudah dipahami dari klausa pertama, lalu menggabungkannya dengan konjungsi "lalu" sehingga menjadi kalimat efektif.'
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
        'Paragraf pembuka tersebut menjelaskan pentingnya sarapan sehat dan manfaatnya bagi tubuh sebelum memaparkan langkah kerja, sehingga menempati bagian Tujuan dalam struktur teks prosedur.'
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
        'Sesuai Buku Siswa Bahasa Indonesia Kelas VII Bab III, kalimat tanya (interogatif) pada paragraf pembuka teks prosedur berfungsi menyapa, menggugah rasa ingin tahu, dan mengarahkan perhatian pembaca ke topik prosedur.'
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
        'Tujuan komunikasi utama teks prosedur adalah memberikan petunjuk langkah demi langkah yang runtut dan akurat agar pembaca berhasil membuat, melakukan, atau menggunakan sesuatu.'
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
        'Penambahan partikel "-lah" pada kata kerja dasar ("potonglah", "aduklah", "cucilah") membentuk kata kerja imperatif (perintah) yang berbunyi sopan, jelas, dan tegas dalam teks prosedur.'
    },
    {
      id: 'bindo-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Di dalam penulisan teks prosedur resep makanan sehat, takaran bahan harus dicantumkan secara jelas dan akurat (misalnya: 200 gram dada ayam, 2 siung bawang putih, 1 sendok teh garam). Tujuan pencantuman ukuran kuantitas yang akurat tersebut adalah ....',
      options: [
        'agar pembaca kesulitan mencari bahan pokok di pasar tradisional',
        'agar hasil olahan makanan tepat takaran serta tidak gagal',
        'untuk menambah tebal halaman buku resep di toko buku',
        'sebagai hiasan kalimat tanpa perlu diikuti saat praktik memasak'
      ],
      correctIndex: 1,
      explanation:
        'Takaran atau ukuran kuantitas yang akurat (gram, mililiter, sendok teh, menit) menjadi syarat penting keterlaksanaan teks prosedur sehingga pembaca mendapatkan hasil yang tepat, konsisten, dan aman.'
    },
    {
      id: 'bindo-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hal yang Baik bagi Tubuh (Teks Prosedur)',
      prompt:
        'Melalui pembelajaran Bahasa Indonesia kelas tujuh semester ganjil (Teks Deskripsi Jelajah Nusantara, Puisi Rakyat & Cerita Fantasi, serta Teks Prosedur Hal yang Baik bagi Tubuh), keterampilan berbahasa yang dilatih bagi peserta didik adalah ....',
      options: [
        'kemampuan menghafal rumus kimia tanpa memahami bacaan bahasa Indonesia',
        'kebiasaan menulis kalimat panjang serta mengabaikan aturan tanda baca',
        'kepekaan mengamati lingkungan, berimajinasi kreatif, dan bertindak sistematis',
        'kebiasaan menyalin karya orang lain tanpa mencantumkan sumber resmi'
      ],
      correctIndex: 2,
      explanation:
        'Ketiga bab semester ganjil Bahasa Indonesia Kelas VII Kurikulum Merdeka melatih literasi secara utuh: kepekaan mengamati lingkungan secara rinci (Bab I), kreativitas sastra & imajinasi (Bab II), serta kecermatan bertindak sistematis untuk hidup sehat (Bab III).'
    }
  ]
};
