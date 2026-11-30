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
    'Modul lengkap IPS Kelas 7 Semester Ganjil: Tema 01 Keluarga Awal Kehidupan (Lokasi, Peta, Sosialisasi, Kelangkaan) & Tema 02 Keberagaman Lingkungan Sekitar (Pelestarian Alam & Masa Praaksara Indonesia).',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Keluarga Awal Kehidupan: Lokasi & Peta',
      subtitle: 'Silsilah Keluarga, Lokasi Absolut vs Relatif, dan Komponen Peta',
      summary:
        'Keluarga merupakan unit sosial terkecil tempat manusia mengenal sejarah dirinya, memahami letak geografis tempat tinggal melalui lokasi absolut dan relatif, serta membaca informasi keruangan pada peta.',
      numberedPoints: [
        {
          heading: '1. Keberadaan Diri dan Silsilah Keluarga',
          detail:
            'Setiap individu merupakan bagian dari sejarah keluarganya. Silsilah keluarga (bagan garis keturunan dari kakek-nenek, orang tua, hingga anak) membantu siswa memahami asal-usul, nilai budaya, dan peran tiap anggota keluarga dalam membentuk jati diri.',
        },
        {
          heading: '2. Lokasi Absolut dan Lokasi Relatif',
          detail:
            'Lokasi absolut adalah letak suatu tempat berdasarkan sistem koordinat garis lintang dan garis bujur yang bersifat tetap. Indonesia berada pada letak astronomis 6° LU – 11° LS dan 95° BT – 141° BT. Sebaliknya, lokasi relatif adalah posisi suatu tempat yang dilihat dari kondisi wilayah di sekitarnya dan nilainya dapat berubah mengikuti perkembangan, misalnya rumah dekat stasiun Sidoarjo.',
        },
        {
          heading: '3. Konektivitas Antarruang dan Interaksi Wilayah',
          detail:
            'Tidak ada wilayah yang mampu memenuhi seluruh kebutuhannya sendiri. Perbedaan potensi sumber daya mendorong terjadinya interaksi antarruang, misalnya daerah pesisir Sidoarjo mengirim hasil tambak bandeng dan udang ke wilayah perkotaan atau pegunungan yang menghasilkan sayuran.',
        },
        {
          heading: '4. Komponen-Komponen Peta yang Baik',
          detail:
            'Peta merupakan gambaran permukaan bumi pada bidang datar yang diperkecil dengan skala tertentu. Komponen wajib peta meliputi: Judul Peta, Skala Peta (perbandingan jarak pada peta dengan jarak sebenarnya di permukaan bumi), Orientasi Utara, Simbol Peta (titik, garis, area, warna), Garis Astronomis (lintang dan bujur), Legenda (keterangan simbol), Inset, dan Sumber/Tahun Pembuatan Peta.',
        },
      ],
      visualTables: [
        {
          title: 'Perbandingan Lokasi Absolut, Relatif, dan Komponen Peta',
          caption: 'Ringkasan konsep ruang dan pemetaan berdasarkan Buku Siswa IPS Kelas VII Kemendikbudristek.',
          illustrationType: 'peta',
          headers: ['Konsep Geografis', 'Pengertian Baku', 'Ciri Utama', 'Contoh Penerapan'],
          rows: [
            ['Lokasi Absolut', 'Letak berdasar garis lintang & bujur', 'Tetap dan tidak berubah', 'Indonesia di 6° LU–11° LS dan 95° BT–141° BT'],
            ['Lokasi Relatif', 'Letak berdasar wilayah di sekitarnya', 'Berubah sesuai kondisi sekitar', 'Sekolah berada di sebelah selatan Alun-alun Sidoarjo'],
            ['Skala Peta', 'Perbandingan jarak peta dan jarak asli', 'Angka atau garis pembanding', 'Skala 1 : 100.000 (1 cm peta = 1 km sebenarnya)'],
            ['Legenda Peta', 'Kotak keterangan seluruh simbol peta', 'Memudahkan pembaca menafsirkan', 'Garis biru berkelok menunjukkan aliran sungai'],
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
      title: 'Sosialisasi, Norma, dan Aktivitas Ekonomi',
      subtitle: 'Agen Sosialisasi, Jenis Norma Sosial, Kebutuhan Manusia, dan Kelangkaan',
      summary:
        'Sebagai makhluk sosial dan makhluk ekonomi yang bermoral, manusia belajar nilai dan norma melalui proses sosialisasi, lalu berupaya memenuhi kebutuhan yang tak terbatas di tengah alat pemuas yang terbatas.',
      numberedPoints: [
        {
          heading: '1. Hakikat Sosialisasi dan Agen Sosialisasi',
          detail:
            'Sosialisasi adalah proses seorang individu belajar nilai, norma, kebiasaan, serta peran sosial dalam masyarakat sejak lahir hingga akhir hayat. Empat agen sosialisasi utama adalah keluarga (sosialisasi primer), sekolah (pendidikan formal), teman sebaya (peer group), dan media massa/digital.',
        },
        {
          heading: '2. Empat Tingkatan Norma dalam Masyarakat',
          detail:
            'Norma adalah aturan atau kaidah yang mengatur perilaku anggota masyarakat. Tingkatan norma dari yang paling ringan ke paling berat sanksinya ialah: (1) Cara (usage) — tata cara pribadi seperti bersendawa, sanksinya teguran ringan; (2) Kebiasaan (folkways) — perbuatan berulang seperti memberi salam; (3) Tata Kelakuan (mores) — norma pengawas moral yang sanksinya berat/dikucilkan; dan (4) Adat Istiadat (customs) — aturan turun-temurun yang mengikat kuat komunitas.',
        },
        {
          heading: '3. Kebutuhan Manusia dan Skala Prioritas',
          detail:
            'Menurut tingkat kepentingannya (intensitas), kebutuhan terbagi atas: kebutuhan primer (sandang, pangan, papan), kebutuhan sekunder (pelengkap seperti sepeda atau lemari es), dan kebutuhan tersier (barang mewah). Penyusunan skala prioritas menuntut manusia mendahulukan kebutuhan paling mendesak dibanding keinginan sesaat.',
        },
        {
          heading: '4. Kelangkaan (Scarcity) dan Tindakan Ekonomi',
          detail:
            'Kelangkaan terjadi ketika kebutuhan manusia tidak terbatas sedangkan sumber daya pemuas kebutuhan terbatas jumlahnya. Penyebab kelangkaan meliputi keterbatasan sumber daya alam, kerusakan lingkungan akibat ulah manusia, keterbatasan kemampuan mengolah, serta pertumbuhan jumlah penduduk yang cepat.',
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
      title: 'Keberagaman Lingkungan & Masa Praaksara',
      subtitle: 'Pelestarian Lingkungan Alam, Zaman Batu, Zaman Logam, dan Pembangunan Berkelanjutan',
      summary:
        'Manusia sejak masa praaksara hidup bergantung pada alam dan terus beradaptasi melalui perkembangan teknologi alat batu hingga logam, sehingga kini dituntut menjaga kelestarian lingkungan secara berkelanjutan.',
      numberedPoints: [
        {
          heading: '1. Interaksi Manusia dengan Lingkungan Alam & Pelestariannya',
          detail:
            'Aktivitas manusia seperti industri, transportasi, dan penggunaan plastik memengaruhi kondisi udara, air, dan tanah. Upaya pelestarian sumber daya meliputi penghijauan daerah aliran sungai, pengelolaan sampah dengan prinsip 3R (Reduce, Reuse, Recycle), serta konservasi hutan mangrove di wilayah pesisir seperti pesisir timur Sidoarjo.',
        },
        {
          heading: '2. Pembabakan Masa Praaksara Berdasarkan Geologi dan Arkeologi',
          detail:
            'Masa praaksara (nirleka) adalah masa ketika manusia belum mengenal tulisan. Berdasarkan benda peninggalan arkeologis, masa praaksara dibagi menjadi Zaman Batu dan Zaman Logam. Zaman Batu meliputi Paleolitikum (batu tua/kasar, berburu dan meramu tingkat sederhana, nomaden), Mesolitikum (batu tengah, kjokkenmoddinger & abris sous roche, semi-sedenter), Neolitikum (batu muda halus seperti kapak persegi dan lonjong, bercocok tanam/food producing, menetap), dan Megalitikum (bangunan batu besar seperti menhir, dolmen, sarkofagus, dan punden berundak).',
        },
        {
          heading: '3. Zaman Logam (Perundagian) dan Pembangunan Berkelanjutan',
          detail:
            'Pada masa perundagian, masyarakat Nusantara menguasai teknik mengolah perunggu dan besi dengan teknik a cire perdue (cetak lilin) dan bivalve (cetak setangkup), menghasilkan nekara, moko, dan kapak corong. Kini, pemanfaatan sumber daya alam wajib menerapkan prinsip pembangunan berkelanjutan (sustainable development), yaitu memenuhi kebutuhan generasi sekarang tanpa mengorbankan hak generasi mendatang.',
        },
      ],
      visualTables: [
        {
          title: 'Periodisasi Zaman Batu dan Zaman Logam di Indonesia',
          caption: 'Ciri kehidupan ekonomi dan hasil budaya masa praaksara berdasarkan Buku Paket IPS Kelas VII.',
          illustrationType: 'praaksara',
          headers: ['Pembabakan', 'Corak Kehidupan', 'Pola Hunian', 'Hasil Budaya Khas'],
          rows: [
            ['Paleolitikum (Batu Tua)', 'Berburu & meramu sederhana (food gathering)', 'Nomaden (berpindah-pindah)', 'Kapak genggam, kapak perimbas, alat serpih'],
            ['Mesolitikum (Batu Tengah)', 'Berburu & meramu tingkat lanjut', 'Semi-sedenter di gua pantai', 'Kjokkenmoddinger, abris sous roche, pebble'],
            ['Neolitikum (Batu Muda)', 'Bercocok tanam (food producing)', 'Menetap (sedenter) berkelompok', 'Kapak persegi, kapak lonjong, gerabah'],
            ['Megalitikum & Perundagian', 'Pertanian lanjut & tukar barang (barter)', 'Perkampungan teratur', 'Menhir, dolmen, punden berundak, nekara perunggu'],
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
      chapterTitle: 'Bab 1: Lokasi & Peta',
      prompt:
        'Manfaat utama penyusunan bagan silsilah keluarga dalam pembelajaran awal IPS adalah membantu siswa untuk ....',
      options: [
        'mengetahui asal-usul dan sejarah keluarganya',
        'membandingkan luas wilayah setiap provinsi',
        'menghitung jumlah penduduk suatu kecamatan',
        'menentukan jenis pekerjaan warga di pasar',
      ],
      correctIndex: 0,
      explanation:
        'Silsilah keluarga merekam asal-usul garis keturunan serta menumbuhkan kesadaran sejarah dan jati diri siswa sebagai bagian dari keluarga.',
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
      options: ['teman sebaya', 'media sosial', 'lingkungan keluarga', 'lembaga sekolah'],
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
      chapterTitle: 'Bab 2: Sosialisasi & Ekonomi',
      prompt:
        'Jenis kebutuhan manusia berdasarkan intensitas kegunaannya yang wajib dipenuhi terlebih dahulu demi menjaga kelangsungan hidup layak adalah ....',
      options: ['kebutuhan primer', 'kebutuhan sekunder', 'kebutuhan tersier', 'kebutuhan mewah'],
      correctIndex: 0,
      explanation:
        'Kebutuhan primer (pangan, sandang, dan papan) adalah kebutuhan pokok manusia untuk mempertahankan hidupnya secara layak.',
    },
    {
      id: 'ips-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Sosialisasi & Ekonomi',
      prompt:
        'Sebuah mobil dapat berfungsi maksimal apabila diisi bahan bakar yang sesuai. Hubungan antara mobil dan bahan bakar tersebut menunjukkan barang ....',
      options: ['barang bebas', 'barang substitusi', 'barang komplementer', 'barang produksi'],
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
      options: ['barang illith', 'barang substitusi', 'barang komplementer', 'barang modal'],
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
        'Agen sosialisasi yang berperan melatih siswa bekerja sama dalam kelompok teman sebaya seusia di luar kontrol langsung orang tua adalah ....',
      options: ['pasar tradisional', 'media cetak', 'lembaga adat', 'peer group'],
      correctIndex: 3,
      explanation:
        'Teman sebaya (peer group) adalah kelompok individu dengan usia relatif sama tempat remaja belajar solidaritas, kerja sama, dan pergaulan.',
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
      options: ['cara (usage)', 'kebiasaan (folkways)', 'adat istiadat (customs)', 'mode (fashion)'],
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
      options: ['sedenter', 'nomaden', 'urbanisasi', 'transmigrasi'],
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
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Lingkungan & Praaksara',
      prompt:
        'Prinsip pengelolaan sampah dengan cara memakai kembali botol kaca atau tas kain berulang kali agar tidak menambah timbunan sampah plastik termasuk penerapan prinsip ....',
      options: ['reuse', 'reduce', 'replace', 'burn'],
      correctIndex: 0,
      explanation:
        'Reuse berarti menggunakan kembali barang yang masih layak dipakai berulang kali sehingga mengurangi jumlah timbulan sampah baru.',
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
    'Lokasi absolut memakai koordinat lintang–bujur (tetap), sedangkan lokasi relatif melihat wilayah sekitarnya (dinamis).',
    'Letak astronomis Indonesia: 6° LU – 11° LS dan 95° BT – 141° BT.',
    'Rumus jarak peta: Jarak Sebenarnya (JS) = Jarak Peta (JP) × Penyebut Skala (lalu ubah cm ke km dibagi 100.000).',
    'Urutan tingkatan norma dari ringan ke berat: Cara (Usage) → Kebiasaan (Folkways) → Tata Kelakuan (Mores) → Adat Istiadat (Customs).',
    'Kelangkaan = kesenjangan kebutuhan tak terbatas dengan alat pemuas terbatas; diatasi lewat skala prioritas.',
    'Pembabakan Praaksara: Paleolitikum (nomaden, batu kasar) → Mesolitikum (semi-sedenter, kjokkenmoddinger) → Neolitikum (menetap, bercocok tanam, kapak persegi/lonjong) → Megalitikum (menhir, dolmen) → Perundagian (logam/nekara).',
  ],
  coreRules: [
    {
      title: 'Rumus Skala Peta',
      rule: 'Skala = Jarak pada Peta : Jarak Sebenarnya (dalam satuan cm). Untuk mencari Jarak Sebenarnya: JS = JP × Penyebut Skala.',
    },
    {
      title: 'Empat Agen Sosialisasi',
      rule: 'Keluarga (primer), Sekolah (formal), Teman Sebaya / Peer Group (solidaritas), dan Media Massa/Digital.',
    },
    {
      title: 'Revolusi Zaman Batu Muda (Neolitikum)',
      rule: 'Perubahan besar manusia purba dari meramu & nomaden (food gathering) menuju bercocok tanam & menetap (food producing).',
    },
  ],
  sasTips: [
    {
      title: 'Teliti Mengubah Satuan cm ke km pada Soal Peta',
      tip: 'Ingat selalu 1 km = 100.000 cm (hilangkan 5 angka nol) saat mengubah hasil perkalian skala peta ke kilometer.',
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
      title: 'Ilmu Pengetahuan Sosial untuk SMP Kelas VII (Edisi Kurikulum Merdeka)',
      publisher: 'M. Nursa’ban, Supardi, Mohammad Rizky Satria, Oktafiana — Kemendikbudristek (SIBI)',
      url: 'https://buku.kemdikbud.go.id/katalog/ilmu-pengetahuan-sosial-untuk-smp-kelas-vii',
      description: 'Buku Paket Resmi IPS Kelas 7 Semester 1 (Tema 01 Keluarga Awal Kehidupan & Tema 02 Keberagaman Lingkungan Sekitar).',
    },
    {
      title: 'Portal Resmi Sistem Informasi Perbukuan Indonesia (SIBI)',
      publisher: 'Pusat Perbukuan Kemendikbudristek RI',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Sumber rujukan resmi unduhan buku siswa dan buku panduan guru Kurikulum Merdeka.',
    },
    {
      title: 'Museum Nasional & Cagar Budaya — Koleksi Masa Praaksara',
      publisher: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi',
      url: 'https://kebudayaan.kemdikbud.go.id/',
      description: 'Referensi artefak resmi kapak genggam, kapak persegi, menhir, dan nekara perunggu Nusantara.',
    },
  ],
};
