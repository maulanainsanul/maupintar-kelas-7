import type { SubjectData } from '../types/exam';

export const senibudayaSubject: SubjectData = {
  id: 'senibudaya-7',
  code: 'SBD-7',
  name: 'Seni Budaya (Seni Rupa)',
  shortName: 'Seni Rupa',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Indonesia',
  accentColor: '#9e4b2c',
  pixelBlockTheme: 'terracotta',
  description:
    'Modul resmi Seni Budaya (Seni Rupa) Kelas 7 TA 2026/2027 Kab. Sidoarjo sesuai Buku Edisi Revisi Kemendikdasmen: Unit 1 Menggambar (Unsur Rupa Dasar, Teknik Arsiran, Komposisi Alam Benda & Grid) & Unit 2 Mendesain (Pola Organis, Pola Geometris, dan Aplikasi Desain).',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Unit 1: Menggambar & Unsur Rupa Dasar',
      subtitle: 'Unsur Seni Rupa, Komposisi Alam Benda (Still Life), Teknik Arsir, dan Skala Grid',
      summary:
        'Menggambar merupakan bahasa visual paling dasar dalam seni rupa. Siswa mempelajari unsur rupa (titik, garis, bidang, bentuk, warna, tekstur, gelap-terang), komposisi alam benda, teknik pewarnaan/arsir, dan pembesaran gambar memakai sistem grid.',
      numberedPoints: [
        {
          heading: '1. Unsur-Unsur Dasar Seni Rupa',
          detail:
            'Karya seni rupa tersusun atas unsur-unsur visual penting: Titik (unsur terkecil), Garis (hubungan antar-titik: lurus, lengkung, zig-zag), Bidang (area datar dua dimensi tertutup garis), Bentuk/Bangun (wujud tiga dimensi atau objek bervolume seperti kubus, silinder, dan bola), Warna (primer, sekunder, tersier), Tekstur (kesan permukaan halus atau kasar), dan Gelap-Terang (pencahayaan untuk memunculkan kesan ruang tiga dimensi).',
        },
        {
          heading: '2. Prinsip Komposisi pada Menggambar Alam Benda (Still Life)',
          detail:
            'Menggambar alam benda (flora, fauna, atau benda mati seperti kendi, buah, dan gelas) perlu memperhatikan prinsip komposisi: Keseimbangan (simetris maupun asimetris), Proporsi (perbandingan ukuran antarbagian benda yang wajar), Kesatuan (hubungan antarelemen yang padu), serta Irama dan Pusat Perhatian (focal point).',
        },
        {
          heading: '3. Teknik Menggambar dan Memberi Kesan Volume (Gelap-Terang)',
          detail:
            'Untuk menghasilkan kesan tiga dimensi pada kertas datar, digunakan teknik arsir (garis sejajar atau silang/cross-hatching), dusel (menggosok pensil secara halus dengan jari/kapas untuk gradasi lembut), pointilis (titik-titik rapat dan renggang), blok/siluet, serta teknik aquarel (sapuan cat air transparan).',
        },
        {
          heading: '4. Menggambar Proporsional dengan Bantuan Skala Grid (Kisi-Kisi)',
          detail:
            'Metode grid (kotak-kotak garis bantu berukuran sama pada gambar acuan dan kertas gambar) mempermudah pemindahan proporsi serta pembesaran atau pengecilan gambar secara akurat tanpa merusak bentuk asli objek.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Ragam Teknik Menggambar Alam Benda & Gelap-Terang (Unit 1)',
          caption: 'Panduan teknik arsir, dusel, pointilis, aquarel, serta pembesaran skala grid sesuai Buku Seni Rupa Kelas VII.',
          illustrationType: 'senirupa',
          headers: ['Teknik Menggambar', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Goresan & Alat Utama', 'Kesan Visual & Pembahasan SAS'],
          rows: [
            ['Arsir (Hatching)', 'Teknik membuat gelap-terang lewat tarikan garis sejajar atau menyilang', 'Garis teratur searah (hatching) atau tumpuk silang (cross-hatching); pensil grafit', 'Tekstur tegas berdimensi; arah datang cahaya menentukan kerapatan garis'],
            ['Dusel (Gosok)', 'Teknik menggosok goresan pensil lunak agar membaur lembut', 'Memakai pensil 2B–6B digosok kapas/tisu/jari; menghasilkan gradasi halus', 'Bayangan lengkung benda bulat (kendi, apel, bola) tampak realistis'],
            ['Pointilis (Bintik)', 'Teknik membentuk gelap-terang objek melalui susunan titik-titik', 'Titik dirapatkan di area bayangan gelap dan direnggangkan di area terang', 'Spidol atau drawing pen; kesan tekstur unik berbintik-bintik'],
            ['Aquarel & Skala Grid', 'Cat air transparan tipis berair & metode kotak pemindah proporsi', 'Sapuan kuas basah transparan; kisi grid membesarkan gambar tanpa distorsi', 'Foto 10×10 cm dengan grid 2 cm dipindah ke grid 4 cm membesar proporsional 2x'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Penerapan Gelap-Terang pada Gambar Kendi',
          exampleText:
            'Sebuah kendi tanah liat diletakkan di meja dengan cahaya lampu datang dari sisi kanan atas.',
          sasApplication:
            'Bagian sisi kanan kendi diberi arsir sangat tipis/terang (highlight), sedangkan sisi kiri dan bayangan jatuh di meja diberi arsir paling rapat/gelap.',
        },
        {
          caseTitle: 'Pembesaran Gambar Menggunakan Skala Grid',
          exampleText:
            'Foto acuan berukuran 10 cm × 10 cm dibagi menjadi kotak 2 cm × 2 cm, lalu digambar ulang ke kertas berpetak 4 cm × 4 cm.',
          sasApplication:
            'Gambar akhir membesar tepat dua kali lipat secara proporsional tanpa distorsi bentuk.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: Arah Cahaya Menentukan Bayangan',
      goldenRuleText:
        'Dalam menggambar alam benda (still life), tentukan satu arah datang cahaya terlebih dahulu. Sisi yang menghadap cahaya dibuat terang, sedangkan sisi membelakangi cahaya dan alas bawah diberi gradasi arsir/dusel gelap.',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Unit 2: Mendesain Pola Geometris & Organis',
      subtitle: 'Pola Geometris, Pola Organis Nusantara, Teori Warna Dasar, dan Aplikasi Desain',
      summary:
        'Desain ragam hias Nusantara memadukan kreativitas pengamatan alam sekitar (pola organis) serta ketepatan bentuk terukur (pola geometris) yang diaplikasikan dengan harmoni warna ke atas benda pakai.',
      numberedPoints: [
        {
          heading: '1. Pengertian Desain dan Pola Ragam Hias',
          detail:
            'Desain adalah kegiatan merancang tampilan bentuk maupun motif hias suatu karya atau produk agar indah (estetis) sekaligus fungsional. Pola merupakan pengulangan motif secara teratur baik sejajar, berselang-seling, maupun memusat.',
        },
        {
          heading: '2. Pola Organis (Flora, Fauna, Alam)',
          detail:
            'Pola organis terinspirasi oleh bentuk makhluk hidup dan benda alam yang lentur, tidak kaku, serta berirama alami, misalnya lengkung daun pakis, kelopak bunga teratai, sulur tanaman merambat, sayap kupu-kupu, hingga ombak laut. Pola ini banyak dijumpai pada ragam hias batik Nusantara termasuk batik Sidoarjo (seperti motif udang-bandeng dan beras kutah).',
        },
        {
          heading: '3. Pola Geometris (Terukur & Matematis)',
          detail:
            'Pola geometris disusun dari bentuk-bentuk bangun datar terukur yang umumnya digambar menggunakan penggaris atau jangka, seperti segitiga, persegi, belah ketupat, lingkaran, garis zig-zag (tumpal), dan pilin berganda (meander). Pola kawung dan parang merupakan contoh penerapan struktur geometris dalam tradisi rupa Indonesia.',
        },
        {
          heading: '4. Teori Warna Dasar dan Aplikasi Pola pada Benda Sehari-hari',
          detail:
            'Berdasarkan teori warna Prang/Brewster: Warna Primer (merah, kuning, biru) adalah warna pokok yang tidak dapat dihasilkan dari campuran lain; Warna Sekunder adalah campuran dua warna primer (merah+kuning=oranye, kuning+biru=hijau, merah+biru=ungu); Warna Komplementer adalah warna berseberangan pada roda warna yang tampak kontras tajam. Desain pola dapat diaplikasikan ke tas kain, sampul buku, keramik, maupun kain batik.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Ragam Hias Pola Geometris vs Organis & Teori Warna (Unit 2)',
          caption: 'Perbandingan sumber inspirasi, karakter garis, alat bantu, dan pencampuran warna primer-sekunder.',
          illustrationType: 'pola',
          headers: ['Konsep Desain Pola', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Bentuk & Karakter Garis', 'Contoh Motif Daerah & Trik SAS'],
          rows: [
            ['Pola Organis', 'Motif hias terinspirasi dari makhluk hidup dan alam (flora, fauna, air)', 'Garis lengkung luwes, bebas, lentur, dinamis; digambar secara freehand', 'Batik Sidoarjo motif udang-bandeng & beras kutah; motif sulur daun pakis'],
            ['Pola Geometris', 'Motif hias teratur yang disusun dari bangun-bangun matematika terukur', 'Garis lurus, sudut tajam, simetris; digambar memakai penggaris dan jangka', 'Motif kawung (lingkaran), parang rusak, tumpal (segitiga), meander (pilin)'],
            ['Warna Primer', 'Tiga warna pokok dasar yang tidak dapat dihasilkan dari campuran lain', 'Merah, Kuning, dan Biru (warna murni dasar lingkaran warna)', 'Menjadi bahan dasar pembentuk seluruh warna turunan sekunder'],
            ['Warna Sekunder & Komplementer', 'Campuran dua warna primer seimbang; komplementer saling berseberangan', 'Merah+Kuning = Jingga/Oranye; Kuning+Biru = Hijau; Merah+Biru = Ungu', 'Pewarnaan daun memakai hijau (biru+kuning); kontras tajam merah-hijau'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Mencampur Warna Sekunder pada Desain',
          exampleText:
            'Rani kehabisan cat warna hijau dan ungu saat mewarnai desain pola daun dan bunga pada sampul buku catatan.',
          sasApplication:
            'Ia mencampur warna primer biru + kuning untuk menghasilkan hijau, dan merah + biru untuk menghasilkan ungu.',
        },
        {
          caseTitle: 'Modifikasi Gaya (Stilasi) Flora Lokal',
          exampleText:
            'Bentuk daun tebu dan udang khas Sidoarjo digayakan menjadi pola lengkung berulang pada desain tas kanvas sekolah.',
          sasApplication:
            'Penggayaan objek alam menjadi motif hias berulang tanpa meninggalkan ciri khas aslinya disebut stilasi.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Tiga Warna Primer & Prinsip Pengulangan Pola',
      goldenRuleText:
        'Hafal 3 Warna Primer: Merah, Kuning, Biru. Campuran dua primer menjadi Warna Sekunder: Hijau (Biru+Kuning), Oranye/Jingga (Merah+Kuning), Ungu (Merah+Biru). Pola Geometris memakai bangun terukur, sedangkan Pola Organis meniru keluwesan alam.',
    },
  ],
  questions: [
    {
      id: 'sbd-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Unsur visual paling kecil yang menjadi titik awal terbentuknya sebuah garis maupun bidang dalam karya seni rupa adalah ....',
      options: ['bidang datar', 'titik (bintik)', 'tekstur kasar', 'ruang volume'],
      correctIndex: 1,
      explanation:
        'Titik merupakan unsur seni rupa paling dasar; deretan titik yang berkesinambungan akan membentuk garis.',
    },
    {
      id: 'sbd-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Kegiatan menggambar objek benda mati seperti teko, buah apel, dan gelas kaca yang ditata di atas meja untuk melatih pengamatan proporsi disebut menggambar ....',
      options: [
        'ilustrasi cerita komik',
        'desain poster digital',
        'alam benda (still life)',
        'karikatur ekspresif lucu',
      ],
      correctIndex: 2,
      explanation:
        'Menggambar alam benda (still life) berfokus pada komposisi, proporsi, serta gelap-terang objek benda mati atau alami di depan mata.',
    },
    {
      id: 'sbd-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Seorang siswa menggambar bayangan halus pada gambar bola menggunakan pensil lunak 4B lalu menggosoknya perlahan dengan tisu. Teknik yang dipakai siswa tersebut adalah ....',
      options: ['teknik dusel', 'teknik pointilis', 'teknik aquarel', 'teknik siluet'],
      correctIndex: 0,
      explanation:
        'Teknik dusel (gosok) menghasilkan gradasi gelap-terang yang lembut dan halus dengan cara menggosok goresan pensil menggunakan kapas, tisu, atau jari.',
    },
    {
      id: 'sbd-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Dalam prinsip komposisi gambar, hubungan perbandingan ukuran yang wajar antara tinggi botol minum dengan diameter cangkir di sampingnya dinamakan prinsip ....',
      options: ['ritme gerak', 'kontras warna', 'aksen titik', 'proporsi benda'],
      correctIndex: 3,
      explanation:
        'Proporsi mengatur keseimbangan perbandingan ukuran antarbagian dalam satu objek maupun perbandingan ukuran antarbenda dalam komposisi.',
    },
    {
      id: 'sbd-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Perhatikan tabel perbandingan teknik menggambar di bawah ini! Nama teknik yang paling tepat untuk mengisi sel bertanda [X] adalah ....',
      questionTable: {
        title: 'Panduan Pemilihan Teknik Menggambar Seni Rupa Kelas VII',
        subtitle: 'Berdasarkan Bahan dan Karakter Goresan',
        illustrationVariant: 'copper',
        headers: ['Teknik Menggambar', 'Ciri Goresan Khas', 'Alat Utama'],
        rows: [
          ['Arsir Silang', 'Garis sejajar bertumpuk saling menyilang', 'Pensil grafit / drawing pen'],
          ['[ ... X ... ]', 'Kumpulan titik rapat-renggang pembentuk gelap terang', 'Spidol halus / pena titik'],
          ['Aquarel', 'Sapuan cat tipis transparan penuh air', 'Cat air & kuas halus'],
        ],
      },
      options: ['Teknik Semprot', 'Teknik Plakat', 'Teknik Pointilis', 'Teknik Kolase'],
      correctIndex: 2,
      explanation:
        'Teknik pointilis menggunakan kumpulan titik-titik yang dirapatkan pada bagian gelap dan direnggangkan pada bagian terang.',
    },
    {
      id: 'sbd-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Bacalah cerita praktik menggambar berikut!\nDina ingin menggambar ulang sketsa foto bunga teratai berukuran kecil 8 cm × 8 cm menjadi poster besar berukuran 32 cm × 32 cm. Agar kelopak dan daunnya tidak melenceng bentuknya, guru menyarankan Dina menggambar kotak bantu persegi yang sebangun di atas foto asli dan kertas gambar.\nMetode garis bantu kotak-kotak yang diterapkan Dina dikenal sebagai teknik ....',
      options: [
        'teknik cetak saring',
        'teknik skala grid',
        'teknik blok bayang',
        'teknik pahat kayu',
      ],
      correctIndex: 1,
      explanation:
        'Teknik grid (kisi-kisi kotak bantu) sangat efektif menjaga ketepatan proporsi saat menyalin, memperbesar, atau memperkecil gambar.',
    },
    {
      id: 'sbd-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Pada saat menggambar kendi di bawah sinar matahari dari arah kiri, bagian sisi sebelah kanan kendi yang membelakangi sumber cahaya harus digambar dalam kondisi ....',
      options: [
        'berwarna kuning cerah menyilaukan',
        'kosong putih tanpa garis arsir',
        'lebih kecil dari sisi kirinya',
        'lebih gelap dengan arsir rapat',
      ],
      correctIndex: 3,
      explanation:
        'Sisi objek yang membelakangi arah datang cahaya tidak terkena sinar langsung sehingga harus diberi arsiran lebih gelap agar berkesan tiga dimensi.',
    },
    {
      id: 'sbd-8',
      number: 8,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Sifat nilai kesan permukaan suatu benda—baik kasar seperti kulit buah nanas maupun licin mengkilap seperti kaca piring—disebut unsur ....',
      options: ['unsur tekstur', 'unsur bidang', 'unsur garis', 'unsur skala'],
      correctIndex: 0,
      explanation:
        'Tekstur adalah nilai raba atau kesan visual permukaan suatu benda (kasar, licin, berkerut, lembut).',
    },
    {
      id: 'sbd-9',
      number: 9,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Pensil gambar yang memiliki kode huruf "B" (seperti 2B, 4B, 6B) memiliki sifat grafit yang lebih lunak dan pekat sehingga sangat cocok digunakan untuk ....',
      options: [
        'membuat garis tipis konstruksi teknik',
        'memberi efek gelap dan bayangan',
        'mengukur sudut bangun ruang segitiga',
        'menghapus warna cat air kering',
      ],
      correctIndex: 1,
      explanation:
        'Pensil berkode B (Blackness) makin besar angkanya makin lunak dan hitam pekat, ideal untuk mengarsir bayangan dan gradasi gelap.',
    },
    {
      id: 'sbd-10',
      number: 10,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Susunan unsur rupa dalam komposisi yang meletakkan objek utama tepat di tengah dengan beban visual kiri dan kanan hampir sama persis disebut keseimbangan ....',
      options: [
        'keseimbangan acak',
        'keseimbangan asimetris',
        'keseimbangan menyebar',
        'keseimbangan simetris',
      ],
      correctIndex: 3,
      explanation:
        'Keseimbangan simetris membagi bobot visual kiri dan kanan (atau atas dan bawah) secara sebanding dan serupa terhadap sumbu tengah.',
    },
    {
      id: 'sbd-11',
      number: 11,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Jenis garis lengkung yang bergelombang lembut pada sketsa pemandangan alam biasanya memberi kesan psikologis berupa suasana yang ....',
      options: [
        'tegang, kaku, dan mengancam',
        'patah, tajam, dan terburu-buru',
        'luwes, tenang, dan mengalir',
        'keras, berat, dan statis',
      ],
      correctIndex: 2,
      explanation:
        'Garis lengkung atau bergelombang secara visual menciptakan kesan halus, luwes, ritmis, dan menenangkan.',
    },
    {
      id: 'sbd-12',
      number: 12,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Teknik pewarnaan gambar yang menggunakan sapuan cat akrilik atau cat poster secara tebal dan menutup rapat warna dasar kertas di bawahnya disebut teknik ....',
      options: ['teknik plakat', 'teknik aquarel', 'teknik pointilis', 'teknik linier'],
      correctIndex: 0,
      explanation:
        'Teknik plakat menggunakan sapuan cat kental/tebal (opaque) sehingga menutup sempurna warna kertas atau lapisan cat di bawahnya.',
    },
    {
      id: 'sbd-13',
      number: 13,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Bacalah pengamatan karya berikut!\nDalam satu kanvas gambar alam benda, Rian menata lima buah jambu di sudut kiri bawah sedangkan ruang kosong di kanan atas tidak diisi apa-apa sehingga gambar tampak berat sebelah.\nPrinsip seni rupa yang paling perlu diperbaiki oleh Rian adalah ....',
      options: [
        'ketebalan bingkai kayu poster',
        'pemilihan jenis kuas plastik',
        'penggunaan penggaris besi panjang',
        'prinsip keseimbangan komposisi',
      ],
      correctIndex: 3,
      explanation:
        'Penumpukan seluruh objek hanya di satu sudut membuat komposisi terasa berat sebelah sehingga melanggar prinsip keseimbangan (balance).',
    },
    {
      id: 'sbd-14',
      number: 14,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Titik pusat perhatian dalam suatu karya gambar yang pertama kali menarik pandangan mata pengamat karena dibuat paling menonjol disebut ....',
      options: ['garis tepi kertas', 'focal point (aksentuasi)', 'latar belakang kabur', 'skala pengukur ruang'],
      correctIndex: 1,
      explanation:
        'Focal point (pusat perhatian/aksentuasi) adalah elemen terkuat dalam komposisi yang menjadi daya tarik utama pengamat.',
    },
    {
      id: 'sbd-15',
      number: 15,
      chapterId: 'bab-1',
      chapterTitle: 'Unit 1: Menggambar',
      prompt:
        'Urutan tahapan kerja paling logis dan benar ketika seorang siswa membuat gambar alam benda dari awal sampai selesai adalah ....',
      options: [
        'pengamatan objek → sketsa proporsi → arsiran detail',
        'sketsa dasar → gelap-terang → pengamatan objek',
        'arsiran gelap → membuat garis tepi → memotret objek',
        'mewarnai latar → menghapus sketsa → mengamati objek',
      ],
      correctIndex: 0,
      explanation:
        'Menggambar yang benar diawali mengamati objek (bentuk & arah cahaya), membuat sketsa proporsional tipis, lalu mengisi arsiran gelap-terang serta detail.',
    },
    {
      id: 'sbd-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Jenis pola desain yang terbentuk dari pengembangan bentuk-bentuk alam yang lentur seperti daun pakis, bunga melati, sulur tumbuhan, dan sayap burung disebut ....',
      options: ['pola geometris', 'pola kubistik', 'pola organis', 'pola piktogram'],
      correctIndex: 2,
      explanation:
        'Pola organis berasal dari bentuk makhluk hidup dan unsur alam yang luwes, dinamis, serta tidak dibatasi sudut kaku.',
    },
    {
      id: 'sbd-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Motif hias tradisional Nusantara yang dibentuk dari susunan bangun segitiga sama kaki berderet sejajar (seperti motif tumpal atau pilin geometris) tergolong jenis pola ....',
      options: ['pola organis', 'pola geometris', 'pola figuratif', 'pola abstrak bebas'],
      correctIndex: 1,
      explanation:
        'Motif tumpal segitiga, belah ketupat, kawung, dan meander terbentuk dari pengulangan bangun matematika terukur sehingga disebut pola geometris.',
    },
    {
      id: 'sbd-18',
      number: 18,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Berdasarkan teori warna Prang/Brewster, tiga warna pokok murni yang tidak dapat diperoleh dari pencampuran warna lain (warna primer) ialah ....',
      options: [
        'cokelat, krem, dan perak',
        'hijau, ungu, dan jingga',
        'hitam, abu-abu, dan putih',
        'merah, kuning, dan biru',
      ],
      correctIndex: 3,
      explanation:
        'Tiga warna primer (utama) adalah merah, kuning, dan biru; ketiganya menjadi dasar pencampuran seluruh warna sekunder dan tersier.',
    },
    {
      id: 'sbd-19',
      number: 19,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Perhatikan tabel hasil pencampuran warna poster di kelas VII berikut! Warna sekunder apakah yang tepat dihasilkan pada kotak [A] dan [B] secara berurutan?',
      questionTable: {
        title: 'Eksperimen Pencampuran Warna Primer ke Sekunder',
        subtitle: 'Unit 2 Aplikasi Pola Berwarna pada Desain',
        illustrationVariant: 'gold',
        headers: ['Warna Primer 1', 'Warna Primer 2', 'Warna Sekunder Hasil'],
        rows: [
          ['Merah', 'Kuning', '[ ... A ... ]'],
          ['Biru', 'Kuning', 'Hijau'],
          ['Merah', 'Biru', '[ ... B ... ]'],
        ],
      },
      options: [
        'Jingga (Oranye) dan Ungu',
        'Cokelat Tua dan Abu-abu',
        'Hitam Pekat dan Hijau Muda',
        'Merah Muda dan Biru Laut',
      ],
      correctIndex: 0,
      explanation:
        'Merah dicampur kuning menghasilkan Jingga/Oranye (A), sedangkan merah dicampur biru menghasilkan Ungu/Violet (B).',
    },
    {
      id: 'sbd-20',
      number: 20,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Proses menyederhanakan atau menggayakan bentuk asli flora dan fauna menjadi motif hias yang lebih indah tanpa menghilangkan ciri utamanya disebut ....',
      options: ['distorsi', 'deformasi', 'stilasi', 'fotokopi'],
      correctIndex: 2,
      explanation:
        'Stilasi adalah teknik menggayakan bentuk alami (daun, bunga, burung, udang) agar lebih dekoratif namun karakter aslinya tetap dikenali.',
    },
    {
      id: 'sbd-21',
      number: 21,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Bacalah cerita proyek desain kelas VII berikut!\nKelompok Lani mendapat tugas menghias tas kanvas polos khas Sidoarjo. Mereka memilih motif udang dan bandeng yang disusun melengkung luwes di sekeliling tepian tas, lalu memadukan garis lengkung sulur tanaman air di sudutnya.\nRancangan motif hias yang dibuat oleh kelompok Lani tersebut didominasi oleh penerapan pola ....',
      options: [
        'pola garis perspektif bangunan',
        'pola geometris bersudut siku',
        'pola huruf tipografi iklan',
        'pola organis terinspirasi alam',
      ],
      correctIndex: 3,
      explanation:
        'Motif hewan (udang, bandeng) dan sulur tanaman air bercorak lentur terinspirasi makhluk hidup alam sehingga termasuk pola organis.',
    },
    {
      id: 'sbd-22',
      number: 22,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Dalam desain warna, pasangan dua warna yang saling berseberangan letaknya di dalam lingkaran warna sehingga menghasilkan kesan kontras sangat kuat (seperti merah dengan hijau) disebut warna ....',
      options: ['warna monokromatik', 'warna komplementer', 'warna analogus', 'warna netral'],
      correctIndex: 1,
      explanation:
        'Warna komplementer adalah dua warna yang berseberangan tepat pada roda warna (misalnya merah–hijau, kuning–ungu, biru–oranye).',
    },
    {
      id: 'sbd-23',
      number: 23,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Perangkat ukur utama yang paling membantu siswa saat membuat pola desain geometris berulang berbasis lingkaran dan lengkung simetris secara presisi adalah ....',
      options: ['kapas dan pisau ukir', 'kuas bambu dan palet', 'jangka dan penggaris', 'cat air dan spons'],
      correctIndex: 2,
      explanation:
        'Jangka digunakan menggambar busur dan lingkaran berjari-jari tetap, sedangkan penggaris membuat garis lurus serta membagi jarak simetris.',
    },
    {
      id: 'sbd-24',
      number: 24,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Apabila seorang desainer menerapkan pola warna bernuansa satu warna saja dengan variasi terang hingga gelap (misalnya biru muda, biru sedang, dan biru tua), skema warna ini disebut ....',
      options: ['skema monokromatik', 'skema komplementer', 'skema triadik', 'skema kontras penuh'],
      correctIndex: 0,
      explanation:
        'Skema monokromatik memakai satu jenis warna dasar yang divariasikan tingkat kecerahan (tint) dan kegelapannya (shade).',
    },
    {
      id: 'sbd-25',
      number: 25,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Motif ragam hias tradisional yang memanfaatkan pengulangan bentuk buah aren atau bulatan lonjong berjumlah empat simetris seperti pada batik Jawa adalah motif ....',
      options: ['motif ombak air', 'motif sulur daun', 'motif kawung', 'motif mega mendung'],
      correctIndex: 2,
      explanation:
        'Motif kawung tersusun dari empat bentuk elips/bulatan terukur mengelilingi satu titik pusat sehingga tergolong pola geometris Nusantara.',
    },
    {
      id: 'sbd-26',
      number: 26,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Perhatikan tabel evaluasi kecocokan bahan pewarna untuk aplikasi desain berikut! Manakah pasangan media benda dan bahan pewarna yang paling tahan lama serta tepat?',
      questionTable: {
        title: 'Kesesuaian Bahan Pewarna dengan Media Aplikasi Desain',
        subtitle: 'Praktik Proyek Unit 2 Seni Rupa',
        illustrationVariant: 'emerald',
        headers: ['Kode', 'Media Benda Desain', 'Pewarna Paling Tepat'],
        rows: [
          ['I', 'Kertas karton gambar tebal', 'Cat air / spidol / pensil warna'],
          ['II', 'Tas kanvas kain katun', 'Cat tekstil / cat akrilik kain'],
          ['III', 'Tas kanvas kain katun', 'Kapur tulis papan hitam'],
        ],
      },
      options: [
        'Hanya pasangan III',
        'Pasangan I dan III',
        'Pasangan II dan III',
        'Pasangan I dan II',
      ],
      correctIndex: 3,
      explanation:
        'Kertas karton cocok dengan cat air/pensil warna (I), sementara kain kanvas memerlukan cat akrilik atau cat tekstil agar melekat kuat dan tidak luntur (II).',
    },
    {
      id: 'sbd-27',
      number: 27,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Kesan pengulangan yang teratur dari garis, bentuk, maupun warna dalam sebuah bidang desain sehingga mata pengamat merasa nyaman menelusuri motif disebut prinsip ....',
      options: ['distorsi bentuk', 'irama (ritme)', 'fragmentasi ruang', 'siluet tunggal'],
      correctIndex: 1,
      explanation:
        'Irama (ritme) terbentuk dari pengulangan unsur visual (garis, motif, atau warna) secara teratur dan harmonis.',
    },
    {
      id: 'sbd-28',
      number: 28,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Berdasarkan suhu psikologis warna dalam desain, kelompok warna yang memberi kesan hangat, bersemangat, dan penuh energi adalah ....',
      options: [
        'merah, jingga, dan kuning',
        'biru, hijau tua, dan ungu',
        'abu-abu, biru es, dan perak',
        'hitam, putih, dan hijau lumut',
      ],
      correctIndex: 0,
      explanation:
        'Merah, jingga/oranye, dan kuning dikategorikan sebagai warna hangat (warm colors) yang membangkitkan kesan cerah dan energik.',
    },
    {
      id: 'sbd-29',
      number: 29,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Tujuan utama merancang pola di atas kertas sketsa terlebih dahulu sebelum melukiskannya secara langsung pada benda pakai seperti tempat pensil atau tas kain adalah ....',
      options: [
        'menghindari penggunaan warna sekunder pada karya',
        'membuat biaya bahan cat menjadi jauh lebih mahal',
        'menguji komposisi serta mencegah kesalahan langsung',
        'mengurangi jumlah motif agar terlihat kosong polos',
      ],
      correctIndex: 2,
      explanation:
        'Perancangan di atas sketsa kertas memungkinkan koreksi ukuran, simetri, dan komposisi warna sebelum diaplikasikan permanen pada benda.',
    },
    {
      id: 'sbd-30',
      number: 30,
      chapterId: 'bab-2',
      chapterTitle: 'Unit 2: Mendesain Pola',
      prompt:
        'Bacalah ulasan karya berikut!\nDalam pameran kelas, siswa VII-A memajang piring hias dari tanah liat bergambar motif garis zig-zag yang berpadu rapi dengan motif bunga teratai berwarna biru dan kuning.\nPerpaduan ragam motif pada piring hias tersebut menggabungkan antara ....',
      options: [
        'arsiran pensil dan bahan kertas',
        'warna primer dan teknik dusel',
        'skala grid dan potret wajah',
        'pola geometris dan pola organis',
      ],
      correctIndex: 3,
      explanation:
        'Garis zig-zag yang terukur mewakili pola geometris, sedangkan motif bunga teratai dari alam mewakili pola organis.',
    },
  ],
  quickReviewPoints: [
    'Unsur dasar seni rupa: Titik, Garis, Bidang, Bentuk/Bangun, Warna, Tekstur, Gelap-Terang, dan Ruang.',
    'Prinsip komposisi gambar alam benda: Proporsi, Keseimbangan (simetris/asimetris), Kesatuan, Irama, dan Focal Point.',
    'Teknik menggambar: Arsir (garis), Dusel (gosok lembut), Pointilis (titik), Aquarel (cat air tipis), Plakat (cat tebal menutup), Grid (kotak pembesaran proporsional).',
    'Pola Organis = terinspirasi makhluk hidup/alam (daun, bunga, sulur, hewan). Pola Geometris = bangun matematika terukur (segitiga, lingkaran, kawung, tumpal).',
    'Warna Primer = Merah, Kuning, Biru. Warna Sekunder = Jingga (Merah+Kuning), Hijau (Biru+Kuning), Ungu (Merah+Biru).',
  ],
  coreRules: [
    {
      title: 'Kaidah Pencahayaan & Gelap-Terang',
      rule: 'Bagian benda yang menghadap cahaya = terang (arsir jarang/kosong); bagian membelakangi cahaya = gelap (arsir rapat/dusel pekat).',
    },
    {
      title: 'Rumus Warna Sekunder',
      rule: 'Merah + Kuning = Jingga; Biru + Kuning = Hijau; Merah + Biru = Ungu.',
    },
    {
      title: 'Prinsip Skala Grid',
      rule: 'Untuk memperbesar atau memperkecil gambar tanpa berubah bentuk (distorsi), bagi foto acuan dan kertas gambar menjadi jumlah kotak persegi yang sama.',
    },
  ],
  sasTips: [
    {
      title: 'Bedakan Teknik Aquarel vs Plakat dan Dusel vs Pointilis',
      tip: 'Aquarel = cat tipis transparan; Plakat = cat tebal menutup; Dusel = digosok halus; Pointilis = disusun dari titik-titik.',
    },
    {
      title: 'Kenali Ciri Motif Organis dan Geometris dari Kata Kuncinya',
      tip: 'Jika menyebut tumbuhan, daun, sulur, atau hewan = Organis. Jika menyebut penggaris, jangka, segitiga, lingkaran, tumpal, atau kawung = Geometris.',
    },
    {
      title: 'Periksa Kode Pensil Gambar (H vs B)',
      tip: 'Pensil H (Hard) keras dan tipis untuk sketsa awal/gambar teknik; Pensil B (Black) lunak dan hitam pekat untuk bayangan gelap-terang.',
    },
  ],
  officialSources: [
    {
      title: 'Seni Rupa untuk SMP/MTs Kelas VII Edisi Revisi (Ardhana Riswarie & Vincent Albert Samoel)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Panduan Resmi Edisi Revisi Terbaru TA 2026/2027 arahan Dindikbud Kab. Sidoarjo (Unit 1 Menggambar & Unit 2 Mendesain Ragam Hias).',
    },
    {
      title: 'Rangkuman Seni Budaya Kelas 7: Unsur Rupa, Prinsip Komposisi, & Ragam Hias',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping unsur titik-garis-bidang-tekstur, teknik arsir/dussel/pointilis, serta motif organis, geometris, dan figuratif.',
    },
    {
      title: 'Materi Lengkap Seni Rupa SMP: Jenis Pensil, Warna, & Pola Geometris',
      publisher: 'Zenius Education Blog (zenius.net)',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel penguatan fungsi kode pensil H dan B, warna primer-sekunder-tersier, serta prinsip keseimbangan dalam menggambar model.',
    },
    {
      title: 'Portal Asesmen Literasi Seni & Budaya Pusmendik',
      publisher: 'Pusat Asesmen Pendidikan (Pusmendik) Kemendikdasmen',
      url: 'https://pusmendik.kemdikdasmen.go.id/',
      description: 'Referensi bentuk soal literasi seni rupa, desain pola Nusantara, dan tabel komposisi.',
    },
  ],
};
