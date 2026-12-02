import type { SubjectData } from '../types/exam';

export const ipsSubject: SubjectData = {
  id: 'ips-7',
  code: 'IPS-7',
  name: 'Ilmu Pengetahuan Sosial',
  shortName: 'IPS',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Indonesia',
  accentColor: '#7a5230',
  pixelBlockTheme: 'oak',
  description:
    'Modul lengkap IPS Kelas 7 Semester Ganjil sesuai Buku Paket Terbaru IPS Edisi Revisi (M. Nursa’ban & Supardi, TA 2026/2027): Tema 1 Kehidupan Sosial & Kondisi Lingkungan Sekitar (Lokasi, Peta, Perubahan Iklim, Bencana, Ekonomi, Interaksi, & Ilmu Sejarah) serta Tema 2 Keberagaman Lingkungan Sekitar.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Tema 1: Lokasi, Peta, Perubahan Iklim, & Bencana',
      subtitle: 'Lokasi Absolut-Relatif, Konektivitas Ruang, Peta, Perubahan Iklim, & Mitigasi Bencana',
      summary:
        'Berdasarkan Buku IPS Edisi Revisi, Tema 1 diawali dengan pengenalan lokasi tempat tinggal dan konektivitas antarruang melalui peta, pemahaman dampak perubahan iklim global, serta kesiapsiagaan menghadapi potensi bencana alam di Indonesia.',
      numberedPoints: [
        {
          heading: '1. Keberadaan Diri, Silsilah Keluarga, dan Letak Geografis–Geologis',
          detail:
            'Silsilah keluarga (bagan garis keturunan kakek-nenek, orang tua, hingga anak) mengenalkan sejarah asal-usul diri. Secara geografis, Indonesia berada di posisi silang strategis antara Benua Asia dan Australia serta Samudra Hindia dan Pasifik, sehingga dilalui angin Muson Barat (Okt–Apr, membawa uap air -> musim hujan) dan Muson Timur (Apr–Okt -> musim kemarau). Secara geologis, Indonesia berada pada pertemuan tiga lempeng tektonik aktif (Eurasia, Indo-Australia, Pasifik) dan jalur Cincin Api Pasifik sehingga tanahnya subur sekaligus rawan gempa/gunung meletus.',
        },
        {
          heading: '2. Lokasi Absolut (Astronomis), Tiga Zona Waktu, & Lokasi Relatif',
          detail:
            'Lokasi absolut ditentukan sistem koordinat garis lintang dan bujur yang sifatnya tetap. Letak astronomis Indonesia: 6° LU – 11° LS (beriklim tropis) dan 95° BT – 141° BT, yang membagi wilayah menjadi tiga zona waktu berselisih masing-masing 1 jam: WIB (105° BT, Jawa termasuk Sidoarjo, Sumatra, Kalbar, Kalteng), WITA (120° BT, Bali, Kalimantan Timur/Selatan, Sulawesi, Nusa Tenggara), dan WIT (135° BT, Maluku dan Papua). Sebaliknya, lokasi relatif dilihat dari kondisi sekitar dan dapat berubah.',
        },
        {
          heading: '3. Konektivitas Antarruang dan Interaksi Wilayah',
          detail:
            'Perbedaan potensi sumber daya mendorong interaksi antarruang (saling melengkapi/complementarity, kesempatan antara/intervening opportunity, kemudahan transfer). Contohnya, wilayah pesisir Sidoarjo mengirim hasil tambak bandeng dan udang ke wilayah pegunungan Malang/Pasuruan yang memasok sayuran segar.',
        },
        {
          heading: '4. Delapan Komponen Peta yang Baik',
          detail:
            'Peta ialah gambaran permukaan bumi pada bidang datar yang diperkecil dengan skala. Delapan komponen wajib peta: (1) Judul Peta, (2) Skala Peta (angka maupun garis; Skala = JP : JS, ingat 1 km = 100.000 cm), (3) Orientasi Arah Utara, (4) Simbol Peta (titik kota/gunung, garis sungai/jalan, area danau/hutan, warna biru perairan & hijau dataran rendah), (5) Garis Astronomis, (6) Legenda (keterangan arti simbol), (7) Inset (peta sisipan lokasi luas), dan (8) Sumber serta Tahun Pembuatan Peta.',
        },
        {
          heading: '5. Perubahan Iklim Global (El Niño/La Niña) & Mitigasi Bencana Alam',
          detail:
            'Dalam Buku IPS Edisi Revisi, perubahan iklim disebabkan naiknya gas rumah kaca (CO₂, metana) yang memicu pemanasan global, kenaikan permukaan air laut (berdampak pada wilayah tambak pesisir seperti Sidoarjo), serta penyimpangan iklim El Niño (kemarau panjang/kekeringan) dan La Niña (curah hujan tinggi/banjir). Karena berada di Ring of Fire dan pertemuan 3 lempeng, Indonesia rawan gempa tektonik, letusan gunung api, tsunami, banjir, dan tanah longsor sehingga diperlukan mitigasi struktural (tanggul, bangunan tahan gempa, sabuk hijau mangrove) maupun nonstruktural (edukasi & simulasi evakuasi).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Lokasi, Peta, Perubahan Iklim, & Mitigasi Bencana (Tema 1 Edisi Revisi)',
          caption: 'Lokasi absolut vs relatif, skala peta, dampak perubahan iklim El Niño/La Niña, dan mitigasi bencana.',
          illustrationType: 'peta',
          headers: ['Konsep Keruangan & Iklim', 'Pengertian Baku (Buku IPS Edisi Revisi)', 'Ciri-Ciri Karakteristik / Rumus', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            ['Lokasi Absolut vs Relatif', 'Absolut berdasar koordinat lintang-bujur; Relatif berdasar patokan wilayah sekitar', 'Absolut tetap/pasti; Relatif berubah sesuai perkembangan sekitar', 'Indonesia di 6° LU–11° LS & 95°–141° BT (absolut); diapit 2 samudra (relatif)'],
            ['Letak Geologis & Zona Waktu', 'Pertemuan 3 lempeng tektonik (Eurasia, Indo-Australia, Pasifik) & Ring of Fire', 'Kaya gunung api & rawan gempa; dibagi 3 zona waktu: WIB (UTC+7), WITA (+8), WIT (+9)', 'Sidoarjo berzona waktu WIB; selisih 1 jam lebih lambat dari Bali (WITA)'],
            ['Skala & Komponen Peta', 'Skala = JP : JS; Legenda = keterangan simbol; Inset = peta sisipan luas', '1 km = 100.000 cm; JS = JP × penyebut skala; warna hijau (dataran rendah)', 'Skala 1 : 250.000, JP = 8 cm -> JS = 8 × 2,5 km = 20 km'],
            ['Perubahan Iklim (El Niño/La Niña)', 'Pemanasan jangka panjang akibat efek gas rumah kaca & anomali suhu laut Pasifik', 'El Niño -> kemarau panjang kering & gagal panen; La Niña -> curah hujan ekstrem', 'Naiknya suhu bumi mencairkan es kutub dan menaikkan muka laut pesisir'],
            ['Mitigasi Bencana Alam', 'Upaya mengurangi risiko korban jiwa & harta akibat bencana alam', 'Struktural (bangunan fisik tahan gempa/tanggul) & Nonstruktural (edukasi & peta evakuasi)', 'Simulasi tanggap gempa di sekolah (berlindung di bawah meja kokoh / jauh kaca)'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Menghitung Jarak Sebenarnya dari Peta',
          exampleText:
            'Pada peta Kabupaten Sidoarjo berskala 1 : 250.000, jarak Kecamatan Waru ke Kecamatan Porong terukur 8 cm.',
          sasApplication:
            'Jarak sebenarnya = 8 × 250.000 cm = 2.000.000 cm = 20 km. Rumus JP = JS × Skala dan JS = JP : Skala sering diujikan di SAS.',
        },
        {
          caseTitle: 'Interaksi Desa dan Kota',
          exampleText:
            'Petani di pegunungan Malang mengirim sayuran segar ke pasar Sidoarjo, sementara pedagang kota memasok peralatan pertanian modern.',
          sasApplication:
            'Peristiwa ini membuktikan konsep saling melengkapi (regional complementarity) dalam interaksi antarruang.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: Absolut Tetap, Relatif Berubah',
      goldenRuleText:
        'Lokasi absolut selalu memakai koordinat lintang–bujur dan sifatnya tetap; lokasi relatif memakai patokan tempat sekitar dan sifatnya dinamis. Untuk peta, hafalkan rumus JS = Jarak Peta × Penyebut Skala (lalu ubah cm ke km dengan dibagi 100.000).',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Tema 1: Interaksi Sosial, Ekonomi, & Ilmu Sejarah',
      subtitle: 'Sosialisasi, Norma & Lembaga Sosial, Kegiatan Ekonomi, Kelangkaan, & Konsep Ilmu Sejarah',
      summary:
        'Sebagai makhluk sosial dan ekonomi bermoral, manusia berinteraksi menaati norma dan lembaga sosial, mengatur kebutuhan di tengah kelangkaan, serta memahami dirinya melalui konsep dasar ilmu sejarah (manusia, ruang, waktu).',
      numberedPoints: [
        {
          heading: '1. Sosialisasi, Agen Sosialisasi, & Bentuk Interaksi Sosial',
          detail:
            'Sosialisasi adalah proses individu mempelajari nilai dan norma melalui empat agen: keluarga (primer), sekolah (formal), teman sebaya (peer group), dan media massa. Interaksi sosial mensyaratkan kontak sosial dan komunikasi, serta terbagi dua: (a) Asosiatif (mengarah ke persatuan: Kerja Sama/gotong royong, Akomodasi/penyelesaian sengketa, Asimilasi/peleburan budaya baru, Akulturasi/perpaduan budaya tanpa menghilangkan ciri asli); (b) Disosiatif (mengarah ke pertentangan: Persaingan/kompetisi, Kontravensi/ketidaksukaan tersembunyi, dan Konflik terbuka).',
        },
        {
          heading: '2. Empat Tingkatan Norma Sosial dalam Masyarakat',
          detail:
            'Tingkatan norma dari sanksi paling ringan ke berat: (1) Cara (usage) — tata cara pribadi seperti makan mengecap, sanksi teguran ringan; (2) Kebiasaan (folkways) — perbuatan berulang seperti memberi salam saat bertamu, sanksi sindiran; (3) Tata Kelakuan (mores) — pengendali moral baik-buruk (larangan mencuri), sanksi berat/dikucilkan; dan (4) Adat Istiadat (customs) — aturan turun-temurun komunitas dengan sanksi adat tegas.',
        },
        {
          heading: '3. Kebutuhan Manusia, Alat Pemuas, dan Skala Prioritas',
          detail:
            'Menurut intensitasnya, kebutuhan dibagi menjadi primer (pangan, sandang, papan), sekunder (pelengkap), dan tersier (barang mewah). Berdasarkan hubungannya, alat pemuas kebutuhan meliputi barang substitusi (saling menggantikan, misal nasi goreng dengan mi ayam) dan barang komplementer (saling melengkapi, misal mobil dan bensin). Penyusunan skala prioritas menuntut kita mendahulukan kebutuhan paling mendesak.',
        },
        {
          heading: '4. Kelangkaan (Scarcity), Tindakan, & Kegiatan Ekonomi',
          detail:
            'Kelangkaan terjadi saat kebutuhan manusia tak terbatas sedangkan sumber daya terbatas (dipicu keterbatasan alam, kerusakan lingkungan, rendahnya SDM, dan lonjakan penduduk). Untuk memenuhinya, masyarakat melakukan tiga kegiatan ekonomi pokok: Produksi (menghasilkan/menambah nilai guna barang), Distribusi (menyalurkan barang dari produsen ke konsumen), dan Konsumsi (menggunakan/menghabiskan nilai guna barang) dengan mekanisme permintaan, penawaran, dan pasar.',
        },
        {
          heading: '5. Konsep Dasar Ilmu Sejarah (Manusia, Ruang, Waktu, & Sumber)',
          detail:
            'Dalam Tema 1 IPS Edisi Revisi, ilmu sejarah mempelajari peristiwa masa lampau manusia melalui tiga unsur utama: Manusia (pelaku), Ruang (tempat terjadinya), dan Waktu (kronologi). Cara berpikir sejarah terbagi atas Diakronis (memanjang dalam waktu menelusuri urutan kronologis antarperiode) dan Sinkronis (melebar dalam ruang mengkaji mendalam satu kurun waktu tertentu). Sumber sejarah meliputi Sumber Primer (saksi langsung, prasasti, arsip asli) dan Sumber Sekunder (buku sejarah), baik berbentuk lisan, tertulis, maupun benda.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Sosialisasi, Norma, Ekonomi, & Konsep Ilmu Sejarah (Tema 1 Edisi Revisi)',
          caption: 'Sosialisasi, interaksi asosiatif-disosiatif, 4 norma, lembaga sosial, kelangkaan, serta konsep ilmu sejarah.',
          illustrationType: 'peta',
          headers: ['Konsep Sosial, Ekonomi, & Sejarah', 'Pengertian Baku (Buku IPS Edisi Revisi)', 'Ciri-Ciri Tingkatan / Sanksi / Unsur', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            ['Sosialisasi & 4 Agen', 'Proses belajar nilai dan norma sejak masa kanak-kanak hingga dewasa', 'Keluarga (primer pertama), sekolah (formal), teman sebaya, media massa', 'Orang tua mengajarkan sopan santun dan kejujuran di rumah'],
            ['Bentuk Interaksi Sosial', 'Hubungan timbal balik antarpribadi maupun kelompok', 'Asosiatif: Kerja sama, Akomodasi, Akulturasi, Asimilasi; Disosiatif: Konflik, Kontravensi', 'Gotong royong warga (asosiatif) vs sengketa batas lahan (disosiatif)'],
            ['4 Tingkatan Norma & Lembaga', 'Kaidah masyarakat (Usage -> Folkways -> Mores -> Customs) & 5 lembaga sosial', 'Sanksi makin berat ke Customs; lembaga: Keluarga, Agama, Ekonomi, Pendidikan, Politik', 'Makan mengecap (cara); mencuri (mores); sekolah lembaga pendidikan'],
            ['Kelangkaan & Skala Prioritas', 'Kesenjangan kebutuhan tak terbatas dengan alat pemuas terbatas', 'Primer, Sekunder, Tersier; Substitusi (saling ganti) vs Komplementer (pelengkap)', 'Mendahulukan buku & sepatu sekolah daripada membeli skin gim daring'],
            ['Konsep Dasar Ilmu Sejarah', 'Kajian peristiwa masa lalu berunsur Manusia, Ruang, dan Waktu', 'Diakronis (memanjang dalam waktu/kronologi) vs Sinkronis (melebar dalam ruang)', 'Sumber Primer (prasasti/saksi mata) vs Sumber Sekunder (buku sejarah)'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Menyusun Skala Prioritas Pelajar',
          exampleText:
            'Rafi memiliki uang saku Rp150.000, sementara ia perlu membeli buku paket Matematika (Rp65.000), sepatu sekolah yang robek (Rp80.000), dan ingin membeli skin gim daring (Rp75.000).',
          sasApplication:
            'Berdasarkan prinsip ekonomi dan skala prioritas, Rafi mendahulukan buku dan sepatu sebagai kebutuhan pokok pelajar.',
        },
        {
          caseTitle: 'Peran Sosialisasi Keluarga',
          exampleText:
            'Sejak kecil, orang tua membiasakan anak berdoa sebelum makan, berkata jujur, dan merapikan kamar tidur sendiri.',
          sasApplication:
            'Keluarga menjalankan fungsi sosialisasi primer karena menjadi lingkungan pertama pembentuk kepribadian anak.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Urutan Sanksi Norma & Inti Kelangkaan',
      goldenRuleText:
        'Urutan kekuatan norma dari ringan ke berat: Cara (Usage) → Kebiasaan (Folkways) → Tata Kelakuan (Mores) → Adat Istiadat (Customs). Kelangkaan selalu bermakna kesenjangan antara kebutuhan tak terbatas dan sumber daya terbatas.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Tema 2: Keberagaman Lingkungan, Praaksara, & Kebutuhan',
      subtitle: 'Pelestarian Lingkungan (3R), Masa Praaksara, Asal Leluhur, & Pembiasaan Diri dalam Kebutuhan',
      summary:
        'Sesuai Tema 2 IPS Edisi Revisi, manusia sejak masa praaksara beradaptasi dengan alam dari zaman batu hingga logam, menjaga kelestarian lingkungan berkelanjutan (3R), serta membiasakan pengelolaan kebutuhan dan literasi keuangan bijak.',
      numberedPoints: [
        {
          heading: '1. Interaksi Manusia dengan Lingkungan Alam & Pelestarian 3R',
          detail:
            'Aktivitas industri, transportasi, dan sampah plastik memengaruhi kualitas udara, air, dan tanah. Pelestarian sumber daya alam dilakukan melalui reboisasi daerah aliran sungai, konservasi hutan bakau (mangrove) di pesisir timur Sidoarjo guna mencegah abrasi dan menjaga habitat kepiting/udang, serta prinsip 3R: Reduce (mengurangi pemakaian sekali pakai), Reuse (memakai ulang wadah/botol), dan Recycle (mendaur ulang limbah menjadi produk baru).',
        },
        {
          heading: '2. Pembabakan Geologis dan Arkeologis Masa Praaksara Indonesia',
          detail:
            'Masa praaksara (nirleka) adalah zaman sebelum manusia mengenal tulisan. Secara geologis terbagi atas Arkaekum (belum ada kehidupan), Paleozoikum (hewan kecil/ikan), Mesozoikum (zaman reptil raksasa/dinosaurus), dan Neozoikum (kuarter, muncul manusia purba seperti Meganthropus palaeojavanicus, Pithecanthropus erectus, Homo soloensis). Secara arkeologis: Paleolitikum (batu kasar, berburu-meramu, nomaden), Mesolitikum (kjokkenmoddinger kulit kerang, abris sous roche gua, semi-sedenter), Neolitikum (kapak persegi & lonjong halus, bercocok tanam/food producing, menetap), dan Megalitikum (menhir tugu pemujaan, dolmen meja sesaji, sarkofagus, punden berundak).',
        },
        {
          heading: '3. Zaman Logam (Perundagian), Leluhur, & Pembiasaan Diri dalam Kebutuhan',
          detail:
            'Pada masa perundagian, masyarakat Nusantara menguasai teknik mengolah logam perunggu dan besi melalui teknik a cire perdue (cetakan lilin sekali pakai untuk bentuk rumit) dan bivalve (cetakan batu setangkup), menghasilkan nekara, moko, dan kapak corong; leluhur bangsa menurut Teori Yunan datang lewat Proto Melayu (1500 SM) & Deutero Melayu (500 SM). Dalam pembiasaan diri memenuhi kebutuhan, pelajar menerapkan pembangunan berkelanjutan (memenuhi kebutuhan kini tanpa merusak masa depan) serta literasi finansial dasar (membuat anggaran, membedakan kebutuhan vs keinginan, dan menabung secara disiplin).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Pembabakan Masa Praaksara & Pelestarian Lingkungan (Bab 3)',
          caption: 'Periodisasi arkeologis zaman batu dan logam, ciri pola hidup, revolusi neolitikum, serta prinsip 3R.',
          illustrationType: 'praaksara',
          headers: ['Zaman / Konsep Praaksara', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Pola Hidup & Teknologi', 'Hasil Budaya & Penerapan Ujian SAS'],
          rows: [
            ['Paleolitikum (Batu Tua)', 'Zaman batu kasar awal sebelum mengenal bercocok tanam', 'Berburu & meramu tingkat sederhana (food gathering), hidup berpindah (nomaden)', 'Kapak genggam, kapak perimbas, alat serpih dari batu kasar'],
            ['Mesolitikum (Batu Madya)', 'Zaman peralihan dengan tempat tinggal semi-menetap di pesisir/gua', 'Tinggal di gua payung (abris sous roche) dan meninggalkan tumpukan kerang (kjokkenmoddinger)', 'Kapak genggam Sumatera (pebble) dan lukisan cap tangan dinding gua'],
            ['Neolitikum (Batu Muda)', 'Revolusi kebudayaan: dari mencari makan menjadi memproduksi makanan', 'Food producing (bercocok tanam), beternak, menetap (sedenter) dalam perkampungan', 'Kapak persegi dan kapak lonjong yang diasah halus mengilap'],
            ['Megalitikum & Perundagian', 'Tradisi batu besar pemujaan roh dan masa kemahiran teknik tuang logam', 'Menhir (tugu), dolmen (meja sesaji), sarkofagus; teknik logam a cire perdue & bivalve', 'Nekara dan kapak corong perunggu peninggalan zaman perundagian'],
            ['Leluhur Bangsa Indonesia', 'Teori Yunan: migrasi gelombang Proto Melayu dan Deutero Melayu ke Nusantara', 'Proto Melayu (1500 SM, Neolitikum: suku Dayak/Toraja); Deutero Melayu (500 SM, Logam: Jawa/Bugis)', 'Deutero Melayu membawa kebudayaan Dongson (perunggu) lewat jalur barat'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Revolusi Neolitikum',
          exampleText:
            'Masyarakat praaksara tidak lagi sekadar mencari umbi-umbian di hutan, melainkan mulai membuka ladang dan beternak di dekat sungai.',
          sasApplication:
            'Perubahan dari food gathering ke food producing merupakan ciri revolusioner masa Neolitikum.',
        },
        {
          caseTitle: 'Pembangunan Berkelanjutan di Lingkungan Sekolah',
          exampleText:
            'Warga SMP menerapkan program pilah sampah organik menjadi kompos dan membawa botol minum guna ulang setiap hari.',
          sasApplication:
            'Tindakan ini mendukung prinsip Reduce dan Recycle dalam menjaga keberlanjutan lingkungan hidup.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Lompatan Budaya Neolitikum & Makna Praaksara',
      goldenRuleText:
        'Paleolitikum = batu kasar & nomaden; Mesolitikum = gua pantai (abris sous roche & sampah kerang); Neolitikum = batu halus, menetap, bercocok tanam; Megalitikum = batu besar pemujaan leluhur; Perundagian = ahli logam perunggu.',
    },
  ],
  questions: [
    {
      id: 'ips-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Lokasi & Peta',
      prompt:
        'Letak suatu wilayah yang ditentukan berdasarkan koordinat garis lintang dan garis bujur serta bersifat tetap disebut sebagai ....',
      options: ['lokasi relatif', 'lokasi absolut', 'lokasi ekonomi', 'lokasi strategis'],
      correctIndex: 1,
      explanation:
        'Lokasi absolut ditentukan oleh sistem koordinat garis lintang dan garis bujur di permukaan bumi sehingga posisinya selalu tetap.',
    },
    {
      id: 'ips-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Lokasi & Peta',
      prompt:
        'Berdasarkan letak astronomisnya, wilayah Negara Kesatuan Republik Indonesia berada pada posisi koordinat ....',
      options: [
        '6° LS – 11° LU dan 90° BT – 135° BT',
        '11° LU – 6° LS dan 95° BB – 141° BB',
        '6° LU – 11° LS dan 95° BT – 141° BT',
        '8° LU – 12° LS dan 92° BB – 145° BT',
      ],
      correctIndex: 2,
      explanation:
        'Letak astronomis Indonesia secara resmi adalah 6° Lintang Utara sampai 11° Lintang Selatan dan 95° Bujur Timur sampai 141° Bujur Timur.',
    },
    {
      id: 'ips-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Lokasi & Peta',
      prompt:
        'Dalam membaca peta Jawa Timur, Raka ingin mengetahui arti simbol garis biru berkelok serta segitiga hitam. Komponen peta yang tepat diperiksa Raka adalah ....',
      options: ['legenda peta', 'skala peta', 'inset peta', 'orientasi utara'],
      correctIndex: 0,
      explanation:
        'Legenda adalah kotak keterangan yang menjelaskan arti setiap simbol titik, garis, area, dan warna yang digunakan pada peta.',
    },
    {
      id: 'ips-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Lokasi & Peta',
      prompt:
        'Bacalah cerita berikut!\nDesa pesisir di Sidoarjo menghasilkan banyak ikan bandeng dan udang windu, sedangkan wilayah lereng gunung di Pasuruan menghasilkan wortel dan kubis. Kedua wilayah tersebut saling bertukar komoditas melalui jalur perdagangan darat.\nFenomena tersebut membuktikan terjadinya interaksi antarruang karena ....',
      options: [
        'kesamaan bentuk muka bumi antarwilayah',
        'keterbatasan jumlah penduduk di desa',
        'kebijakan penutupan jalur distribusi',
        'perbedaan potensi sumber daya alam',
      ],
      correctIndex: 3,
      explanation:
        'Perbedaan potensi sumber daya alam antarwilayah menciptakan kondisi saling melengkapi (complementarity) yang mendorong interaksi dan perdagangan antarruang.',
    },
    {
      id: 'ips-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Lokasi & Peta',
      prompt:
        'Perhatikan tabel hasil pengukuran jarak pada peta berskala 1 : 500.000 di bawah ini! Berapakah jarak sebenarnya untuk Kota P – Q dan Kota R – S secara berurutan?',
      questionTable: {
        title: 'Data Pengukuran Peta Provinsi Jawa Timur (Skala 1 : 500.000)',
        subtitle: 'Tugas Praktik Geografi Kelas VII',
        illustrationVariant: 'lapis',
        headers: ['Pasangan Kota', 'Jarak pada Peta (cm)', 'Skala Peta', 'Jarak Sebenarnya (km)'],
        rows: [
          ['Kota P – Q', '4 cm', '1 : 500.000', '... km'],
          ['Kota R – S', '7 cm', '1 : 500.000', '... km'],
        ],
      },
      options: ['25 km dan 40 km', '15 km dan 25 km', '20 km dan 35 km', '40 km dan 70 km'],
      correctIndex: 2,
      explanation:
        'Skala 1 : 500.000 berarti 1 cm pada peta sama dengan 500.000 cm = 5 km. Maka 4 cm = 4 × 5 = 20 km, dan 7 cm = 7 × 5 = 35 km.',
    },
    {
      id: 'ips-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Lokasi & Peta',
      prompt:
        'Pernyataan berikut yang menggambarkan konsep lokasi relatif suatu tempat di Kabupaten Sidoarjo adalah ....',
      options: [
        'Indonesia berada pada 95° BT hingga 141° BT',
        'Alun-alun terletak di sebelah selatan Masjid Agung',
        'Kota Surabaya terletak di sekitar 7° Lintang Selatan',
        'Titik koordinat sekolah tercatat pada garis bujur timur',
      ],
      correctIndex: 1,
      explanation:
        'Lokasi relatif menjelaskan letak suatu tempat dibandingkan dengan objek atau wilayah lain di sekitarnya, seperti di sebelah selatan Masjid Agung.',
    },
    {
      id: 'ips-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Lokasi & Peta',
      prompt:
        'Simbol peta berupa bidang datar berwarna hijau muda yang dominan pada peta topografi umumnya digunakan untuk menggambarkan kenampakan wilayah ....',
      options: [
        'perairan laut dalam',
        'padang pasir yang kering',
        'puncak pegunungan tinggi',
        'dataran rendah yang landai',
      ],
      correctIndex: 3,
      explanation:
        'Pada peta umum/topografi, warna hijau menandakan wilayah dataran rendah (ketinggian 0–200 meter dpl), sedangkan cokelat untuk dataran tinggi dan pegunungan.',
    },
    {
      id: 'ips-8',
      number: 8,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Lokasi, Iklim, & Bencana',
      prompt:
        'Bacalah berita perubahan iklim berikut! Pada tahun tertentu terjadi anomali pemanasan suhu permukaan air laut di Samudra Pasifik bagian tengah dan timur yang menyebabkan sebagian wilayah Indonesia mengalami musim kemarau jauh lebih panjang, kekeringan lahan pertanian, dan potensi kebakaran hutan. Fenomena penyimpangan iklim tersebut dalam Buku IPS Edisi Revisi disebut ....',
      options: [
        'fenomena El Niño',
        'fenomena La Niña',
        'angin Muson Barat',
        'efek pasang purnama',
      ],
      correctIndex: 0,
      explanation:
        'El Niño adalah anomali pemanasan suhu muka laut Pasifik yang memicu kemarau panjang dan kekeringan di Indonesia, sedangkan La Niña membawa curah hujan lebat pemicu banjir.',
    },
    {
      id: 'ips-9',
      number: 9,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Lokasi & Peta',
      prompt:
        'Peta kecil berukuran lebih sempit yang disisipkan di dalam peta utama untuk menunjukkan posisi daerah yang dipetakan terhadap wilayah yang lebih luas disebut ....',
      options: ['garis tepi', 'inset peta', 'simbol area', 'sumber peta'],
      correctIndex: 1,
      explanation:
        'Inset peta berfungsi menunjukkan lokasi daerah yang digambar terhadap wilayah sekitarnya yang lebih luas atau memperjelas bagian peta tertentu.',
    },
    {
      id: 'ips-10',
      number: 10,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Sosialisasi & Ekonomi',
      prompt:
        'Proses seorang anak mempelajari nilai kesopanan, cara berbicara, serta peran sosial sejak dini hingga dewasa dinamakan sebagai proses ....',
      options: ['akulturasi', 'industrialisasi', 'urbanisasi', 'sosialisasi'],
      correctIndex: 3,
      explanation:
        'Sosialisasi adalah proses seumur hidup di mana individu mempelajari nilai, norma, dan kebiasaan yang berlaku dalam masyarakat.',
    },
    {
      id: 'ips-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Sosialisasi & Ekonomi',
      prompt:
        'Lingkungan pertama dan utama yang menjadi agen sosialisasi primer bagi pembentukan karakter seorang anak sejak lahir adalah ....',
      options: ['kelompok teman sebaya', 'jaringan media sosial', 'lingkungan keluarga', 'lembaga sekolah'],
      correctIndex: 2,
      explanation:
        'Keluarga merupakan agen sosialisasi primer karena menjadi lingkungan pertama tempat anak berinteraksi dan belajar nilai dasar kehidupan.',
    },
    {
      id: 'ips-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Sosialisasi & Ekonomi',
      prompt:
        'Perhatikan tabel tingkatan norma sosial berikut! Contoh pelanggaran yang paling sesuai untuk mengisi huruf X pada tingkat norma tata kelakuan (mores) adalah ....',
      questionTable: {
        title: 'Klasifikasi Tingkatan Norma dan Sanksinya',
        subtitle: 'Materi Sosiologi Dasar Kelas VII',
        illustrationVariant: 'emerald',
        headers: ['Tingkat Norma', 'Kekuatan Sanksi', 'Contoh Perilaku'],
        rows: [
          ['Cara (Usage)', 'Teguran ringan / cemoohan sesaat', 'Makan sambil mengecap keras'],
          ['Kebiasaan (Folkways)', 'Sindiran / teguran sopan santun', 'Tidak memberi salam saat bertamu'],
          ['Tata Kelakuan (Mores)', 'Dikucilkan masyarakat / sanksi berat', '[ ... X ... ]'],
        ],
      },
      options: [
        'mencuri barang milik warga sekitar',
        'memakai baju berwarna cerah ke pasar',
        'berjalan cepat saat hujan turun',
        'duduk santai di teras rumah sendiri',
      ],
      correctIndex: 0,
      explanation:
        'Tata kelakuan (mores) berkaitan erat dengan ukuran moral baik-buruk (seperti larangan mencuri atau berbuat curang) yang pelanggarannya mendapat sanksi sosial berat.',
    },
    {
      id: 'ips-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Sosialisasi & Ekonomi',
      prompt:
        'Bacalah cerita literasi ekonomi berikut!\nMenjelang awal semester baru, Dinda menerima uang beasiswa sebesar Rp200.000. Ia mencatat daftar keperluan: tas sekolah lamanya sudah sobek lebar (Rp110.000), buku tulis dan alat tulis habis (Rp60.000), serta ingin membeli aksesori gantungan kunci boneka lucu (Rp50.000).\nBerdasarkan skala prioritas, keputusan ekonomi paling bijak bagi Dinda adalah ....',
      options: [
        'membeli gantungan kunci lalu menabung sisa uangnya',
        'menunda pembelian buku tulis sampai akhir semester',
        'menghabiskan seluruh uang untuk membeli aksesori lucu',
        'membeli tas sekolah dan perlengkapan alat tulis dulu',
      ],
      correctIndex: 3,
      explanation:
        'Skala prioritas menempatkan kebutuhan mendesak dan primer bagi pelajar (tas yang rusak dan buku tulis) di atas keinginan pelengkap (gantungan kunci).',
    },
    {
      id: 'ips-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Sosialisasi & Ekonomi',
      prompt:
        'Dalam ilmu ekonomi, kondisi ketidakseimbangan antara kebutuhan manusia yang terus bertambah sementara alat pemuas kebutuhan sangat terbatas disebut ....',
      options: ['kelimpahan sumber', 'kelangkaan barang', 'kemakmuran merata', 'kelebihan produksi'],
      correctIndex: 1,
      explanation:
        'Kelangkaan (scarcity) terjadi ketika keinginan serta kebutuhan manusia tidak terbatas, sedangkan sumber daya ekonomi yang tersedia terbatas.',
    },
    {
      id: 'ips-15',
      number: 15,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Sosial, Ekonomi, & Sejarah',
      prompt:
        'Dalam Konsep Dasar Ilmu Sejarah pada Buku IPS Edisi Revisi, cara berpikir sejarah yang mengkaji rangkaian peristiwa secara memanjang dalam dimensi waktu dengan menelusuri urutan kronologis antarperiode disebut cara berpikir ....',
      options: ['cara berpikir diakronis', 'cara berpikir sinkronis', 'cara berpikir deduktif', 'cara berpikir ekologi'],
      correctIndex: 0,
      explanation:
        'Berpikir diakronis menelusuri peristiwa secara memanjang dalam waktu (kronologis dari satu masa ke masa berikutnya), sedangkan sinkronis melebar dalam ruang pada satu kurun waktu tertentu.',
    },
    {
      id: 'ips-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Sosialisasi & Ekonomi',
      prompt:
        'Sebuah mobil dapat berfungsi maksimal apabila diisi bahan bakar yang sesuai. Hubungan antara mobil dan bahan bakar tersebut menunjukkan barang ....',
      options: ['jenis barang bebas', 'barang substitusi', 'barang komplementer', 'jenis barang modal'],
      correctIndex: 2,
      explanation:
        'Barang komplementer adalah barang yang kegunaannya saling melengkapi satu sama lain; mobil membutuhkan bahan bakar agar bisa berjalan.',
    },
    {
      id: 'ips-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Sosialisasi & Ekonomi',
      prompt:
        'Apabila di kantin sekolah nasi goreng habis sehingga siswa memilih makan mi ayam sebagai penggantinya, maka nasi goreng dan mi ayam berperan sebagai ....',
      options: ['jenis barang illith', 'barang substitusi', 'barang komplementer', 'jenis barang modal'],
      correctIndex: 1,
      explanation:
        'Barang substitusi adalah barang yang dapat saling menggantikan fungsi barang lain ketika barang utama tidak tersedia atau terlalu mahal.',
    },
    {
      id: 'ips-18',
      number: 18,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Sosialisasi & Ekonomi',
      prompt:
        'Bangunan Masjid Agung di beberapa daerah Jawa memadukan atap tumpang berundak khas Nusantara dengan fungsi ibadah agama Islam tanpa menghilangkan ciri arsitektur lokal. Bentuk interaksi sosial asosiatif pada contoh perpaduan budaya tersebut adalah ....',
      options: [
        'proses konflik sosial',
        'proses kompetisi pasar',
        'proses kontravensi diam',
        'proses akulturasi budaya',
      ],
      correctIndex: 3,
      explanation:
        'Akulturasi adalah perpaduan dua unsur kebudayaan berbeda yang menghasilkan budaya baru tanpa menghilangkan kepribadian budaya asli masing-masing.',
    },
    {
      id: 'ips-19',
      number: 19,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Sosialisasi & Ekonomi',
      prompt:
        'Salah satu faktor utama pemicu terjadinya kelangkaan air bersih di kawasan perkotaan padat penduduk saat musim kemarau panjang adalah ....',
      options: [
        'pencemaran sungai serta menyusutnya daerah resapan',
        'meningkatnya luas hutan lindung di daerah hulu',
        'berkurangnya jumlah pabrik serta kendaraan bermotor',
        'turunnya curah hujan disertai pelestarian mata air',
      ],
      correctIndex: 0,
      explanation:
        'Kerusakan lingkungan seperti pencemaran aliran sungai dan hilangnya lahan resapan air akibat betonisasi mengurangi ketersediaan air bersih layak pakai.',
    },
    {
      id: 'ips-20',
      number: 20,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Sosialisasi & Ekonomi',
      prompt:
        'Aturan turun-temurun yang berlaku sangat kuat di masyarakat daerah tertentu serta memiliki sanksi tegas bagi pelanggarnya termasuk jenis norma ....',
      options: ['norma cara (usage)', 'kebiasaan (folkways)', 'adat istiadat (customs)', 'gaya mode (fashion)'],
      correctIndex: 2,
      explanation:
        'Adat istiadat (customs) adalah aturan tata kelakuan yang menyatu kuat dengan tradisi turun-temurun suatu komunitas dan memiliki sanksi adat tegas.',
    },
    {
      id: 'ips-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Lingkungan & Praaksara',
      prompt:
        'Masa dalam sejarah ketika manusia Nusantara belum mengenal sistem aksara atau tulisan dalam meninggalkan catatan kehidupannya disebut masa ....',
      options: ['masa kerajaan', 'masa reformasi', 'masa kolonial', 'masa praaksara'],
      correctIndex: 3,
      explanation:
        'Praaksara (pra = sebelum, aksara = tulisan) atau masa nirleka berarti zaman sebelum manusia mengenal tulisan.',
    },
    {
      id: 'ips-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Lingkungan & Praaksara',
      prompt:
        'Pada masa Paleolitikum (Zaman Batu Tua), pola kehidupan manusia purba untuk bertahan hidup berlangsung dengan cara berpindah-pindah tempat atau disebut ....',
      options: ['menetap (sedenter)', 'berpindah (nomaden)', 'pindah kota (urbanisasi)', 'pindah pulau (transmigrasi)'],
      correctIndex: 1,
      explanation:
        'Nomaden adalah pola hidup berpindah-pindah tempat untuk mengikuti ketersediaan hewan buruan dan buah-buahan di alam.',
    },
    {
      id: 'ips-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Lingkungan & Praaksara',
      prompt:
        'Bacalah kutipan arkeologi berikut!\nDi pesisir timur Sumatra ditemukan timbunan kulit kerang dan siput setinggi beberapa meter yang mengeras menjadi fosil, disertai temuan kapak Sumatra (pebble). Temuan tersebut membuktikan bahwa manusia purba kala itu tinggal agak menetap di tepi pantai sambil memanfaatkan hasil laut.\nTumpukan kulit kerang peninggalan masa Mesolitikum pada cerita tersebut dikenal dengan istilah ....',
      options: [
        'punden berundak',
        'kapak perimbas',
        'kjokkenmoddinger',
        'sarkofagus batu',
      ],
      correctIndex: 2,
      explanation:
        'Kjokkenmoddinger (bahasa Denmark: sampah dapur) adalah timbunan kulit kerang dan siput peninggalan manusia masa Mesolitikum di tepi pantai.',
    },
    {
      id: 'ips-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Lingkungan & Praaksara',
      prompt:
        'Perhatikan tabel hasil peninggalan budaya praaksara berikut! Berdasarkan ciri alat dan mata pencahariannya, kolom Z tepat diisi oleh pembabakan zaman ....',
      questionTable: {
        title: 'Identifikasi Peninggalan Arkeologis Praaksara Indonesia',
        subtitle: 'Koleksi Museum Nasional dan Sumber Kemendikbudristek',
        illustrationVariant: 'copper',
        headers: ['Pembabakan Zaman', 'Alat Utama', 'Cara Memperoleh Makanan'],
        rows: [
          ['Paleolitikum', 'Kapak genggam dan kapak perimbas kasar', 'Berburu dan meramu sederhana'],
          ['[ ... Z ... ]', 'Kapak persegi, kapak lonjong, gerabah halus', 'Bercocok tanam & beternak (menetap)'],
          ['Megalitikum', 'Menhir, dolmen, punden berundak', 'Pertanian dan pemujaan roh leluhur'],
        ],
      },
      options: ['Zaman Neolitikum', 'Zaman Mesolitikum', 'Zaman Perundagian', 'Zaman Kuarter'],
      correctIndex: 0,
      explanation:
        'Ciri khas Zaman Neolitikum (Batu Muda) adalah alat batu yang sudah diasah halus (kapak persegi dan kapak lonjong), hidup menetap, serta bercocok tanam (food producing).',
    },
    {
      id: 'ips-25',
      number: 25,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Lingkungan & Praaksara',
      prompt:
        'Bangunan batu besar berbentuk tiang atau tugu yang didirikan masyarakat masa Megalitikum sebagai sarana pemujaan serta tanda peringatan arwah nenek moyang adalah ....',
      options: ['dolmen', 'nekara', 'menhir', 'moko'],
      correctIndex: 2,
      explanation:
        'Menhir adalah tugu batu tegak peninggalan zaman Megalitikum yang berfungsi sebagai medium penghormatan terhadap arwah leluhur.',
    },
    {
      id: 'ips-26',
      number: 26,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Lingkungan & Praaksara',
      prompt:
        'Pada masa perundagian (Zaman Logam), para pengrajin Nusantara membuat benda perunggu rumit seperti nekara dengan menuangkan logam cair ke cetakan lilin sekali pakai yang disebut teknik ....',
      options: ['teknik bivalve', 'teknik pahat batu', 'teknik tempel pasir', 'teknik a cire perdue'],
      correctIndex: 3,
      explanation:
        'Teknik a cire perdue (cetakan lilin hilang) menggunakan model lilin terbungkus tanah liat sehingga mampu menghasilkan bentuk logam berhias detail rumit.',
    },
    {
      id: 'ips-27',
      number: 27,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Lingkungan & Praaksara',
      prompt:
        'Salah satu bentuk pelestarian lingkungan pesisir yang paling efektif dilakukan untuk mencegah abrasi pantai serta menjaga ekosistem kepiting di wilayah Sidoarjo adalah ....',
      options: [
        'pembukaan tambak beton seluruh garis pantai',
        'penanaman hutan bakau (mangrove)',
        'penambangan pasir laut secara terus-menerus',
        'pembuangan limbah cair langsung ke muara',
      ],
      correctIndex: 1,
      explanation:
        'Hutan mangrove menahan gelombang laut untuk mencegah abrasi sekaligus menjadi habitat berkembang biak bagi ikan, kepiting, dan udang.',
    },
    {
      id: 'ips-28',
      number: 28,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Lokasi, Iklim, & Bencana',
      prompt:
        'Untuk mengurangi risiko bencana di daerah rawan gempa bumi dan pesisir, sekolah melakukan kegiatan sosialisasi jalur evakuasi, latihan simulasi tanggap darurat, serta penyuluhan siaga bencana. Upaya pengurangan risiko tersebut tergolong dalam ....',
      options: [
        'mitigasi nonstruktural',
        'mitigasi struktural beton',
        'reklamasi kawasan tambak',
        'eksploitasi sumber mineral',
      ],
      correctIndex: 0,
      explanation:
        'Mitigasi nonstruktural meliputi peningkatan pengetahuan, penyuluhan, aturan tata ruang, dan simulasi jalur evakuasi; sedangkan mitigasi struktural membangun infrastruktur fisik seperti tanggul dan gedung tahan gempa.',
    },
    {
      id: 'ips-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Lingkungan & Praaksara',
      prompt:
        'Inti gagasan pembangunan berkelanjutan (sustainable development) dalam pemanfaatan sumber daya alam Indonesia adalah ....',
      options: [
        'menggunakan seluruh cadangan tambang secepat mungkin',
        'melarang seluruh kegiatan ekonomi di sekitar hutan',
        'memenuhi kebutuhan kini tanpa merusak hak masa depan',
        'mengganti seluruh lahan pertanian menjadi kawasan pabrik',
      ],
      correctIndex: 2,
      explanation:
        'Pembangunan berkelanjutan menyeimbangkan pemenuhan kebutuhan generasi saat ini dengan pelestarian sumber daya alam bagi generasi mendatang.',
    },
    {
      id: 'ips-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Lingkungan & Praaksara',
      prompt:
        'Bacalah teks berikut!\nSeorang pelajar membawa kotak makan dari rumah saat membeli jajanan di kantin agar tidak menggunakan wadah styrofoam sekali pakai. Ia juga memisahkan sisa daun kering dari plastik di tempat sampah kelas.\nKebiasaan membawa kotak makan guna ulang pada cerita tersebut mencerminkan perilaku ....',
      options: [
        'membiarkan sampah menumpuk di selokan',
        'menambah limbah rumah tangga harian',
        'membakar sampah di halaman sekolah',
        'mengurangi sampah plastik (reduce)',
      ],
      correctIndex: 3,
      explanation:
        'Membawa wadah sendiri untuk menghindari kemasan sekali pakai merupakan contoh nyata tindakan reduce (mengurangi sumber timbulan sampah).',
    },
  ],
  quickReviewPoints: [
    'Lokasi absolut memakai koordinat lintang–bujur (tetap: Indonesia 6° LU–11° LS & 95°–141° BT), sedangkan lokasi relatif melihat wilayah sekitarnya (dinamis).',
    'Rumus jarak peta: Jarak Sebenarnya (JS) = Jarak Peta (JP) × Penyebut Skala (ubah cm ke km dibagi 100.000).',
    'Perubahan iklim (Edisi Revisi): El Niño memicu kemarau panjang/kekeringan; La Niña memicu hujan lebat/banjir. Mitigasi terbagi struktural (fisik) & nonstruktural (edukasi/simulasi).',
    'Urutan norma ringan ke berat: Cara (Usage) → Kebiasaan (Folkways) → Tata Kelakuan (Mores) → Adat Istiadat (Customs); Kelangkaan diatasi lewat skala prioritas.',
    'Konsep Ilmu Sejarah (Edisi Revisi): 3 unsur (Manusia, Ruang, Waktu); Diakronis (memanjang dalam waktu) vs Sinkronis (melebar dalam ruang); Sumber Primer vs Sekunder.',
    'Pembabakan Praaksara: Paleolitikum (nomaden, batu kasar) → Mesolitikum (semi-sedenter, kjokkenmoddinger) → Neolitikum (menetap, bercocok tanam) → Megalitikum (menhir, dolmen) → Perundagian (logam/nekara).',
  ],
  coreRules: [
    {
      title: 'Rumus Skala Peta & Perubahan Iklim',
      rule: 'JS = JP × Penyebut Skala (1 km = 100.000 cm). Pada iklim global: El Niño = kemarau panjang; La Niña = curah hujan berlebih.',
    },
    {
      title: 'Konsep Ilmu Sejarah: Diakronis vs Sinkronis',
      rule: 'Diakronis = memanjang dalam waktu (kronologis antarzaman). Sinkronis = melebar dalam ruang (mendalam pada satu kurun waktu tertentu).',
    },
    {
      title: 'Revolusi Zaman Batu Muda (Neolitikum)',
      rule: 'Perubahan besar manusia purba dari meramu & nomaden (food gathering) menuju bercocok tanam & menetap (food producing).',
    },
  ],
  sasTips: [
    {
      title: 'Bedakan Mitigasi Struktural vs Nonstruktural',
      tip: 'Jika soal menyebut pembangunan fisik (tanggul, bangunan tahan gempa, sabuk bakau) = Struktural. Jika menyebut edukasi, peta evakuasi, simulasi, dan perda = Nonstruktural.',
    },
    {
      title: 'Bedakan Cara (Usage) dan Tata Kelakuan (Mores)',
      tip: 'Jika soal menyebut sanksinya hanya teguran ringan karena kurang sopan saat makan, pilih Usage. Jika pelanggaran moral berat hingga dikucilkan, pilih Mores.',
    },
    {
      title: 'Pahami Kata Kunci Zaman Praaksara',
      tip: 'Nomaden = Paleolitikum; Kerang/Gua = Mesolitikum; Bercocok tanam/Kapak persegi = Neolitikum; Batu besar/Menhir = Megalitikum; Perunggu/Nekara = Perundagian.',
    },
  ],
  officialSources: [
    {
      title: 'Ilmu Pengetahuan Sosial untuk SMP/MTs Kelas VII Edisi Revisi (M. Nursa’ban & Supardi)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen / Kemendikbudristek (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Paket Resmi Terbaru TA 2026/2027 di Sidoarjo (Tema 1 Kehidupan Sosial & Kondisi Lingkungan Sekitar serta Tema 2 Keberagaman Lingkungan Sekitar).',
    },
    {
      title: 'Rangkuman IPS Kelas 7 Edisi Revisi: Lokasi, Perubahan Iklim, Bencana, & Sejarah',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping konektivitas antarruang, El Niño/La Niña, mitigasi bencana, interaksi sosial, ekonomi, dan pembabakan praaksara.',
    },
    {
      title: 'Materi Lengkap IPS SMP: Peta, Ilmu Sejarah (Diakronis-Sinkronis), & Lembaga Sosial',
      publisher: 'Zenius Education Blog (zenius.net)',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel penguatan logika skala peta, konsep manusia-ruang-waktu sejarah, norma & lembaga sosial, serta literasi keuangan pelajar.',
    },
    {
      title: 'Portal Asesmen Literasi Sosial & Sejarah Pusmendik',
      publisher: 'Pusat Asesmen Pendidikan (Pusmendik) Kemendikdasmen',
      url: 'https://pusmendik.kemdikdasmen.go.id/',
      description: 'Referensi soal literasi IPS berbasis cerita ekonomi, perubahan iklim, peta skala, dan tabel sejarah praaksara.',
    },
  ],
};
