import type { SubjectData } from '../types/exam';

export const matematikaSubject: SubjectData = {
  id: 'matematika-7',
  code: 'MAT-7',
  name: 'Matematika',
  shortName: 'Matematika',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Indonesia',
  accentColor: '#1f4f9c',
  pixelBlockTheme: 'lapis',
  description:
    'Modul lengkap Matematika Kelas 7 Semester Ganjil (Dicky Susanto, dkk. Kemendikbudristek): Bilangan Bulat, Bilangan Rasional, dan Rasio (Perbandingan, Skala, dan Laju Satuan).',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Bilangan Bulat',
      subtitle: 'Membandingkan Bilangan Bulat, Operasi Hitung Campuran, FPB, dan KPK',
      summary:
        'Bilangan bulat mencakup bilangan bulat negatif, nol, dan bilangan bulat positif. Penguasaan garis bilangan, aturan tanda operasi hitung, serta FPB dan KPK sangat penting untuk menyelesaikan soal cerita sehari-hari.',
      numberedPoints: [
        {
          heading: '1. Mengenal dan Membandingkan Bilangan Bulat',
          detail:
            'Himpunan bilangan bulat terdiri atas bilangan bulat negatif (..., -3, -2, -1), bilangan nol (0), dan bilangan bulat positif (1, 2, 3, ...). Pada garis bilangan mendatar, makin ke kanan nilai bilangan makin besar, sedangkan makin ke kiri nilainya makin kecil (contoh: -2 > -7 karena -2 berada di sebelah kanan -7).',
        },
        {
          heading: '2. Operasi Hitung Bilangan Bulat dan Urutan Pengerjaan',
          detail:
            'Penjumlahan dan pengurangan mengikuti pergeseran garis bilangan: mengurangi bilangan negatif sama dengan menjumlahkan lawannya, misalnya a - (-b) = a + b. Pada perkalian/pembagian: tanda sama menghasilkan positif (+ x + = +, - x - = +), sedangkan tanda berbeda menghasilkan negatif (+ x - = -). Urutan prioritas hitung: (1) Tanda kurung, (2) Perpangkatan, (3) Kali dan Bagi dari kiri ke kanan, (4) Tambah dan Kurang dari kiri ke kanan.',
        },
        {
          heading: '3. Faktor Bilangan Bulat, FPB, dan KPK',
          detail:
            'Faktor Persekutuan Terbesar (FPB) digunakan pada soal cerita membagi barang sama banyak ke dalam beberapa paket, sedangkan Kelipatan Persekutuan Terkecil (KPK) digunakan pada soal jadwal kejadian yang bertemu kembali secara bersamaan. Gunakan faktorisasi prima: FPB = kalikan faktor prima yang sama dengan pangkat terkecil; KPK = kalikan semua faktor prima dengan pangkat terbesar.',
        },
      ],
      visualTables: [
        {
          title: 'Aturan Tanda Perkalian/Pembagian & Kunci Soal FPB vs KPK',
          caption: 'Panduan cepat operasi bilangan bulat sesuai Buku Siswa Matematika Kelas VII Kemendikbudristek.',
          illustrationType: 'bilangan',
          headers: ['Konsep', 'Aturan Inti', 'Contoh Penerapan'],
          rows: [
            ['Tanda Sama (× / ÷)', '(+) dengan (+) = (+) | (-) dengan (-) = (+)', '(-6) × (-4) = +24 ; (-20) ÷ (-5) = +4'],
            ['Tanda Beda (× / ÷)', '(+) dengan (-) = (-) | (-) dengan (+) = (-)', '(-7) × 5 = -35 ; 24 ÷ (-6) = -4'],
            ['Pengurangan Negatif', 'a - (-b) = a + b', '12 - (-8) = 12 + 8 = 20'],
            ['Kunci FPB', 'Membagi rata sama banyak / paket terbanyak', 'FPB(24, 36) = 12 paket'],
            ['Kunci KPK', 'Jadwal bertemu bersamaan lagi berikutnya', 'KPK(6, 8) = 24 hari lagi'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Aplikasi Perubahan Suhu',
          exampleText:
            'Suhu di dalam ruang pendingin ikan Sidoarjo awalnya -4°C, lalu dinaikkan 11°C saat pembersihan.',
          sasApplication:
            'Suhu akhir = -4 + 11 = 7°C. Penjumlahan bergerak 11 langkah ke kanan dari -4.',
        },
        {
          caseTitle: 'Aplikasi KPK Jadwal Latihan',
          exampleText:
            'Andi berlatih renang setiap 4 hari sekali dan Budi setiap 6 hari sekali. Mereka berenang bersama tanggal 3 November.',
          sasApplication:
            'KPK(4, 6) = 12 hari. Mereka berenang bersama lagi pada 3 + 12 = 15 November.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: Prioritas Operasi & FPB/KPK',
      goldenRuleText:
        'Kerjakan Kurung -> Kali/Bagi (kiri ke kanan) -> Tambah/Kurang (kiri ke kanan). Ingat: FPB untuk membagi sama banyak; KPK untuk kejadian bersamaan kembali.',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Bilangan Rasional',
      subtitle: 'Pecahan, Desimal, Persen, Perbandingan Nilai, dan Operasi Bilangan Rasional',
      summary:
        'Bilangan rasional adalah bilangan yang dapat dinyatakan dalam bentuk pecahan a/b dengan a, b bilangan bulat dan b ≠ 0, termasuk pecahan biasa, campuran, desimal berakhir/berulang, dan persen.',
      numberedPoints: [
        {
          heading: '1. Mengenal Bilangan Rasional dan Bentuk Ekuivalennya',
          detail:
            'Setiap bilangan bulat juga merupakan bilangan rasional karena dapat ditulis sebagai a/1. Pecahan senilai diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan bukan nol yang sama, misalnya 3/4 = 0,75 = 75%.',
        },
        {
          heading: '2. Membandingkan dan Mengurutkan Bilangan Rasional',
          detail:
            'Untuk mengurutkan campuran pecahan, desimal, dan persen, ubahlah semuanya ke bentuk sejenis—paling praktis ke bentuk desimal atau persen atau menyamakan penyebut dengan KPK penyebutnya. Ingat pada garis bilangan negatif: -0,25 lebih besar daripada -0,5.',
        },
        {
          heading: '3. Operasi Hitung Bilangan Rasional',
          detail:
            'Penjumlahan dan pengurangan pecahan memerlukan penyebut yang sama sebelum menjumlahkan pembilang. Perkalian pecahan dilakukan langsung pembilang × pembilang per penyebut × penyebut. Pembagian pecahan a/b ÷ c/d diubah menjadi perkalian kebalikannya: a/b × d/c. Pada desimal, sejajarkan tanda koma saat menjumlahkan/mengurangkan.',
        },
      ],
      examples: [
        {
          caseTitle: 'Mengurutkan Bentuk Campuran',
          exampleText:
            'Urutkan dari terkecil: 0,65 ; 3/5 ; 72% ; 5/8.',
          sasApplication:
            'Ubah ke desimal: 3/5 = 0,60; 5/8 = 0,625; 0,65 = 0,65; 72% = 0,72. Urutannya: 3/5; 5/8; 0,65; 72%.',
        },
        {
          caseTitle: 'Pembagian Pita Pecahan',
          exampleText:
            'Ibu memiliki pita 3,5 meter yang dipotong menjadi bagian berukuran masing-masing 1/2 meter.',
          sasApplication:
            'Banyak potongan = 3,5 ÷ 0,5 = 7 potong pita.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Ubah Bentuk Sejenis Sebelum Bandingkan',
      goldenRuleText:
        'Samakan bentuk ke desimal atau persen saat membandingkan campuran pecahan-desimal-persen. Saat membagi pecahan a/b ÷ c/d, balik pecahan kedua menjadi a/b × d/c.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Rasio',
      subtitle: 'Konsep Rasio, Skala Peta/Denah, dan Laju Perubahan Satuan',
      summary:
        'Rasio membandingkan dua besaran atau lebih dalam satuan yang sama. Pada Kelas 7 Semester 1, rasio diterapkan pada perbandingan senilai sederhana, skala peta, dan laju perubahan satuan.',
      numberedPoints: [
        {
          heading: '1. Konsep Rasio dan Penyederhanaan',
          detail:
            'Rasio besaran a terhadap b ditulis a : b atau a/b dengan satuan yang harus disamakan terlebih dahulu (misalnya cm dengan cm, menit dengan menit), lalu disederhanakan dengan membagi kedua bilangan oleh FPB-nya.',
        },
        {
          heading: '2. Skala pada Peta dan Denah',
          detail:
            'Skala adalah perbandingan jarak pada peta (JP) terhadap jarak sebenarnya (JS) dalam satuan sentimeter: Skala = JP : JS. Oleh karena itu, JS = JP ÷ Skala dan JP = Skala × JS. Ingat konversi penting: 1 km = 100.000 cm dan 1 m = 100 cm.',
        },
        {
          heading: '3. Laju Perubahan Satuan (Unit Rate)',
          detail:
            'Laju perubahan satuan membandingkan dua besaran berbeda satuan per 1 unit, seperti harga per 1 kg, jarak tempuh per 1 liter bensin, atau kecepatan km per 1 jam. Laju satuan sangat membantu memilih paket belanja paling hemat atau menentukan benda tercepat.',
        },
      ],
      visualTables: [
        {
          title: 'Rumus Rasio, Skala Peta, dan Laju Satuan',
          caption: 'Ringkasan konsep perbandingan sesuai Bab 3 Matematika Kelas VII Kemendikbudristek.',
          illustrationType: 'rasio',
          headers: ['Topik', 'Rumus Dasar', 'Catatan Penting'],
          rows: [
            ['Rasio Sederhana', 'a : b (dibagi FPB)', 'Samakan satuan dahulu sebelum menyederhanakan'],
            ['Skala Peta', 'Skala = JP / JS', 'JP dan JS wajib memakai satuan cm (1 km = 100.000 cm)'],
            ['Jarak Sebenarnya', 'JS = JP × penyebut skala', 'Ubah hasil akhir dari cm ke m atau km'],
            ['Laju Satuan', 'Total Besaran A ÷ Total Unit B', 'Contoh: Rp36.000 ÷ 3 kg = Rp12.000/kg'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Menghitung Jarak Sebenarnya dari Skala',
          exampleText:
            'Jarak Sidoarjo–Surabaya pada peta berskala 1 : 250.000 adalah 9 cm.',
          sasApplication:
            'JS = 9 × 250.000 cm = 2.250.000 cm = 22,5 km.',
        },
        {
          caseTitle: 'Menentukan Harga Paling Hemat (Laju Satuan)',
          exampleText:
            'Kemasan A berisi 4 kg beras seharga Rp56.000, sedangkan kemasan B berisi 5 kg seharga Rp67.500.',
          sasApplication:
            'Harga satuan A = Rp14.000/kg; B = Rp13.500/kg. Jadi kemasan B lebih hemat Rp500/kg.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Samakan Satuan dan Cari Nilai per 1 Unit',
      goldenRuleText:
        'Pada skala, 1 km = 100.000 cm. Untuk membandingkan harga/kecepatan yang ukurannya berbeda, bagi ke laju 1 satuan (per 1 kg, per 1 liter, atau per 1 jam).',
    },
  ],
  questions: [
    {
      id: 'mat-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bilangan Bulat',
      prompt:
        'Urutan bilangan bulat berikut ini yang disusun tepat dari nilai terkecil hingga nilai terbesar adalah...',
      options: [
        '-3, -9, -14, 0, 5, 11',
        '-14, -9, -3, 0, 5, 11',
        '0, -3, -9, -14, 5, 11',
        '-14, -3, -9, 0, 11, 5',
      ],
      correctIndex: 1,
      explanation:
        'Pada garis bilangan, semakin ke kiri nilainya makin kecil. Oleh karena itu -14 < -9 < -3 < 0 < 5 < 11.',
    },
    {
      id: 'mat-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bilangan Bulat',
      prompt: 'Hasil dari operasi hitung campuran (-18) + 24 ÷ (-6) × 3 - (-10) adalah...',
      options: [
        '14 sebagai hasil perhitungan bertahap',
        '-12 sebagai hasil perhitungan bertahap',
        '-20 sebagai hasil perhitungan bertahap',
        '22 sebagai hasil perhitungan bertahap',
      ],
      correctIndex: 2,
      explanation:
        'Kerjakan bagi dan kali dari kiri: 24 ÷ (-6) = -4, lalu -4 × 3 = -12. Selanjutnya (-18) + (-12) - (-10) = -30 + 10 = -20.',
    },
    {
      id: 'mat-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bilangan Bulat',
      prompt:
        'Perhatikan tabel catatan suhu empat gudang penyimpanan ikan di Sidoarjo pada pukul 06.00 WIB dan 12.00 WIB! Gudang manakah yang mengalami kenaikan suhu paling besar?',
      questionTable: {
        title: 'Tabel Catatan Suhu Ruang Pendingin Ikan',
        subtitle: 'Pengukuran suhu dalam derajat Celcius (°C)',
        illustrationVariant: 'lapis',
        headers: ['Gudang', 'Suhu Pukul 06.00', 'Suhu Pukul 12.00'],
        rows: [
          ['Gudang A', '-12°C', '-4°C'],
          ['Gudang B', '-9°C', '3°C'],
          ['Gudang C', '-15°C', '-6°C'],
          ['Gudang D', '-6°C', '4°C'],
        ],
      },
      options: [
        'Gudang B dengan kenaikan sebesar 12°C',
        'Gudang A dengan kenaikan sebesar 8°C',
        'Gudang C dengan kenaikan sebesar 9°C',
        'Gudang D dengan kenaikan sebesar 10°C',
      ],
      correctIndex: 0,
      explanation:
        'Selisih suhu = Suhu akhir - Suhu awal: Gudang A = -4 - (-12) = 8°C; Gudang B = 3 - (-9) = 12°C; Gudang C = -6 - (-15) = 9°C; Gudang D = 4 - (-6) = 10°C. Jadi terbesar adalah Gudang B (12°C).',
    },
    {
      id: 'mat-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bilangan Bulat',
      prompt:
        'Bacalah soal cerita berikut! Dalam lomba cerdas cermat Matematika tingkat SMP, setiap jawaban benar diberi skor +4, jawaban salah diberi skor -2, dan soal tidak dijawab diberi skor -1. Dari 30 soal, Rani menjawab 22 soal benar dan 5 soal salah, sedangkan sisanya tidak dijawab. Berapakah total skor yang diperoleh Rani?',
      options: [
        '88 poin sebagai skor akhir lomba',
        '78 poin sebagai skor akhir lomba',
        '81 poin sebagai skor akhir lomba',
        '75 poin sebagai skor akhir lomba',
      ],
      correctIndex: 3,
      explanation:
        'Soal tidak dijawab = 30 - 22 - 5 = 3 soal. Total skor = (22 × 4) + (5 × -2) + (3 × -1) = 88 - 10 - 3 = 75.',
    },
    {
      id: 'mat-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bilangan Bulat',
      prompt:
        'Bu Maya menyiapkan 48 kue lumpur dan 72 onde-onde untuk dibagikan ke dalam kotak bingkisan dengan jumlah kue sama banyak di tiap kotak. Berapakah jumlah kotak terbanyak yang dapat dibuat Bu Maya?',
      options: [
        '12 kotak dengan 4 kue lumpur dan 6 onde-onde',
        '16 kotak dengan 3 kue lumpur dan 4 onde-onde',
        '24 kotak dengan 2 kue lumpur dan 3 onde-onde',
        '36 kotak dengan 2 kue lumpur dan 2 onde-onde',
      ],
      correctIndex: 2,
      explanation:
        'Soal membagi sama banyak menggunakan FPB(48, 72). Faktorisasi: 48 = 2^4 × 3 dan 72 = 2^3 × 3^2. FPB = 2^3 × 3 = 24 kotak (tiap kotak berisi 2 kue lumpur dan 3 onde-onde).',
    },
    {
      id: 'mat-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bilangan Bulat',
      prompt:
        'Tiga lampu hias di taman kota menyala berkedip secara teratur: lampu merah setiap 6 detik, lampu kuning setiap 8 detik, dan lampu hijau setiap 12 detik. Jika ketiganya menyala bersamaan pukul 19.00.00, pada pukul berapakah ketiganya akan menyala bersamaan lagi untuk kedua kalinya?',
      options: [
        '19.00.18 setelah menunggu 18 detik',
        '19.00.24 setelah menunggu 24 detik',
        '19.00.36 setelah menunggu 36 detik',
        '19.00.48 setelah menunggu 48 detik',
      ],
      correctIndex: 1,
      explanation:
        'Kejadian berulang bersamaan dicari dengan KPK(6, 8, 12) = 24 detik. Jadi menyala bersamaan lagi pada 19.00.00 + 24 detik = 19.00.24.',
    },
    {
      id: 'mat-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bilangan Bulat',
      prompt: 'Nilai p yang memenuhi persamaan bilangan bulat (-36) ÷ p × (-2) = -18 adalah...',
      options: [
        '6 agar hasil ruas kiri bernilai -18',
        '4 agar hasil ruas kiri bernilai -18',
        '-6 agar hasil ruas kiri bernilai -18',
        '-4 agar hasil ruas kiri bernilai -18',
      ],
      correctIndex: 3,
      explanation:
        'Jika p = -4, maka (-36) ÷ (-4) × (-2) = 9 × (-2) = -18. Benar.',
    },
    {
      id: 'mat-8',
      number: 8,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bilangan Bulat',
      prompt:
        'Sebuah kapal selam berada pada kedalaman 120 meter di bawah permukaan laut (-120 m). Kapal tersebut naik setinggi 45 meter, lalu menyelam kembali sedalam 25 meter. Posisi kapal selam sekarang berada pada kedalaman...',
      options: [
        '100 meter di bawah permukaan laut',
        '95 meter di bawah permukaan laut',
        '140 meter di bawah permukaan laut',
        '150 meter di bawah permukaan laut',
      ],
      correctIndex: 0,
      explanation:
        'Posisi akhir = -120 + 45 - 25 = -100 meter, artinya berada pada kedalaman 100 meter di bawah permukaan laut.',
    },
    {
      id: 'mat-9',
      number: 9,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bilangan Bulat',
      prompt:
        'Hasil pemanfaatan sifat distributif pada perhitungan (25 × (-17)) + (25 × (-3)) adalah...',
      options: [
        '-350 dengan menyatukan faktor angka 25',
        '-500 dengan menyatukan faktor angka 25',
        '500 dengan menyatukan faktor angka 25',
        '350 dengan menyatukan faktor angka 25',
      ],
      correctIndex: 1,
      explanation:
        'Dengan sifat distributif: 25 × ((-17) + (-3)) = 25 × (-20) = -500.',
    },
    {
      id: 'mat-10',
      number: 10,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Bilangan Bulat',
      prompt:
        'Hasil pengurangan dari bilangan 14 terhadap bilangan -29 atau ditulis -29 - 14 adalah...',
      options: [
        '43 pada garis bilangan bagian kanan',
        '-15 pada garis bilangan bagian kiri',
        '15 pada garis bilangan bagian kanan',
        '-43 pada garis bilangan bagian kiri',
      ],
      correctIndex: 3,
      explanation:
        'Pengurangan 14 dari -29 berarti -29 - 14 = -43 (bergeser 14 langkah ke kiri dari -29).',
    },
    {
      id: 'mat-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bilangan Rasional',
      prompt:
        'Perhatikan empat bilangan rasional berikut: 3/4 ; 0,68 ; 72% ; 5/8. Urutan keempat bilangan tersebut dari nilai yang paling besar ke paling kecil adalah...',
      options: [
        '3/4 ; 0,68 ; 72% ; 5/8',
        '72% ; 3/4 ; 0,68 ; 5/8',
        '3/4 ; 72% ; 0,68 ; 5/8',
        '5/8 ; 0,68 ; 72% ; 3/4',
      ],
      correctIndex: 2,
      explanation:
        'Ubah semua ke desimal: 3/4 = 0,75; 72% = 0,72; 0,68 = 0,68; 5/8 = 0,625. Urutan dari terbesar: 3/4; 72%; 0,68; 5/8.',
    },
    {
      id: 'mat-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bilangan Rasional',
      prompt: 'Hasil paling sederhana dari operasi pecahan (2 1/3 - 5/6) ÷ 1 1/4 adalah...',
      options: [
        '1 1/5 atau sama dengan 1,2',
        '1 1/4 atau sama dengan 1,25',
        '1 1/2 atau sama dengan 1,5',
        '1 3/5 atau sama dengan 1,6',
      ],
      correctIndex: 0,
      explanation:
        '2 1/3 - 5/6 = 7/3 - 5/6 = 14/6 - 5/6 = 9/6 = 3/2. Lalu 3/2 ÷ 5/4 = 3/2 × 4/5 = 12/10 = 6/5 = 1 1/5 (atau 1,2).',
    },
    {
      id: 'mat-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bilangan Rasional',
      prompt:
        'Perhatikan tabel persediaan tepung terigu milik koperasi sekolah dalam bentuk campuran pecahan dan desimal berikut! Berapakah total seluruh persediaan tepung tersebut?',
      questionTable: {
        title: 'Tabel Persediaan Tepung Terigu Koperasi',
        subtitle: 'Data stok tiga karung bahan praktik kelas VII',
        illustrationVariant: 'gold',
        headers: ['Karung', 'Berat Tersimpan'],
        rows: [
          ['Karung A', '2,4 kg'],
          ['Karung B', '1 3/4 kg'],
          ['Karung C', '0,85 kg'],
        ],
      },
      options: [
        '4,80 kg untuk keseluruhan tiga karung',
        '4,95 kg untuk keseluruhan tiga karung',
        '5,15 kg untuk keseluruhan tiga karung',
        '5,00 kg untuk keseluruhan tiga karung',
      ],
      correctIndex: 3,
      explanation:
        '1 3/4 kg = 1,75 kg. Total = 2,40 + 1,75 + 0,85 = 5,00 kg.',
    },
    {
      id: 'mat-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bilangan Rasional',
      prompt:
        'Bacalah soal cerita berikut! Pak Hasan mempunyai kebun seluas 600 m². Sebanyak 2/5 bagian ditanami mangga, 35% bagian ditanami jambu air, dan sisanya dibuat kolam ikan lele. Berapa meter persegi luas kolam ikan lele Pak Hasan?',
      options: [
        '165 m² dari total luas kebun',
        '150 m² dari total luas kebun',
        '210 m² dari total luas kebun',
        '240 m² dari total luas kebun',
      ],
      correctIndex: 1,
      explanation:
        'Mangga = 2/5 × 600 = 240 m² (40%). Jambu = 35% × 600 = 210 m². Sisa kolam = 600 - 240 - 210 = 150 m² (atau 25%).',
    },
    {
      id: 'mat-15',
      number: 15,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bilangan Rasional',
      prompt:
        'Hasil operasi hitung bilangan rasional negatif (-0,75) + 1/4 × (-2) adalah...',
      options: [
        '-1,25 atau sama dengan -5/4',
        '-0,50 atau sama dengan -1/2',
        '0,25 atau sama dengan 1/4',
        '1,25 atau sama dengan 5/4',
      ],
      correctIndex: 0,
      explanation:
        'Kerjakan perkalian dahulu: 1/4 × (-2) = -0,5. Kemudian (-0,75) + (-0,50) = -1,25 = -5/4.',
    },
    {
      id: 'mat-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bilangan Rasional',
      prompt:
        'Sebuah bilangan rasional terletak tepat di tengah antara bilangan 1/3 dan 1/2 pada garis bilangan. Bilangan rasional tersebut adalah...',
      options: [
        '7/12 sebagai nilai rata-rata keduanya',
        '4/12 sebagai nilai rata-rata keduanya',
        '5/12 sebagai nilai rata-rata keduanya',
        '2/5 sebagai nilai rata-rata keduanya',
      ],
      correctIndex: 2,
      explanation:
        'Titik tengah = (1/3 + 1/2) ÷ 2 = (2/6 + 3/6) ÷ 2 = 5/6 ÷ 2 = 5/12.',
    },
    {
      id: 'mat-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bilangan Rasional',
      prompt:
        'Sebuah toko buku memberikan diskon 20% untuk sebuah kamus seharga Rp85.000. Berapa rupiah harga kamus yang harus dibayar setelah mendapat diskon?',
      options: [
        'Rp65.000 setelah dipotong diskon 20%',
        'Rp68.000 setelah dipotong diskon 20%',
        'Rp70.000 setelah dipotong diskon 20%',
        'Rp72.000 setelah dipotong diskon 20%',
      ],
      correctIndex: 1,
      explanation:
        'Diskon = 20% × 85.000 = Rp17.000. Harga bayar = 85.000 - 17.000 = Rp68.000 (atau 80% × 85.000).',
    },
    {
      id: 'mat-18',
      number: 18,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bilangan Rasional',
      prompt:
        'Manakah di antara pernyataan perbandingan dua bilangan rasional negatif berikut yang bernilai BENAR?',
      options: [
        '-5/6 > -1/3 karena penyebut 6 lebih besar',
        '-3/4 > -1/2 karena pembilang 3 lebih besar',
        '-0,8 > -0,3 karena angka 8 lebih besar',
        '-1/4 > -2/5 karena -0,25 di kanan -0,40',
      ],
      correctIndex: 3,
      explanation:
        '-1/4 = -0,25 sedangkan -2/5 = -0,40. Karena -0,25 berada di sebelah kanan -0,40 pada garis bilangan, maka -1/4 > -2/5.',
    },
    {
      id: 'mat-19',
      number: 19,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bilangan Rasional',
      prompt:
        'Ibu membeli 4 1/2 liter minyak goreng. Minyak tersebut dituangkan merata ke dalam botol kecil berkapasitas 3/4 liter per botol. Banyak botol kecil yang dibutuhkan ibu adalah...',
      options: [
        '6 botol kecil berukuran sama rata',
        '5 botol kecil berukuran sama rata',
        '7 botol kecil berukuran sama rata',
        '8 botol kecil berukuran sama rata',
      ],
      correctIndex: 0,
      explanation:
        '4 1/2 ÷ 3/4 = 9/2 × 4/3 = 36/6 = 6 botol.',
    },
    {
      id: 'mat-20',
      number: 20,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Bilangan Rasional',
      prompt: 'Bentuk desimal paling tepat dari pecahan biasa 7/8 adalah...',
      options: [
        '0,825 hasil pembagian 7 dibagi 8',
        '0,785 hasil pembagian 7 dibagi 8',
        '0,875 hasil pembagian 7 dibagi 8',
        '0,885 hasil pembagian 7 dibagi 8',
      ],
      correctIndex: 2,
      explanation:
        '7/8 = (7 × 125) / (8 × 125) = 875 / 1.000 = 0,875.',
    },
    {
      id: 'mat-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Rasio',
      prompt:
        'Di kelas VII-A terdapat 18 siswa laki-laki dan 24 siswa perempuan. Rasio paling sederhana antara banyak siswa laki-laki terhadap seluruh siswa di kelas tersebut adalah...',
      options: [
        '6 : 7 terhadap total 42 siswa',
        '3 : 4 terhadap total 42 siswa',
        '4 : 7 terhadap total 42 siswa',
        '3 : 7 terhadap total 42 siswa',
      ],
      correctIndex: 3,
      explanation:
        'Jumlah seluruh siswa = 18 + 24 = 42. Rasio laki-laki : seluruh siswa = 18 : 42. Bagi kedua bilangan dengan FPB = 6 menjadi 3 : 7.',
    },
    {
      id: 'mat-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Rasio',
      prompt:
        'Panjang tali milik Fajar adalah 1,5 meter sedangkan panjang tali milik Gilang adalah 75 cm. Bentuk paling sederhana dari rasio panjang tali Fajar terhadap tali Gilang adalah...',
      options: [
        '1 : 50 setelah satuan disamakan sentimeter',
        '2 : 1 setelah satuan disamakan sentimeter',
        '1 : 2 setelah satuan disamakan sentimeter',
        '3 : 5 setelah satuan disamakan sentimeter',
      ],
      correctIndex: 1,
      explanation:
        'Samakan satuan: 1,5 m = 150 cm. Rasio = 150 cm : 75 cm = 2 : 1.',
    },
    {
      id: 'mat-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Rasio',
      prompt:
        'Perhatikan tabel perbandingan isi dan harga tiga kemasan minuman jus jeruk di koperasi! Kemasan manakah yang memiliki harga paling murah per 100 ml?',
      questionTable: {
        title: 'Tabel Perbandingan Harga Kemasan Jus Jeruk',
        subtitle: 'Menentukan laju satuan harga per 100 ml',
        illustrationVariant: 'emerald',
        headers: ['Kemasan', 'Isi Bersih', 'Harga Jual'],
        rows: [
          ['Botol Kecil', '250 ml', 'Rp5.000'],
          ['Botol Sedang', '500 ml', 'Rp9.000'],
          ['Botol Besar', '1.000 ml (1 liter)', 'Rp19.000'],
        ],
      },
      options: [
        'Botol Besar karena hanya Rp1.900 per 100 ml',
        'Botol Kecil karena hanya Rp2.000 per 100 ml',
        'Botol Sedang karena hanya Rp1.800 per 100 ml',
        'Semua botol karena harganya sebanding per 100 ml',
      ],
      correctIndex: 2,
      explanation:
        'Harga per 100 ml: Botol Kecil = 5.000 / 2,5 = Rp2.000; Botol Sedang = 9.000 / 5 = Rp1.800; Botol Besar = 19.000 / 10 = Rp1.900. Termurah adalah Botol Sedang.',
    },
    {
      id: 'mat-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Rasio',
      prompt:
        'Bacalah soal cerita berikut! Pada sebuah peta Provinsi Jawa Timur dengan skala 1 : 400.000, jarak antara Kota Sidoarjo dan Kota Mojokerto terukur sepanjang 6,5 cm. Berapa kilometer jarak sebenarnya kedua kota tersebut?',
      options: [
        '26 km berdasarkan konversi jarak peta',
        '24 km berdasarkan konversi jarak peta',
        '28 km berdasarkan konversi jarak peta',
        '32 km berdasarkan konversi jarak peta',
      ],
      correctIndex: 0,
      explanation:
        'Jarak sebenarnya = 6,5 × 400.000 cm = 2.600.000 cm. Bagi 100.000 untuk mengubah ke km -> 26 km.',
    },
    {
      id: 'mat-25',
      number: 25,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Rasio',
      prompt:
        'Jarak sebenarnya dua gerbang sekolah adalah 60 meter. Jika seorang siswa menggambar denah sekolah menggunakan skala 1 : 500, panjang jarak kedua gerbang pada denah adalah...',
      options: [
        '15 cm setelah diubah ke sentimeter',
        '10 cm setelah diubah ke sentimeter',
        '12 cm setelah diubah ke sentimeter',
        '20 cm setelah diubah ke sentimeter',
      ],
      correctIndex: 2,
      explanation:
        '60 m = 6.000 cm. Jarak pada peta = 6.000 ÷ 500 = 12 cm.',
    },
    {
      id: 'mat-26',
      number: 26,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Rasio',
      prompt:
        'Rasio uang saku Ali dan Bagas adalah 3 : 5. Jika jumlah uang saku mereka berdua Rp64.000, berapakah selisih uang saku mereka?',
      options: [
        'Rp24.000 dari perbandingan selisih keduanya',
        'Rp12.000 dari perbandingan selisih keduanya',
        'Rp20.000 dari perbandingan selisih keduanya',
        'Rp16.000 dari perbandingan selisih keduanya',
      ],
      correctIndex: 3,
      explanation:
        'Jumlah rasio = 3 + 5 = 8 bagian. Selisih rasio = 5 - 3 = 2 bagian. Selisih = (2/8) × Rp64.000 = Rp16.000.',
    },
    {
      id: 'mat-27',
      number: 27,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Rasio',
      prompt:
        'Sebuah sepeda motor menempuh jarak 180 km dalam waktu 3 jam dengan kecepatan tetap. Dengan laju perubahan satuan yang sama, jarak yang ditempuh dalam waktu 5 jam adalah...',
      options: [
        '270 km dengan kelajuan 60 km/jam',
        '300 km dengan kelajuan 60 km/jam',
        '320 km dengan kelajuan 60 km/jam',
        '360 km dengan kelajuan 60 km/jam',
      ],
      correctIndex: 1,
      explanation:
        'Laju satuan = 180 km ÷ 3 jam = 60 km/jam. Dalam 5 jam = 5 × 60 = 300 km.',
    },
    {
      id: 'mat-28',
      number: 28,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Rasio',
      prompt:
        'Untuk membuat 15 gelas sirup manis, diperlukan 600 ml sirup pekat. Jika panitia hanya ingin membuat 25 gelas sirup dengan takaran rasa yang sama persis, banyak sirup pekat yang dibutuhkan adalah...',
      options: [
        '1.000 ml atau setara satu liter',
        '900 ml atau kurang satu liter',
        '1.200 ml atau melebihi satu liter',
        '800 ml atau kurang satu liter',
      ],
      correctIndex: 0,
      explanation:
        'Takaran per 1 gelas = 600 ÷ 15 = 40 ml. Untuk 25 gelas = 25 × 40 ml = 1.000 ml (1 liter).',
    },
    {
      id: 'mat-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Rasio',
      prompt:
        'Perhatikan tabel catatan konsumsi bensin tiga jenis sepeda motor! Motor manakah yang paling hemat bahan bakar berdasarkan jarak tempuh per 1 liter?',
      questionTable: {
        title: 'Tabel Uji Konsumsi Bahan Bakar Motor',
        subtitle: 'Data jarak tempuh dan bensin terpakai',
        illustrationVariant: 'copper',
        headers: ['Jenis Motor', 'Jarak Tempuh', 'Bensin Terpakai'],
        rows: [
          ['Motor P', '135 km', '3 liter'],
          ['Motor Q', '210 km', '4 liter'],
          ['Motor R', '192 km', '4 liter'],
        ],
      },
      options: [
        'Motor R dengan jarak 48,0 km/liter',
        'Motor P dengan jarak 45,0 km/liter',
        'Motor Q dengan jarak 52,5 km/liter',
        'Motor P karena bensin hanya 3 liter',
      ],
      correctIndex: 2,
      explanation:
        'Laju satuan: Motor P = 135 ÷ 3 = 45 km/L; Motor Q = 210 ÷ 4 = 52,5 km/L; Motor R = 192 ÷ 4 = 48 km/L. Jadi paling hemat adalah Motor Q.',
    },
    {
      id: 'mat-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Rasio',
      prompt:
        'Sebuah taman berbentuk persegi panjang pada gambar memiliki ukuran panjang 8 cm dan lebar 5 cm. Jika gambar dibuat dengan skala 1 : 200, berapakah luas sebenarnya taman tersebut?',
      options: [
        '80 m² dari ukuran 16 m × 5 m',
        '140 m² dari ukuran 14 m × 10 m',
        '180 m² dari ukuran 18 m × 10 m',
        '160 m² dari ukuran 16 m × 10 m',
      ],
      correctIndex: 3,
      explanation:
        'Panjang sebenarnya = 8 × 200 cm = 1.600 cm = 16 m. Lebar sebenarnya = 5 × 200 cm = 1.000 cm = 10 m. Luas = 16 × 10 = 160 m².',
    },
  ],
  quickReviewPoints: [
    'Urutan prioritas hitung bilangan bulat: Tanda kurung -> Pangkat -> Kali/Bagi (kiri ke kanan) -> Tambah/Kurang (kiri ke kanan).',
    'Ingat aturan tanda: a - (-b) = a + b; perkalian/pembagian dua tanda sama = (+), dua tanda berbeda = (-).',
    'FPB digunakan untuk soal membagi barang sama banyak/paket terbanyak; KPK digunakan untuk jadwal bertemu bersamaan kembali.',
    'Cara termudah membandingkan pecahan, desimal, dan persen adalah mengubah semuanya ke bentuk desimal atau persen.',
    'Rumus skala: Skala = JP : JS dengan JP dan JS sama-sama dalam cm (1 km = 100.000 cm).',
    'Laju satuan (unit rate) dihitung dengan membagi besaran total terhadap 1 unit (Rp/kg, km/liter, km/jam).',
  ],
  coreRules: [
    {
      title: 'Operasi Tanda Bilangan Bulat',
      rule: '(+) × (+) = (+) | (-) × (-) = (+) | (+) × (-) = (-) | a - (-b) = a + b.',
    },
    {
      title: 'Pembagian Pecahan',
      rule: 'a/b ÷ c/d = a/b × d/c (kalikan dengan kebalikan pecahan pembagi).',
    },
    {
      title: 'Segitiga Rumus Skala',
      rule: 'Skala = JP / JS | JS = JP ÷ Skala | JP = Skala × JS (1 km = 100.000 cm).',
    },
  ],
  sasTips: [
    {
      title: 'Cek Tanda Negatif pada Garis Bilangan',
      tip: 'Jangan tertukar angka besar bertanda minus! -2 selalu lebih besar daripada -10 karena letaknya lebih kanan.',
    },
    {
      title: 'Hati-Hati Luas dari Gambar Berskala',
      tip: 'Ubah panjang dan lebar ke ukuran sebenarnya terlebih dahulu, baru dikalikan untuk mencari luas (jangan langsung kalikan skala dengan luas gambar).',
    },
  ],
  officialSources: [
    {
      title: 'Matematika untuk SMP/MTs Kelas VII (Dicky Susanto, dkk., 2022)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikbudristek (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Siswa resmi Bab 1 Bilangan Bulat, Bab 2 Bilangan Rasional, dan Bab 3 Rasio.',
    },
    {
      title: 'Capaian Pembelajaran Matematika Fase D',
      publisher: 'Kurikulum Kemendikbudristek RI',
      url: 'https://kurikulum.kemdikbud.go.id/',
      description: 'Acuan kompetensi numerasi, bilangan rasional, dan perbandingan proporsional SMP Kelas VII.',
    },
    {
      title: 'Kamus Istilah Matematika & KBBI Daring',
      publisher: 'Badan Pengembangan dan Pembinaan Bahasa',
      url: 'https://kbbi.kemdikbud.go.id/',
      description: 'Rujukan istilah baku rasio, skala, bilangan rasional, dan kelipatan persekutuan.',
    },
  ],
};
