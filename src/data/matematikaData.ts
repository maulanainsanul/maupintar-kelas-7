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
    'Modul lengkap Matematika Kelas 7 TA 2026/2027 Kab. Sidoarjo sesuai Buku Siswa Edisi Revisi Kemendikdasmen (Dicky Susanto, Savitri Sihombing, dkk.): Bab 1 Bilangan Bulat, Bab 2 Bilangan Rasional, Bab 3 Rasio, dan Bab 4 Bentuk Aljabar.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Bilangan Bulat',
      subtitle: 'Membandingkan Bilangan Bulat, Operasi Hitung Campuran, Pangkat/Akar, FPB, dan KPK',
      summary:
        'Bilangan bulat mencakup bilangan bulat negatif, nol, dan bilangan bulat positif. Penguasaan garis bilangan, sifat operasi hitung, bilangan berpangkat dasar, serta FPB dan KPK sangat penting untuk menyelesaikan soal cerita sehari-hari.',
      numberedPoints: [
        {
          heading: '1. Mengenal, Membandingkan, dan Mengurutkan Bilangan Bulat',
          detail:
            'Pengertian:\nHimpunan bilangan yang terdiri atas bilangan bulat negatif (..., -3, -2, -1), nol (0), dan bilangan bulat positif (1, 2, 3, ...).\n\nAturan Garis Bilangan:\n1. Semakin ke kanan letaknya, nilai bilangan semakin besar.\n2. Semakin ke kiri letaknya, nilai bilangan semakin kecil (contoh: -2 > -7 karena -2 di sebelah kanan -7).\n3. Penggunaan negatif: suhu di bawah 0°C, kedalaman laut, dan kerugian.',
        },
        {
          heading: '2. Operasi Hitung, Sifat-Sifat Operasi, Pangkat/Akar, & Urutan Pengerjaan',
          detail:
            'Sifat Operasi Bilangan Bulat:\n1. Komutatif (Pertukaran): a + b = b + a dan a × b = b × a.\n2. Asosiatif (Pengelompokan): (a + b) + c = a + (b + c).\n3. Distributif (Penyebaran): a × (b + c) = (a × b) + (a × c).\n4. Unsur Identitas: penjumlahan (+0) dan perkalian (×1).\n\nAturan Tanda, Pangkat, & Prioritas (KABATAKU):\n1. Pengurangan negatif: a - (-b) = a + b.\n2. Kaidah tanda kali/bagi: tanda sama -> (+); tanda beda -> (-).\n3. Bilangan berpangkat & akar dasar: aⁿ = perkalian berulang a sebanyak n kali (contoh: (-3)² = 9, (-3)³ = -27, √64 = 8).\n4. Urutan pengerjaan: (1) Kurung, (2) Pangkat & Akar, (3) Kali/Bagi kiri ke kanan, (4) Tambah/Kurang kiri ke kanan.',
        },
        {
          heading: '3. Faktor Bilangan Bulat, FPB, dan KPK',
          detail:
            'Perbedaan FPB dan KPK:\n1. FPB (Faktor Persekutuan Terbesar): untuk soal membagi barang sama banyak ke beberapa paket terbanyak.\n2. KPK (Kelipatan Persekutuan Terkecil): untuk soal jadwal kegiatan yang bertemu bersama kembali.\n\nRumus Pohon Faktor:\n1. FPB = kalikan faktor prima yang SAMA dengan pangkat TERKECIL.\n2. KPK = kalikan SEMUA faktor prima dengan pangkat TERBESAR.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Aturan Operasi Bilangan Bulat, Sifat, Pangkat, & FPB/KPK (Bab 1)',
          caption: 'Aturan tanda operasi hitung, sifat operasi, pangkat/akar dasar, dan perbedaan soal cerita FPB vs KPK.',
          illustrationType: 'bilangan',
          headers: ['Materi Operasi', 'Pengertian & Rumus Baku (Kemendikbud)', 'Ciri-Ciri Sifat & Kaidah Tanda', 'Contoh Hitung & Trik Ujian SAS'],
          rows: [
            [
              'Operasi Tambah & Kurang',
              'Pengertian:\nPenjumlahan dan pengurangan pada garis bilangan.',
              'Aturan:\n1. a - (-b) = a + b (kurang negatif jadi tambah).\n2. a + (-b) = a - b.\n3. Bergerak ke kanan (+) atau ke kiri (-).',
              '12 - (-8) = 12 + 8 = 20 ; -4 + 11 = 7°C (suhu)',
            ],
            [
              'Kaidah Tanda Kali, Bagi & Pangkat',
              'Pengertian:\nPerkalian, pembagian, dan perpangkatan berulang bilangan bulat.',
              'Aturan:\n1. Tanda sama (+)×(+) atau (-)×(-) hasilnya (+).\n2. Tanda beda (+)×(-) hasilnya (-).\n3. (-a) pangkat genap (+), pangkat ganjil (-).',
              '(-6) × (-4) = +24 ; (-2)³ = -8 ; √81 = 9',
            ],
            [
              'Sifat & Urutan Operasi',
              'Pengertian:\nHukum hitung dan prioritas pengerjaan operasi campuran.',
              'Urutan Wajib:\n1. Tanda Kurung.\n2. Pangkat & Akar.\n3. Kali & Bagi (kiri ke kanan).\n4. Tambah & Kurang (kiri ke kanan).',
              '15 × (20 + 4) = (15 × 20) + (15 × 4) = 360',
            ],
            [
              'Aplikasi FPB vs KPK',
              'Pengertian:\nPemanfaatan faktorisasi prima dalam masalah kontekstual.',
              'Perbedaan:\n1. FPB: membagi barang sama rata (faktor sama pangkat kecil).\n2. KPK: jadwal bersamaan lagi (semua faktor pangkat besar).',
              'Bagi 24 kue & 36 permen -> FPB = 12 paket',
            ],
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
        'Aturan Utama:\n1. Prioritas mutlak: Kurung -> Pangkat/Akar -> Kali/Bagi -> Tambah/Kurang (kiri ke kanan).\n2. FPB = membagi barang sama banyak; KPK = jadwal bertemu bersama kembali.',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Bilangan Rasional',
      subtitle: 'Rasional vs Irasional, Pecahan, Desimal, Persen, dan Aritmetika Sosial Dasar',
      summary:
        'Bilangan rasional dinyatakan dalam bentuk pecahan a/b (b ≠ 0), mencakup pecahan, desimal berakhir/berulang, dan persen. Penerapan di Kelas 7 juga mencakup aritmetika sosial dasar seperti diskon, untung-rugi, serta bruto-neto-tara.',
      numberedPoints: [
        {
          heading: '1. Bilangan Rasional vs Irasional, Pecahan Campuran, Desimal, & Persen',
          detail:
            'Pengertian & Perbedaan:\n1. Bilangan Rasional (Q): dapat ditulis menjadi pecahan a/b dengan a, b bilangan bulat dan b ≠ 0 (contoh: -3, 3/4, 0,25, 0,333..., 75%).\n2. Bilangan Irasional: TIDAK bisa ditulis sebagai pecahan a/b, desimalnya tak berakhir dan tak berulang (contoh: √2, √3, dan π).\n\nKonversi Dasar:\n1. Campuran ke biasa: p q/r = (p × r + q)/r.\n2. Pecahan senilai: kalikan atau bagi pembilang dan penyebut dengan bilangan sama bukan nol (3/4 = 0,75 = 75%).',
        },
        {
          heading: '2. Membandingkan dan Mengurutkan Bilangan Rasional (Termasuk Negatif)',
          detail:
            'Langkah Mengurutkan:\n1. Ubah seluruh pecahan, desimal, dan persen ke satu bentuk sejenis (paling mudah ke desimal atau persen), atau samakan penyebut dengan KPK.\n2. Mencari bilangan di antara dua pecahan: gunakan nilai tengah (a + b) ÷ 2.\n3. Hati-hati tanda negatif: makin besar angkanya setelah tanda minus justru nilainya makin kecil (-1/4 = -0,25 > -2/5 = -0,40).',
        },
        {
          heading: '3. Operasi Pecahan & Desimal + Aritmetika Sosial (Diskon, Untung-Rugi, Bruto-Neto-Tara)',
          detail:
            'Aturan Operasi:\n1. Tambah/Kurang pecahan: wajib samakan penyebut dahulu.\n2. Kali pecahan: (a/b) × (c/d) = (ac)/(bd).\n3. Bagi pecahan: balik pecahan kedua -> (a/b) ÷ (c/d) = (a/b) × (d/c).\n4. Tambah/Kurang desimal: sejajarkan posisi tanda koma.\n\nRumus Aritmetika Sosial Dasar:\n1. Diskon: Harga Bayar = (100% - %Diskon) × Harga Awal.\n2. Untung/Rugi: %Untung = (Untung / Harga Beli) × 100% ; %Rugi = (Rugi / Harga Beli) × 100%.\n3. Kemasan Berat: Bruto (berat kotor) = Neto (berat bersih isi) + Tara (berat kemasan).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Bilangan Rasional, Operasi Pecahan, & Aritmetika Sosial (Bab 2)',
          caption: 'Perbedaan rasional vs irasional, pengurutan bilangan, operasi pecahan, dan rumus diskon/untung-rugi/bruto.',
          illustrationType: 'bilangan',
          headers: ['Konsep Bilangan Rasional', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri & Aturan Operasi Hitung', 'Contoh Hitung & Trik Ujian SAS'],
          rows: [
            [
              'Rasional vs Irasional',
              'Pengertian:\nRasional (a/b, b ≠ 0) vs Irasional (tak dapat ditulis a/b).',
              'Ciri-Ciri:\n1. Rasional: desimal berakhir (0,25) atau berulang (0,333...).\n2. Irasional: desimal acak tak henti (√2, √5, π).',
              '3/4 dan 0,666... (Rasional) vs √2 dan π (Irasional)',
            ],
            [
              'Mengurutkan Bilangan',
              'Pengertian:\nMembandingkan nilai campuran pecahan, desimal, dan persen.',
              'Langkah:\n1. Samakan bentuk ke desimal/persen.\n2. Awas nilai negatif: -0,25 > -0,40.',
              'Urutan: 3/5 (0,60) < 5/8 (0,625) < 0,65 < 72%',
            ],
            [
              'Operasi Hitung Pecahan',
              'Pengertian:\nPenjumlahan, pengurangan, perkalian, dan pembagian pecahan.',
              'Aturan:\n1. Tambah/kurang: samakan penyebut.\n2. Perkalian: pembilang × pembilang, penyebut × penyebut.\n3. Pembagian: balik pecahan kedua lalu kalikan.',
              '3,5 m pita dipotong @ 1/2 m -> 3,5 ÷ 0,5 = 7 potong',
            ],
            [
              'Diskon, Untung & Bruto-Neto',
              'Pengertian:\nPenerapan persen dalam transaksi belanja dan berat kemasan.',
              'Rumus:\n1. Bayar = (100% - %Diskon) × Harga Awal.\n2. %Untung = (Untung / Harga Beli) × 100%.\n3. Bruto = Neto + Tara.',
              'Harga Rp120.000 diskon 25% -> Bayar = 75% × 120.000 = Rp90.000',
            ],
          ],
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
          caseTitle: 'Pembagian Pita & Bruto-Neto',
          exampleText:
            'Ibu memiliki pita 3,5 meter yang dipotong menjadi bagian berukuran masing-masing 1/2 meter.',
          sasApplication:
            'Banyak potongan = 3,5 ÷ 0,5 = 7 potong pita.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Ubah Bentuk Sejenis & Rumus Diskon',
      goldenRuleText:
        'Aturan Utama:\n1. Samakan ke desimal/persen sebelum membandingkan campuran pecahan.\n2. Membagi pecahan: a/b ÷ c/d = a/b × d/c.\n3. Bruto = Neto + Tara; Harga Bayar = (100% - %Diskon) × Harga Awal.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Rasio',
      subtitle: 'Rasio Ekuivalen, Skala Peta/Denah, Laju Satuan, dan Grafik Senilai vs Berbalik Nilai',
      summary:
        'Rasio membandingkan dua besaran dalam satuan sama maupun laju satuan. Siswa mempelajari rasio ekuivalen, skala peta, serta membedakan ciri hitungan dan grafik perbandingan senilai dengan berbalik nilai.',
      numberedPoints: [
        {
          heading: '1. Konsep Rasio, Rasio Ekuivalen, & Pembagian Perbandingan',
          detail:
            'Pengertian & Aturan:\n1. Rasio membandingkan dua besaran sejenis (a : b atau a/b) setelah satuannya disamakan (1,5 m : 75 cm = 150 : 75 = 2 : 1).\n2. Rasio Ekuivalen: perbandingan bernilai sama jika kedua suku dikali/dibagi bilangan sama bukan nol (2 : 3 = 4 : 6 = 10 : 15).\n3. Membagi jumlah menurut rasio a : b -> Bagian A = [a / (a + b)] × Total.',
        },
        {
          heading: '2. Skala pada Peta, Denah, dan Laju Perubahan Satuan (Unit Rate)',
          detail:
            'Rumus Skala (Wajib dalam cm):\n1. Skala = Jarak Peta (JP) : Jarak Sebenarnya (JS).\n2. JS = JP ÷ Skala ; JP = Skala × JS (ingat 1 km = 100.000 cm).\n\nLaju Perubahan Satuan (Unit Rate):\n1. Membandingkan dua besaran berbeda satuan per 1 unit (harga/kg, km/liter).\n2. Berguna menentukan kemasan belanja paling hemat.',
        },
        {
          heading: '3. Perbandingan Senilai vs Berbalik Nilai (Rumus & Bentuk Grafik)',
          detail:
            'Perbandingan Senilai:\n1. Ciri: jika A bertambah, B ikut bertambah sebanding (y/x = konstan).\n2. Rumus: a₁ / a₂ = b₁ / b₂.\n3. Grafik: berupa garis LURUS miring ke atas melewati titik (0, 0).\n\nPerbandingan Berbalik Nilai:\n1. Ciri: jika A bertambah, B justru berkurang dengan hasil kali tetap (x × y = konstan).\n2. Rumus: a₁ × b₁ = a₂ × b₂ (banyak pekerja vs lama hari; kecepatan vs waktu).\n3. Grafik: berupa kurva MELENGKUNG menurun yang tidak pernah memotong sumbu X/Y.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Rasio Ekuivalen, Skala Peta, & Senilai-Berbalik Nilai (Bab 3)',
          caption: 'Konsep rasio ekuivalen, skala peta dalam cm, laju satuan, serta rumus & grafik senilai vs berbalik nilai.',
          illustrationType: 'rasio',
          headers: ['Topik Perbandingan', 'Pengertian & Rumus Baku (Kemendikbud)', 'Ciri-Ciri Sifat & Bentuk Grafik', 'Contoh Soal Nyata & Trik SAS'],
          rows: [
            [
              'Rasio & Rasio Ekuivalen',
              'Pengertian:\nPerbandingan sejenis paling sederhana dan kelipatannya yang senilai.',
              'Aturan:\n1. Wajib samakan satuan dahulu.\n2. Sederhanakan dengan membagi FPB.\n3. Rasio ekuivalen: kalikan/bagi angka sama (2:3 = 6:9).',
              '1,5 m : 75 cm = 150 cm : 75 cm = 2 : 1',
            ],
            [
              'Skala Peta (Skala = JP : JS)',
              'Pengertian:\nPerbandingan jarak gambar/peta (JP) dengan jarak sebenarnya (JS).',
              'Aturan:\n1. JP dan JS wajib satuan cm.\n2. 1 km = 100.000 cm dan 1 m = 100 cm.\n3. JS = JP × angka penyebut skala.',
              'Peta 1 : 250.000, JP = 9 cm -> JS = 9 × 2,5 km = 22,5 km',
            ],
            [
              'Laju Perubahan Satuan',
              'Pengertian:\nPerbandingan dua besaran beda satuan per 1 unit.',
              'Cara Hitung:\n1. Bagi total biaya/jarak dengan banyak satuan.\n2. Nilai per 1 unit terkecil paling hemat (harga).',
              'Rp56.000 / 4 kg = Rp14.000/kg vs Rp13.500/kg (B lebih hemat)',
            ],
            [
              'Senilai vs Berbalik Nilai',
              'Rumus:\nSenilai: a₁/a₂ = b₁/b₂ ; Berbalik: a₁×b₁ = a₂×b₂.',
              'Perbedaan Grafik & Sifat:\n1. Senilai: grafik garis lurus dari (0,0); perbandingan y/x tetap.\n2. Berbalik: grafik kurva lengkung turun; hasil kali x×y tetap.',
              '6 pekerja selesai 20 hari -> 8 pekerja = (6×20)/8 = 15 hari',
            ],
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
      goldenRuleTitle: 'Kaidah Emas Bab 3: Samakan Satuan, Skala cm, & Bedakan Grafik',
      goldenRuleText:
        'Aturan Utama:\n1. Skala selalu memakai cm (1 km = 100.000 cm).\n2. Senilai: garis lurus lewat (0,0) dan kali silang; Berbalik nilai: kurva melengkung dan kali sejajar (a₁×b₁ = a₂×b₂).',
    },
    {
      id: 'bab-4',
      number: 4,
      title: 'Bentuk Aljabar',
      subtitle: 'Unsur & Derajat Suku, Suku Sejenis, Distributif & Pemfaktoran, Substitusi, & PLSV',
      summary:
        'Bentuk aljabar menggunakan variabel huruf untuk memodelkan masalah nyata. Materi mencakup identifikasi unsur aljabar, derajat suku, penyederhanaan suku sejenis, sifat distributif & pemfaktorannya, substitusi, serta pengenalan PLSV.',
      numberedPoints: [
        {
          heading: '1. Unsur Bentuk Aljabar: Variabel, Koefisien, Konstanta, Suku & Derajat',
          detail:
            'Unsur Aljabar (contoh: 6a² - 5a + 3b - 11):\n1. Variabel: huruf peubah nilai belum diketahui (a dan b).\n2. Koefisien: angka di depan variabel beserta tandanya (koefisien a² adalah 6; koefisien a adalah -5).\n3. Konstanta: suku angka tetap tanpa variabel (-11).\n4. Suku & Derajat: bagian yang dipisah tanda + atau -; derajat suku adalah jumlah pangkat variabelnya (contoh: 3x²y berderajat 2 + 1 = 3).',
        },
        {
          heading: '2. Suku Sejenis, Distributif, Perkalian Dua Suku, & Pemfaktoran Dasar',
          detail:
            'Aturan Penyederhanaan:\n1. Suku Sejenis: memiliki variabel dan pangkat SAMA PERSIS (4a dan -7a sejenis; 4a dan 4a² TIDAK sejenis). Hanya suku sejenis yang bisa dijumlah/kurang.\n2. Sifat Distributif: a(b + c) = ab + ac dan -k(b - c) = -kb + kc.\n3. Pemfaktoran Distributif (kebalikan): keluarkan FPB suku -> ab + ac = a(b + c), contoh 6x + 12 = 6(x + 2).\n4. Perkalian dua suku sederhana: (x + p)(x + q) = x² + (p + q)x + pq.',
        },
        {
          heading: '3. Substitusi Nilai, Pemodelan, & Pengenalan Kalimat Terbuka/PLSV',
          detail:
            'Substitusi & Pemodelan:\n1. Substitusi: mengganti huruf variabel dengan angka (untuk x = -3, maka 2x² = 2(-3)² = 18).\n2. Pemodelan: menyatakan keliling persegi panjang K = 2(p + l) atau total belanja dalam aljabar.\n\nKalimat Terbuka & PLSV Dasar:\n1. Kalimat Terbuka: kalimat bervariabel yang belum tentu benar/salah.\n2. PLSV (Persamaan Linear Satu Variabel): berpangkat satu dengan tanda "=", bentuk ax + b = c; selesaikan dengan menambah/mengurang/membagi kedua ruas secara setara.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Unsur Aljabar, Distributif-Pemfaktoran, & PLSV (Bab 4)',
          caption: 'Unsur aljabar, syarat suku sejenis, sifat distributif & pemfaktoran, substitusi nilai, dan PLSV.',
          illustrationType: 'aljabar',
          headers: ['Unsur Bentuk Aljabar', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri & Kaidah Operasi Aljabar', 'Contoh Penerapan & Pembahasan SAS'],
          rows: [
            [
              'Variabel, Koefisien, Konstanta',
              'Pengertian:\nKomponen penyusun ekspresi aljabar beserta derajat pangkatnya.',
              'Ciri-Ciri:\n1. Variabel: huruf (x, y, a).\n2. Koefisien: angka di depan huruf (tanda minus wajib ikut).\n3. Konstanta: angka tanpa huruf.',
              'Pada 4x² - 6x + 9: koefisien x = -6, konstanta = +9',
            ],
            [
              'Suku Sejenis',
              'Pengertian:\nSuku dengan variabel dan pangkat variabel yang sama persis.',
              'Aturan:\n1. Hanya suku sejenis yang boleh dijumlah/dikurang.\n2. Huruf beda atau pangkat beda tidak bisa digabung.',
              '5m dan -2m sejenis (= 3m); 5m dan 5m² tidak sejenis',
            ],
            [
              'Distributif & Pemfaktoran',
              'Pengertian:\nPenjabaran perkalian ke kurung dan penarikan faktor sekutu.',
              'Rumus:\n1. Distributif: a(b + c) = ab + ac ; -(x - y) = -x + y.\n2. Pemfaktoran: ab + ac = a(b + c).',
              '3(2x - 4) + 5x = 11x - 12 ; faktor 6x + 9 = 3(2x + 3)',
            ],
            [
              'Substitusi & Pengenalan PLSV',
              'Pengertian:\nMengganti variabel dengan bilangan serta menyelesaikan persamaan ax + b = c.',
              'Aturan:\n1. Pakai tanda kurung saat substitusi bilangan negatif.\n2. PLSV: pindah/operasikan kedua ruas dengan nilai setara.',
              'x = -3 -> 2(-3)² = 18 ; 2x + 5 = 17 -> 2x = 12 -> x = 6',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Menyederhanakan Bentuk Aljabar dengan Sifat Distributif',
          exampleText:
            'Sederhanakan bentuk 3(2x - 4) + 5x + 7!',
          sasApplication:
            'Jabarkan kurung dahulu: 6x - 12 + 5x + 7 = (6x + 5x) + (-12 + 7) = 11x - 5.',
        },
        {
          caseTitle: 'Pemodelan Keliling Persegi Panjang Secara Aljabar',
          exampleText:
            'Sebuah kebun berbentuk persegi panjang memiliki panjang (2p + 3) m dan lebar (p - 1) m.',
          sasApplication:
            'Keliling = 2 × ((2p + 3) + (p - 1)) = 2(3p + 2) = 6p + 4 meter.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 4: Suku Sejenis, Tanda Kurung, & Pemfaktoran',
      goldenRuleText:
        'Aturan Utama:\n1. Hati-hati tanda minus sebelum kurung: 5x - (2x - 3) = 5x - 2x + 3 = 3x + 3.\n2. Hanya suku bervariabel dan berpangkat sama persis yang dapat digabung.\n3. Pemfaktoran membalik distributif dengan menarik FPB ke luar kurung.',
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
        'Sebuah proyek perbaikan saluran air di Sidoarjo direncanakan selesai dalam 24 hari oleh 15 orang pekerja. Jika pihak kontraktor ingin pekerjaan selesai lebih cepat dalam 18 hari, berapakah banyak pekerja yang dibutuhkan seluruhnya (asumsi kecepatan kerja tiap pekerja sama)?',
      options: [
        '18 orang pekerja berbanding lurus',
        '20 orang pekerja sesuai berbalik nilai',
        '12 orang pekerja dengan jam lembur',
        '25 orang pekerja sesuai kelipatan lima',
      ],
      correctIndex: 1,
      explanation:
        'Ini adalah perbandingan berbalik nilai (makin sedikit hari, pekerja harus makin banyak): Pekerja × Hari = konstan -> 15 × 24 = P × 18 -> 360 = 18P -> P = 360 ÷ 18 = 20 orang pekerja.',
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
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Bentuk Aljabar',
      prompt:
        'Diketahui bentuk aljabar 6a² - 5a + 3b - 11. Berdasarkan unsur-unsur bentuk aljabar pada buku Kemendikbudristek, nilai koefisien dari variabel a dan nilai konstantanya secara berturut-turut adalah ....',
      options: [
        '6 dan 11 pada bentuk aljabar tersebut',
        '5 dan -11 pada bentuk aljabar tersebut',
        '-5 dan -11 pada bentuk aljabar tersebut',
        '3 dan -11 pada bentuk aljabar tersebut',
      ],
      correctIndex: 2,
      explanation:
        'Tanda negatif ikut melekat pada suku di belakangnya: koefisien dari a adalah -5, koefisien b adalah 3, koefisien a² adalah 6, dan konstantanya adalah -11.',
    },
    {
      id: 'mat-26',
      number: 26,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Bentuk Aljabar',
      prompt:
        'Bentuk paling sederhana dari operasi penjumlahan dan pengurangan suku sejenis (7x - 4y + 9) - (3x - 9y + 2) adalah ....',
      options: [
        '4x - 13y + 7 setelah kurung dibuka',
        '10x + 5y + 11 setelah kurung dibuka',
        '4x - 5y + 11 setelah kurung dibuka',
        '4x + 5y + 7 setelah kurung dibuka',
      ],
      correctIndex: 3,
      explanation:
        'Buka tanda kurung: 7x - 4y + 9 - 3x + 9y - 2 = (7 - 3)x + (-4 + 9)y + (9 - 2) = 4x + 5y + 7.',
    },
    {
      id: 'mat-27',
      number: 27,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Bentuk Aljabar',
      prompt:
        'Dengan menerapkan sifat distributif perkalian terhadap penjumlahan/pengurangan, hasil penyederhanaan dari 4(2p - 3) - 2(p - 5) adalah ....',
      options: [
        '6p - 22 setelah dikalikan distributif',
        '6p - 2 setelah dikalikan distributif',
        '10p - 22 setelah dikalikan distributif',
        '6p + 2 setelah dikalikan distributif',
      ],
      correctIndex: 1,
      explanation:
        'Jabarkan: 4(2p - 3) = 8p - 12 dan -2(p - 5) = -2p + 10. Gabungkan suku sejenis: (8p - 2p) + (-12 + 10) = 6p - 2.',
    },
    {
      id: 'mat-28',
      number: 28,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Bentuk Aljabar',
      prompt:
        'Jika diketahui nilai x = -3 dan y = 4, berapakah nilai dari bentuk aljabar 2x² - 3y + 5 setelah dilakukan substitusi?',
      options: [
        '11 sebagai nilai akhir substitusi variabel',
        '15 sebagai nilai akhir substitusi variabel',
        '25 sebagai nilai akhir substitusi variabel',
        '-1 sebagai nilai akhir substitusi variabel',
      ],
      correctIndex: 0,
      explanation:
        'Substitusikan x = -3 dan y = 4: 2(-3)² - 3(4) + 5 = 2(9) - 12 + 5 = 18 - 12 + 5 = 11.',
    },
    {
      id: 'mat-29',
      number: 29,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Bentuk Aljabar',
      prompt:
        'Perhatikan tabel catatan belanja alat tulis tiga siswa di koperasi SMP Sidoarjo dalam bentuk aljabar (x = harga 1 buku tulis, y = harga 1 pensil)! Jika x = Rp4.000 dan y = Rp2.500, siapakah yang membayar total belanja paling tepat sebesar Rp25.500?',
      questionTable: {
        title: 'Tabel Pemodelan Aljabar Belanja Koperasi Siswa',
        subtitle: 'x = harga 1 buku tulis (Rp4.000), y = harga 1 pensil (Rp2.500)',
        illustrationVariant: 'copper',
        headers: ['Nama Siswa', 'Bentuk Aljabar Belanja', 'Keterangan Barang'],
        rows: [
          ['Rina', '3x + 4y', '3 buku tulis dan 4 pensil'],
          ['Sandi', '4x + 3y', '4 buku tulis dan 3 pensil'],
          ['Tika', '5x + 2y + 500', '5 buku tulis, 2 pensil, plus map Rp500'],
        ],
      },
      options: [
        'Rina karena total belanjanya Rp22.000',
        'Sandi karena total belanjanya Rp23.500',
        'Tika karena total belanjanya Rp25.500',
        'Rina dan Tika karena jumlahnya sama',
      ],
      correctIndex: 2,
      explanation:
        'Rina = 3(4.000)+4(2.500) = 22.000; Sandi = 4(4.000)+3(2.500) = 23.500; Tika = 5(4.000)+2(2.500)+500 = 20.000+5.000+500 = Rp25.500.',
    },
    {
      id: 'mat-30',
      number: 30,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Bentuk Aljabar',
      prompt:
        'Bacalah soal cerita berikut! Sebuah lapangan mini di sekolah berbentuk persegi panjang memiliki ukuran panjang (3n + 4) meter dan lebar (n + 2) meter. Berapakah keliling lapangan tersebut dinyatakan dalam bentuk aljabar paling sederhana?',
      options: [
        '4n + 6 meter untuk satu keliling',
        '6n + 8 meter untuk satu keliling',
        '8n + 10 meter untuk satu keliling',
        '8n + 12 meter untuk satu keliling',
      ],
      correctIndex: 3,
      explanation:
        'Keliling persegi panjang = 2 × (panjang + lebar) = 2 × ((3n + 4) + (n + 2)) = 2 × (4n + 6) = 8n + 12 meter.',
    },
  ],
  quickReviewPoints: [
    'Bilangan bulat: Kurung -> Pangkat -> Kali/Bagi (kiri ke kanan) -> Tambah/Kurang; a - (-b) = a + b; FPB untuk membagi sama banyak, KPK untuk jadwal bertemu lagi.',
    'Bilangan rasional: ubah ke bentuk sejenis (desimal/persen) saat membandingkan; pembagian pecahan a/b ÷ c/d = a/b × d/c.',
    'Rasio & skala: samakan satuan (1 km = 100.000 cm); Skala = JP : JS; laju satuan dicari dengan membagi besaran terhadap 1 unit.',
    'Bentuk aljabar: variabel (huruf), koefisien (pengali di depan variabel beserta tandanya), konstanta (bilangan tanpa huruf), serta suku sejenis.',
    'Penjumlahan dan pengurangan bentuk aljabar hanya menggabungkan suku sejenis; sifat distributif a(b + c) = ab + ac.',
  ],
  coreRules: [
    {
      title: 'Operasi Tanda Bilangan Bulat & Pecahan',
      rule: '(+) × (+) = (+) | (-) × (-) = (+) | (+) × (-) = (-) | a - (-b) = a + b | a/b ÷ c/d = a/b × d/c.',
    },
    {
      title: 'Segitiga Rumus Skala & Laju Satuan',
      rule: 'Skala = JP / JS | JS = JP ÷ Skala | JP = Skala × JS (1 km = 100.000 cm).',
    },
    {
      title: 'Sifat Distributif & Pengurangan Aljabar',
      rule: 'a(b - c) = ab - ac. Bila mengurangi bentuk dalam kurung, balik seluruh tanda di dalam kurung: -(3x - 5) = -3x + 5.',
    },
  ],
  sasTips: [
    {
      title: 'Cek Tanda Negatif pada Garis Bilangan & Koefisien Aljabar',
      tip: '-2 selalu lebih besar dari -10. Pada bentuk aljabar seperti 5x - 3y - 7, koefisien y adalah -3 (bukan 3) dan konstanta adalah -7.',
    },
    {
      title: 'Hati-Hati Mengubah Bentuk Aljabar dalam Soal Keliling/Luas',
      tip: 'Untuk keliling persegi panjang, kalikan 2 pada jumlah (panjang + lebar) seluruhnya memakai sifat distributif agar tidak tertinggal suku konstanta.',
    },
  ],
  officialSources: [
    {
      title: 'Matematika untuk SMP/MTs Kelas VII Edisi Revisi (Dicky Susanto, Savitri Sihombing, Marianna Magdalena Radjawane, dkk.)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Siswa Resmi Edisi Revisi Terbaru TA 2026/2027 arahan Dindikbud Kab. Sidoarjo (Bab 1 Bilangan Bulat, Bab 2 Bilangan Rasional, Bab 3 Rasio, dan Bab 4 Bentuk Aljabar).',
    },
    {
      title: 'Rangkuman Matematika Kelas 7: Bilangan Bulat, Pecahan, Rasio, & Aljabar',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping cara cepat operasi hitung campuran, FPB/KPK, skala peta, perbandingan senilai/berbalik nilai, serta sifat distributif aljabar.',
    },
    {
      title: 'Materi Lengkap & Logika Pemodelan Matematika SMP',
      publisher: 'Zenius Education Blog (zenius.net)',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel pemahaman konsep bilangan rasional, laju satuan, suku sejenis aljabar, dan penyelesaian PLSV dasar.',
    },
    {
      title: 'Portal Asesmen & Contoh Soal Numerasi AKM Pusmendik',
      publisher: 'Pusat Asesmen Pendidikan (Pusmendik) Kemendikdasmen',
      url: 'https://pusmendik.kemdikdasmen.go.id/',
      description: 'Rujukan latihan soal literasi-numerasi SMP berbasis cerita dan tabel setara soal SAS Sidoarjo.',
    },
  ],
};
