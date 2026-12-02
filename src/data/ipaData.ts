import type { SubjectData } from '../types/exam';

export const ipaSubject: SubjectData = {
  id: 'ipa-7',
  code: 'IPA-7',
  name: 'Ilmu Pengetahuan Alam (IPA)',
  shortName: 'IPA',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Indonesia',
  accentColor: '#157b88',
  pixelBlockTheme: 'diamond',
  description:
    'Modul lengkap IPA Kelas 7 TA 2026/2027 Kab. Sidoarjo sesuai Buku Siswa Edisi Revisi Kemendikdasmen (Victoriani Inabuy, Cece Sutia, dkk.): Hakikat Ilmu Sains & Pengukuran, Zat & Perubahannya, Suhu Kalor Pemuaian, serta Gerak dan Gaya.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Hakikat Ilmu Sains dan Metode Ilmiah',
      subtitle: 'Cabang Sains, Laboratorium IPA, Variabel & Grafik Percobaan, dan Konversi Satuan SI',
      summary:
        'Ilmu Sains mempelajari alam semesta secara sistematis melalui metode ilmiah, keselamatan laboratorium, identifikasi variabel & penyajian grafik percobaan, serta pengukuran dengan satuan baku SI.',
      numberedPoints: [
        {
          heading: '1. Cabang-Cabang Ilmu Sains dan Tokoh Ilmuwan',
          detail:
            'Enam Cabang Utama Sains:\n1. Biologi: makhluk hidup (botani tumbuhan, zoologi hewan, mikrobiologi jasad renik).\n2. Fisika: gejala alam tak hidup, energi, gerak, gaya, suhu.\n3. Kimia: komposisi materi, sifat zat, dan reaksinya.\n4. Geologi: struktur bumi, batuan, dan gunung api.\n5. Astronomi: benda langit dan tata surya.\n6. Ekologi: interaksi makhluk hidup dan lingkungannya (tokoh dunia: Isaac Newton, Marie Curie; tokoh Indonesia: B.J. Habibie).',
        },
        {
          heading: '2. Alat Ukur Presisi Laboratorium & Simbol Keselamatan Kerja',
          detail:
            'Alat Ukur Panjang & Massa/Volume:\n1. Mistar: ketelitian 1 mm.\n2. Jangka Sorong: ketelitian 0,1 mm (0,01 cm); Hasil = Skala Utama + (Skala Nonius sejajar × 0,01 cm).\n3. Mikrometer Sekrup: ketelitian 0,01 mm; Hasil = Skala Utama + (Skala Putar × 0,01 mm).\n4. Gelas ukur (volume V = V akhir - V awal), Neraca Ohaus (massa), dan Stopwatch (waktu).\n\nSimbol Bahaya Bahan Kimia:\n1. Api (Flammable): mudah terbakar.\n2. Tengkorak (Toxic): beracun.\n3. Cairan Menetes ke Tangan (Corrosive): merusak jaringan/logam.\n4. Ledakan (Explosive) & Tanda Seru (Irritant).',
        },
        {
          heading: '3. Metode Ilmiah, Variabel Percobaan, & Pelaporan Grafik',
          detail:
            'Urutan Metode Ilmiah:\n1. Observasi -> Rumusan Masalah -> Hipotesis -> Eksperimen -> Analisis Data & Grafik -> Kesimpulan.\n\nTiga Variabel Percobaan:\n1. Variabel Bebas: sengaja diubah peneliti (sumbu X grafik).\n2. Variabel Terikat: diukur sebagai akibat perubahan (sumbu Y grafik).\n3. Variabel Kontrol: dibuat sama rata agar pengujian adil.',
        },
        {
          heading: '4. Tujuh Besaran Pokok SI, Besaran Turunan, & Konversi Satuan',
          detail:
            'Tujuh Besaran Pokok SI:\n1. Panjang -> meter (m).\n2. Massa -> kilogram (kg).\n3. Waktu -> sekon (s).\n4. Suhu -> kelvin (K).\n5. Kuat Arus Listrik -> ampere (A).\n6. Intensitas Cahaya -> kandela (cd).\n7. Jumlah Zat -> mol.\n\nBesaran Turunan & Konversi Penting:\n1. Luas (m²), Volume (m³; 1 L = 1 dm³ = 1.000 mL = 1.000 cm³), Kelajuan (m/s), Gaya (N), Massa Jenis (kg/m³).\n2. Tangga konversi: 1 km = 1.000 m; 1 kg = 1.000 g; 36 km/jam = 10 m/s.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Besaran Pokok SI, Alat Ukur Presisi, & Metode Ilmiah (Bab 1)',
          caption: '7 Besaran Pokok SI, ketelitian alat ukur, tiga variabel percobaan, dan konversi satuan.',
          illustrationType: 'sains',
          headers: ['Konsep / Variabel IPA', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik / Rumus', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            [
              'Besaran Pokok SI & Konversi',
              'Pengertian:\nBesaran dasar yang satuannya ditetapkan internasional beserta konversinya.',
              '7 Besaran Pokok:\n1. Panjang (m), Massa (kg), Waktu (s), Suhu (K).\n2. Arus (A), Cahaya (cd), Jumlah Zat (mol).\n3. Konversi: 1 L = 1 dm³ = 1.000 cm³.',
              'Suhu resmi SI wajib Kelvin (K = °C + 273), bukan Celcius',
            ],
            [
              'Jangka Sorong & Mikrometer',
              'Pengertian:\nAlat ukur panjang presisi tinggi untuk diameter dan ketebalan tipis.',
              'Ketelitian:\n1. Mistar: 1 mm (0,1 cm).\n2. Jangka sorong: 0,1 mm (0,01 cm).\n3. Mikrometer sekrup: 0,01 mm.',
              'Tebal pelat/kertas pakai mikrometer; diameter tabung pakai jangka sorong',
            ],
            [
              'Variabel & Grafik Percobaan',
              'Pengertian:\nFaktor penentu objektivitas eksperimen dan penyajian grafiknya.',
              'Perbedaan:\n1. Bebas: diubah peneliti (letak di sumbu X).\n2. Terikat: diukur hasilnya (letak di sumbu Y).\n3. Kontrol: dijaga tetap sama.',
              'Uji jenis pupuk (X) terhadap tinggi cabai (Y)',
            ],
            [
              'Simbol Keselamatan Kerja',
              'Pengertian:\nPiktogram peringatan bahaya bahan kimia laboratorium.',
              'Jenis Simbol:\n1. Api = Flammable (mudah terbakar).\n2. Tengkorak = Toxic (beracun).\n3. Tetesan = Corrosive (korosif).',
              'Asam pekat korosif merusak kulit dan meja logam',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Menentukan Variabel Percobaan & Sumbu Grafik',
          exampleText:
            'Siswa menguji pengaruh jenis pupuk (kompos, urea, tanpa pupuk) terhadap tinggi tanaman cabai dengan penyiraman dan sinar matahari sama.',
          sasApplication:
            'Variabel bebas (sumbu X) = jenis pupuk; variabel terikat (sumbu Y) = tinggi tanaman; variabel kontrol = air siraman, bibit, dan cahaya.',
        },
        {
          caseTitle: 'Mengukur Volume Batu Tidak Beraturan',
          exampleText:
            'Gelas ukur berisi air 40 mL. Setelah batu dimasukkan, permukaan air naik menjadi 65 mL.',
          sasApplication:
            'Volume batu = V akhir - V awal = 65 - 40 = 25 mL (atau 25 cm³).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: Variabel Percobaan & Satuan SI',
      goldenRuleText:
        'Aturan Utama:\n1. Variabel Bebas = yang DIUBAH (sumbu X); Terikat = yang DIUKUR (sumbu Y); Kontrol = dibuat SAMA.\n2. Suhu SI wajib Kelvin (K = °C + 273) dan volume 1 mL = 1 cm³.',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Zat dan Perubahannya',
      subtitle: 'Model Partikel & Meniskus, Unsur-Senyawa-Campuran, Asam-Basa, Pemisahan, Fisika vs Kimia, & Massa Jenis',
      summary:
        'Materi tersusun atas partikel dengan gaya kohesi-adhesi, wujud padat/cair/gas, klasifikasi unsur/senyawa/campuran serta asam-basa, 6 perubahan wujud, 6 teknik pemisahan campuran, perubahan fisika vs kimia, dan massa jenis.',
      numberedPoints: [
        {
          heading: '1. Wujud Zat, Kohesi-Adhesi (Meniskus), & Unsur-Senyawa-Campuran',
          detail:
            'Karakteristik Partikel Wujud Zat:\n1. Padat: partikel sangat rapat, bentuk & volume tetap.\n2. Cair: partikel agak renggang, bentuk ikut wadah, volume tetap.\n3. Gas: partikel bebas berjauhan, mengisi seluruh ruangan.\n\nKohesi, Adhesi & Meniskus:\n1. Kohesi: tarik-menarik antarpartikel sejenis (raksa membentuk meniskus cembung).\n2. Adhesi: tarik-menarik antarpartikel beda jenis (air di kaca membentuk meniskus cekung).\n\nKlasifikasi Materi:\n1. Unsur (zat tunggal murni: O₂, Fe) & Senyawa (gabungan unsur secara kimia: H₂O, NaCl).\n2. Campuran Homogen/Larutan (seragam, misal air garam) vs Heterogen (tampak terpisah, misal air pasir).\n3. Sifat Asam vs Basa: Asam (pH < 7, masam, lakmus biru -> merah); Basa (pH > 7, licin pahit, lakmus merah -> biru); Netral (pH = 7).',
        },
        {
          heading: '2. Enam Perubahan Wujud Zat & Enam Teknik Pemisahan Campuran',
          detail:
            'Enam Perubahan Wujud Zat:\n1. Menyerap kalor: Mencair (padat->cair), Menguap (cair->gas), Menyublim (padat->gas, kapur barus).\n2. Melepaskan kalor: Membeku (cair->padat), Mengembun (gas->cair), Mengkristal/Deposisi (gas->padat, bunga es).\n\nEnam Metode Pemisahan Campuran:\n1. Filtrasi: penyaringan beda ukuran partikel (pasir & air).\n2. Sentrifugasi: pemisahan endapan sangat halus lewat putaran cepat.\n3. Destilasi: penyulingan berdasar beda titik didih (alkohol & air).\n4. Kromatografi: pemisahan pigmen berdasar kecepatan rambat tinta/daun.\n5. Kristalisasi/Penguapan: memperoleh kristal garam dari air laut.\n6. Sublimasi: memurnikan zat yang menyublim (kapur barus dari pengotor).',
        },
        {
          heading: '3. Perubahan Fisika vs Perubahan Kimia',
          detail:
            'Perbedaan Utama:\n1. Perubahan Fisika: TIDAK menghasilkan zat baru, hanya berubah wujud/ukuran/bentuk (es mencair, kertas digunting, gula larut).\n2. Perubahan Kimia: menghasilkan ZAT BARU yang sifatnya tetap berbeda.\n\nEmpat Ciri Reaksi Kimia:\n1. Perubahan warna permanen.\n2. Terbentuknya gelembung gas.\n3. Terbentuknya endapan.\n4. Perubahan suhu/cahaya (besi berkarat, pembakaran kayu, fermentasi tapai).',
        },
        {
          heading: '4. Kerapatan atau Massa Jenis Zat (ρ = m / V)',
          detail:
            'Rumus & Ketentuan:\n1. Rumus: ρ = m / V (satuan SI kg/m³ atau g/cm³; 1 g/cm³ = 1.000 kg/m³).\n2. Mengapung: ρ benda < ρ cairan.\n3. Melayang: ρ benda = ρ cairan.\n4. Tenggelam: ρ benda > ρ cairan.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Wujud Zat, Kohesi-Adhesi, Asam-Basa, Pemisahan & Massa Jenis (Bab 2)',
          caption: 'Partikel, meniskus kohesi-adhesi, indikator asam-basa, pemisahan campuran, fisika vs kimia, dan massa jenis.',
          illustrationType: 'zat',
          headers: ['Konsep Zat & Materi', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik / Rumus', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            [
              'Wujud, Meniskus & Asam-Basa',
              'Pengertian:\nSusunan partikel wujud zat, gaya kohesi-adhesi, dan indikator pH.',
              'Ciri-Ciri:\n1. Adhesi > Kohesi -> air meniskus cekung; Raksa meniskus cembung.\n2. Asam (<7): biru->merah; Basa (>7): merah->biru.',
              'Cuka (asam) memerahkan lakmus biru; sabun (basa) membirukan lakmus merah',
            ],
            [
              '6 Perubahan Wujud & Pemisahan',
              'Pengertian:\nPeralihan wujud akibat kalor dan 6 teknik memurnikan campuran.',
              'Jenis Pemisahan:\n1. Filtrasi (saring ukuran) & Sentrifugasi (putar).\n2. Destilasi (titik didih) & Sublimasi.\n3. Kromatografi (rambat warna) & Kristalisasi (uap garam).',
              'Garam laut -> kristalisasi; tinta spidol -> kromatografi',
            ],
            [
              'Perubahan Fisika vs Kimia',
              'Pengertian:\nFisika tidak bentuk zat baru; Kimia membentuk zat baru permanen.',
              'Ciri Reaksi Kimia:\n1. Perubahan warna tetap.\n2. Timbul gas atau endapan.\n3. Perubahan suhu (karat, bakar, busuk, fermentasi).',
              'Es mencair (fisika) vs besi berkarat & tapai (kimia)',
            ],
            [
              'Massa Jenis (ρ = m / V)',
              'Pengertian:\nKerapatan massa per satuan volume suatu zat.',
              'Aturan:\n1. ρ = m / V ; 1 g/cm³ = 1.000 kg/m³.\n2. Terapung (ρ<cair), Melayang (ρ=cair), Tenggelam (ρ>cair).',
              'Logam 156 g, V = 20 cm³ -> ρ = 7,8 g/cm³ (tenggelam)',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Menghitung Massa Jenis Logam',
          exampleText:
            'Sebongkah logam bermassa 156 gram dimasukkan ke gelas ukur sehingga air naik dari 30 cm³ menjadi 50 cm³.',
          sasApplication:
            'Volume logam = 50 - 30 = 20 cm³. Massa jenis ρ = m / V = 156 / 20 = 7,8 g/cm³ (besi).',
        },
        {
          caseTitle: 'Identifikasi Pemisahan Campuran & Perubahan Kimia',
          exampleText:
            'Singkong direbus lalu diberi ragi selama dua hari menjadi tapai, sedangkan air laut diuapkan menjadi kristal garam.',
          sasApplication:
            'Tapai adalah perubahan kimia (fermentasi zat baru); penguapan air laut membentuk garam adalah metode kristalisasi.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Lakmus Asam-Basa, Kimia, & Massa Jenis',
      goldenRuleText:
        'Aturan Utama:\n1. Asam memerahkan lakmus; Basa membirukan lakmus.\n2. Perubahan kimia selalu hasilkan ZAT BARU.\n3. Massa jenis: ρ = m / V (1 g/cm³ = 1.000 kg/m³).',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Suhu, Kalor, dan Pemuaian',
      subtitle: 'Termometer Raksa vs Alkohol, Skala Suhu, Kalor & Asas Black, Perpindahan Kalor, Anomali Air, & Pemuaian',
      summary:
        'Suhu menyatakan derajat panas benda melalui termometer raksa/alkohol, sedangkan kalor adalah energi panas berpindah yang memicu perubahan suhu, wujud (Asas Black), serta pemuaian dan fenomena anomali air.',
      numberedPoints: [
        {
          heading: '1. Skala Termometer & Perbandingan Raksa vs Alkohol',
          detail:
            'Konversi 4 Skala Suhu:\n1. Titik beku–didih: Celcius (0–100°C), Reamur (0–80°R), Fahrenheit (32–212°F), Kelvin (273–373 K, satuan SI).\n2. Rumus: C : R : (F - 32) = 5 : 4 : 9 dan T(K) = t(°C) + 273.\n\nPerbedaan Cairan Termometer:\n1. Raksa: mengilap, tidak membasahi kaca, jangkauan tinggi (-39°C s.d. 357°C), namun beracun dan mahal.\n2. Alkohol: ukur suhu sangat dingin (-112°C s.d. 78°C), lebih aman/murah, perlu pewarna, tidak bisa mengukur air mendidih.',
        },
        {
          heading: '2. Kalor Sensibel (Q = m·c·ΔT), Kalor Laten (Q = m·L), & Asas Black',
          detail:
            'Rumus Kalor & Grafik Pemanasan:\n1. Kalor Sensibel (ubah suhu): Q = m · c · ΔT (1 kalori = 4,2 joule).\n2. Kalor Laten (ubah wujud): Q = m · L (garis mendatar pada grafik, suhu tetap saat es mencair 0°C atau air mendidih 100°C).\n3. Asas Black (pencampuran dua zat): Kalor yang dilepas benda panas = Kalor yang diterima benda dingin (Q lepas = Q terima).',
        },
        {
          heading: '3. Perpindahan Kalor (Konduksi, Konveksi, Radiasi), Termos, & Efek Rumah Kaca',
          detail:
            'Tiga Cara Perpindahan Kalor:\n1. Konduksi: merambat lewat zat padat tanpa perpindahan partikel (konduktor logam vs isolator kayu/plastik).\n2. Konveksi: disertai aliran partikel cair/gas akibat beda massa jenis (angin darat-laut, memasak air).\n3. Radiasi: pancaran langsung tanpa medium (panas matahari, api unggun).\n\nAplikasi Termos & Efek Rumah Kaca:\n1. Termos: ruang hampa cegah konduksi/konveksi; dinding mengilap pantulkan radiasi panas.\n2. Efek Rumah Kaca: gas CO₂ memerangkap radiasi panas inframerah di atmosfer bumi.',
        },
        {
          heading: '4. Pemuaian Zat (ΔL = L₀·α·ΔT), Bimetal, & Anomali Air (0–4°C)',
          detail:
            'Pemuaian & Bimetal:\n1. Benda memuai saat dipanaskan (ΔL = L₀ · α · ΔT) -> celah rel kereta api, kaca jendela, kabel listrik kendur.\n2. Bimetal: dua logam dikeling; dipanaskan melengkung ke logam α LEBIH KECIL; didinginkan ke α lebih besar.\n\nAnomali Air (0°C–4°C):\n1. Sifat unik air: dipanaskan dari 0°C ke 4°C volumenya justru MENYUSUT hingga massa jenis paling besar (terberat) pada suhu 4°C.\n2. Akibatnya, es mengapung di permukaan danau sementara air di dasar tetap cair 4°C sehingga ikan tetap hidup saat musim dingin.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Skala Termometer, Kalor, Asas Black, & Anomali Air (Bab 3)',
          caption: 'Konversi 4 skala, raksa vs alkohol, kalor & Asas Black, 3 perpindahan kalor + termos, serta bimetal & anomali air.',
          illustrationType: 'kalor',
          headers: ['Besaran Kalor & Termal', 'Pengertian & Rumus Baku (Kemendikbud)', 'Ciri-Ciri Mekanisme / Sifat Termal', 'Contoh Soal Nyata & Trik SAS'],
          rows: [
            [
              'Skala & Cairan Termometer',
              'Rumus:\nC : R : (F - 32) = 5 : 4 : 9 ; T(K) = t(°C) + 273.',
              'Perbedaan:\n1. Raksa (-39 s.d. 357°C): tidak basahi kaca, ukur panas tinggi.\n2. Alkohol (-112 s.d. 78°C): aman, ukur suhu amat dingin.',
              '40°C = 32°R = 104°F = 313 K (Kelvin tanpa simbol derajat)',
            ],
            [
              'Kalor & Asas Black',
              'Rumus:\nQ sensibel = m·c·ΔT ; Q laten = m·L ; Asas Black: Q lepas = Q terima.',
              'Ciri Grafik:\n1. Garis miring -> suhu berubah (pakai m·c·ΔT).\n2. Garis mendatar -> wujud berubah, suhu tetap (pakai m·L).',
              'Air 2 kg naik 50°C -> Q = 2 × 4.200 × 50 = 420 kJ',
            ],
            [
              'Perpindahan Kalor & Termos',
              'Pengertian:\nKonduksi (zat padat), Konveksi (aliran fluida), Radiasi (tanpa medium).',
              'Aplikasi Termos:\n1. Ruang hampa cegah konduksi & konveksi.\n2. Lapisan perak mengilap pantulkan radiasi panas.',
              'Sendok panas (konduksi), angin darat-laut (konveksi), matahari (radiasi)',
            ],
            [
              'Bimetal & Anomali Air',
              'Rumus & Sifat:\nΔL = L₀·α·ΔT ; Anomali air pada suhu 0°C hingga 4°C.',
              'Ciri Khusus:\n1. Bimetal panas -> melengkung ke α KECIL.\n2. Air 0–4°C dipanaskan malah menyusut; paling rapat di 4°C.',
              'Es mengapung di danau, air dasar tetap 4°C melindungi ikan',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Menghitung Kalor Pemanasan Air',
          exampleText:
            'Air bermassa 2 kg dipanaskan dari 25°C menjadi 75°C (kalor jenis air c = 4.200 J/kg°C).',
          sasApplication:
            'ΔT = 75 - 25 = 50°C. Kalor Q = 2 × 4.200 × 50 = 420.000 Joule (420 kJ).',
        },
        {
          caseTitle: 'Prinsip Kerja Keping Bimetal & Termos',
          exampleText:
            'Kuningan (koefisien muai lebih besar) dikeling bersama besi (koefisien muai lebih kecil) lalu dipanaskan.',
          sasApplication:
            'Saat dipanaskan, bimetal melengkung ke arah besi (koefisien muai lebih kecil) sehingga memutus arus setrika otomatis.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Bimetal, Asas Black, & Anomali Air',
      goldenRuleText:
        'Aturan Utama:\n1. Bimetal dipanaskan melengkung ke logam berkoefisien α LEBIH KECIL.\n2. Asas Black: Q lepas = Q terima ; Kelvin = °C + 273.\n3. Air terpadat/terberat berada pada suhu 4°C (anomali air).',
    },
    {
      id: 'bab-4',
      number: 4,
      title: 'Gerak dan Gaya',
      subtitle: 'Jarak vs Perpindahan, GLB vs GLBB (Grafik & Ticker Timer), Gaya Sentuh-Tak Sentuh, & Hukum Newton',
      summary:
        'Benda bergerak relatif terhadap titik acuan. Siswa membedakan jarak dengan perpindahan, membaca pola grafik dan pita ketik GLB vs GLBB, mengenal gaya sentuh-tak sentuh & gesek statis-kinetis, serta menerapkan Hukum I–III Newton.',
      numberedPoints: [
        {
          heading: '1. Gerak Bersifat Relatif, Jarak (Skalar), dan Perpindahan (Vektor)',
          detail:
            'Pengertian & Perbedaan:\n1. Gerak Bersifat Relatif: bergantung titik acuan yang dipilih.\n2. Jarak (Skalar): panjang seluruh lintasan yang ditempuh tanpa melihat arah.\n3. Perpindahan (Vektor): perubahan posisi lurus dari titik awal ke titik akhir beserta arahnya (jika tegak lurus timur-utara dihitung dengan Pythagoras).',
        },
        {
          heading: '2. Kelajuan, Kecepatan, GLB vs GLBB (Grafik & Ticker Timer)',
          detail:
            'Rumus & Perbedaan:\n1. Kelajuan rata-rata: v = s / t (ingat 36 km/jam = 10 m/s).\n2. GLB (Gerak Lurus Beraturan): kecepatan konstan (a = 0); jarak titik pita ticker timer sama rata; grafik v-t berupa garis mendatar.\n3. GLBB (Gerak Lurus Berubah Beraturan): percepatan tetap a = (vt - v0) / t; titik pita makin renggang (dipercepat, misal benda jatuh) atau makin rapat (diperlambat, misal bola dilempar ke atas); grafik v-t miring naik/turun.',
        },
        {
          heading: '3. Gaya Sentuh vs Tak Sentuh, Gaya Gesek Statis vs Kinetis, & Berat',
          detail:
            'Jenis Gaya & Resultan:\n1. Gaya Sentuh: butuh sentuhan langsung (gaya otot, gesek, pegas, normal).\n2. Gaya Tak Sentuh: bekerja tanpa bersentuhan (gaya gravitasi, magnet, listrik statis).\n3. Gaya Gesek: statis (menahan benda saat masih diam) vs kinetis (saat benda sudah bergerak); menguntungkan (ban beralur) vs merugikan (ausnya mesin).\n4. Massa (m dalam kg, tetap di mana pun) vs Berat (w = m · g dalam N, ikut gravitasi). Resultan searah = F1 + F2; berlawanan = |F1 - F2|.',
        },
        {
          heading: '4. Hukum I, II, dan III Newton tentang Gerak',
          detail:
            'Bunyi & Contoh Nyata:\n1. Hukum I Newton (Inersia/Kelembaman, ΣF = 0): benda mempertahankan keadaannya (penumpang terdorong ke depan saat bus direm mendadak).\n2. Hukum II Newton (ΣF = m · a): percepatan sebanding resultan gaya dan berbanding terbalik dengan massa.\n3. Hukum III Newton (F aksi = -F reaksi): tiap aksi menimbulkan reaksi sama besar berlawanan arah pada dua benda berbeda (mendayung perahu ke belakang, perahu melaju ke depan).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Kinematika GLB-GLBB, Jenis Gaya, & Tiga Hukum Newton (Bab 4)',
          caption: 'Perbedaan jarak vs perpindahan, grafik & ticker timer GLB/GLBB, gaya sentuh/tak sentuh, dan Hukum Newton.',
          illustrationType: 'gerak',
          headers: ['Konsep Gerak & Gaya', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Karakteristik / Rumus', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            [
              'Jarak vs Perpindahan',
              'Pengertian:\nJarak = panjang seluruh lintasan (skalar); Perpindahan = selisih posisi lurus awal-akhir (vektor).',
              'Cara Hitung:\n1. Lurus berbalik: Jarak = s1 + s2; Perpindahan = |s1 - s2|.\n2. Tegak lurus: Perpindahan = √(a² + b²).',
              'Jalan 4 m timur lalu 3 m utara -> Jarak = 7 m; Perpindahan = 5 m',
            ],
            [
              'GLB vs GLBB (Ticker Timer)',
              'Pengertian:\nGLB berkecepatan tetap (a = 0); GLBB berkecepatan berubah beraturan (a tetap).',
              'Ciri Pita & Grafik v-t:\n1. GLB: jarak titik sama rata; grafik v-t mendatar.\n2. GLBB dipercepat: titik makin renggang; grafik v-t miring naik.\n3. GLBB diperlambat: titik makin rapat; grafik v-t miring turun.',
              'Melaju stabil di jalan tol (GLB); kelapa jatuh bebas (GLBB dipercepat)',
            ],
            [
              'Gaya Sentuh, Tak Sentuh & Berat',
              'Pengertian:\nTarikan/dorongan beserta massa (tetap) vs berat (w = m · g).',
              'Jenis & Sifat:\n1. Sentuh: otot, gesek statis/kinetis, pegas.\n2. Tak sentuh: gravitasi, magnet, listrik.\n3. Resultan searah dijumlah, berlawanan dikurang.',
              'Massa di bumi & bulan sama (50 kg); berat di bulan jadi 1/6-nya',
            ],
            [
              'Tiga Hukum Newton',
              'Rumus & Pengertian:\nHukum I (ΣF = 0); Hukum II (ΣF = m · a); Hukum III (F aksi = -F reaksi).',
              'Aplikasi:\n1. Hukum I: kelembaman benda pertahankan gerak/diam.\n2. Hukum II: a = ΣF / m.\n3. Hukum III: bekerja pada DUA benda berbeda.',
              'Penumpang terdorong saat bus direm (Hk I); mendayung perahu (Hk III)',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Perbedaan Jarak dan Perpindahan',
          exampleText:
            'Raka berjalan lurus ke timur sejauh 80 meter lalu berbalik arah ke barat sejauh 30 meter.',
          sasApplication:
            'Jarak tempuh = 80 + 30 = 110 meter, sedangkan perpindahan = 80 - 30 = 50 meter ke arah timur.',
        },
        {
          caseTitle: 'Menghitung Percepatan Hukum II Newton',
          exampleText:
            'Sebuah peti bermassa 15 kg didorong ke kanan dengan gaya 40 N dan mendapat gaya gesek lantai ke kiri sebesar 10 N.',
          sasApplication:
            'Resultan gaya ΣF = 40 - 10 = 30 N ke kanan. Percepatan a = ΣF / m = 30 / 15 = 2 m/s².',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 4: Jarak vs Perpindahan, GLB/GLBB, & Hukum Newton',
      goldenRuleText:
        'Aturan Utama:\n1. Jarak = total panjang lintasan; Perpindahan = selisih posisi lurus awal ke akhir.\n2. Hukum I = kelembaman (rem mendadak), Hukum II = ΣF = m · a, Hukum III = aksi-reaksi pada dua benda berbeda.',
    },
  ],
  questions: [
    {
      id: 'ipa-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Hakikat Ilmu Sains dan Metode Ilmiah',
      prompt:
        'Seorang peneliti mengamati lapisan batuan gunung berapi untuk mengetahui sejarah letusan serta kandungan mineral di dalamnya. Cabang ilmu Sains yang paling sesuai dengan kajian peneliti tersebut adalah...',
      options: [
        'Astronomi karena mempelajari benda langit dan bintang',
        'Geologi karena mempelajari struktur bumi dan batuan',
        'Botani karena mempelajari pertumbuhan tanaman di hutan',
        'Zoologi karena mempelajari kehidupan hewan di alam liar',
      ],
      correctIndex: 1,
      explanation:
        'Geologi merupakan cabang Sains yang khusus mempelajari struktur bumi, lapisan batuan, dan gejala kegunungapian.',
    },
    {
      id: 'ipa-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Hakikat Ilmu Sains dan Metode Ilmiah',
      prompt:
        'Bacalah laporan eksperimen singkat berikut! Siswa kelas VII-C menguji pengaruh suhu air (dingin, hangat, panas) terhadap cepat lambatnya pelarutan 1 sendok gula pasir dalam 100 mL air sambil diaduk sebanyak sepuluh kali. Pada percobaan tersebut, variabel bebas dan variabel kontrol yang tepat adalah...',
      options: [
        'Volume air sebagai variabel bebas; jumlah adukan sebagai kontrol',
        'Waktu pelarutan sebagai variabel bebas; suhu air sebagai kontrol',
        'Suhu air sebagai variabel bebas; volume air sebagai kontrol',
        'Jenis gula sebagai variabel bebas; waktu larut sebagai kontrol',
      ],
      correctIndex: 2,
      explanation:
        'Variabel bebas adalah faktor yang sengaja diubah-ubah (suhu air), variabel terikat yang diukur (waktu pelarutan), dan variabel kontrol yang dibuat sama (volume air 100 mL dan 10 adukan).',
    },
    {
      id: 'ipa-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Hakikat Ilmu Sains dan Metode Ilmiah',
      prompt:
        'Perhatikan tabel hasil pengukuran empat besaran fisika berikut! Kelompok besaran yang seluruhnya termasuk besaran pokok beserta satuan Sistem Internasional (SI) yang benar ditunjukkan pada baris nomor...',
      questionTable: {
        title: 'Tabel Data Pengukuran Besaran dan Satuan',
        subtitle: 'Klasifikasi besaran pokok vs turunan berdasarkan SI',
        illustrationVariant: 'lapis',
        headers: ['Baris', 'Besaran Pertama', 'Besaran Kedua', 'Besaran Ketiga'],
        rows: [
          ['(1)', 'Panjang (cm)', 'Massa (gram)', 'Waktu (menit)'],
          ['(2)', 'Massa (kg)', 'Suhu (kelvin)', 'Waktu (sekon)'],
          ['(3)', 'Luas (m²)', 'Kecepatan (m/s)', 'Gaya (newton)'],
          ['(4)', 'Panjang (meter)', 'Volume (liter)', 'Kuat arus (ampere)'],
        ],
      },
      options: [
        'Baris (2) karena massa, suhu, waktu bersatuan SI baku',
        'Baris (1) karena cm, gram, menit bersatuan SI baku',
        'Baris (3) karena luas, kecepatan, gaya bersatuan pokok',
        'Baris (4) karena volume dalam liter adalah besaran pokok',
      ],
      correctIndex: 0,
      explanation:
        'Massa (kg), suhu (K), dan waktu (s) ketiganya adalah besaran pokok dengan satuan SI yang tepat. Luas, kecepatan, gaya, dan volume adalah besaran turunan.',
    },
    {
      id: 'ipa-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Hakikat Ilmu Sains dan Metode Ilmiah',
      prompt:
        'Alat ukur panjang yang paling tepat dan teliti hingga 0,01 mm untuk mengukur ketebalan selembar pelat logam tipis di laboratorium IPA adalah...',
      options: [
        'Gelas ukur kaca untuk membaca volume benda cair',
        'Mistar plastik dengan tingkat ketelitian 1,0 milimeter',
        'Meteran gulung tukang berskala satuan penuh sentimeter',
        'Mikrometer sekrup dengan tingkat ketelitian 0,01 milimeter',
      ],
      correctIndex: 3,
      explanation:
        'Mikrometer sekrup memiliki ketelitian paling tinggi untuk benda tipis yaitu 0,01 mm, sedangkan jangka sorong 0,1 mm dan mistar 1 mm.',
    },
    {
      id: 'ipa-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Hakikat Ilmu Sains dan Metode Ilmiah',
      prompt:
        'Saat berada di laboratorium IPA, pada botol bahan kimia terdapat gambar simbol api menyala. Tindakan keselamatan yang tepat saat menangani botol tersebut adalah...',
      options: [
        'Mencampurkan cairan di dalamnya dengan bahan korosif sembarangan',
        'Memanaskan isi botol langsung di atas nyala api terbuka',
        'Menjauhkan botol dari sumber panas atau nyala pembakar spiritus',
        'Meninggalkan tutup botol tetap terbuka di sebelah kompor gas',
      ],
      correctIndex: 2,
      explanation:
        'Simbol api berarti bahan mudah terbakar (flammable), sehingga wajib dijauhkan dari api, percikan listrik, dan sumber panas.',
    },
    {
      id: 'ipa-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Hakikat Ilmu Sains dan Metode Ilmiah',
      prompt:
        'Sebuah gelas ukur mula-mula diisi air hingga menunjukkan skala 45 mL. Setelah sebuah batu kerikil dimasukkan seluruhnya, permukaan air naik ke angka 73 mL. Volume batu kerikil tersebut adalah...',
      options: [
        '118 cm³ hasil jumlah volume air',
        '28 cm³ hasil selisih volume air',
        '32 cm³ hasil selisih volume air',
        '45 cm³ sesuai tinggi air semula',
      ],
      correctIndex: 1,
      explanation:
        'Volume batu = 73 mL - 45 mL = 28 mL. Karena 1 mL = 1 cm³, volumenya adalah 28 cm³.',
    },
    {
      id: 'ipa-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Hakikat Ilmu Sains dan Metode Ilmiah',
      prompt:
        'Urutan langkah metode ilmiah yang benar setelah peneliti melakukan pengamatan awal dan merumuskan masalah adalah...',
      options: [
        'Mengubah data lapangan agar sesuai dugaan awal peneliti',
        'Menyimpulkan hasil terlebih dahulu sebelum mengambil data',
        'Mencetak laporan akhir tanpa melakukan pengujian variabel',
        'Menyusun hipotesis sebelum melakukan eksperimen uji coba',
      ],
      correctIndex: 3,
      explanation:
        'Setelah observasi dan merumuskan masalah, langkah berikutnya adalah menyusun hipotesis (dugaan sementara) untuk diuji lewat eksperimen.',
    },
    {
      id: 'ipa-8',
      number: 8,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Zat dan Perubahannya',
      prompt:
        'Mengapa parfum yang disemprotkan di sudut ruang kelas dapat segera tercium aromanya oleh siswa yang duduk di sudut lain?',
      options: [
        'Partikel gas parfum bergerak cepat dan menyebar memenuhi ruangan',
        'Partikel gas parfum tersusun rapat sehingga tidak mudah terpisah',
        'Partikel zat padat di udara mendorong parfum tanpa perpindahan',
        'Partikel cairan parfum diam di tempat sehingga terhisap meja',
      ],
      correctIndex: 0,
      explanation:
        'Partikel zat gas berjauhan, ikatannya sangat lemah, dan bergerak sangat cepat ke segala arah (difusi) sehingga bau cepat menyebar.',
    },
    {
      id: 'ipa-9',
      number: 9,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Zat dan Perubahannya',
      prompt:
        'Peristiwa munculnya butiran air di bagian luar gelas yang berisi es batu pada siang hari yang hangat merupakan contoh perubahan wujud zat yang disebut...',
      options: [
        'Menguap karena air di dalam gelas meresap menembus kaca',
        'Mengembun karena uap air udara melepaskan kalor menjadi cair',
        'Menyublim karena es batu langsung berubah menjadi gas dingin',
        'Mengkristal karena uap air membeku menjadi lapisan kristal es',
      ],
      correctIndex: 1,
      explanation:
        'Uap air di udara sekitar gelas dingin melepaskan kalor dan berubah menjadi titik-titik air cair (mengembun).',
    },
    {
      id: 'ipa-10',
      number: 10,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Zat dan Perubahannya',
      prompt:
        'Di antara peristiwa sehari-hari berikut ini, manakah yang tergolong sebagai perubahan kimia karena terbentuknya zat baru?',
      options: [
        'Air laut yang menguap menjadi kristal garam di tambak rakyat',
        'Kapur barus di lemari pakaian yang mengecil menjadi gas',
        'Lilin yang meleleh ketika dinyalakan sumbunya pada malam hari',
        'Pagar besi yang berkarat setelah terkena hujan dan oksigen',
      ],
      correctIndex: 3,
      explanation:
        'Perkaratan besi (korosi) membentuk zat baru yaitu oksida besi berwarna cokelat kemerahan sehingga termasuk perubahan kimia.',
    },
    {
      id: 'ipa-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Zat dan Perubahannya',
      prompt:
        'Perhatikan tabel hasil pengukuran massa dan volume empat balok benda di laboratorium! Jika keempat balok dimasukkan ke dalam wadah berisi air bermassa jenis 1,0 g/cm³, balok manakah yang akan mengapung di permukaan air?',
      questionTable: {
        title: 'Tabel Hasil Pengukuran Massa dan Volume Balok',
        subtitle: 'Diketahui massa jenis air = 1,0 g/cm³',
        illustrationVariant: 'emerald',
        headers: ['Nama Balok', 'Massa (gram)', 'Volume (cm³)'],
        rows: [
          ['Balok K', '240 g', '300 cm³'],
          ['Balok L', '450 g', '300 cm³'],
          ['Balok M', '200 g', '100 cm³'],
          ['Balok N', '520 g', '200 cm³'],
        ],
      },
      options: [
        'Balok M karena massa jenisnya 2,0 g/cm³ lebih besar daripada air',
        'Balok L karena massa jenisnya 1,5 g/cm³ lebih besar daripada air',
        'Balok K karena massa jenisnya 0,8 g/cm³ lebih kecil daripada air',
        'Balok N karena massa jenisnya 2,6 g/cm³ lebih besar daripada air',
      ],
      correctIndex: 2,
      explanation:
        'Massa jenis ρ = m / V: Balok K = 240/300 = 0,8 g/cm³ (< 1,0 g/cm³ -> mengapung). Balok L (1,5), M (2,0), dan N (2,6) semuanya tenggelam.',
    },
    {
      id: 'ipa-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Zat dan Perubahannya',
      prompt:
        'Sebuah kubus logam aluminium mempunyai massa 54 gram dan panjang rusuk 3 cm (volume = 27 cm³). Massa jenis aluminium tersebut jika dinyatakan dalam satuan SI (kg/m³) adalah...',
      options: [
        '2.000 kg/m³ atau 2,0 g/cm³',
        '2.700 kg/m³ atau 2,7 g/cm³',
        '1.800 kg/m³ atau 1,8 g/cm³',
        '200 kg/m³ atau 0,2 g/cm³',
      ],
      correctIndex: 0,
      explanation:
        'ρ = m / V = 54 / 27 = 2 g/cm³. Dikonversi ke SI (× 1.000) menjadi 2.000 kg/m³.',
    },
    {
      id: 'ipa-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Zat dan Perubahannya',
      prompt:
        'Bacalah studi kasus praktikum berikut! Dalam kegiatan proyek IPA di sekolah, siswa diminta memisahkan campuran cairan alkohol dan air bersih agar masing-masing zat terkumpul murni kembali berdasarkan perbedaan titik didih keduanya. Teknik pemisahan campuran yang paling tepat digunakan adalah...',
      options: [
        'Filtrasi memakai kertas saring berpori sangat halus',
        'Kromatografi memakai kertas serap dan pelarut warna',
        'Sublimasi dengan memanaskan wadah tertutup dingin',
        'Destilasi atau penyulingan bertingkat memakai kondensor',
      ],
      correctIndex: 3,
      explanation:
        'Destilasi (penyulingan) memisahkan campuran dua cairan yang terlarut homogen berdasarkan perbedaan titik didihnya (alkohol mendidih pada ±78°C, lebih rendah dari air 100°C).',
    },
    {
      id: 'ipa-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Zat dan Perubahannya',
      prompt:
        'Perubahan wujud zat dari gas langsung menjadi padat tanpa melewati fase cair, seperti terbentuknya bunga es pada dinding freezer atau jelaga asap pembakaran, dinamakan...',
      options: [
        'Menyublim dengan menyerap kalor dari lingkungan',
        'Mengkristal atau deposisi dengan melepaskan kalor',
        'Mengembun dengan berubah menjadi tetesan cairan',
        'Membeku dengan penurunan suhu cairan murni',
      ],
      correctIndex: 1,
      explanation:
        'Gas -> padat disebut mengkristal (deposisi), yang merupakan kebalikan dari menyublim (padat -> gas).',
    },
    {
      id: 'ipa-15',
      number: 15,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Suhu, Kalor, dan Pemuaian',
      prompt:
        'Seorang siswa mengukur suhu air hangat menggunakan termometer Celcius dan diperoleh hasil 40°C. Jika suhu tersebut dinyatakan dalam skala Fahrenheit dan Kelvin secara berurutan, nilainya adalah...',
      options: [
        '104°F dan 313 K sesuai konversi skala',
        '72°F dan 313 K sesuai konversi skala',
        '104°F dan 233 K sesuai konversi skala',
        '86°F dan 300 K sesuai konversi skala',
      ],
      correctIndex: 0,
      explanation:
        'Fahrenheit = (9/5 × 40) + 32 = 72 + 32 = 104°F. Kelvin = 40 + 273 = 313 K.',
    },
    {
      id: 'ipa-16',
      number: 16,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Suhu, Kalor, dan Pemuaian',
      prompt:
        'Sepotong besi bermassa 3 kg dipanaskan sehingga suhunya naik dari 30°C menjadi 80°C. Jika kalor jenis besi adalah 450 J/kg°C, berapakah besar kalor yang diserap besi tersebut?',
      options: [
        '108.000 Joule berdasarkan rumus kalor Q',
        '40.500 Joule berdasarkan rumus kalor Q',
        '67.500 Joule berdasarkan rumus kalor Q',
        '54.000 Joule berdasarkan rumus kalor Q',
      ],
      correctIndex: 2,
      explanation:
        'ΔT = 80 - 30 = 50°C. Kalor Q = m · c · ΔT = 3 × 450 × 50 = 67.500 Joule.',
    },
    {
      id: 'ipa-17',
      number: 17,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Suhu, Kalor, dan Pemuaian',
      prompt:
        'Pada malam hari, nelayan di pesisir pantai Sidoarjo berlayar ke tengah laut dengan memanfaatkan hembusan angin darat yang bertiup dari daratan menuju lautan. Peristiwa angin darat ini terjadi akibat perpindahan kalor secara...',
      options: [
        'Konduksi karena udara darat menghantarkan panas tanpa berpindah',
        'Konveksi karena perbedaan massa jenis udara yang bergerak mengalir',
        'Radiasi karena pancaran cahaya bulan menghangatkan permukaan laut',
        'Evaporasi karena air laut menguap langsung menjadi embun malam',
      ],
      correctIndex: 1,
      explanation:
        'Pada malam hari udara di atas laut lebih hangat sehingga naik dan digantikan udara dingin dari darat melalui aliran konveksi.',
    },
    {
      id: 'ipa-18',
      number: 18,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Suhu, Kalor, dan Pemuaian',
      prompt:
        'Perhatikan tabel koefisien muai panjang empat jenis logam berikut! Jika sebuah keping bimetal dibuat dari pasangan logam Aluminium dan Besi lalu dipanaskan, ke arah manakah keping bimetal itu akan melengkung?',
      questionTable: {
        title: 'Tabel Koefisien Muai Panjang Logam',
        subtitle: 'Data pertambahan panjang relatif saat dipanaskan',
        illustrationVariant: 'copper',
        headers: ['Jenis Logam', 'Koefisien Muai Panjang (/°C)'],
        rows: [
          ['Aluminium', '0,000024'],
          ['Tembaga', '0,000017'],
          ['Besi', '0,000012'],
          ['Kaca Pyrex', '0,000003'],
        ],
      },
      options: [
        'Memendek ke arah tengah karena suhu logam meningkat drastis',
        'Melengkung ke arah Aluminium karena koefisien muainya lebih kecil',
        'Tetap lurus mendatar karena kedua logam memuai sama panjang',
        'Melengkung ke arah Besi karena koefisien muainya lebih kecil',
      ],
      correctIndex: 3,
      explanation:
        'Aluminium memuai lebih panjang (0,000024) daripada besi (0,000012), sehingga ketika dipanaskan bimetal melengkung ke arah logam yang lebih pendek (Besi).',
    },
    {
      id: 'ipa-19',
      number: 19,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Suhu, Kalor, dan Pemuaian',
      prompt:
        'Mengapa kaca jendela di rumah maupun gedung sekolah dipasang sedikit longgar dengan celah tipis pada bingkai kayunya?',
      options: [
        'Memberi ruang kaca agar tidak pecah saat memuai',
        'Mengurangi biaya pemasangan karena kaca dipotong lebih kecil',
        'Memudahkan udara luar masuk setiap saat lewat celah',
        'Mempercepat pendinginan ruangan ketika jendela ditutup rapat',
      ],
      correctIndex: 0,
      explanation:
        'Pada siang hari yang panas kaca mengalami pemuaian luas; celah longgar mencegah kaca tertekan bingkai dan pecah.',
    },
    {
      id: 'ipa-20',
      number: 20,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Suhu, Kalor, dan Pemuaian',
      prompt:
        'Bacalah paragraf berikut! Saat berkemah di kaki Gunung Penanggungan, siswa duduk melingkari api unggun. Walaupun terpisah ruang udara yang dingin dan tidak menyentuh bara api, tubuh mereka tetap terasa hangat. Perpindahan panas dari api unggun ke tubuh siswa tersebut terutama berlangsung melalui...',
      options: [
        'Konveksi ke arah samping karena asap api selalu turun ke tanah',
        'Konduksi karena udara di sekitar api menghantarkan panas cepat',
        'Radiasi karena kalor memancar langsung tanpa membutuhkan medium',
        'Sublimasi karena kayu bakar melepaskan uap dingin ke udara',
      ],
      correctIndex: 2,
      explanation:
        'Panas yang merambat ke segala arah dari api unggun (termasuk ke samping tanpa aliran udara naik) terutama berpindah secara radiasi gelombang elektromagnetik.',
    },
    {
      id: 'ipa-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Suhu, Kalor, dan Pemuaian',
      prompt:
        'Jika suhu pada termometer Reamur terbaca 36°R, berapakah suhu yang terbaca pada termometer Celcius untuk benda yang sama?',
      options: [
        '54°C sesuai perbandingan skala lima banding empat',
        '32°C sesuai perbandingan skala lima banding empat',
        '48°C sesuai perbandingan skala lima banding empat',
        '45°C sesuai perbandingan skala lima banding empat',
      ],
      correctIndex: 3,
      explanation:
        'tC = (5/4) × tR = (5/4) × 36 = 45°C.',
    },
    {
      id: 'ipa-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Suhu, Kalor, dan Pemuaian',
      prompt:
        'Mengapa gagang panci dan wajan umumnya dibuat dari plastik ebonit atau kayu, sedangkan badan pancinya terbuat dari aluminium atau baja tahan karat?',
      options: [
        'Badan panci isolator penahan panas, gagang konduktor penghantar panas',
        'Badan panci konduktor penghantar panas, gagang isolator penahan panas',
        'Keduanya isolator agar masakan tidak cepat matang saat direbus',
        'Keduanya konduktor agar tangan merasakan suhu masakan langsung',
      ],
      correctIndex: 1,
      explanation:
        'Logam aluminium bersifat konduktor sehingga panas cepat masuk ke makanan, sedangkan kayu/plastik bersifat isolator agar tangan aman saat memegang gagang.',
    },
    {
      id: 'ipa-23',
      number: 23,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Gerak dan Gaya',
      prompt:
        'Seorang pelajar bersepeda dari rumahnya ke arah utara sejauh 400 meter, kemudian berbelok ke timur sejauh 300 meter hingga tiba di sekolah. Berapakah jarak tempuh dan besar perpindahan pelajar tersebut?',
      options: [
        'Jarak 700 meter dan perpindahan 100 meter',
        'Jarak 500 meter dan perpindahan 700 meter',
        'Jarak 700 meter dan perpindahan 500 meter',
        'Jarak 400 meter dan perpindahan 300 meter',
      ],
      correctIndex: 2,
      explanation:
        'Jarak = 400 + 300 = 700 m. Perpindahan merupakan sisi miring segitiga siku-siku = √(400² + 300²) = √250.000 = 500 m.',
    },
    {
      id: 'ipa-24',
      number: 24,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Gerak dan Gaya',
      prompt:
        'Perhatikan tabel catatan waktu dan jarak tempuh empat pelari siswa kelas VII saat latihan lari cepat! Pelari manakah yang memiliki kelajuan paling tinggi?',
      questionTable: {
        title: 'Tabel Hasil Latihan Lari Jarak Pendek Siswa',
        subtitle: 'Menghitung kelajuan v = s / t (m/s)',
        illustrationVariant: 'lapis',
        headers: ['Nama Pelari', 'Jarak Tempuh (m)', 'Waktu (s)'],
        rows: [
          ['Bagas', '100 m', '20 s'],
          ['Candra', '120 m', '20 s'],
          ['Dika', '90 m', '18 s'],
          ['Farhan', '150 m', '30 s'],
        ],
      },
      options: [
        'Candra dengan kelajuan 6,0 meter per sekon',
        'Bagas dengan kelajuan 5,0 meter per sekon',
        'Dika dengan kelajuan 5,0 meter per sekon',
        'Farhan dengan kelajuan 5,0 meter per sekon',
      ],
      correctIndex: 0,
      explanation:
        'Kelajuan v = s / t: Bagas = 100/20 = 5 m/s; Candra = 120/20 = 6 m/s; Dika = 90/18 = 5 m/s; Farhan = 150/30 = 5 m/s. Tercepat adalah Candra (6 m/s).',
    },
    {
      id: 'ipa-25',
      number: 25,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Gerak dan Gaya',
      prompt:
        'Sebuah peti didorong ke kanan oleh Arman dengan gaya 55 N dan dibantu Budi ke arah yang sama sebesar 35 N. Sementara itu, gaya gesek lantai menahan ke kiri sebesar 20 N. Resultan gaya yang bekerja pada peti adalah...',
      options: [
        '40 N ke arah kiri melawan gaya dorong',
        '110 N ke arah kanan sesuai arah dorongan',
        '70 N ke arah kanan sesuai arah dorongan',
        '90 N ke arah kanan mengabaikan gaya gesek',
      ],
      correctIndex: 2,
      explanation:
        'Resultan gaya R = (55 + 35) - 20 = 90 - 20 = 70 N ke arah kanan.',
    },
    {
      id: 'ipa-26',
      number: 26,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Gerak dan Gaya',
      prompt:
        'Bacalah cerita singkat berikut! Ketika bus sekolah melaju kencang lalu sopir menginjak rem secara mendadak karena ada penyeberang jalan, tubuh para penumpang otomatis terdorong ke depan. Peristiwa tersebut merupakan bukti nyata dari berlakunya...',
      options: [
        'Hukum Gravitasi mengenai tarikan inti bumi',
        'Hukum II Newton mengenai besar percepatan benda',
        'Hukum III Newton mengenai gaya aksi dan reaksi',
        'Hukum I Newton mengenai sifat kelembaman benda',
      ],
      correctIndex: 3,
      explanation:
        'Tubuh penumpang cenderung mempertahankan keadaan gerak majunya (inersia/kelembaman) ketika bus direm mendadak, sesuai Hukum I Newton.',
    },
    {
      id: 'ipa-27',
      number: 27,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Gerak dan Gaya',
      prompt:
        'Sebuah troli bermassa 20 kg ditarik di atas lantai licin dengan gaya total sebesar 60 N. Berdasarkan Hukum II Newton, besar percepatan yang dialami troli tersebut adalah...',
      options: [
        '4 m/s² sesuai pembagian gaya oleh massa',
        '3 m/s² sesuai pembagian gaya oleh massa',
        '12 m/s² sesuai perkalian gaya dan massa',
        '0,33 m/s² sesuai pembagian massa oleh gaya',
      ],
      correctIndex: 1,
      explanation:
        'Menurut Hukum II Newton: a = ΣF / m = 60 N / 20 kg = 3 m/s².',
    },
    {
      id: 'ipa-28',
      number: 28,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Gerak dan Gaya',
      prompt:
        'Seorang perenang mendorong dinding kolam ke arah belakang menggunakan kedua kakinya sehingga tubuhnya meluncur cepat ke arah depan. Fenomena ini merupakan penerapan...',
      options: [
        'Hukum III Newton tentang pasangan gaya aksi reaksi',
        'Hukum I Newton tentang benda diam tetap diam',
        'Gaya magnet antara kaki perenang dan ubin kolam',
        'Gaya pegas yang hanya muncul saat air membeku',
      ],
      correctIndex: 0,
      explanation:
        'Kaki memberi gaya aksi ke belakang pada dinding kolam, dan dinding kolam memberi gaya reaksi sama besar ke depan pada perenang (Hukum III Newton).',
    },
    {
      id: 'ipa-29',
      number: 29,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Gerak dan Gaya',
      prompt:
        'Dina duduk di dalam kereta api yang sedang melaju meninggalkan stasiun Surabaya. Manakah pernyataan yang benar mengenai sifat gerak relatif bagi Dina?',
      options: [
        'Dina diam terhadap pohon di luar maupun tiang lampu stasiun',
        'Dina bergerak terhadap kursinya tetapi diam terhadap tiang stasiun',
        'Dina diam terhadap kursinya tetapi bergerak terhadap tiang stasiun',
        'Dina bergerak terhadap tas sekolah yang diletakkan di pangkuannya',
      ],
      correctIndex: 2,
      explanation:
        'Gerak bersifat relatif terhadap titik acuan: jarak Dina ke kursi tetap (diam terhadap kursi), tetapi menjauhi tiang stasiun (bergerak terhadap stasiun).',
    },
    {
      id: 'ipa-30',
      number: 30,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Gerak dan Gaya',
      prompt:
        'Mengapa ban sepeda motor dan telapak sepatu olahraga dibuat memiliki alur berpola kasar (tidak licin)?',
      options: [
        'Memperkecil luas permukaan kontak agar ban cepat menjadi panas',
        'Menghilangkan seluruh gaya gesek agar melaju tanpa kendali',
        'Mengurangi massa total kendaraan saat melewati jalan menanjak',
        'Memperbesar gaya gesek agar tidak mudah tergelincir di jalan',
      ],
      correctIndex: 3,
      explanation:
        'Alur kasar pada ban dan sol sepatu bertujuan memperbesar gaya gesek sehingga cengkeraman kuat dan mencegah tergelincir.',
    },
  ],
  quickReviewPoints: [
    '7 Besaran Pokok SI: Panjang (m), Massa (kg), Waktu (s), Suhu (K), Kuat Arus (A), Intensitas Cahaya (cd), Jumlah Zat (mol).',
    'Variabel bebas = yang diubah peneliti; variabel terikat = yang diukur; variabel kontrol = yang dibuat tetap sama.',
    'Perubahan fisika tidak menghasilkan zat baru; perubahan kimia menghasilkan zat baru (berkarat, terbakar, membusuk, fermentasi).',
    'Massa jenis ρ = m / V (1 g/cm³ = 1.000 kg/m³); benda mengapung bila ρ benda < ρ cairan.',
    'Perbandingan skala suhu C : R : (F - 32) = 5 : 4 : 9 dan K = °C + 273; kalor Q = m · c · ΔT.',
    'Hukum I Newton (ΣF = 0, kelembaman), Hukum II Newton (ΣF = m · a), Hukum III Newton (F aksi = -F reaksi).',
  ],
  coreRules: [
    {
      title: 'Rumus Massa Jenis & Kalor',
      rule: 'ρ = m / V (1 g/cm³ = 1.000 kg/m³) | Kalor naik suhu: Q = m · c · ΔT.',
    },
    {
      title: 'Rumus Konversi Suhu',
      rule: 'C : R : (F - 32) = 5 : 4 : 9 | T(K) = t(°C) + 273.',
    },
    {
      title: 'Rumus Gerak & Gaya',
      rule: 'v = s / t | a = (vt - v0) / t | ΣF = m · a (Hukum II Newton).',
    },
  ],
  sasTips: [
    {
      title: 'Samakan Satuan Sebelum Menghitung Rumus',
      tip: 'Pastikan massa (g atau kg) cocok dengan volume (cm³ atau m³) atau kalor jenis (J/kg°C) sebelum mengalikan angka.',
    },
    {
      title: 'Perhatikan Arah Pada Soal Perpindahan & Resultan Gaya',
      tip: 'Gerak atau gaya yang berlawanan arah harus dikurangkan, sedangkan yang tegak lurus (utara-timur) dihitung memakai Pythagoras.',
    },
  ],
  officialSources: [
    {
      title: 'Ilmu Pengetahuan Alam untuk SMP/MTs Kelas VII Edisi Revisi (Victoriani Inabuy, Cece Sutia, Okky Fajar Tri Maryana, dkk.)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Siswa Resmi Edisi Revisi Terbaru TA 2026/2027 arahan Dindikbud Kab. Sidoarjo (Bab 1 Hakikat Sains, Bab 2 Zat & Perubahannya, Bab 3 Suhu Kalor Pemuaian, Bab 4 Gerak & Gaya).',
    },
    {
      title: 'Rangkuman IPA Kelas 7: Pengukuran, Massa Jenis, Kalor, & Hukum Newton',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping cara baca jangka sorong/mikrometer, perubahan fisika-kimia, konversi skala termometer, pemuaian, dan GLB/Hukum Newton.',
    },
    {
      title: 'Materi Lengkap Sains SMP: Metode Ilmiah, Wujud Zat, & Dinamika Gerak',
      publisher: 'Zenius Education Blog (zenius.net)',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel penguatan variabel penelitian, azas Black/kalor laten, pemisahan campuran, dan hitungan jarak-perpindahan-gaya.',
    },
    {
      title: 'Portal Asesmen Literasi Sains & Numerasi Pusmendik',
      publisher: 'Pusat Asesmen Pendidikan (Pusmendik) Kemendikdasmen',
      url: 'https://pusmendik.kemdikdasmen.go.id/',
      description: 'Rujukan soal literasi sains berbasis tabel percobaan dan cerita kontekstual SMP Kelas VII.',
    },
  ],
};
