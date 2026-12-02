import type { SubjectData } from '../types/exam';

export const informatikaSubject: SubjectData = {
  id: 'informatika-7',
  code: 'INF-7',
  name: 'Informatika',
  shortName: 'Informatika',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Indonesia',
  accentColor: '#37306b',
  pixelBlockTheme: 'obsidian',
  description:
    'Modul lengkap Informatika Kelas 7 Semester Ganjil sesuai Buku Paket Terbaru Edisi Revisi (Maresha Caroline Wijanto, dkk., TA 2026/2027): Berpikir Komputasional, Pengolahan Data, Literasi Informasi, Keseimbangan Dunia Digital, Perkakas TIK, & Sistem Komputer.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Informatika & Berpikir Komputasional',
      subtitle: 'Keterampilan Generik, 4 Pilar Berpikir Komputasional, Optimasi, Stack vs Queue, & Satuan Data',
      summary:
        'Informatika melatih pemecahan masalah secara sistematis menggunakan 4 pilar berpikir komputasional, optimasi penjadwalan, logika himpunan Boolean, struktur data Stack vs Queue, serta pengenalan representasi dan satuan ukuran data.',
      numberedPoints: [
        {
          heading: '1. Hakikat Informatika dan Keterampilan Generik',
          detail:
            'Pengertian:\nBidang ilmu yang mempelajari perencanaan, pemodelan, pengolahan informasi, dan pengembangan sistem komputer.\n\nKeterampilan Generik Kerja Tim:\n1. Kolaborasi: membagi peran secara adil dan terstruktur dalam kelompok.\n2. Komunikasi Visual: memaparkan solusi secara runtut melalui infografis dan presentasi.',
        },
        {
          heading: '2. Empat Pilar Berpikir Komputasional (Computational Thinking)',
          detail:
            'Empat Fondasi Utama:\n1. Dekomposisi: memecah masalah besar yang rumit menjadi submasalah kecil agar mudah dikelola.\n2. Pengenalan Pola: menemukan kesamaan, keteraturan, atau deret berulang pada data.\n3. Abstraksi: menyaring inti informasi penting dan membuang detail pengganggu yang tidak relevan.\n4. Algoritma: menyusun urutan langkah logis, terurut, dan terbatas menuju solusi.',
        },
        {
          heading: '3. Optimasi Penjadwalan, Himpunan Boolean, & Struktur Data (Stack vs Queue)',
          detail:
            'Logika & Optimasi:\n1. Optimasi Penjadwalan: mengatur urutan aktivitas atau tugas paralel agar total waktu tunggu paling singkat.\n2. Operator Boolean: AND (benar hanya jika semua syarat benar), OR (benar jika salah satu syarat benar), dan NOT (kebalikan).\n\nPerbedaan Stack vs Queue:\n1. Stack (Tumpukan) -> Prinsip LIFO (Last In First Out): data terakhir masuk diambil paling pertama (contoh: tumpukan piring).\n2. Queue (Antrean) -> Prinsip FIFO (First In First Out): data pertama masuk dilayani paling pertama (contoh: antrean kasir).',
        },
        {
          heading: '4. Pengolahan Data, Satuan Ukuran Data, & Sistem Bilangan',
          detail:
            'Sistem Bilangan Komputer:\n1. Biner (basis 2: 0 dan 1), Desimal (basis 10: 0–9), Oktal (basis 8), dan Heksadesimal (basis 16).\n\nUrutan Satuan Ukuran Penyimpanan Data (Kecil -> Besar):\n1. Bit (digit tunggal 0 atau 1).\n2. Byte (= 8 bit).\n3. Kilobyte (KB) -> Megabyte (MB) -> Gigabyte (GB) -> Terabyte (TB).\n4. Tiap naik satu tingkat bernilai kelipatan 1.024 (atau pendekatan ~1.000).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Berpikir Komputasional, Struktur Data, & Satuan Data (Bab 1 Edisi Revisi)',
          caption: 'Empat fondasi berpikir komputasional, perbedaan Stack vs Queue, logika Boolean, dan satuan ukuran data.',
          illustrationType: 'komputasional',
          headers: ['Pilar / Struktur Data', 'Pengertian Baku (Buku Edisi Revisi)', 'Ciri-Ciri Karakteristik / Kaidah', 'Contoh Masalah Nyata & Trik SAS'],
          rows: [
            [
              'Dekomposisi & Pola',
              'Pengertian:\nMemecah masalah besar (dekomposisi) dan mengenali keteraturan data (pola).',
              'Ciri-Ciri:\n1. Dekomposisi: bagi tugas besar jadi subtugas mandiri.\n2. Pengenalan Pola: cari selisih atau pengulangan untuk memprediksi kelanjutan.',
              'Membagi panitia pameran kelas; menebak pola manik-manik selisih +4',
            ],
            [
              'Abstraksi & Algoritma',
              'Pengertian:\nMenyaring inti informasi (abstraksi) dan menyusun langkah runtut (algoritma).',
              'Perbedaan:\n1. Abstraksi: buang detail tak perlu agar fokus pada unsur penentu.\n2. Algoritma: instruksi logis berurutan dari awal hingga akhir.',
              'Membuat denah evakuasi tanpa menggambar warna pot bunga',
            ],
            [
              'Stack vs Queue',
              'Pengertian:\nDua cara penyimpanan dan pengambilan antrean data di komputer.',
              'Perbedaan Utama:\n1. Stack (LIFO): Last In First Out (terakhir masuk keluar dulu).\n2. Queue (FIFO): First In First Out (pertama masuk keluar dulu).',
              'Tumpukan piring (Stack/LIFO) vs antrean loket tiket (Queue/FIFO)',
            ],
            [
              'Satuan Ukuran Data',
              'Pengertian:\nTingkatan kapasitas penyimpanan informasi digital komputer.',
              'Urutan Naik:\n1. Bit -> Byte (8 bit).\n2. KB -> MB -> GB -> TB (tiap tingkat × 1.024).',
              'Berkas foto 3 MB lebih besar daripada dokumen teks 500 KB',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Optimasi Penggunaan Mesin / Ruang Waktu',
          exampleText:
            'Tiga siswa ingin mengeprint, menjilid, dan memberi sampul tugas secara berurutan, dengan durasi tiap tahap berbeda.',
          sasApplication:
            'Siswa mengatur pekerjaan secara paralel tanpa membuat mesin menganggur sehingga total waktu penyelesaian paling singkat.',
        },
        {
          caseTitle: 'Pola Antrean vs Tumpukan',
          exampleText:
            'Tumpukan piring di meja makan diambil mulai dari piring paling atas (yang terakhir diletakkan), sedangkan antrean loket melayani yang datang paling awal.',
          sasApplication:
            'Tumpukan piring menerapkan prinsip LIFO (Stack), sedangkan antrean loket menerapkan FIFO (Queue).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: Bedakan 4 Pilar CT & Stack vs Queue',
      goldenRuleText:
        'Aturan Utama:\n1. Memecah = Dekomposisi; Pola berulang = Pengenalan Pola; Ambil inti saja = Abstraksi; Urutan langkah = Algoritma.\n2. Stack = LIFO (tumpukan); Queue = FIFO (antrean).',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'TIK, Kolaborasi Cloud, & Literasi Digital',
      subtitle: 'GUI, Folder/Surel BCC, Rumus Spreadsheet, Fakta vs Opini, Hak Cipta (CC), Jejak Digital & 2FA',
      summary:
        'Penguasaan TIK mencakup pengelolaan file di GUI, kolaborasi cloud & surel BCC, rumus Spreadsheet, literasi anti-hoaks (data/informasi/fakta/opini), lisensi hak cipta Creative Commons, jejak digital, serta keamanan akun 2FA.',
      numberedPoints: [
        {
          heading: '1. Antarmuka Grafis (GUI), Pengelolaan Folder, & Ekstensi File',
          detail:
            'GUI vs CLI & Folder:\n1. GUI (Graphical User Interface): interaksi memakai ikon, tombol, dan jendela (berbeda dengan CLI berbasis ketikan teks).\n2. Folder Hierarkis: mengelompokkan berkas berdasarkan mapel atau proyek agar mudah ditemukan.\n\nEkstensi File & Shortcut Wajib:\n1. .docx (dokumen teks), .xlsx (spreadsheet), .pptx (presentasi), .pdf (dokumen tetap), .jpg/.png (gambar).\n2. Shortcut: Ctrl+C (Copy), Ctrl+X (Cut), Ctrl+V (Paste), Ctrl+Z (Undo), Ctrl+S (Save).',
        },
        {
          heading: '2. Kolaborasi Cloud, Surel (To, CC, BCC), & Rumus Spreadsheet',
          detail:
            'Surel & Kolaborasi Cloud:\n1. To (tujuan utama), CC (tembusan terlihat semua), BCC (Blind Carbon Copy — tembusan rahasia agar alamat email penerima lain tidak bocor).\n2. Kolaborasi Cloud (Google Docs/Drive): menyunting dokumen bersama secara real-time beserta pengaturan hak akses (Viewer, Commenter, Editor).\n\nRumus Dasar Spreadsheet (Wajib Awalan =):\n1. =SUM(range) -> menjumlahkan.\n2. =AVERAGE(range) -> rata-rata.\n3. =MAX(range) & =MIN(range) -> nilai tertinggi & terendah.\n4. =COUNT(range) -> menghitung jumlah sel berisi angka.',
        },
        {
          heading: '3. Literasi Informasi, Fakta vs Opini, & Lisensi Hak Cipta (Creative Commons)',
          detail:
            'Data vs Informasi & Fakta vs Opini:\n1. Data: angka/fakta mentah ("80, 90, 85"); Informasi: data terolah yang bermakna ("Rata-rata kelas 85").\n2. Fakta: objektif dan dapat dibuktikan kebenarannya; Opini: pendapat subjektif pribadi.\n3. Anti-Hoaks: periksa penulis, tanggal, serta domain kredibel (.go.id / .ac.id).\n\nEtika Hak Cipta & Creative Commons (CC):\n1. Mencantumkan sumber referensi agar terhindar dari plagiarisme.\n2. Simbol Lisensi CC: BY (wajib sebut pencipta), NC (Non-Commercial/tidak untuk dijual), ND (No Derivatives/jangan diubah), SA (Share Alike).',
        },
        {
          heading: '4. Jejak Digital, Keseimbangan Waktu Layar, Sandi Kuat, & 2FA',
          detail:
            'Keamanan & Kesehatan Digital:\n1. Jejak Digital (Digital Footprint): seluruh unggahan, komentar, dan riwayat aktivitas di internet yang sulit dihapus permanen.\n2. Keseimbangan Digital: atur durasi screen time dan terapkan netiket sopan santun.\n3. Kata Sandi Kuat: minimal 8–12 karakter (kombinasi huruf besar, kecil, angka, simbol) ditambah 2FA (Autentikasi Dua Faktor / kode OTP) untuk menangkal phishing.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel TIK, Spreadsheet, Lisensi CC & Keamanan Digital (Bab 2 Edisi Revisi)',
          caption: 'Antarmuka GUI, Surel BCC, Rumus Spreadsheet, Lisensi Creative Commons, Jejak Digital, dan 2FA.',
          illustrationType: 'komputasional',
          headers: ['Konsep / Fitur TIK', 'Pengertian Baku (Buku Edisi Revisi)', 'Ciri-Ciri / Rumus / Aturan', 'Contoh Penerapan & Pembahasan SAS'],
          rows: [
            [
              'GUI, Folder & Cloud',
              'Pengertian:\nInteraksi grafis berbasis ikon, pengelolaan folder bertingkat, dan kerja sama cloud.',
              'Aturan & Shortcut:\n1. Ekstensi: .docx, .xlsx, .pptx, .pdf, .png.\n2. Pintasan: Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+Z, Ctrl+S.\n3. Akses Cloud: Viewer vs Editor.',
              'Folder "Kelas_7" rapi per mapel; berbagi dokumen tugas dengan akses Editor',
            ],
            [
              'Surel BCC & Spreadsheet',
              'Pengertian:\nPengiriman email menjaga privasi serta kalkulasi tabel otomatis (awalan =).',
              'Rumus & Kolom:\n1. BCC menyembunyikan daftar email penerima lain.\n2. =SUM, =AVERAGE, =MAX, =MIN, =COUNT pada Range (B2:B6).',
              '=AVERAGE(B2:B6) menghitung nilai rata-rata dari sel B2 sampai B6',
            ],
            [
              'Literasi & Hak Cipta (CC)',
              'Pengertian:\nPemilahan fakta-opini serta aturan etika pemakaian karya digital.',
              'Ketentuan:\n1. Data (mentah) vs Informasi (diolah); Fakta vs Opini.\n2. CC BY (sebut nama pencipta), NC (nonkomersial), SA (bagikan serupa).',
              'Cek situs .go.id/.ac.id dan cantumkan nama penulis foto saat presentasi',
            ],
            [
              'Jejak Digital & Sandi 2FA',
              'Pengertian:\nRekam aktivitas internet permanen dan perlindungan akun berlapis.',
              'Aturan Aman:\n1. Jejak digital aktif/pasif tersimpan permanen.\n2. Sandi kuat (8+ karakter campuran) + aktifkan 2FA/OTP.',
              'Menjaga komentar sopan di media sosial serta menyalakan verifikasi OTP',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Membedakan CC dan BCC serta Perlindungan Akun 2FA',
          exampleText:
            'Guru mengirim pengumuman ke 30 wali murid tanpa memperlihatkan alamat email satu sama lain, sementara siswa mengamankan akun belajarnya dengan sandi kombinasi dan kode OTP.',
          sasApplication:
            'Guru mengisi alamat penerima di kolom BCC, dan siswa menerapkan Autentikasi Dua Faktor (2FA) untuk keamanan lapis kedua.',
        },
        {
          caseTitle: 'Memahami Jejak Digital & Lisensi Creative Commons',
          exampleText:
            'Siswa mengunduh foto berlisensi CC BY-NC untuk tugas presentasi sekolah dan mencantumkan nama fotografernya.',
          sasApplication:
            'CC BY-NC mewajibkan atribusi nama pencipta (BY) dan melarang penggunaan untuk tujuan jual-beli komersial (NC).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Rumus Excel, BCC, Hak Cipta CC, & 2FA',
      goldenRuleText:
        'Aturan Utama:\n1. Surel rahasia = BCC; Rumus Spreadsheet wajib diawali "=".\n2. Data = mentah; Informasi = bermakna; Hindari plagiarisme dengan lisensi CC.\n3. Amankan akun dengan sandi kuat + 2FA (OTP) dan jaga jejak digital.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Sistem Komputer, Jaringan, Pemrograman Visual, & Biner',
      subtitle: 'Hardware I-P-O-S, Software & Scratch/Flowchart, Jaringan LAN/WAN/TCP-IP, & Konversi Biner',
      summary:
        'Sistem komputer memadukan hardware, software, dan brainware lewat siklus I-P-O-S, menjalankan algoritma dalam bentuk flowchart maupun pemrograman blok Scratch, terhubung melalui jaringan LAN/WAN/TCP-IP, dan mengolah data dalam format biner.',
      numberedPoints: [
        {
          heading: '1. Tiga Komponen Utama Sistem Komputer & Siklus I-P-O-S',
          detail:
            'Tiga Komponen Utama:\n1. Hardware: perangkat keras fisik yang bisa dilihat dan disentuh.\n2. Software: program/instruksi digital pengendali komputer.\n3. Brainware: manusia sebagai pengguna, operator, dan programmer.\n\nSiklus Kerja Komputer (I-P-O-S):\n1. Input (masuk data) -> Process (diolah CPU) -> Output (tampil hasil) -> Storage (disimpan).',
        },
        {
          heading: '2. Klasifikasi Perangkat Keras (Input–Process–Output–Storage)',
          detail:
            'Empat Kelompok Hardware:\n1. Input Device: keyboard, mouse, scanner (pemindai), mikrofon, webcam.\n2. Processing Device: CPU berisi ALU (hitung matematika & logika) dan CU (kendali instruksi).\n3. Output Device: monitor, printer, speaker, proyektor.\n4. Storage Device: RAM (memori kerja sementara/volatile -> hilang jika listrik mati), ROM (baca permanen), dan SSD/HDD/Flashdisk (non-volatile permanen).',
        },
        {
          heading: '3. Flowchart, Pemrograman Visual Scratch, & Jaringan Komputer',
          detail:
            'Simbol Flowchart & Blok Scratch:\n1. Flowchart: Oval/Terminator (Mulai/Selesai), Jajar Genjang (Input/Output), Persegi Panjang (Proses), Belah Ketupat (Keputusan Ya/Tidak).\n2. Blok Scratch: Events (ketika bendera hijau diklik), Motion (gerak sprite), Looks (tampilan/teks), Control (percabangan If-Then & perulangan Repeat/Forever).\n\nJaringan Komputer & Internet:\n1. LAN (Local Area Network: 1 ruang/gedung), MAN (antarkota), WAN (antarnegara/benua).\n2. Internet bekerja dengan protokol standar TCP/IP, WWW (Web), Wi-Fi, dan tethering.',
        },
        {
          heading: '4. Pengkodean Data Komputer dengan Bilangan Biner (Bit & Byte)',
          detail:
            'Cara Kerja & Konversi Biner (Basis 2):\n1. Sirkuit komputer hanya mengenal dua sinyal: mati (0) dan menyala (1).\n2. Tiap digit 0 atau 1 = 1 bit; 8 bit = 1 byte.\n3. Konversi biner ke desimal: tulis bobot pangkat 2 dari kanan ke kiri (1, 2, 4, 8, 16, 32, ...) lalu jumlahkan bobot pada posisi bit bernilai 1.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Hardware I-P-O-S, Scratch/Flowchart, Jaringan, & Biner (Bab 3)',
          caption: 'Klasifikasi hardware I-P-O-S, RAM vs SSD, simbol flowchart & blok Scratch, jaringan LAN/WAN, dan konversi biner.',
          illustrationType: 'hardware',
          headers: ['Komponen Komputer & Jaringan', 'Pengertian Baku (Buku Edisi Revisi)', 'Ciri-Ciri Sifat Fisik / Logika', 'Contoh Perangkat & Konversi SAS'],
          rows: [
            [
              'Siklus I-P-O-S & RAM vs SSD',
              'Pengertian:\nAlur Input -> Process -> Output -> Storage beserta fungsi memori.',
              'Perbedaan RAM & SSD:\n1. Input: Keyboard, Scanner; Output: Monitor, Printer.\n2. RAM bersifat volatile (hilang saat mati listrik); SSD permanen.',
              'Dokumen belum di-Save hilang saat mati lampu karena masih berada di RAM',
            ],
            [
              'Flowchart & Blok Scratch',
              'Pengertian:\nDiagram alir logika algoritma dan blok pemrograman visual berbasis drag-and-drop.',
              'Simbol & Kategori Blok:\n1. Flowchart: Belah ketupat = keputusan (If); Persegi panjang = proses.\n2. Scratch: Events (pemicu), Motion (gerak), Control (loop/percabangan).',
              'Blok "repeat 10" di kategori Control memutar sprite berkali-kali',
            ],
            [
              'Jaringan (LAN, WAN, TCP/IP)',
              'Pengertian:\nKoneksi antarperangkat untuk berbagi data dan aturan komunikasi internet.',
              'Cakupan:\n1. LAN: 1 gedung/lab komputer.\n2. MAN: antarkota.\n3. WAN / Internet: global memakai protokol TCP/IP.',
              'Komputer di lab SMP Sidoarjo terhubung satu router membentuk jaringan LAN',
            ],
            [
              'Bilangan Biner (Basis 2)',
              'Pengertian:\nSistem bilangan komputer yang hanya terdiri atas digit 0 dan 1.',
              'Aturan Konversi:\n1. 1 digit = 1 bit; 8 bit = 1 byte.\n2. Bobot posisi dari kanan ke kiri: 1, 2, 4, 8, 16, 32.',
              'Biner 10110₂ = (1×16) + (0×8) + (1×4) + (1×2) + (0×1) = 22₁₀',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Mengubah Biner ke Desimal',
          exampleText:
            'Diketahui bilangan biner 5 bit adalah 10110₂.',
          sasApplication:
            'Kalikan tiap bit dari kiri dengan bobot (16, 8, 4, 2, 1): (1×16) + (0×8) + (1×4) + (1×2) + (0×1) = 16 + 0 + 4 + 2 + 0 = 22₁₀.',
        },
        {
          caseTitle: 'Membedakan RAM dan SSD serta Blok Control di Scratch',
          exampleText:
            'Komputer mendadak mati lampu saat dokumen belum di-Save, sedangkan pada Scratch siswa memakai blok "forever" untuk mengulang gerak sprite.',
          sasApplication:
            'Data di RAM (volatile) hilang karena belum disimpan ke SSD; blok perulangan "forever" atau "repeat" termasuk kategori Control.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Siklus I-P-O-S, Flowchart, & Bobot Biner',
      goldenRuleText:
        'Aturan Utama:\n1. Alur komputer: Input -> Process (CPU: ALU & CU) -> Output (+ Storage); RAM hilang saat listrik mati.\n2. Bobot biner dari kanan ke kiri: ... 16 | 8 | 4 | 2 | 1 -> jumlahkan yang ber-bit 1.',
    },
  ],
  questions: [
    {
      id: 'inf-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Berpikir Komputasional',
      prompt:
        'Dalam berpikir komputasional, langkah memecah suatu persoalan besar dan rumit menjadi beberapa submasalah yang lebih kecil disebut ....',
      options: ['abstraksi', 'dekomposisi', 'algoritma', 'evaluasi'],
      correctIndex: 1,
      explanation:
        'Dekomposisi (decomposition) adalah proses memecah masalah kompleks menjadi bagian-bagian kecil yang lebih mudah dipahami dan diselesaikan.',
    },
    {
      id: 'inf-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Berpikir Komputasional',
      prompt:
        'Ketika menggambar denah jalur evakuasi sekolah, Andi hanya menggambar letak ruang kelas dan pintu keluar tanpa menggambar warna pot bunga. Sikap Andi merupakan penerapan pilar ....',
      options: ['pengenalan pola', 'dekomposisi tugas', 'abstraksi data', 'kompilasi kode'],
      correctIndex: 2,
      explanation:
        'Abstraksi adalah proses menyaring dan mempertahankan informasi yang relevan bagi tujuan masalah sambil mengabaikan detail yang tidak perlu.',
    },
    {
      id: 'inf-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Berpikir Komputasional',
      prompt:
        'Urutan langkah-langkah logis, terstruktur, dan terbatas yang disusun secara sistematis untuk menyelesaikan sebuah masalah disebut ....',
      options: ['algoritma', 'basis data', 'antarmuka', 'peramban'],
      correctIndex: 0,
      explanation:
        'Algoritma adalah rangkaian langkah atau instruksi sistematis dan berurutan untuk mencapai solusi dari suatu permasalahan.',
    },
    {
      id: 'inf-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Berpikir Komputasional',
      prompt:
        'Bacalah soal cerita berikut!\nDi perpustakaan, petugas menumpuk buku pengembalian siswa ke dalam satu wadah keranjang sempit secara bertingkat dari bawah ke atas. Buku siswa pertama berada di paling dasar, sedangkan buku yang baru diletakkan terakhir berada paling atas dan akan diambil lebih dulu oleh petugas untuk dicatat.\nPrinsip struktur data yang bekerja pada tumpukan buku tersebut adalah ....',
      options: [
        'FIFO (First In First Out)',
        'ROUND (Lingkar Penuh)',
        'RANDOM (Acak Bebas)',
        'LIFO (Last In First Out)',
      ],
      correctIndex: 3,
      explanation:
        'Pada struktur data Tumpukan (Stack), elemen yang terakhir masuk diletakkan di puncak dan keluar terlebih dahulu (Last In First Out / LIFO).',
    },
    {
      id: 'inf-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Berpikir Komputasional',
      prompt:
        'Perhatikan tabel jadwal tugas kelompok pembuatan majalah dinding berikut! Jika seluruh tim ingin menyelesaikan majalah dinding secepat mungkin dengan memanfaatkan pekerjaan paralel (bersamaan) tanpa melanggar syarat urutan, berapakah total waktu minimum yang dibutuhkan?',
      questionTable: {
        title: 'Tabel Daftar Tugas & Prasyarat Proyek Mading Kelas VII',
        subtitle: 'Latihan Optimasi Penjadwalan Informatika',
        illustrationVariant: 'lapis',
        headers: ['Kode Tugas', 'Nama Kegiatan', 'Durasi', 'Syarat Harus Selesai Dulu'],
        rows: [
          ['A', 'Menentukan tema dan pembagian isi', '10 menit', 'Tidak ada (mulai awal)'],
          ['B', 'Menulis artikel utama di komputer', '25 menit', 'Harus setelah A selesai'],
          ['C', 'Menggambar ilustrasi karton hias', '20 menit', 'Harus setelah A selesai'],
          ['D', 'Menempel artikel dan gambar ke papan', '15 menit', 'Harus setelah B dan C selesai'],
        ],
      },
      options: ['45 menit total', '60 menit total', '50 menit total', '70 menit total'],
      correctIndex: 2,
      explanation:
        'Tugas A memakan 10 menit. Setelah A selesai, B (25 menit) dan C (20 menit) dapat dikerjakan bersamaan oleh anggota berbeda sehingga butuh waktu terlama di antaranya yaitu 25 menit. Terakhir tugas D selama 15 menit. Total minimum = 10 + 25 + 15 = 50 menit.',
    },
    {
      id: 'inf-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Berpikir Komputasional',
      prompt:
        'Rina merangkai manik-manik gelang dengan urutan warna berulang: Merah – Kuning – Hijau – Biru – Merah – Kuning – Hijau – Biru. Jika pola terus dilanjutkan, warna manik ke-14 pada gelang Rina adalah ....',
      options: ['Merah', 'Kuning', 'Hijau', 'Biru'],
      correctIndex: 1,
      explanation:
        'Pola berulang setiap 4 manik-manik. Untuk mencari urutan ke-14: 14 dibagi 4 sama dengan 3 sisa 2. Urutan ke-2 dalam pola adalah Kuning.',
    },
    {
      id: 'inf-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Berpikir Komputasional',
      prompt:
        'Dalam keterampilan generik Informatika, pembagian peran anggota kelompok agar pekerjaan desain, penulisan, dan presentasi selesai tepat waktu melatih kemampuan ....',
      options: ['kompetisi tunggal', 'duplikasi file', 'isolasi mandiri', 'kolaborasi tim'],
      correctIndex: 3,
      explanation:
        'Kolaborasi tim adalah kerja sama terkoordinasi antaranggota kelompok untuk mencapai tujuan bersama secara efektif.',
    },
    {
      id: 'inf-8',
      number: 8,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Berpikir Komputasional',
      prompt:
        'Sistem antrean pelayanan fotokopi sekolah melayani siswa yang datang paling awal untuk dicetak dokumennya lebih dulu. Mekanisme ini dikenal dalam struktur data sebagai ....',
      options: [
        'Queue (FIFO)',
        'Stack (LIFO)',
        'Array Statis',
        'Tree Biner',
      ],
      correctIndex: 0,
      explanation:
        'Antrean (Queue) menerapkan prinsip First In First Out (FIFO): siapa yang datang pertama akan dilayani dan keluar pertama.',
    },
    {
      id: 'inf-9',
      number: 9,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: TIK & Pengelolaan File',
      prompt:
        'Antarmuka komputer modern yang memudahkan pengguna berinteraksi melalui ikon, menu gambar, dan jendela klik tetikus dibandingkan mengetik baris perintah teks dikenal dengan singkatan ....',
      options: ['CLI', 'GUI', 'CPU', 'URL'],
      correctIndex: 1,
      explanation:
        'GUI (Graphical User Interface) menggunakan elemen grafis visual seperti ikon, tombol, dan jendela yang ramah bagi pengguna.',
    },
    {
      id: 'inf-10',
      number: 10,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: TIK & Pengelolaan File',
      prompt:
        'Sari mengirim laporan tugas lewat surel kepada gurunya, sekaligus ingin mengirim salinan kepada 15 ketua kelompok tanpa saling menampakkan alamat surel mereka. Kolom penerima yang tepat dipakai Sari untuk 15 ketua kelompok adalah ....',
      options: ['kolom pengirim From', 'kolom judul Subject', 'kolom salinan CC', 'kolom rahasia BCC'],
      correctIndex: 3,
      explanation:
        'BCC (Blind Carbon Copy) mengirim salinan surel ke banyak penerima sambil menyembunyikan alamat surel mereka satu sama lain demi privasi.',
    },
    {
      id: 'inf-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: TIK & Pengelolaan File',
      prompt:
        'Perhatikan daftar ekstensi berkas digital pada tabel di bawah ini! Pasangan jenis berkas dan ekstensi yang masih kosong pada baris X dan Y secara berurutan adalah ....',
      questionTable: {
        title: 'Tabel Identifikasi Ekstensi File Komputer',
        subtitle: 'Pengelolaan Folder dan Berkas Bab 3 TIK',
        illustrationVariant: 'emerald',
        headers: ['No.', 'Kegunaan Berkas', 'Aplikasi Umum', 'Ekstensi Standar'],
        rows: [
          ['1', 'Dokumen laporan pengolah kata', 'Microsoft Word / LibreOffice Writer', '[ ... X ... ]'],
          ['2', 'Lembar kerja tabel dan rumus hitung', 'Microsoft Excel / Calc', '.xlsx / .ods'],
          ['3', 'File foto grafis atau ilustrasi digital', 'Galeri / Editor Gambar', '[ ... Y ... ]'],
        ],
      },
      options: [
        '.exe dan .wav',
        '.mp3 dan .pptx',
        '.docx dan .png',
        '.pptx dan .txt',
      ],
      correctIndex: 2,
      explanation:
        'Dokumen pengolah kata berformat standar .docx (atau .odt), sedangkan gambar grafis berformat standar .jpg atau .png.',
    },
    {
      id: 'inf-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: TIK & Pengelolaan File',
      prompt:
        'Fungsi utama fitur "Cut" (Ctrl+X) yang dilanjutkan dengan "Paste" (Ctrl+V) ketika menata berkas di dalam manajer file komputer adalah untuk ....',
      options: [
        'memindahkan file ke lokasi folder baru',
        'menggandakan file menjadi dua salinan',
        'menghapus file dari disk secara permanen',
        'mengubah nama file tanpa memindahkannya',
      ],
      correctIndex: 0,
      explanation:
        'Cut + Paste memindahkan file atau teks dari lokasi asal ke lokasi tujuan sehingga file di folder asal berpindah ke folder baru.',
    },
    {
      id: 'inf-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: TIK & Pengelolaan File',
      prompt:
        'Saat menyalin paragraf dari internet ke aplikasi pengolah kata, Raka tidak sengaja menghapus tabel penting miliknya. Kombinasi tombol pintasan untuk membatalkan langkah terakhir (Undo) adalah ....',
      options: ['Ctrl + S', 'Ctrl + B', 'Ctrl + P', 'Ctrl + Z'],
      correctIndex: 3,
      explanation:
        'Ctrl + Z adalah pintasan standar untuk perintah Undo (membatalkan tindakan terakhir yang baru saja dilakukan).',
    },
    {
      id: 'inf-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: TIK & Pengelolaan File',
      prompt:
        'Bacalah kasus literasi digital berikut!\nSaat mencari materi sejarah Proklamasi untuk tugas sekolah, Dafa mengetik kata kunci di kotak pencarian Google melalui aplikasi Google Chrome. Ia menemukan beberapa blog pribadi tanpa sumber dan satu laman resmi museum sejarah pemerintah.\nDalam situasi tersebut, aplikasi Google Chrome berperan sebagai ....',
      options: [
        'perangkat keras jaringan',
        'peramban web (web browser)',
        'aplikasi pengolah angka',
        'sistem operasi komputer',
      ],
      correctIndex: 1,
      explanation:
        'Google Chrome adalah perangkat lunak peramban web (web browser) yang digunakan untuk mengakses dan menampilkan halaman situs di internet.',
    },
    {
      id: 'inf-15',
      number: 15,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: TIK & Pengelolaan File',
      prompt:
        'Pada kasus pencarian sumber sejarah di atas, tindakan paling tepat yang menunjukkan literasi informasi saat memilih referensi web adalah ....',
      options: [
        'memeriksa kredibilitas situs resmi lembaga museum',
        'memilih blog tanpa sumber agar cepat selesai',
        'menyalin semua komentar warganet ke laporan',
        'mengunduh berkas dari iklan tautan acak',
      ],
      correctIndex: 0,
      explanation:
        'Informasi daring harus diuji keakuratannya dengan memilih sumber resmi dan terpercaya seperti laman museum pemerintah atau Kemendikbud.',
    },
    {
      id: 'inf-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: TIK & Pengelolaan File',
      prompt:
        'Pada aplikasi pengolah angka (Microsoft Excel atau Calc), terdapat daftar nilai ulangan Informatika siswa yang tersimpan pada sel B2 sampai B6. Penulisan rumus fungsi yang paling tepat untuk menghitung nilai rata-rata dari kelima nilai tersebut adalah ....',
      options: [
        '=SUM(B2:B6) nilai',
        '=MAX(B2:B6) nilai',
        '=AVERAGE(B2:B6) nilai',
        '=MIN(B2:B6) nilai',
      ],
      correctIndex: 2,
      explanation:
        'Fungsi =AVERAGE(range) menghitung rata-rata angka pada suatu rentang sel; =SUM() untuk menjumlahkan, =MAX() nilai tertinggi, dan =MIN() nilai terendah.',
    },
    {
      id: 'inf-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Literasi & Dunia Digital',
      prompt:
        'Untuk menjaga keamanan akun belajar agar tidak mudah dibobol peretas sesuai materi Keseimbangan Hidup di Dunia Digital (Buku Informatika Edisi Revisi), langkah paling tepat saat membuat kata sandi dan mengamankan login adalah ....',
      options: [
        'memakai tanggal lahir dan menuliskannya di bio medsos',
        'menggabungkan huruf besar-kecil-angka-simbol dan mengaktifkan 2FA',
        'menggunakan angka berurutan "12345678" di semua akun',
        'mematikan seluruh verifikasi kode OTP agar cepat masuk',
      ],
      correctIndex: 1,
      explanation:
        'Kata sandi kuat harus memadukan minimal 8–12 karakter huruf besar, kecil, angka, serta simbol, lalu diperkuat dengan autentikasi dua langkah (2FA/kode OTP).',
    },
    {
      id: 'inf-18',
      number: 18,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Komponen utama sistem komputer yang berperan sebagai pengguna, operator, atau perancang program komputer sehingga perangkat keras dan lunak dapat bermanfaat disebut ....',
      options: ['hardware', 'software', 'malware', 'brainware'],
      correctIndex: 3,
      explanation:
        'Brainware adalah manusia yang mengoperasikan, mengelola, atau mengembangkan sistem komputer agar bekerja sesuai tujuan.',
    },
    {
      id: 'inf-19',
      number: 19,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Daftar kelompok perangkat berikut ini yang seluruhnya termasuk ke dalam perangkat keras masukan (input device) adalah ....',
      options: [
        'keyboard, mouse, dan scanner',
        'monitor, printer, dan speaker',
        'proyektor, flashdisk, dan plotter',
        'speaker, headphone, dan layar LCD',
      ],
      correctIndex: 0,
      explanation:
        'Keyboard (ketikan), mouse (penunjuk), dan scanner (pemindai dokumen fisik menjadi citra digital) seluruhnya merupakan perangkat input.',
    },
    {
      id: 'inf-20',
      number: 20,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Perangkat keras yang bertugas menjalankan seluruh perhitungan aritmetika, logika, serta mengendalikan kerja komponen lain di dalam komputer adalah ....',
      options: [
        'Printer Inkjet Warna',
        'Power Supply Unit',
        'CPU (Central Processing)',
        'Optical Mouse Kabel',
      ],
      correctIndex: 2,
      explanation:
        'CPU (Processor) berfungsi sebagai otak pemrosesan utama komputer melalui unit ALU (perhitungan) dan CU (pengendali).',
    },
    {
      id: 'inf-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Perbedaan mendasar antara memori utama RAM dan media penyimpan SSD terletak pada sifat penyimpanan datanya. Apabila aliran listrik komputer diputus mendadak, data di dalam RAM akan ....',
      options: [
        'tersimpan permanen selama beberapa tahun',
        'berpindah otomatis ke dalam papan ketik',
        'otomatis tercetak keluar melalui printer',
        'hilang karena sifatnya sementara (volatile)',
      ],
      correctIndex: 3,
      explanation:
        'RAM bersifat volatile (sementara), artinya isinya langsung terhapus saat arus listrik terputus, berbeda dengan SSD/harddisk yang non-volatile.',
    },
    {
      id: 'inf-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Berikut ini yang termasuk kelompok perangkat lunak sistem operasi (Operating System) untuk komputer maupun gawai pintar adalah ....',
      options: [
        'Chrome, Canva, dan Photoshop',
        'Windows, Linux, dan Android',
        'Excel, PowerPoint, dan Scratch',
        'Keyboard, RAM, dan Motherboard',
      ],
      correctIndex: 1,
      explanation:
        'Windows, Linux, macOS, Android, dan iOS adalah sistem operasi (Operating System) yang menjembatani perangkat keras dan aplikasi.',
    },
    {
      id: 'inf-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Dalam sistem penyandian data komputer, satu satuan byte (1 byte) tersusun atas gabungan bit bilangan biner sebanyak ....',
      options: ['4 bit', '10 bit', '8 bit', '16 bit'],
      correctIndex: 2,
      explanation:
        'Secara standar internasional, 1 byte terdiri atas 8 bit (binary digit) yang digunakan untuk merepresentasikan satu karakter teks dasar.',
    },
    {
      id: 'inf-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Perhatikan tabel konversi kartu bobot biner 5-bit berikut ini! Bilangan desimal yang tepat ditunjukkan oleh susunan bit biner 1 0 1 0 1 pada baris kedua adalah ....',
      questionTable: {
        title: 'Kartu Bobot Konversi Bilangan Biner ke Desimal',
        subtitle: 'Setiap posisi bit dikalikan bobot pangkat dua',
        illustrationVariant: 'copper',
        headers: ['Posisi Bit', '16 (2⁴)', '8 (2³)', '4 (2²)', '2 (2¹)', '1 (2⁰)', 'Nilai Desimal'],
        rows: [
          ['Contoh: 01011', '0', '1', '0', '1', '1', '8 + 2 + 1 = 11'],
          ['Soal: 10101', '1', '0', '1', '0', '1', '?'],
        ],
      },
      options: ['21', '20', '19', '25'],
      correctIndex: 0,
      explanation:
        'Bit bernilai 1 berada pada posisi bobot 16, 4, dan 1. Jumlahkan nilai bobot aktif: 16 + 0 + 4 + 0 + 1 = 21.',
    },
    {
      id: 'inf-25',
      number: 25,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Jika bilangan desimal 13 diubah ke dalam bentuk bilangan biner 4-bit (dengan bobot posisi 8, 4, 2, 1), maka hasil konversinya yang tepat adalah ....',
      options: ['1110', '1011', '1101', '1001'],
      correctIndex: 2,
      explanation:
        '13 = 8 + 4 + 0 + 1. Dengan mengaktifkan bit pada bobot 8, 4, dan 1 (dan 0 pada bobot 2), diperoleh 1101.',
    },
    {
      id: 'inf-26',
      number: 26,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Urutan siklus pemrosesan informasi yang benar pada sebuah sistem komputer dari awal data diterima hingga menghasilkan informasi bagi pengguna adalah ....',
      options: [
        'Process → Input → Storage → Output',
        'Storage → Output → Process → Input',
        'Output → Process → Input → Storage',
        'Input → Process → Output → Storage',
      ],
      correctIndex: 3,
      explanation:
        'Siklus kerja sistem komputer selalu dimulai dari pemasukan data (Input), pengolahan oleh CPU (Process), penyajian hasil (Output), dan penyimpanan (Storage).',
    },
    {
      id: 'inf-27',
      number: 27,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Jaringan',
      prompt:
        'Seluruh komputer di laboratorium Informatika SMP Sidoarjo dihubungkan menggunakan kabel UTP dan satu router lokal dalam gedung sekolah yang sama sehingga dapat berbagi file dengan cepat. Jenis jaringan komputer berdasarkan cakupan wilayah tersebut adalah ....',
      options: [
        'WAN (Wide Area Network)',
        'LAN (Local Area Network)',
        'PAN (Personal Area Blu)',
        'MAN (Metropolitan Area)',
      ],
      correctIndex: 1,
      explanation:
        'LAN (Local Area Network) adalah jaringan komputer berjangkauan lokal di dalam satu ruangan, rumah, atau satu gedung sekolah.',
    },
    {
      id: 'inf-28',
      number: 28,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Bacalah cerita berikut!\nKetika Tari sedang mengetik tugas makalah pada malam hari, ia mendadak mendengar bunyi kipas laptop berputar sangat kencang, lalu muncul peringatan bahwa ruang penyimpanan SSD tersisa 2 persen saja sehingga sistem melambat.\nTindakan awal paling bijak yang sebaiknya dilakukan Tari untuk mengatasi penuhnya ruang penyimpanan tersebut adalah ....',
      options: [
        'menghapus file video sampah yang tidak terpakai',
        'membeli tetikus nirkabel yang berwarna terang',
        'meningkatkan kecerahan layar hingga batas maksimal',
        'menghapus aplikasi sistem operasi inti di laptop',
      ],
      correctIndex: 0,
      explanation:
        'Ruang SSD yang hampir penuh memperlambat sistem; membersihkannya dari berkas sampah atau memindahkan video besar ke penyimpanan eksternal memberi ruang lega.',
    },
    {
      id: 'inf-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Bagian di dalam CPU yang secara khusus bertugas melakukan operasi hitung matematika (penjumlahan, pengurangan) serta perbandingan logika adalah ....',
      options: [
        'LAN (Local Area Network)',
        'ROM (Read Only Memory)',
        'ALU (Arithmetic Logic Unit)',
        'USB (Universal Serial Bus)',
      ],
      correctIndex: 2,
      explanation:
        'ALU (Arithmetic Logic Unit) adalah unit di dalam CPU yang mengeksekusi seluruh operasi perhitungan aritmetika dan perbandingan logika.',
    },
    {
      id: 'inf-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Dalam berkomunikasi menggunakan perangkat digital maupun surel bersama teman dan guru, etika digital yang wajib dijunjung tinggi oleh siswa adalah ....',
      options: [
        'membagikan kata sandi akun ke grup kelas',
        'menggunakan huruf kapital semua saat bertanya',
        'mengirim ulang pesan berantai tanpa diperiksa',
        'menulis pesan sopan tanpa menyebarkan hoaks',
      ],
      correctIndex: 3,
      explanation:
        'Etika digital (netiket) menuntut siswa berbahasa sopan, menghargai privasi akun, dan memastikan kebenaran informasi sebelum menyebarkannya.',
    },
  ],
  quickReviewPoints: [
    '4 Pilar Berpikir Komputasional: Dekomposisi (pecah masalah), Pengenalan Pola (kesamaan), Abstraksi (ambil inti), Algoritma (urutan langkah); Stack (LIFO) vs Queue (FIFO).',
    'Satuan Ukuran Data (Edisi Revisi): Bit -> Byte (8 bit) -> KB -> MB -> GB -> TB; bobot konversi biner = ... 16 | 8 | 4 | 2 | 1.',
    'Literasi Informasi & Dunia Digital (Edisi Revisi): Bedakan fakta vs opini, verifikasi sumber resmi (.go.id/.sch.id), pakai kata sandi kuat (huruf-angka-simbol) + 2FA.',
    'Ekstensi file: .docx (teks), .xlsx (spreadsheet: =SUM, =AVERAGE, =MAX, =MIN), .pptx (presentasi), .jpg/.png (gambar), .pdf (dokumen tetap); Surel BCC sembunyikan penerima.',
    'Sistem Komputer: Hardware (I-P-O-S: Input–Process–Output–Storage) + Software (OS & Aplikasi) + Brainware (Manusia); RAM bersifat volatile sedangkan SSD permanen.',
    'Jaringan Komputer (Bab 5 Edisi Revisi): LAN (1 gedung/lab sekolah), MAN (antarkota), WAN (antarnegara/global), protokol internet TCP/IP.',
  ],
  coreRules: [
    {
      title: 'Rumus Konversi Biner & Satuan Ukuran Data',
      rule: 'Kalikan tiap bit dengan bobot posisi 2ⁿ (1, 2, 4, 8, 16, 32...), lalu jumlahkan nilai yang bitnya 1. Kapasitas naik: Bit -> Byte -> KB -> MB -> GB -> TB.',
    },
    {
      title: 'Keamanan Akun & Surel Privat',
      rule: 'Password kuat wajib kombinasi huruf besar-kecil + angka + simbol serta aktifkan 2FA. Di surel, gunakan BCC untuk menjaga privasi daftar alamat penerima.',
    },
    {
      title: 'Siklus Sistem Komputer & Jaringan',
      rule: 'Input (Keyboard/Mouse/Scanner) → Process (CPU: ALU & CU) → Output (Monitor/Printer/Speaker) → Storage (RAM/SSD); jaringan lab sekolah = LAN.',
    },
  ],
  sasTips: [
    {
      title: 'Hitung Jadwal Tugas Paralel dengan Menggambar Alur',
      tip: 'Pada soal optimasi penjadwalan, cek syarat tugas mana saja yang bisa dikerjakan bersamaan agar tidak salah menjumlahkan seluruh durasi.',
    },
    {
      title: 'Hafal Pasangan Input dan Output serta Jaringan LAN vs WAN',
      tip: 'Scanner & Mikrofon = Input; Printer & Speaker = Output. Jaringan 1 gedung lab = LAN; jaringan luas antarbenua/internet = WAN.',
    },
    {
      title: 'Gunakan Tabel Bobot 16-8-4-2-1 untuk Soal Biner',
      tip: 'Tulis angka 16, 8, 4, 2, 1 di atas bit biner pada kertas buram agar tidak pernah keliru mengonversi biner ke desimal.',
    },
  ],
  officialSources: [
    {
      title: 'Informatika untuk SMP/MTs Kelas VII Edisi Revisi (Maresha Caroline Wijanto, dkk.)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen / Kemendikbudristek (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Paket Resmi Terbaru TA 2026/2027 di Sidoarjo (Berpikir Komputasional, Pengolahan Data, Literasi Informasi, Dunia Digital, & Perkakas TIK).',
    },
    {
      title: 'Rangkuman Informatika Kelas 7 Edisi Revisi: Berpikir Komputasional, TIK, & Sistem Komputer',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping 4 pilar berpikir komputasional, Stack/Queue, keamanan akun/anti-hoaks, hardware I-P-O-S, jaringan LAN/WAN, dan rumus Excel.',
    },
    {
      title: 'Materi Logika Informatika SMP: Konversi Bilangan Biner, Ukuran Data, & Algoritma',
      publisher: 'Zenius Education Blog (zenius.net)',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel latihan konversi desimal-biner (16-8-4-2-1), satuan kapasitas Bit–TB, serta literasi data dan fakta vs opini.',
    },
    {
      title: 'Portal Asesmen Literasi Digital & Komputasional Pusmendik',
      publisher: 'Pusat Asesmen Pendidikan (Pusmendik) Kemendikdasmen',
      url: 'https://pusmendik.kemdikdasmen.go.id/',
      description: 'Referensi soal berpikir komputasional setara Bebras, literasi informasi digital, dan logika spreadsheet SMP.',
    },
  ],
};
