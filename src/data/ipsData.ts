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
        'Tema 1 IPS Edisi Revisi mengenalkan lokasi tempat tinggal dan konektivitas antarruang melalui peta, pembagian tiga zona waktu, perubahan iklim global (El Niño/La Niña), serta mitigasi bencana alam di Indonesia.',
      numberedPoints: [
        {
          heading: '1. Keberadaan Diri, Silsilah Keluarga, & Letak Geografis–Geologis Indonesia',
          detail:
            'Pengertian & Letak:\n1. Silsilah Keluarga: bagan garis keturunan keluarga (kakek-nenek, orang tua, anak) untuk mengenal sejarah asal-usul diri.\n2. Letak Geografis: Indonesia di posisi silang antara Benua Asia–Australia serta Samudra Hindia–Pasifik.\n3. Dampak Angin Muson: Muson Barat (Okt–Apr -> musim hujan) dan Muson Timur (Apr–Okt -> musim kemarau).\n4. Letak Geologis: pertemuan 3 lempeng aktif (Eurasia, Indo-Australia, Pasifik) dan jalur Cincin Api Pasifik (tanah vulkanik subur sekaligus rawan gempa/gunung api).',
        },
        {
          heading: '2. Lokasi Absolut (Astronomis), Tiga Zona Waktu, & Lokasi Relatif',
          detail:
            'Perbedaan Lokasi Absolut vs Relatif:\n1. Lokasi Absolut: berdasarkan koordinat lintang–bujur dan sifatnya TETAP. Letak astronomis Indonesia: 6° LU – 11° LS (iklim tropis) dan 95° BT – 141° BT.\n2. Lokasi Relatif: berdasarkan kondisi wilayah sekitarnya dan sifatnya DINAMIS/dapat berubah.\n\nTiga Zona Waktu Indonesia (Selisih 1 Jam):\n1. WIB (105° BT / UTC+7): Sumatra, Jawa (termasuk Sidoarjo), Kalbar, Kalteng.\n2. WITA (120° BT / UTC+8): Bali, Kaltim, Kalsel, Kaltara, Sulawesi, NTT, NTB.\n3. WIT (135° BT / UTC+9): Maluku dan Papua.',
        },
        {
          heading: '3. Konektivitas Antarruang & Syarat Interaksi Wilayah',
          detail:
            'Tiga Syarat Interaksi Antarruang (Edward Ullman):\n1. Saling Melengkapi (Complementarity): beda potensi sumber daya (tambak bandeng Sidoarjo <-> sayuran pegunungan Malang).\n2. Kesempatan Antara (Intervening Opportunity): hadirnya wilayah ketiga yang lebih dekat/murah sehingga mengalihkan arah perdagangan.\n3. Kemudahan Transfer (Transferability): ketersediaan sarana jalan, pelabuhan, dan biaya angkut.',
        },
        {
          heading: '4. Delapan Komponen Peta yang Baik',
          detail:
            'Pengertian Peta:\nGambaran permukaan bumi pada bidang datar yang diperkecil dengan skala tertentu.\n\nDelapan Komponen Wajib Peta:\n1. Judul Peta (isi dan wilayah peta).\n2. Skala Peta (angka atau garis; Skala = JP : JS, 1 km = 100.000 cm).\n3. Orientasi Arah Utara (tanda panah arah).\n4. Simbol Peta (titik, garis, area, warna biru air & hijau dataran rendah).\n5. Garis Astronomis (lintang dan bujur).\n6. Legenda (keterangan arti seluruh simbol peta).\n7. Inset (peta kecil sisipan penunjuk lokasi lebih luas).\n8. Sumber dan Tahun Pembuatan Peta.',
        },
        {
          heading: '5. Perubahan Iklim Global (El Niño/La Niña) & Mitigasi Bencana Alam',
          detail:
            'Perubahan Iklim & Anomali Cuaca:\n1. Pemanasan Global: naiknya gas rumah kaca (CO₂, metana) yang memicu kenaikan muka air laut (ancaman abrasi tambak pesisir).\n2. El Niño: pemanasan suhu muka laut Pasifik menyebabkan kemarau panjang/kekeringan di Indonesia.\n3. La Niña: pendinginan suhu laut Pasifik menyebabkan curah hujan ekstrem/banjir.\n\nJenis Mitigasi Bencana Alam:\n1. Mitigasi Struktural: pembangunan fisik tanggul banjir, bangunan tahan gempa, dan sabuk hijau mangrove.\n2. Mitigasi Nonstruktural: penyusunan peta rawan bencana, edukasi siswa, serta simulasi evakuasi.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Lokasi, Peta, Perubahan Iklim, & Mitigasi Bencana (Tema 1 Edisi Revisi)',
          caption: 'Lokasi absolut vs relatif, zona waktu, komponen peta, El Niño/La Niña, dan mitigasi bencana.',
          illustrationType: 'peta',
          headers: ['Konsep Keruangan & Iklim', 'Pengertian Baku (Buku IPS Edisi Revisi)', 'Ciri-Ciri Karakteristik / Rumus', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            [
              'Lokasi Absolut vs Relatif',
              'Pengertian:\nAbsolut berdasar koordinat lintang-bujur; Relatif berdasar patokan wilayah sekitar.',
              'Perbedaan:\n1. Absolut sifatnya tetap/pasti.\n2. Relatif sifatnya dinamis sesuai kondisi sekitar.',
              'Indonesia 6° LU–11° LS & 95°–141° BT (absolut); diapit 2 benua (relatif)',
            ],
            [
              'Letak Geologis & Zona Waktu',
              'Pengertian:\nPertemuan 3 lempeng tektonik (Eurasia, Indo-Australia, Pasifik) & pembagian waktu.',
              'Ciri & Zona:\n1. Jalur Ring of Fire (tanah subur namun rawan gempa/tsunami).\n2. WIB (UTC+7), WITA (+8), WIT (+9).',
              'Sidoarjo berzona WIB; selisih 1 jam lebih lambat dari Bali (WITA)',
            ],
            [
              'Skala & Komponen Peta',
              'Pengertian:\nPerbandingan jarak peta dengan jarak sebenarnya serta unsur kelengkapan peta.',
              'Aturan Hitung:\n1. Skala = JP : JS (1 km = 100.000 cm).\n2. JS = JP × penyebut skala.\n3. Legenda = keterangan simbol; Inset = peta sisipan.',
              'Skala 1 : 250.000, JP = 8 cm -> JS = 8 × 2,5 km = 20 km',
            ],
            [
              'Perubahan Iklim & Mitigasi',
              'Pengertian:\nAnomali iklim global (El Niño/La Niña) serta upaya pengurangan risiko bencana.',
              'Jenis & Perbedaan:\n1. El Niño (kemarau kering) vs La Niña (hujan ekstrem).\n2. Mitigasi Struktural (fisik/tanggul) vs Nonstruktural (edukasi/simulasi).',
              'Sabuk mangrove pesisir Sidoarjo dan simulasi berlindung di bawah meja',
            ],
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
        'Aturan Utama:\n1. Lokasi absolut memakai lintang–bujur (tetap); relatif memakai wilayah sekitar (berubah).\n2. Rumus jarak peta: JS = JP × Penyebut Skala (bagi 100.000 untuk ubah cm ke km).\n3. El Niño = kemarau kering; La Niña = hujan lebat.',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Tema 1: Interaksi Sosial, Lembaga, Ekonomi, & Ilmu Sejarah',
      subtitle: 'Sosialisasi, Norma & 5 Lembaga Sosial, Pasar-Permintaan-Penawaran, Kelangkaan, & Ilmu Sejarah',
      summary:
        'Manusia berinteraksi melalui proses sosialisasi pembentuk kepribadian, mematuhi norma dan 5 lembaga sosial, mengatur skala prioritas serta mekanisme permintaan-penawaran pasar di tengah kelangkaan, dan memahami konsep ilmu sejarah.',
      numberedPoints: [
        {
          heading: '1. Sosialisasi, Pembentuk Kepribadian, & Bentuk Interaksi Sosial',
          detail:
            'Empat Agen Sosialisasi:\n1. Keluarga (primer/pertama), (2) Sekolah (formal), (3) Teman Sebaya (peer group), dan (4) Media Massa.\n\nEmpat Faktor Pembentuk Kepribadian:\n1. Warisan biologis (fisik/genetik), (2) Lingkungan geografis, (3) Kebudayaan masyarakat, dan (4) Pengalaman unik pribadi/kelompok.\n\nBentuk Interaksi Sosial (Syarat: Kontak Sosial & Komunikasi):\n1. Asosiatif (persatuan): Kerja sama, Akomodasi (reda konflik), Asimilasi (lebur jadi budaya baru), Akulturasi (padu budaya tanpa hilang ciri asli).\n2. Disosiatif (pertentangan): Persaingan/kompetisi, Kontravensi (tidak suka tersembunyi), Konflik terbuka.',
        },
        {
          heading: '2. Empat Tingkatan Norma & Lima Lembaga Sosial',
          detail:
            'Empat Tingkatan Norma (Sanksi Ringan -> Berat):\n1. Cara (Usage): tata cara pribadi (makan mengecap), sanksi teguran ringan.\n2. Kebiasaan (Folkways): perbuatan berulang (memberi salam), sanksi sindiran.\n3. Tata Kelakuan (Mores): moral baik-buruk (larangan mencuri), sanksi berat.\n4. Adat Istiadat (Customs): aturan turun-temurun komunitas, sanksi adat tegas.\n\nLima Lembaga Sosial & Fungsinya:\n1. Keluarga: fungsi reproduksi, afeksi (kasih sayang), sosialisasi primer, dan perlindungan.\n2. Agama: pedoman keyakinan spiritual, ketenangan batin, dan pengendalian moral.\n3. Pendidikan: pewarisan ilmu pengetahuan, keterampilan, dan gelar/status formal.\n4. Ekonomi: pengaturan produksi, distribusi, serta pemenuhan kebutuhan materi.\n5. Politik: menjaga ketertiban umum, merumuskan hukum/undang-undang, dan menegakkan kekuasaan.',
        },
        {
          heading: '3. Kebutuhan Manusia, Alat Pemuas, dan Skala Prioritas',
          detail:
            'Jenis Kebutuhan Menurut Intensitas:\n1. Primer (pokok): pangan, sandang, papan.\n2. Sekunder (pelengkap): sepatu olahraga, sepeda, gawai belajar.\n3. Tersier (mewah): perhiasan berlian, mobil sport.\n\nHubungan Alat Pemuas Kebutuhan:\n1. Barang Substitusi: saling menggantikan (nasi <-> roti/mi).\n2. Barang Komplementer: saling melengkapi (kompor <-> gas LPG).\n3. Skala Prioritas: mendahulukan kebutuhan terpenting dan paling mendesak.',
        },
        {
          heading: '4. Kelangkaan, Kegiatan Ekonomi, Permintaan-Penawaran & Jenis Pasar',
          detail:
            'Kelangkaan (Scarcity) & Tiga Kegiatan Ekonomi:\n1. Kelangkaan: kebutuhan tak terbatas vs sumber daya terbatas.\n2. Produksi (menambah nilai guna), Distribusi (menyalurkan ke konsumen), Konsumsi (menghabiskan nilai guna).\n\nPermintaan, Penawaran, & Pasar:\n1. Hukum Permintaan: harga naik -> jumlah diminta turun (faktor: harga, pendapatan, selera, jumlah penduduk).\n2. Hukum Penawaran: harga naik -> jumlah ditawarkan naik (faktor: harga, biaya produksi, teknologi).\n3. Jenis Pasar: Pasar Konkret (penjual-pembeli bertemu langsung, misal Pasar Larangan Sidoarjo) vs Pasar Abstrak/Daring (transaksi via aplikasi tanpa tatap muka fisik).',
        },
        {
          heading: '5. Konsep Dasar Ilmu Sejarah (Manusia, Ruang, Waktu, & Sumber)',
          detail:
            'Tiga Unsur Utama Sejarah:\n1. Manusia (pelaku), (2) Ruang (lokasi kejadian), dan (3) Waktu (kronologi/periode).\n\nCara Berpikir & Sumber Sejarah:\n1. Diakronis: memanjang dalam waktu, menyusuri urutan kronologis antarperiode.\n2. Sinkronis: melebar dalam ruang, mengkaji mendalam satu kurun waktu tertentu.\n3. Sumber Primer (saksi mata langsung, prasasti, arsip asli) vs Sumber Sekunder (buku sejarah, ensiklopedia).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Interaksi, 5 Lembaga Sosial, Pasar, & Ilmu Sejarah (Tema 1 Edisi Revisi)',
          caption: 'Agen sosialisasi, 4 norma, 5 lembaga sosial, hukum permintaan-penawaran & pasar, serta konsep ilmu sejarah.',
          illustrationType: 'peta',
          headers: ['Konsep Sosial, Ekonomi, & Sejarah', 'Pengertian Baku (Buku IPS Edisi Revisi)', 'Ciri-Ciri Tingkatan / Sanksi / Unsur', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            [
              'Sosialisasi & Interaksi',
              'Pengertian:\nProses belajar nilai-norma dan hubungan timbal balik antarwarga.',
              'Jenis Interaksi:\n1. Asosiatif: Kerja sama, Akomodasi, Akulturasi, Asimilasi.\n2. Disosiatif: Persaingan, Kontravensi, Konflik.',
              'Gotong royong warga (asosiatif) vs sengketa batas lahan (disosiatif)',
            ],
            [
              '4 Norma & 5 Lembaga Sosial',
              'Pengertian:\nKaidah perilaku dan himpunan norma pengatur kebutuhan pokok masyarakat.',
              'Urutan & Jenis:\n1. Norma: Usage -> Folkways -> Mores -> Customs.\n2. Lembaga: Keluarga, Agama, Pendidikan, Ekonomi, Politik.',
              'Keluarga (afeksi/primer); Pendidikan (ilmu); Politik (hukum & tertib)',
            ],
            [
              'Kelangkaan, Permintaan & Pasar',
              'Pengertian:\nKesenjangan sumber daya serta pertemuan permintaan pembeli dan penawaran penjual.',
              'Ciri Pasar & Hukum:\n1. Harga naik -> permintaan turun, penawaran naik.\n2. Pasar Konkret (tatap muka) vs Pasar Abstrak (daring/online).',
              'Mendahulukan buku sekolah (skala prioritas); belanja via lokapasar (pasar abstrak)',
            ],
            [
              'Konsep Dasar Ilmu Sejarah',
              'Pengertian:\nKajian peristiwa masa lalu berunsur Manusia, Ruang, dan Waktu.',
              'Perbedaan Berpikir:\n1. Diakronis: memanjang dalam waktu (kronologis).\n2. Sinkronis: melebar dalam ruang (mendalam satu waktu).\n3. Sumber: Primer (asli/prasasti) vs Sekunder (buku).',
              'Prasasti Yupa Kutai (Sumber Primer) vs buku teks sejarah (Sumber Sekunder)',
            ],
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
          caseTitle: 'Membedakan Fungsi 5 Lembaga Sosial',
          exampleText:
            'Orang tua memberi kasih sayang dan menanamkan kejujuran sejak dini, sementara DPR dan pemerintah menyusun aturan lalu lintas.',
          sasApplication:
            'Orang tua menjalankan fungsi Lembaga Keluarga (afeksi & sosialisasi), sedangkan pemerintah menjalankan fungsi Lembaga Politik.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Urutan Norma, 5 Lembaga, & Diakronis-Sinkronis',
      goldenRuleText:
        'Aturan Utama:\n1. Urutan sanksi norma ringan ke berat: Usage -> Folkways -> Mores -> Customs.\n2. Diakronis = memanjang dalam WAKTU; Sinkronis = melebar dalam RUANG.\n3. Sumber Primer = bukti asli zaman itu; Sekunder = tulisan ulang peneliti.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Tema 2: Keberagaman Lingkungan, Praaksara, & Kebutuhan',
      subtitle: 'Pelestarian Lingkungan (3R), Zaman Geologis & Manusia Purba, Zaman Arkeologis, & Literasi Finansial',
      summary:
        'Sesuai Tema 2 IPS Edisi Revisi, siswa mempelajari pelestarian alam (3R), pembabakan geologis (4 zaman) beserta 3 jenis manusia purba Indonesia, pembabakan arkeologis batu hingga logam, asal-usul leluhur, dan literasi finansial pelajar.',
      numberedPoints: [
        {
          heading: '1. Pelestarian Lingkungan Hidup & Prinsip 3R',
          detail:
            'Upaya Konservasi Nyata:\n1. Reboisasi hulu sungai dan penanaman sabuk hijau mangrove di pesisir timur Sidoarjo untuk mencegah abrasi serta menjaga tambak bandeng/udang.\n2. Prinsip 3R:\n   - Reduce: mengurangi penggunaan plastik sekali pakai.\n   - Reuse: memakai ulang botol/wadah layak pakai.\n   - Recycle: mendaur ulang limbah menjadi kompos atau kerajinan bernilai.',
        },
        {
          heading: '2. Empat Zaman Geologis & Tiga Manusia Purba di Indonesia',
          detail:
            'Empat Pembabakan Geologis:\n1. Arkaekum (±2,5 miliar tahun lalu): bumi masih panas membara, belum ada kehidupan.\n2. Paleozoikum (±340 juta tahun lalu): muncul makhluk bersel satu, ikan, amfibi.\n3. Mesozoikum (±140 juta tahun lalu): zaman reptil raksasa (dinosaurus).\n4. Neozoikum / Kenozoikum (±60 juta tahun lalu): terbagi Tersier dan Kuarter (mulai muncul manusia purba).\n\nTiga Manusia Purba Penting di Indonesia:\n1. Meganthropus palaeojavanicus (Sangiran): berbadan besar tegap, rahang kuat.\n2. Pithecanthropus erectus (Trinil, Ngawi oleh Eugène Dubois): manusia kera berjalan tegak.\n3. Homo soloensis / Homo wajakensis: jenis manusia purba yang lebih cerdas/modern.',
        },
        {
          heading: '3. Empat Zaman Arkeologis Batu (Paleolitikum s.d. Megalitikum)',
          detail:
            'Tahapan Zaman Batu:\n1. Paleolitikum (Batu Tua): alat batu kasar (kapak genggam/perimbas), food gathering (berburu-meramu), hidup berpindah-pindah (nomaden).\n2. Mesolitikum (Batu Madya): tinggal di gua payung (abris sous roche), meninggalkan bukit kulit kerang (kjokkenmoddinger), hidup semi-sedenter.\n3. Neolitikum (Batu Muda): REVOLUSI dari food gathering menjadi food producing (bercocok tanam & beternak), menetap (sedenter), alat batu halus (kapak persegi & lonjong).\n4. Megalitikum (Batu Besar): tradisi pemujaan arwah leluhur memakai Menhir (tugu batu), Dolmen (meja sesaji), Sarkofagus (peti jenazah batu), dan Punden Berundak.',
        },
        {
          heading: '4. Zaman Logam (Perundagian), Leluhur Nusantara, & Literasi Finansial',
          detail:
            'Zaman Logam & Asal Leluhur:\n1. Teknik tuang logam: a cire perdue (cetakan lilin sekali pakai untuk benda berhias rumit) dan bivalve (cetakan batu setangkup bisa dipakai ulang), menghasilkan nekara, moko, kapak corong.\n2. Teori Yunan (Asal Leluhur): Proto Melayu (±1500 SM bawa Neolitikum, misal Dayak/Toraja) dan Deutero Melayu (±500 SM bawa budaya logam Dongson, misal Jawa/Bugis/Melayu).\n\nPembiasaan Kebutuhan & Literasi Finansial:\n1. Pembangunan berkelanjutan: memenuhi kebutuhan kini tanpa mengorbankan hak generasi mendatang.\n2. Literasi finansial: menyusun anggaran, membedakan kebutuhan vs keinginan, dan menabung rutin.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Zaman Geologis, Arkeologis Praaksara, & Leluhur Nusantara (Tema 2)',
          caption: 'Periodisasi geologis, 3 manusia purba, 4 zaman batu + logam, asal leluhur, dan pelestarian lingkungan.',
          illustrationType: 'praaksara',
          headers: ['Zaman / Konsep Praaksara', 'Pengertian Baku (Buku Kemendikbud)', 'Ciri-Ciri Pola Hidup & Teknologi', 'Hasil Budaya & Penerapan Ujian SAS'],
          rows: [
            [
              '4 Zaman Geologis & Purba',
              'Pengertian:\nPembabakan sejarah bumi berdasar lapisan batuan hingga muncul manusia purba.',
              'Urutan Zaman:\n1. Arkaekum (belum ada hidup) -> Paleozoikum (ikan).\n2. Mesozoikum (dinosaurus) -> Neozoikum (manusia purba).\n3. Purba RI: Meganthropus, Pithecanthropus erectus, Homo.',
              'Fosil Pithecanthropus erectus ditemukan di Trinil, Ngawi, Jawa Timur',
            ],
            [
              'Paleolitikum & Mesolitikum',
              'Pengertian:\nZaman batu kasar nomaden hingga zaman batu madya semi-menetap.',
              'Perbedaan:\n1. Paleolitikum: batu kasar, berburu-meramu (food gathering), nomaden.\n2. Mesolitikum: gua abris sous roche & sampah kerang kjokkenmoddinger.',
              'Kapak genggam/perimbas (Paleolitikum) vs Pebble & lukisan gua (Mesolitikum)',
            ],
            [
              'Neolitikum & Megalitikum',
              'Pengertian:\nRevolusi bercocok tanam menetap dan tradisi batu besar pemujaan leluhur.',
              'Ciri-Ciri:\n1. Neolitikum: food producing (bercocok tanam), menetap, kapak persegi/lonjong.\n2. Megalitikum: Menhir (tugu), Dolmen (meja), Sarkofagus, Punden Berundak.',
              'Revolusi Neolitikum mengubah manusia dari pencari ke penghasil pangan',
            ],
            [
              'Perundagian & Leluhur RI',
              'Pengertian:\nZaman kemahiran olah logam serta gelombang migrasi Proto & Deutero Melayu.',
              'Teknik & Gelombang:\n1. Logam: a cire perdue (cetakan lilin) vs bivalve (dua tangkup).\n2. Proto Melayu (1500 SM, Neolitikum) vs Deutero Melayu (500 SM, Logam).',
              'Nekara & kapak corong perunggu Dongson dibawa gelombang Deutero Melayu',
            ],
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
          caseTitle: 'Pembangunan Berkelanjutan & Literasi Keuangan Sekolah',
          exampleText:
            'Warga SMP menerapkan pilah sampah 3R, membawa botol guna ulang, serta menyisihkan uang jajan untuk tabungan kelas.',
          sasApplication:
            'Tindakan ini mendukung prinsip Reduce-Reuse-Recycle sekaligus literasi finansial pelajar.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Zaman Batu, Logam, & Manusia Purba',
      goldenRuleText:
        'Aturan Utama:\n1. Geologis: Arkaekum -> Paleozoikum -> Mesozoikum (dinosaurus) -> Neozoikum (manusia).\n2. Arkeologis: Paleolitikum (kasar/nomaden) -> Mesolitikum (gua/kerang) -> Neolitikum (halus/bercocok tanam) -> Megalitikum (menhir/dolmen) -> Perundagian (logam).',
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
