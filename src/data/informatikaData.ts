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
      subtitle: 'Keterampilan Generik, Algoritma, Optimasi Penjadwalan, Struktur Data, dan Representasi Data',
      summary:
        'Informatika mempelajari ilmu tentang pengolahan informasi dengan komputer serta membiasakan cara berpikir komputasional (computational thinking) untuk memecahkan masalah sehari-hari secara logis dan efisien.',
      numberedPoints: [
        {
          heading: '1. Hakikat Informatika dan Keterampilan Generik',
          detail:
            'Informatika di era Industri 4.0 mencakup berpikir komputasional, sistem komputer, jaringan, analisis data, pemrograman, dan dampak sosial teknologi. Keterampilan generik penting dalam bekerja ialah kolaborasi tim (pembagian peran adil dan terstruktur) serta komunikasi hasil kerja secara jelas melalui infografis maupun presentasi.',
        },
        {
          heading: '2. Empat Pilar Berpikir Komputasional (Computational Thinking)',
          detail:
            'Empat fondasi berpikir komputasional: (1) Dekomposisi (memecah masalah besar menjadi submasalah kecil agar mudah diselesaikan), (2) Pengenalan Pola (menemukan kesamaan/keteraturan berulang pada data), (3) Abstraksi (menyaring inti informasi penting dan membuang detail yang tidak relevan), dan (4) Algoritma (menyusun urutan langkah logis terurut dan terbatas menuju solusi).',
        },
        {
          heading: '3. Optimasi Penjadwalan, Himpunan, & Struktur Data (Stack vs Queue)',
          detail:
            'Optimasi penjadwalan memilih urutan aktivitas atau kerja paralel agar total waktu tunggu paling singkat. Logika himpunan dan operator Boolean memadukan syarat: AND (bernilai benar hanya jika semua syarat benar), OR (benar jika salah satu syarat benar), dan NOT (kebalikan). Struktur data mencakup daftar (list), Tumpukan (Stack -> LIFO: Last In First Out, masuk terakhir keluar pertama), dan Antrean (Queue -> FIFO: First In First Out, masuk pertama keluar pertama).',
        },
        {
          heading: '4. Pengolahan Data, Satuan Ukuran Data, & Sistem Bilangan',
          detail:
            'Sesuai Bab Pengolahan Data Edisi Revisi, komputer merepresentasikan teks, gambar, dan angka memakai sistem bilangan biner (basis 2: 0 dan 1), desimal (basis 10), oktal (basis 8), dan heksadesimal (basis 16). Urutan satuan kapasitas penyimpanan data dari terkecil ke terbesar: Bit (0/1) -> Byte (8 bit) -> Kilobyte (KB) -> Megabyte (MB) -> Gigabyte (GB) -> Terabyte (TB), di mana tiap naik tingkat kelipatan 1.024 (atau ~1.000).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Berpikir Komputasional, Struktur Data, & Satuan Data (Bab 1 Edisi Revisi)',
          caption: 'Empat fondasi berpikir komputasional, perbedaan Stack vs Queue, optimasi, dan satuan ukuran data.',
          illustrationType: 'komputasional',
          headers: ['Pilar / Struktur Data', 'Pengertian Baku (Buku Edisi Revisi)', 'Ciri-Ciri Karakteristik / Kaidah', 'Contoh Masalah Nyata & Trik SAS'],
          rows: [
            ['Dekomposisi (Decomposition)', 'Memecah masalah besar/rumit menjadi beberapa submasalah kecil', 'Tugas diuraikan agar mandiri dan fokus diselesaikan satu per satu', 'Membagi tugas pameran kelas menjadi desain, cetak, dan dekorasi stan'],
            ['Pengenalan Pola (Pattern)', 'Menemukan kesamaan, keteraturan, atau tren berulang pada data', 'Mengenali persamaan sifat untuk memprediksi solusi berikutnya', 'Menemukan selisih penambahan 4 butir pada pola manik-manik gelang'],
            ['Abstraksi (Abstraction)', 'Menyaring informasi inti yang penting dan membuang detail tak relevan', 'Hanya fokus pada unsur penentu; mengabaikan detail pengganggu', 'Membuat denah evakuasi sekolah tanpa menggambar pot bunga dan cat dinding'],
            ['Algoritma, Stack, & Queue', 'Urutan langkah logis; Stack (LIFO) vs Queue (FIFO)', 'Stack = tumpukan piring (terakhir masuk pertama keluar); Queue = antrean kasir', 'Penjadwalan paralel memadukan tugas independen agar durasi minimum'],
            ['Satuan Ukuran Data', 'Ukuran kapasitas penyimpanan informasi digital komputer', 'Urutan naik: Bit -> Byte (8 bit) -> KB -> MB -> GB -> TB', 'Berkas foto 3 MB lebih besar daripada dokumen teks 500 KB'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Optimasi Penggunaan Mesin / Ruang Waktu',
          exampleText:
            'Tiga siswa ingin mengeprint, menjilid, dan memberi sampul tugas secara berurutan, dengan durasi tiap tahap berbeda.',
          sasApplication:
            'Siswa dapat mengatur pekerjaan agar mesin tidak menganggur (paralelisasi tugas) sehingga total waktu penyelesaian paling singkat.',
        },
        {
          caseTitle: 'Pola Antrean vs Tumpukan',
          exampleText:
            'Tumpukan piring di meja makan diambil mulai dari piring paling atas (yang terakhir diletakkan), sedangkan antrean loket melayani yang datang paling awal.',
          sasApplication:
            'Tumpukan piring menerapkan prinsip LIFO (Stack), sedangkan antrean loket menerapkan FIFO (Queue).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: Bedakan Abstraksi, Dekomposisi, Pola, & Algoritma',
      goldenRuleText:
        'Memecah masalah = Dekomposisi; Mencari hal berulang = Pengenalan Pola; Mengambil inti penting saja = Abstraksi; Urutan langkah beraturan = Algoritma.',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Teknologi Informasi & Komunikasi (TIK) & Literasi Informasi',
      subtitle: 'Antarmuka GUI, Folder/Ekstensi, Surel BCC, Rumus Spreadsheet, Fakta vs Opini, & Keamanan Akun Digital',
      summary:
        'Sesuai Informatika Edisi Revisi TA 2026/2027, penguasaan TIK mencakup pengelolaan berkas digital via GUI, surel dan spreadsheet dasar, literasi informasi (membedakan data, informasi, fakta, dan opini anti-hoaks), serta keseimbangan dunia digital dengan sandi kuat dan 2FA.',
      numberedPoints: [
        {
          heading: '1. Antarmuka Grafis (GUI), Pengelolaan Folder, dan Ekstensi File',
          detail:
            'GUI (Graphical User Interface) memakai ikon, jendela, tombol, dan menu (berbeda dengan CLI berbasis teks). Folder mengelompokkan file secara hierarkis. Ekstensi baku: .docx/.odt (dokumen teks), .xlsx/.ods (spreadsheet), .pptx (presentasi), .pdf (dokumen tetap), .jpg/.png (gambar). Pintasan utama: Ctrl+C (Copy), Ctrl+X (Cut), Ctrl+V (Paste), Ctrl+Z (Undo), Ctrl+S (Save).',
        },
        {
          heading: '2. Peramban, Surel (To, CC, BCC), & Rumus Dasar Spreadsheet',
          detail:
            'Pada surel: To (tujuan utama), CC (tembusan terbaca semua), BCC (Blind Carbon Copy — tembusan rahasia agar alamat penerima tidak bocor). Pada Excel/Calc, perpotongan kolom-baris disebut Sel (B2) dan kumpulan sel disebut Range (B2:B6). Rumus diawali "=": =SUM(range), =AVERAGE(range), =MAX(range), =MIN(range), =COUNT(range).',
        },
        {
          heading: '3. Literasi Informasi: Data vs Informasi, Fakta vs Opini, & Anti-Hoaks',
          detail:
            'Data adalah fakta mentah yang belum diolah (misal angka 85, 90), sedangkan Informasi adalah data yang telah diolah sehingga bermakna bagi pengambil keputusan. Pelajar wajib membedakan Fakta (dapat diverifikasi kebenarannya dengan bukti objektif) dan Opini (pendapat subjektif), serta memverifikasi sumber kredibel (.go.id / .ac.id) sebelum membagikan pesan.',
        },
        {
          heading: '4. Keseimbangan Dunia Digital, Privasi, Kata Sandi Kuat, & 2FA',
          detail:
            'Jaga keseimbangan waktu layar (screen time) dan etika bermedia (netiket). Lindungi privasi data pribadi dengan kata sandi kuat (minimal 8–12 karakter kombinasi huruf kapital, kecil, angka, dan simbol), aktifkan Autentikasi Dua Faktor (2FA / kode OTP), serta jaga keamanan peramban dari tautan phishing.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel TIK, Spreadsheet, & Literasi Digital (Bab 2 Edisi Revisi)',
          caption: 'Antarmuka GUI, Folder/Surel, Rumus Spreadsheet, Fakta vs Opini, dan Keamanan Akun 2FA.',
          illustrationType: 'komputasional',
          headers: ['Konsep / Fitur TIK', 'Pengertian Baku (Buku Edisi Revisi)', 'Ciri-Ciri / Rumus / Aturan', 'Contoh Penerapan & Pembahasan SAS'],
          rows: [
            ['GUI & Folder Hierarkis', 'GUI = interaksi ikon/menu; Folder = wadah bertingkat penyimpan file', 'Ekstensi: .docx, .xlsx, .pptx, .pdf, .png; Ctrl+C/X/V/Z/S', 'Folder "Kelas_7" berisi subfolder mapel agar tugas tertib'],
            ['Surel (To, CC, BCC)', 'Pengiriman surat elektronik resmi & perlindungan privasi kontak', 'To (utama), CC (tembusan terbuka), BCC (tembusan rahasia)', 'Guru memakai BCC ke 30 wali murid agar email tidak bocor'],
            ['Rumus Spreadsheet', 'Kalkulasi otomatis data tabel di Excel/Calc (wajib awalan =)', '=SUM, =AVERAGE, =MAX, =MIN, =COUNT pada Sel/Range', '=AVERAGE(B2:B6) menghitung nilai rata-rata siswa di B2–B6'],
            ['Literasi Info & Keamanan', 'Kemampuan memilah fakta-opini & melindungi akun digital', 'Data (mentah) vs Informasi (bermakna); Sandi kuat + 2FA/OTP', 'Kombinasi huruf-angka-simbol + OTP menjaga akun dari peretasan'],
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
          caseTitle: 'Membedakan Data vs Informasi dan Fakta vs Opini',
          exampleText:
            'Nilai "80, 90, 85" adalah data mentah; kalimat "Rata-rata nilai kelas VII-A adalah 85" adalah informasi faktual yang bisa dibuktikan.',
          sasApplication:
            'Cek tanggal terbit, penulis, dan domain resmi (.go.id/.ac.id) sebelum mempercayai atau meneruskan pesan berantai.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Rumus Excel, BCC, & Keamanan 2FA',
      goldenRuleText:
        'Shortcut: Ctrl+C/X/V/Z/S. Surel rahasia = BCC. Rumus Excel wajib diawali "=". Data = mentah; Informasi = bermakna. Amankan akun dengan sandi kuat + 2FA (OTP).',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Sistem Komputer, Jaringan Internet, & Biner',
      subtitle: 'Perangkat Keras (I-P-O-S), Perangkat Lunak, Jaringan LAN/WAN/TCP-IP, & Konversi Biner',
      summary:
        'Sistem komputer bekerja lewat paduan hardware, software, dan brainware dengan data berformat biner (0 dan 1), serta terhubung melalui jaringan komputer (LAN, MAN, WAN, dan internet).',
      numberedPoints: [
        {
          heading: '1. Tiga Komponen Utama Sistem Komputer & Siklus I-P-O-S',
          detail:
            'Komputer bekerja lewat sinergi: (1) Hardware (perangkat keras fisik), (2) Software (perangkat lunak/instruksi digital), dan (3) Brainware (manusia sebagai pengguna, operator, maupun programmer). Alur kerjanya mengikuti siklus I-P-O-S: Input -> Process -> Output -> Storage.',
        },
        {
          heading: '2. Klasifikasi Perangkat Keras (Input–Process–Output–Storage)',
          detail:
            'Hardware terdiri atas: Input Device (keyboard, mouse, scanner pemindai gambar, mikrofon, webcam); Processing Device berupa CPU/Processor berisi ALU (Arithmetic Logic Unit untuk hitung matematika & logika) dan CU (Control Unit pengendali instruksi); Output Device (monitor, printer pencetak kertas, speaker, proyektor); serta Storage Device berupa RAM (memori kerja sementara bersifat volatile/hilang saat listrik mati), ROM (memori baca permanen), dan SSD/HDD/Flashdisk (non-volatile permanen).',
        },
        {
          heading: '3. Software, Scratch, & Dasar Jaringan Komputer (LAN, WAN, TCP/IP)',
          detail:
            'Software terbagi atas Sistem Operasi/OS (Windows, Linux, macOS, Android, iOS) dan Aplikasi (Word, Excel, Scratch dengan blok Motion-Events-Control). Sesuai Bab 5 Edisi Revisi, jaringan komputer menghubungkan perangkat untuk berbagi data: LAN (Local Area Network dalam satu ruang/gedung sekolah), MAN (antarkota), WAN (antarnegara/benua), hingga Internet yang bekerja dengan protokol standar TCP/IP, World Wide Web (WWW), serta koneksi Wi-Fi dan tethering.',
        },
        {
          heading: '4. Pengkodean Data Komputer dengan Bilangan Biner (Bit & Byte)',
          detail:
            'Di tingkat sirkuit elektronik, komputer mengenal dua kondisi sinyal: mati (0) dan menyala (1). Sistem bilangan basis 2 ini disebut biner. Tiap digit 0 atau 1 adalah 1 bit (binary digit), sedangkan 8 bit = 1 byte. Untuk mengubah biner ke desimal, kalikan tiap bit dengan bobot posisi dari kanan ke kiri (1, 2, 4, 8, 16, 32, ...) lalu jumlahkan yang ber-bit 1.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Sistem Komputer, Jaringan Dasar, & Bilangan Biner (Bab 3 Edisi Revisi)',
          caption: 'Klasifikasi hardware I-P-O-S, RAM vs SSD, jaringan LAN/WAN/TCP-IP, dan konversi biner.',
          illustrationType: 'hardware',
          headers: ['Komponen Komputer & Jaringan', 'Pengertian Baku (Buku Edisi Revisi)', 'Ciri-Ciri Sifat Fisik / Logika', 'Contoh Perangkat & Konversi SAS'],
          rows: [
            ['Siklus I-P-O-S & Hardware', 'Input -> Process (CPU: ALU & CU) -> Output -> Storage', 'Input: Keyboard, Scanner; Output: Monitor, Printer, Speaker', 'Scanner masukkan gambar -> CPU proses -> Monitor tampilkan'],
            ['RAM vs Penyimpan (SSD)', 'RAM = memori kerja sementara (volatile); SSD/HDD = penyimpanan permanen', 'Data RAM hilang saat listrik padam mendadak; file di SSD tetap tersimpan aman', 'Dokumen belum di-Save hilang jika listrik mati karena masih di RAM'],
            ['Jaringan (LAN, WAN, TCP/IP)', 'Koneksi antarperangkat komputer dan aturan komunikasi data internet', 'LAN (1 gedung/lab sekolah), WAN (cakupan global), TCP/IP (protokol alamat)', 'Komputer di lab SMP Sidoarjo terhubung satu router membentuk jaringan LAN'],
            ['Bilangan Biner (Basis 2)', 'Representasi data digital komputer yang hanya terdiri dari angka 0 dan 1', 'Tiap digit = 1 bit; 8 bit = 1 byte; bobot posisi (... 16, 8, 4, 2, 1)', 'Biner 10110₂ = (1×16) + (0×8) + (1×4) + (1×2) + (0×1) = 22₁₀'],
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
          caseTitle: 'Membedakan RAM dan SSD saat Listrik Padam',
          exampleText:
            'Komputer mendadak mati lampu saat dokumen belum disimpan (Save).',
          sasApplication:
            'Data yang masih berada di RAM (memori sementara/volatile) hilang, sedangkan file yang sudah disimpan ke SSD tetap aman.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Siklus I-P-O-S & Bobot Biner',
      goldenRuleText:
        'Alur kerja komputer selalu Input → Process → Output (+ Storage). Untuk mengonversi biner ke desimal, tuliskan bobot pangkat 2 dari kanan ke kiri: ... 16 | 8 | 4 | 2 | 1, lalu jumlahkan angka bobot pada posisi bit bernilai 1.',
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
