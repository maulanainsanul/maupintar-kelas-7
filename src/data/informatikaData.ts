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
    'Modul lengkap Informatika Kelas 7 Semester Ganjil: Bab 1 Informatika & Keterampilan Generik, Bab 2 Berpikir Komputasional, Bab 3 Teknologi Informasi dan Komunikasi (TIK), & Bab 4 Sistem Komputer.',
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
            'Informatika di era Revolusi Industri 4.0 bukan sekadar mengoperasikan aplikasi perkantoran, melainkan mencakup berpikir komputasional, sistem komputer, jaringan, analisis data, dan dampak sosial teknologi. Keterampilan generik penting dalam bekerja ialah kolaborasi dalam tim (bekerja bersama dengan pembagian peran jelas) dan komunikasi hasil kerja melalui infografis maupun presentasi.',
        },
        {
          heading: '2. Empat Pilar Berpikir Komputasional',
          detail:
            'Berpikir komputasional terdiri atas empat fondasi utama: (1) Dekomposisi (memecah masalah besar menjadi bagian-bagian kecil agar mudah diselesaikan), (2) Pengenalan Pola (menemukan kesamaan atau keteraturan berulang pada data/langkah), (3) Abstraksi (menyaring informasi penting dan mengabaikan detail yang tidak relevan), dan (4) Algoritma (menyusun urutan langkah logis terurut untuk menyelesaikan masalah).',
        },
        {
          heading: '3. Optimasi Penjadwalan dan Struktur Data (Daftar/Tumpukan)',
          detail:
            'Optimasi penjadwalan bertujuan memilih urutan aktivitas agar waktu tunggu atau biaya menjadi paling minimum tanpa melanggar syarat urutan. Struktur data seperti daftar terurut (list), tumpukan (stack/LIFO — Last In First Out), dan antrean (queue/FIFO — First In First Out) membantu mengatur data secara terstruktur.',
        },
        {
          heading: '4. Representasi Data Sederhana',
          detail:
            'Data dapat direpresentasikan memakai simbol atau bilangan agar mudah dibaca mesin maupun manusia, seperti kode sandi posisi kotak, tabel benar/salah, dan sistem bilangan biner (basis 2 yang hanya mengenal angka 0 dan 1).',
        },
      ],
      visualTables: [
        {
          title: 'Empat Fondasi Berpikir Komputasional (Computational Thinking)',
          caption: 'Ringkasan konsep inti Bab 2 Buku Paket Informatika Kelas VII Kemendikbudristek.',
          illustrationType: 'komputasional',
          headers: ['Fondasi', 'Pengertian Singkat', 'Contoh Penerapan Siswa'],
          rows: [
            ['Dekomposisi', 'Memecah masalah besar jadi bagian kecil', 'Membagi tugas pameran kelas menjadi desain, cetak, dan stan'],
            ['Pengenalan Pola', 'Mencari kesamaan/keteraturan berulang', 'Menemukan pola selisih +4 pada deret warna gelang manik-manik'],
            ['Abstraksi', 'Fokus pada inti penting & buang detail tak perlu', 'Membuat denah rute terpendek ke sekolah tanpa menggambar pohon'],
            ['Algoritma', 'Urutan langkah terstruktur dan logis', 'Menulis langkah urut memasak nasi atau menentukan rute antrean'],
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
      title: 'Teknologi Informasi dan Komunikasi (TIK)',
      subtitle: 'Antarmuka Pengguna (GUI), Pengelolaan Folder & File, Peramban, dan Perkakas Pengolah Kata',
      summary:
        'Penguasaan TIK membantu siswa mengelola berkas digital secara tertib menggunakan antarmuka grafis (GUI), menelusuri informasi di internet secara aman dengan peramban, serta membuat dokumen dan surel profesional.',
      numberedPoints: [
        {
          heading: '1. Antarmuka Pengguna Grafis (GUI)',
          detail:
            'GUI (Graphical User Interface) adalah antarmuka yang memungkinkan pengguna berinteraksi dengan komputer memakai elemen visual seperti ikon, jendela (window), tombol, dan menu, dibandingkan antarmuka berbasis teks (CLI).',
        },
        {
          heading: '2. Pengelolaan Folder dan Ekstensi File',
          detail:
            'File adalah berkas digital penyimpan data, sedangkan folder adalah wadah pengelompokan file secara hierarkis agar rapi dan cepat ditemukan. Setiap tipe file memiliki ekstensi di belakang namanya: .docx/.odt (dokumen pengolah kata), .xlsx (lembar kerja), .pptx (presentasi), .jpg/.png (gambar), .mp3 (audio), dan .pdf (dokumen portabel).',
        },
        {
          heading: '3. Peramban (Browser), Mesin Pencari, dan Surel',
          detail:
            'Peramban (seperti Chrome, Firefox, Edge) ialah aplikasi untuk membuka halaman web, sedangkan mesin pencari (search engine) berfungsi menemukan alamat situs berdasarkan kata kunci. Surat elektronik (surel/email) memiliki bagian penting: To (penerima utama), CC (tembusan terbuka), BCC (tembusan tersembunyi), Subject (judul pesan), dan Attachment (lampiran file).',
        },
        {
          heading: '4. Aplikasi Perkantoran (Pengolah Kata)',
          detail:
            'Pengolah kata digunakan menyusun laporan atau surat dengan fitur Page Layout (ukuran kertas & margin), Font Formatting (jenis, ukuran, tebal/miring), Insert Table, dan Cut/Copy/Paste (Ctrl+X, Ctrl+C, Ctrl+V).',
        },
      ],
      examples: [
        {
          caseTitle: 'Struktur Folder Proyek Sekolah',
          exampleText:
            'Di dalam folder "Kelas_7", dibuat subfolder per mapel ("IPA", "IPS", "Informatika") dengan nama file berformat "Tugas1_NamaSiswa.pdf".',
          sasApplication:
            'Penamaan dan pengelompokan folder hierarkis mencegah file tertukar atau hilang saat dikumpulkan.',
        },
        {
          caseTitle: 'Membedakan CC dan BCC pada Surel',
          exampleText:
            'Guru mengirim pengumuman ke 30 wali murid sekaligus tanpa memperlihatkan alamat surel pribadi wali murid satu sama lain.',
          sasApplication:
            'Guru memasukkan seluruh alamat penerima di kolom BCC (Blind Carbon Copy) untuk menjaga privasi.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Shortcut Dasar & Fungsi Surel',
      goldenRuleText:
        'Ingat pintasan papan ketik utama: Ctrl+C (Salin/Copy), Ctrl+X (Potong/Cut), Ctrl+V (Tempel/Paste), Ctrl+Z (Batalkan/Undo), Ctrl+S (Simpan/Save). Pada surel, BCC menyembunyikan daftar alamat penerima lainnya.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Sistem Komputer & Bilangan Biner',
      subtitle: 'Perangkat Keras (Input–Process–Output–Storage), Perangkat Lunak, & Konversi Biner',
      summary:
        'Sebuah sistem komputer bekerja berkat keterpaduan perangkat keras (hardware), perangkat lunak (software), dan pengguna (brainware), dengan seluruh data diproses di tingkat paling dasar dalam bentuk bilangan biner (0 dan 1).',
      numberedPoints: [
        {
          heading: '1. Tiga Komponen Utama Sistem Komputer',
          detail:
            'Komputer bekerja melalui sinergi: (1) Hardware (perangkat keras fisik seperti CPU, monitor, papan ketik), (2) Software (program/instruksi tak berwujud fisik seperti sistem operasi dan aplikasi), dan (3) Brainware (manusia sebagai pengguna, operator, atau pemrogram).',
        },
        {
          heading: '2. Klasifikasi Perangkat Keras (Hardware)',
          detail:
            'Berdasarkan fungsinya, hardware terbagi menjadi empat kelompok: Perangkat Masukan/Input (keyboard, mouse, scanner, mikrofon), Perangkat Pemroses/Process (CPU/Processor sebagai otak penghitung, ALU & CU), Perangkat Keluaran/Output (monitor, printer, speaker, proyektor), dan Perangkat Penyimpanan/Storage (RAM sebagai memori sementara yang bersifat volatile, serta SSD/Harddisk/Flashdisk sebagai penyimpanan permanen/non-volatile).',
        },
        {
          heading: '3. Klasifikasi Perangkat Lunak (Software)',
          detail:
            'Software terbagi atas: Sistem Operasi (OS seperti Windows, Linux, Android, iOS) yang mengelola sumber daya perangkat keras; Perangkat Lunak Aplikasi (pengolah kata, peramban, pengolah gambar); dan Bahasa Pemrograman/Utilitas.',
        },
        {
          heading: '4. Pengkodean Data dengan Bilangan Biner',
          detail:
            'Di dalam sirkuit elektronik, komputer hanya mengenal dua keadaan listrik: mati (0) dan menyala (1). Sistem bilangan berbasis 2 ini disebut bilangan biner. Tiap digit 0 atau 1 disebut bit (binary digit), sedangkan 8 bit membentuk 1 byte.',
        },
      ],
      visualTables: [
        {
          title: 'Klasifikasi Perangkat Keras (Hardware) & Sistem Bilangan Biner',
          caption: 'Kelompok perangkat keras dan nilai bobot bit biner (16, 8, 4, 2, 1) pada Informatika Kelas VII.',
          illustrationType: 'hardware',
          headers: ['Kelompok Hardware', 'Fungsi Utama', 'Contoh Perangkat'],
          rows: [
            ['Input Device (Masukan)', 'Memasukkan data/perintah ke komputer', 'Keyboard, Mouse, Scanner, Mikrofon, Webcam'],
            ['Processing Device (Pemroses)', 'Mengolah instruksi logika & aritmetika', 'CPU (Processor), GPU, Motherboard'],
            ['Output Device (Keluaran)', 'Menampilkan hasil pengolahan data', 'Monitor, Printer, Speaker, Proyektor'],
            ['Storage Device (Penyimpan)', 'Menyimpan data sementara atau permanen', 'RAM (sementara), SSD / HDD / Flashdisk (permanen)'],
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
      options: ['kolom From', 'kolom Subject', 'kolom CC', 'kolom BCC'],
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
        'Pengaturan batas jarak tepi kertas atas, bawah, kiri, dan kanan sebelum mencetak laporan pada aplikasi pengolah kata diatur melalui menu ....',
      options: ['Font Color', 'Bullets', 'Margins', 'Zoom'],
      correctIndex: 2,
      explanation:
        'Menu Margins pada bagian Layout/Page Setup berfungsi mengatur jarak ruang kosong di keempat sisi tepi halaman dokumen.',
    },
    {
      id: 'inf-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: TIK & Pengelolaan File',
      prompt:
        'Wadah khusus di dalam sistem berkas komputer yang berfungsi mengelompokkan berbagai file sejenis agar tertata rapi secara bertingkat disebut ....',
      options: ['ekstensi file', 'folder (direktori)', 'clipboard memori', 'taskbar bawah'],
      correctIndex: 1,
      explanation:
        'Folder (atau direktori) berfungsi sebagai wadah pengelompokan file dan subfolder secara hierarkis untuk memudahkan pengelolaan data.',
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
      chapterTitle: 'Bab 3: Sistem Komputer & Biner',
      prompt:
        'Peralatan keluaran (output device) yang mengubah berkas dokumen digital komputer menjadi cetakan fisik di atas kertas adalah ....',
      options: ['scanner', 'printer', 'webcam', 'joystick'],
      correctIndex: 1,
      explanation:
        'Printer adalah perangkat output penghasil salinan cetak (hardcopy) pada kertas, kebalikan dari scanner yang merupakan perangkat input.',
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
    '4 Pilar Berpikir Komputasional: Dekomposisi (pecah masalah), Pengenalan Pola (kesamaan), Abstraksi (ambil inti), Algoritma (urutan langkah).',
    'Struktur data: Stack / Tumpukan menggunakan LIFO (Last In First Out), sedangkan Queue / Antrean menggunakan FIFO (First In First Out).',
    'Ekstensi file: .docx (teks/dokumen), .xlsx (angka/tabel), .pptx (presentasi), .jpg/.png (gambar), .pdf (dokumen tetap).',
    'Bagian Surel: To (tujuan utama), CC (tembusan terbaca), BCC (tembusan rahasia), Subject (judul), Attachment (lampiran).',
    'Komponen Sistem Komputer: Hardware (Input–Process–Output–Storage) + Software (OS & Aplikasi) + Brainware (Manusia).',
    'RAM bersifat sementara (volatile), SSD/Harddisk bersifat permanen (non-volatile); 1 byte = 8 bit; bobot biner = ... 16 | 8 | 4 | 2 | 1.',
  ],
  coreRules: [
    {
      title: 'Rumus Konversi Biner ke Desimal',
      rule: 'Kalikan tiap bit dengan bobot posisi 2ⁿ dari kanan ke kiri (1, 2, 4, 8, 16, 32...), lalu jumlahkan nilai yang bitnya 1.',
    },
    {
      title: 'Perbedaan Stack (LIFO) vs Queue (FIFO)',
      rule: 'Tumpukan (Stack): masuk terakhir keluar pertama (LIFO). Antrean (Queue): masuk pertama keluar pertama (FIFO).',
    },
    {
      title: 'Siklus Sistem Komputer',
      rule: 'Input (Keyboard/Mouse/Scanner) → Process (CPU: ALU & CU) → Output (Monitor/Printer/Speaker) → Storage (RAM/SSD).',
    },
  ],
  sasTips: [
    {
      title: 'Hitung Jadwal Tugas Paralel dengan Menggambar Alur',
      tip: 'Pada soal optimasi penjadwalan, cek syarat tugas mana saja yang bisa dikerjakan bersamaan agar tidak salah menjumlahkan seluruh durasi.',
    },
    {
      title: 'Hafal Pasangan Input dan Output yang Sering Tertukar',
      tip: 'Scanner & Mikrofon = Input (masuk ke komputer). Printer & Speaker = Output (keluar dari komputer).',
    },
    {
      title: 'Gunakan Tabel Bobot 16-8-4-2-1 untuk Soal Biner',
      tip: 'Tulis angka 16, 8, 4, 2, 1 di atas bit biner pada kertas buram agar tidak pernah keliru mengonversi biner ke desimal.',
    },
  ],
  officialSources: [
    {
      title: 'Informatika untuk SMP Kelas VII (Edisi Kurikulum Merdeka)',
      publisher: 'Maresha Caroline Wijanto, Irya Wisnubhadra, Vania Natali, dkk. — Kemendikbudristek (SIBI)',
      url: 'https://buku.kemdikbud.go.id/katalog/informatika-untuk-smp-kelas-vii',
      description: 'Buku Paket Resmi Informatika Kelas 7 Semester 1 (Berpikir Komputasional, TIK, & Sistem Komputer).',
    },
    {
      title: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikbudristek)',
      publisher: 'Pusat Perbukuan Kemendikbudristek',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Portal resmi unduhan buku siswa dan panduan guru Informatika SMP.',
    },
    {
      title: 'Gerakan Literasi Digital Nasional Siberkreasi',
      publisher: 'Kementerian Komunikasi dan Informatika RI',
      url: 'https://literasidigital.id/',
      description: 'Referensi resmi kecakapan digital, keamanan siber, dan etika berinternet bagi pelajar.',
    },
  ],
};
