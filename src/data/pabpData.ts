import type { SubjectData } from '../types/exam';

export const pabpSubject: SubjectData = {
  id: 'pabp-7',
  code: 'PABP-7',
  name: 'Pendidikan Agama Islam & Budi Pekerti',
  shortName: 'PAI & Budi Pekerti',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Bahasa Indonesia (id-ID)',
  accentColor: '#3b8526',
  pixelBlockTheme: 'emerald',
  description:
    'Modul pendamping lengkap SAS Ganjil Kelas 7 Kabupaten Sidoarjo (Kemendikbudristek & Kemenag): Al-Qur’an & Sunah, Asmaulhusna, Salat & Zikir, Sujud Sunnah, serta Sejarah Bani Umayyah di Damaskus.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      subtitle: 'Q.S. an-Nisa’ [4]: 59, Q.S. an-Nahl [16]: 64, Tajwid Alif Lam, dan 4 Fungsi Hadis',
      summary:
        'Bab ini membahas kedudukan Al-Qur’an sebagai sumber hukum Islam pertama dan Hadis/Sunah Nabi Muhammad saw. sebagai sumber hukum kedua, tata cara menyikapi perbedaan pendapat, serta hukum bacaan Alif Lam Syamsiyyah dan Qamariyah.',
      numberedPoints: [
        {
          heading: '1. Kandungan Lengkap Q.S. an-Nisa’ [4]: 59 (Ketaatan & Solusi Perselisihan)',
          detail:
            'Allah Swt. berfirman: "Yaa ayyuhalladziina aamanuu athii’ullaaha wa athii’ur-rasuula wa ulil-amri minkum..." Artinya: Wahai orang-orang yang beriman! Taatilah Allah dan taatilah Rasul (Muhammad), dan Ululamri (pemegang kekuasaan) di antara kamu. Ketaatan kepada Allah dan Rasul bersifat mutlak, sedangkan kepada Ululamri (orang tua, guru, pemimpin) wajib selama tidak memerintahkan kemaksiatan. Jika terjadi perselisihan pendapat, umat Islam wajib mengembalikannya kepada Al-Qur’an dan Sunah Rasul.'
        },
        {
          heading: '2. Kandungan Lengkap Q.S. an-Nahl [16]: 64 (Fungsi Turunnya Al-Qur’an)',
          detail:
            'Lafaz "Wa maa anzalnaa ‘alaikal-kitaaba illaa litubayyina lahumul-ladzikhtalafuu fiihi wa hudan wa rahmatan liqaumiy-yu’minuun" menegaskan dua misi utama Al-Qur’an: menjelaskan perkara yang diperselisihkan umat serta menjadi petunjuk (huda) dan rahmat bagi kaum yang beriman.'
        },
        {
          heading: '3. Hukum Tajwid Alif Lam Syamsiyyah dan Alif Lam Qamariyah',
          detail:
            'Alif Lam Syamsiyyah (Idgham Syamsiyyah) terjadi bila ال bertemu 14 huruf: ت ث د ذ ر ز س ش ص ض ط ظ ل ن. Bunyi Lam dileburkan ke huruf berikutnya yang bertasydid (contoh: الرَّسُوْلَ dibaca ar-rasuula, الَّذِيْنَ dibaca alladziina). Alif Lam Qamariyah (Izhar Qamariyah) terjadi bila ال bertemu 14 huruf (ابغ حجك وخف عقيمه): ا ب غ ح ج ك و خ ف ع ق ي م هـ. Huruf Lam bertanda sukun dan dibaca terang jelas (contoh: الْاَمْرِ, الْيَوْمِ الْاٰخِرِ, الْكِتٰبَ).'
        },
        {
          heading: '4. Bentuk dan 4 Fungsi Hadis/Sunah terhadap Al-Qur’an',
          detail:
            'Hadis terbagi menjadi Qauliyah (perkataan), Fi’liyah (perbuatan), dan Taqririyah (ketetapan/persetujuan Nabi). Empat fungsi Hadis terhadap Al-Qur’an: (1) Bayan at-Taqrir: memperkuat hukum yang sudah jelas di Al-Qur’an (misal kewajiban puasa Ramadan & larangan durhaka); (2) Bayan at-Tafsir: merinci ayat yang masih global/mujmal (misal tata cara, waktu, dan jumlah rakaat salat); (3) Bayan at-Tasyri’: menetapkan hukum baru yang belum dirinci Al-Qur’an; (4) Bayan an-Nasakh: mengganti ketentuan hukum terdahulu.'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Perbandingan Alif Lam Syamsiyyah vs Alif Lam Qamariyah',
          caption: 'Perbedaan ciri huruf, tanda baca, pelafalan, dan contoh pada Q.S. an-Nisa’: 59 & an-Nahl: 64.',
          illustrationType: 'tajwid',
          headers: ['Aspek', 'Alif Lam Syamsiyyah (Idgham)', 'Alif Lam Qamariyah (Izhar)'],
          rows: [
            ['Cara Membaca Huruf Lam', 'Dileburkan / tidak terdengar "al-"', 'Dibaca terang dan jelas bunyi "al-"'],
            ['Tanda Baca Khas', 'Huruf setelah ال bertanda tasydid (ّ)', 'Huruf Lam bertanda sukun (ْ)'],
            ['Jumlah & Huruf', '14 huruf: ت ث د ذ ر ز س ش ص ض ط ظ ل ن', '14 huruf: ا ب غ ح ج ك و خ ف ع ق ي م هـ'],
            ['Contoh pada Ayat', 'الرَّسُوْلَ (ar-rasuula), الَّذِيْنَ (alladziina)', 'الْاَمْرِ (al-amri), الْكِتٰبَ (al-kitaaba)']
          ]
        }
      ],
      examples: [
        {
          caseTitle: 'Penerapan Soal SAS: Ketaatan kepada Pemimpin',
          exampleText:
            'Ketua OSIS atau guru mengajak siswa melakukan bakti sosial dan menaati tata tertib sekolah yang baik.',
          sasApplication:
            'Perintah ululamri wajib ditaati selama tidak bertentangan dengan ajaran Allah Swt. dan Rasul-Nya.'
        },
        {
          caseTitle: 'Penerapan Soal SAS: Identifikasi Fungsi Hadis',
          exampleText:
            'Al-Qur’an mewajibkan salat, lalu Hadis merinci 5 waktu, rakaat, dan gerakan takbir hingga salam.',
          sasApplication:
            'Hadis yang merinci ayat global disebut Bayan at-Tafsir; yang menegaskan hukum yang sudah ada disebut Bayan at-Taqrir.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        'Taat Allah & Rasul = Mutlak · Taat Ululamri = Selama tidak maksiat · Perselisihan = Kembali ke Al-Qur’an & Sunah · Tasydid = Syamsiyyah · Lam Sukun = Qamariyah · Tafsir = Merinci · Taqrir = Memperkuat.'
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Meneladani Nama dan Sifat Allah untuk Kebaikan Hidup',
      subtitle: 'Makna, Dalil Naqli, dan Penerapan Asmaulhusna Al-‘Alim, Al-Khabir, As-Sami’, & Al-Bashir',
      summary:
        'Allah Swt. memiliki 99 Asmaulhusna (Q.S. al-A’raf [7]: 180). Bab ini memfokuskan empat nama agung yang membentuk karakter pelajar jujur, teliti, haus ilmu, dan santun bertutur kata.',
      numberedPoints: [
        {
          heading: '1. Al-‘Alim (اَلْعَلِيْمُ — Yang Maha Mengetahui)',
          detail:
            'Allah mengetahui segala sesuatu yang lahir maupun tersembunyi di langit dan bumi tanpa batas ruang dan waktu (Q.S. al-An’am [6]: 59 & Q.S. al-A’raf [7]: 180). Keteladanan pelajar SMP: rajin menuntut ilmu, gemar membaca buku, bersungguh-sungguh belajar, serta bersikap rendah hati (tawadu) dan tidak pelit berbagi ilmu.'
        },
        {
          heading: '2. Al-Khabir (اَلْخَبِيْرُ — Yang Mahateliti)',
          detail:
            'Allah mengetahui segala perkara sekecil atom hingga rahasia niat di lubuk hati manusia (Q.S. at-Taubah [9]: 16). Keteladanan pelajar saat ujian: membaca soal cermat, mengecek jawaban dengan teliti, tidak tergesa-gesa, dan mengerjakan tugas dengan rapi.'
        },
        {
          heading: '3. As-Sami’ (اَلسَّمِيْعُ — Yang Maha Mendengar)',
          detail:
            'Allah mendengar seluruh suara di alam semesta sekaligus bisikan doa dalam hati (Q.S. al-Baqarah [2]: 256). Keteladanan pelajar: menjadi pendengar yang baik ketika guru/orang tua berbicara, menjaga lisan dari ghibah (menggunjing), dusta, serta membiasakan zikir dan doa.'
        },
        {
          heading: '4. Al-Bashir (اَلْبَصِيْرُ — Yang Maha Melihat)',
          detail:
            'Allah melihat seluruh amal perbuatan makhluk baik di tempat terang maupun tersembunyi (Q.S. al-Hujurat [49]: 18). Keteladanan pelajar: berperilaku mawas diri (muraqabah) dan jujur di mana saja, misalnya membayar pas di kantin kejujuran sekolah meski tanpa penjaga.'
        }
      ],
      examples: [
        {
          caseTitle: 'Studi Kasus Kantin Kejujuran Sekolah',
          exampleText:
            'Seorang siswa mengambil roti dan membayar tepat di kotak kantin kejujuran walau tidak ada petugas atau CCTV.',
          sasApplication:
            'Keyakinan bahwa Allah selalu melihat setiap perbuatan meneladani Asmaulhusna Al-Bashir.'
        },
        {
          caseTitle: 'Studi Kasus Ketelitian Saat Ujian',
          exampleText:
            'Siswa memeriksa ulang lembar soal SAS sebelum dikumpulkan agar tidak ada nomor yang terlewat.',
          sasApplication:
            'Sikap teliti, cermat, dan tidak tergesa-gesa merupakan wujud meneladani Al-Khabir.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        'Al-‘Alim = Rajin ilmu & rendah hati · Al-Khabir = Teliti & cermat · As-Sami’ = Pendengar baik & jaga lisan · Al-Bashir = Jujur meski tak ada manusia melihat.'
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Menghadirkan Salat dan Zikir dalam Kehidupan',
      subtitle: 'Syarat, Rukun, Hikmah Salat (al-‘Ankabut: 45), dan Lafaz serta Hikmah Zikir (ar-Ra’d: 28)',
      summary:
        'Salat adalah tiang agama (‘imad ad-din) yang menjaga perilaku seorang muslim dari perbuatan keji dan mungkar, sedangkan zikir menjadi penyejuk dan penenteram hati.',
      numberedPoints: [
        {
          heading: '1. Makna, Syarat, dan Rukun Salat',
          detail:
            'Secara bahasa, salat berarti doa. Secara istilah fikih, salat ialah ibadah yang tersusun dari perkataan dan perbuatan tertentu dimulai dengan takbiratul ihram dan diakhiri salam sesuai syarat dan rukunnya. Syarat wajib: Islam, balig, berakal sehat. Syarat sah: suci dari hadas/najis, menutup aurat, masuk waktu, menghadap kiblat. Rukun salat berjumlah 13 (niat, berdiri bagi yang mampu, takbiratul ihram, al-Fatihah, rukuk, i’tidal, sujud, duduk antara dua sujud, tasyahud akhir, duduk tasyahud akhir, salawat, salam pertama, tertib).'
        },
        {
          heading: '2. Kedudukan & Hikmah Salat (Q.S. al-‘Ankabut [29]: 45)',
          detail:
            'Rasulullah saw. menyebut salat sebagai tiang agama (‘imad ad-din). Dalam Q.S. al-‘Ankabut [29]: 45: "Innash-shalaata tanhaa ‘anil-fahsyaa’i wal-munkar" — sesungguhnya salat itu mencegah dari perbuatan keji (dosa berat/memalukan) dan perbuatan mungkar (segala yang bertentangan dengan syariat).'
        },
        {
          heading: '3. Pengertian, Bacaan, dan Hikmah Zikir (Q.S. ar-Ra’d [13]: 28)',
          detail:
            'Zikir artinya mengingat dan menyebut nama Allah Swt. baik di hati maupun lisan melalui tasbih (Subhanallah), tahmid (Alhamdulillah), tahlil (Laa ilaaha illallah), takbir (Allahu Akbar), istigfar (Astaghfirullah), dan hauqalah. Allah berfirman dalam Q.S. ar-Ra’d [13]: 28 ("Alaa bidzikrillaahi tathma’innul-quluub") bahwa dengan berzikir hati menjadi tenteram dan jauh dari kegelisahan.'
        }
      ],
      examples: [
        {
          caseTitle: 'Salat Sebagai Benteng Akhlak Pelajar',
          exampleText:
            'Siswa yang menjaga salat lima waktu secara khusyuk terhindar dari perilaku mencontek, berkata kasar, dan membully teman.',
          sasApplication:
            'Sesuai Q.S. al-‘Ankabut [29]: 45, salat mencegah perbuatan keji dan mungkar.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        'Salat = Doa & Tiang Agama (‘Imad ad-Din) · al-‘Ankabut: 45 = Mencegah keji (fahsya’) & mungkar · ar-Ra’d: 28 = Zikir menenteramkan hati.'
    },
    {
      id: 'bab-4',
      number: 4,
      title: 'Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      subtitle: 'Tata Cara, Sebab, Bacaan, & Perbedaan Sujud Syukur, Sujud Sahwi, dan Sujud Tilawah',
      summary:
        'Mempelajari tiga sujud sunnah secara tuntas: kapan dikerjakan (di dalam atau di luar salat), berapa kali sujud, bacaan doanya, serta daftar Ayat Sajdah.',
      numberedPoints: [
        {
          heading: '1. Sujud Syukur (1 Kali di Luar Salat)',
          detail:
            'Sujud terima kasih kepada Allah Swt. ketika memperoleh nikmat besar (lulus ujian/juara olimpiade) atau selamat dari musibah/kecelakaan. Tata cara: suci dari hadas dan najis, menghadap kiblat, niat sujud syukur, takbir lalu bersujud 1 kali membaca doa syukur/tahmid ("Subhaanallahi walhamdulillaahi wa laa ilaaha illallaahu wallaahu akbar..."), bangun duduk sejenak, lalu salam.'
        },
        {
          heading: '2. Sujud Sahwi (2 Kali di Dalam Salat)',
          detail:
            'Sujud dua kali di akhir salat (sebelum salam, atau sesudah salam jika baru ingat) karena: (a) kelebihan atau kekurangan rakaat/rukun, (b) lupa meninggalkan sunnah ab’ad seperti tasyahud awal atau qunut, (c) ragu-ragu jumlah rakaat. Jika ragu 3 atau 4 rakaat, wajib ambil yang paling sedikit/yakin (3 rakaat), tambah 1 rakaat, lalu sujud sahwi 2 kali dengan bacaan: "Subhaana man laa yanaamu wa laa yashuu".'
        },
        {
          heading: '3. Sujud Tilawah (1 Kali di Dalam atau Luar Salat)',
          detail:
            'Sujud satu kali saat membaca atau mendengar 15 Ayat Sajdah dalam Al-Qur’an (antara lain Q.S. al-A’raf: 206, ar-Ra’d: 15, an-Nahl: 50, al-Isra’: 109, Maryam: 58, al-Hajj: 18 & 77, al-Furqan: 60, an-Naml: 26, as-Sajdah: 15, Shad: 24, Fushshilat: 38, an-Najm: 62, al-Insyiqaq: 21, dan Q.S. al-‘Alaq: 19 di Juz 30). Bacaan sujudnya: "Sajada wajhiya lilladzii khalaqahuu wa shawwarahuu wa syaqqa sam’ahuu wa basharahuu bihaulihii wa quwwatihii".'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Perbandingan Lengkap 3 Macam Sujud Sunnah',
          caption: 'Ringkasan perbedaan tempat pelaksanaan, jumlah sujud, sebab, dan bacaan doa.',
          illustrationType: 'sujud',
          headers: ['Jenis Sujud', 'Tempat Pelaksanaan', 'Jumlah', 'Sebab Utama', 'Bacaan Doa Khas'],
          rows: [
            [
              'Sujud Syukur',
              'Hanya di LUAR salat',
              '1 kali',
              'Mendapat nikmat atau selamat dari musibah',
              'Tasbih, tahmid, atau doa syukur Q.S. an-Naml: 19'
            ],
            [
              'Sujud Sahwi',
              'Hanya di DALAM salat',
              '2 kali',
              'Lupa/ragu jumlah rakaat, tinggal sunnah ab’ad',
              'Subhaana man laa yanaamu wa laa yashuu'
            ],
            [
              'Sujud Tilawah',
              'Di DALAM atau di LUAR salat',
              '1 kali',
              'Membaca / mendengar 15 Ayat Sajdah (mis. al-‘Alaq: 19)',
              'Sajada wajhiya lilladzii khalaqahuu...'
            ]
          ]
        }
      ],
      examples: [
        {
          caseTitle: 'Solusi Fikih Ragu Jumlah Rakaat Salat',
          exampleText:
            'Saat salat Zuhur, Ahmad ragu antara sudah 3 rakaat atau 4 rakaat.',
          sasApplication:
            'Tetapkan bilangan yang lebih sedikit (3 rakaat), tambah 1 rakaat lagi, lalu sujud sahwi 2 kali sebelum salam.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 4',
      goldenRuleText:
        'Syukur = 1x luar salat · Sahwi = 2x dalam salat (Subhaana man laa yanaamu wa laa yashuu) · Tilawah = 1x dalam/luar salat (15 Ayat Sajdah, Juz 30 = al-‘Alaq: 19).'
    },
    {
      id: 'bab-5',
      number: 5,
      title: 'Damaskus: Pusat Peradaban Timur Islam (661–750 M)',
      subtitle: 'Berdirinya Dinasti Bani Umayyah, Sistem Pemerintahan, Lembaga Negara, & Khalifah Besar',
      summary:
        'Mengulas berdirinya Dinasti Bani Umayyah pasca peristiwa ‘Amul Jama’ah tahun 41 H (661 M), pemindahan ibu kota ke Damaskus, sistem pemerintahan monarki, departemen negara, pembukuan hadis, hingga ekspansi ke Spanyol.',
      numberedPoints: [
        {
          heading: '1. Peristiwa ‘Amul Jama’ah & Ibu Kota Damaskus',
          detail:
            'Tahun 41 Hijriah (661 M), Hasan bin Ali r.a. dengan ikhlas menyerahkan kepemimpinan kepada Mu’awiyah bin Abi Sufyan demi menghindari perang saudara dan menyatukan umat Islam. Tahun persatuan ini disebut ‘Amul Jama’ah. Ibu kota dipindah dari Kufah ke Damaskus (Suriah) dan berkuasa ±90 tahun (661–750 M) dipimpin 14 orang khalifah.'
        },
        {
          heading: '2. Sistem Monarki & 5 Departemen Pemerintahan (Diwan)',
          detail:
            'Mu’awiyah bin Abi Sufyan mengubah sistem pemilihan khalifah dari musyawarah (Khulafaur Rasyidin) menjadi monarki (turun-temurun). Administrasi negara ditata lewat lima lembaga: Diwan al-Kharaj (pajak), Diwan al-Barid (departemen pos/kurir berita negara), Diwan al-Jundi (militer), Diwan ar-Rasa’il (sekretariat/surat-menyurat), dan Diwan al-Khatam (stempel/arsip resmi).'
        },
        {
          heading: '3. Khalifah Abdul Malik bin Marwan & Khalifah Al-Walid bin Abdul Malik',
          detail:
            'Abdul Malik bin Marwan (685–705 M) menetapkan bahasa Arab sebagai bahasa resmi administrasi negara dan mencetak mata uang resmi Islam pertama (dinar emas dan dirham perak). Puncak perluasan wilayah terjadi pada masa Khalifah Al-Walid bin Abdul Malik (705–715 M) meliputi Andalusia (Spanyol) dipimpin panglima Thariq bin Ziyad serta lembah Sungai Indus (India) oleh Muhammad bin Qasim.'
        },
        {
          heading: '4. Khalifah Umar bin Abdul Aziz & Pembukuan Hadis',
          detail:
            'Umar bin Abdul Aziz (717–720 M) terkenal sangat saleh, adil, jujur, dan zuhud hingga dijuluki "Khulafaur Rasyidin Kelima". Jasa monumentalnya adalah menginstruksikan pengumpulan dan pembukuan hadis Nabi secara resmi negara melalui ulama besar Ibnu Syihab az-Zuhri agar hadis terjaga kemurniannya.'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Garis Waktu & Prestasi Khalifah Bani Umayyah di Damaskus',
          caption: 'Pemetaan tokoh, periode/peristiwa kunci, dan kontribusi peradaban Islam.',
          illustrationType: 'umayyah',
          headers: ['Tokoh / Khalifah', 'Peristiwa / Masa', 'Terobosan & Jasa Utama'],
          rows: [
            ['Mu’awiyah bin Abi Sufyan', 'Pendiri (41 H / 661 M)', '‘Amul Jama’ah bersama Hasan bin Ali; ibu kota di Damaskus; sistem monarki & Diwan al-Barid'],
            ['Abdul Malik bin Marwan', '685–705 M', 'Bahasa Arab sebagai bahasa resmi negara; mencetak mata uang dinar & dirham pertama'],
            ['Al-Walid bin Abdul Malik', '705–715 M', 'Puncak perluasan wilayah hingga Andalusia/Spanyol (Thariq bin Ziyad); Masjid Agung Damaskus'],
            ['Umar bin Abdul Aziz', '717–720 M', 'Dijuluki Khulafaur Rasyidin ke-5; pembukuan hadis resmi oleh Ibnu Syihab az-Zuhri']
          ]
        }
      ],
      examples: [
        {
          caseTitle: 'Keteladanan Persatuan & Keadilan',
          exampleText:
            'Hasan bin Ali r.a. mengalah demi persatuan umat Islam, dan Umar bin Abdul Aziz hidup sederhana serta memuliakan ilmu.',
          sasApplication:
            'Nilai teladan Bani Umayyah: mengutamakan persatuan umat di atas ambisi kekuasaan, keadilan, dan cinta ilmu pengetahuan.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 5',
      goldenRuleText:
        '41 H = ‘Amul Jama’ah · Damaskus = 90 thn, 14 khalifah · Monarki · Abdul Malik = Bahasa Arab & Dinar/Dirham · Al-Walid = Thariq bin Ziyad (Spanyol) · Umar bin Abdul Aziz = Az-Zuhri (pembukuan hadis) · Pos = Diwan al-Barid.'
    }
  ],
  quickReviewPoints: [
    'Q.S. an-Nisa’ [4]: 59 memerintahkan taat kepada Allah, Rasul, dan ululamri selama tidak bertentangan dengan syariat; perselisihan dikembalikan ke Al-Qur’an & Sunah.',
    'Q.S. an-Nahl [16]: 64 menjelaskan Al-Qur’an sebagai penjelas perkara yang diperselisihkan, petunjuk (huda), dan rahmat.',
    'Alif Lam Syamsiyyah melebur ke huruf bertasydid (الرَّسُوْلَ); Alif Lam Qamariyah membaca Lam sukun dengan jelas (الْاَمْرِ، الْكِتٰبَ).',
    'Fungsi Hadis: Bayan at-Tafsir (merinci ayat global), Bayan at-Taqrir (memperkuat hukum Al-Qur’an), Bayan at-Tasyri’, Bayan an-Nasakh.',
    'Asmaulhusna: Al-‘Alim (Maha Mengetahui), Al-Khabir (Mahateliti), As-Sami’ (Maha Mendengar), Al-Bashir (Maha Melihat).',
    'Salat = tiang agama (‘imad ad-din), mencegah keji & mungkar (al-‘Ankabut: 45); Zikir menenteramkan hati (ar-Ra’d: 28).',
    'Sujud Syukur (1x luar salat), Sujud Sahwi (2x dalam salat), Sujud Tilawah (1x dalam/luar salat saat baca/dengar 15 Ayat Sajdah, misal al-‘Alaq: 19).',
    'Dinasti Bani Umayyah berdiri 661 M (‘Amul Jama’ah), berpusat di Damaskus, sistem monarki, mencetak dinar/dirham, Diwan al-Barid, menaklukkan Andalusia (Thariq bin Ziyad), dan membukukan hadis pada masa Umar bin Abdul Aziz melalui Ibnu Syihab az-Zuhri.'
  ],
  coreRules: [
    {
      title: 'Rumus Cepat Menentukan Tajwid Alif Lam',
      rule: 'Lihat huruf setelah ال: jika bertasydid = Alif Lam Syamsiyyah; jika huruf Lam memiliki tanda sukun dan dibaca "al-" = Alif Lam Qamariyah.'
    },
    {
      title: 'Rumus Perbedaan 3 Sujud Sunnah',
      rule: 'Syukur (1x, luar salat, nikmat/selamat) · Sahwi (2x, dalam salat, lupa/ragu rakaat) · Tilawah (1x, dalam & luar salat, Ayat Sajdah).'
    },
    {
      title: 'Rumus Mengatasi Ragu Jumlah Rakaat',
      rule: 'Pilih angka yang lebih sedikit (paling yakin), tambahkan kekurangannya, lalu lakukan Sujud Sahwi 2 kali sebelum salam sambil membaca "Subhaana man laa yanaamu wa laa yashuu".'
    }
  ],
  sasTips: [
    {
      title: 'Cermati Kata Kunci pada Soal Studi Kasus Asmaulhusna',
      tip: 'Jika soal bercerita tentang "mengerjakan soal cermat tanpa tergesa" = Al-Khabir; "membayar di kantin kejujuran tanpa penjaga" = Al-Bashir; "menjaga lisan dari ghibah" = As-Sami’; "rajin belajar & rendah hati" = Al-‘Alim.'
    },
    {
      title: 'Jangan Tertukar Fungsi Hadis Tafsir vs Taqrir',
      tip: 'Tafsir berarti Al-Qur’an menyebut perintah secara garis besar lalu Hadis merinci tata caranya (contoh salat). Taqrir berarti Al-Qur’an sudah menyebut jelas lalu Hadis menegaskan kembali.'
    },
    {
      title: 'Hafalkan Pasangan Tokoh & Prestasi Bani Umayyah',
      tip: 'Mu’awiyah (pendiri, ‘Amul Jama’ah) · Abdul Malik (mata uang dinar/dirham & bahasa Arab) · Al-Walid/Thariq bin Ziyad (Spanyol/Andalusia) · Umar bin Abdul Aziz/Az-Zuhri (pembukuan hadis).'
    }
  ],
  officialSources: [
    {
      title: 'Buku Siswa PAI dan Budi Pekerti SMP Kelas VII (Kurikulum Merdeka)',
      publisher: 'Pusat Perbukuan Kemendikbudristek & Kemenag RI',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Portal resmi buku teks pelajaran Kurikulum Merdeka (Bab I–V Kelas 7 SMP).'
    },
    {
      title: 'Al-Qur’an Digital & Tafsir Resmi Kementerian Agama RI',
      publisher: 'Lajnah Pentashihan Mushaf Al-Qur’an Kemenag RI',
      url: 'https://quran.kemenag.go.id/',
      description: 'Referensi resmi lafaz, terjemah, dan tafsir Q.S. an-Nisa’ [4]: 59, an-Nahl [16]: 64, al-‘Ankabut [29]: 45, dan ar-Ra’d [13]: 28.'
    },
    {
      title: 'Portal Pendidikan Agama Islam Kemenag RI',
      publisher: 'Direktorat Jenderal Pendidikan Islam Kemenag RI',
      url: 'https://pendis.kemenag.go.id/',
      description: 'Informasi resmi kurikulum dan penguatan materi PAI & Budi Pekerti madrasah dan sekolah.'
    }
  ],
  questions: [
    {
      id: 'pabp-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Perhatikan potongan ayat Q.S. an-Nisa\' [4]: 59 berikut:\n"يٰٓاَيُّهَا الَّذِيْنَ اٰمَنُوْٓا اَطِيْعُوا اللّٰهَ وَاَطِيْعُوا الرَّسُوْلَ وَاُولِى الْاَمْرِ مِنْكُمْۚ"\nPerintah utama yang terkandung di dalam potongan ayat tersebut adalah kewajiban orang-orang yang beriman untuk menaati Allah Swt., menaati Rasul-Nya, serta menaati ululamri (pemegang kekuasaan) dengan batasan ketentuan bahwa ketaatan kepada ululamri wajib dilaksanakan selama ....',
      options: [
        'perintahnya menguntungkan kelompok dan keluarga sendiri saja',
        'perintahnya tidak bertentangan dengan ajaran Allah Swt. dan Rasul-Nya',
        'aturan tersebut dibuat tanpa memperhatikan kepentingan rakyat kecil',
        'ululamri memerintahkan meninggalkan ibadah wajib umat Islam'
      ],
      correctIndex: 1,
      explanation:
        'Ketaatan kepada Allah dan Rasul bersifat mutlak, sedangkan ketaatan kepada ululamri wajib selama tidak bertentangan dengan perintah Allah dan Rasul-Nya.'
    },
    {
      id: 'pabp-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Lanjutan bunyi ayat Q.S. an-Nisa\' [4]: 59 setelah perintah menaati Allah, Rasul, dan ululamri menjelaskan solusi terbaik apabila umat Islam mengalami perselisihan atau perbedaan pendapat dalam suatu perkara. Berdasarkan ayat tersebut, apabila terjadi perbedaan pendapat tentang sesuatu, maka umat Islam wajib ....',
      options: [
        'menyelesaikannya dengan pertengkaran fisik dan permusuhan',
        'memaksakan pendapat golongan yang jumlahnya paling banyak',
        'mengembalikannya kepada Al-Qur\'an dan Sunah Rasul',
        'membiarkan perselisihan berlarut-larut tanpa mencari solusi'
      ],
      correctIndex: 2,
      explanation:
        'Q.S. an-Nisa\' [4]: 59 memerintahkan apabila terjadi perselisihan pendapat, hendaklah dikembalikan kepada Al-Qur\'an dan Sunah Rasul.'
    },
    {
      id: 'pabp-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Perhatikan lafaz Q.S. an-Nahl [16]: 64 berikut:\n"وَمَآ اَنْزَلْنَا عَلَيْكَ الْكِتٰبَ اِلَّا لِتُبَيِّنَ لَهُمُ الَّذِى اخْتَلَفُوْا فِيْهِۙ وَهُدًى وَّرَحْمَةً لِّقَوْمٍ يُّؤْمِنُوْنَ"\nBerdasarkan kandungan ayat tersebut, fungsi diturunkannya Kitab Suci Al-Qur\'an kepada Nabi Muhammad saw. bagi orang-orang yang beriman adalah untuk menjelaskan perkara yang diperselisihkan umat serta sebagai ....',
      options: [
        'bahan perdebatan panjang tanpa diamalkan isinya',
        'bacaan indah saat perlombaan tilawah tingkat nasional saja',
        'buku sejarah bangsa Arab pada masa sebelum Islam datang',
        'petunjuk (huda) dan rahmat bagi kaum yang beriman'
      ],
      correctIndex: 3,
      explanation:
        'Q.S. an-Nahl [16]: 64 menerangkan Al-Qur\'an diturunkan untuk menjelaskan perkara yang diperselisihkan serta menjadi petunjuk (huda) dan rahmat bagi orang beriman.'
    },
    {
      id: 'pabp-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Dalam hukum bacaan tajwid pada Q.S. an-Nisa\' [4]: 59 terdapat lafaz "الرَّسُوْلَ" (ar-rasuula) dan "الَّذِيْنَ" (alladziina). Kedua lafaz tersebut mengandung hukum bacaan Alif Lam Syamsiyyah karena huruf Alif Lam bertemu huruf Ra (ر) dan Lam (ل), yang cara membacanya adalah ....',
      options: [
        'bunyi huruf Lam dileburkan ke huruf berikutnya yang bertanda tasydid',
        'bunyi huruf Lam dibaca terang dan jelas dengan tanda sukun',
        'bunyi huruf Lam dipantulkan kuat seperti huruf qalqalah',
        'bunyi huruf Lam disamarkan disertai dengung dua harakat'
      ],
      correctIndex: 0,
      explanation:
        'Alif Lam Syamsiyyah dibaca dengan meleburkan bunyi Lam ke huruf berikutnya yang bertanda tasydid.'
    },
    {
      id: 'pabp-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Perhatikan tiga potongan lafaz dari Q.S. an-Nisa\' [4]: 59 dan Q.S. an-Nahl [16]: 64 berikut: "الْاَمْرِ" (al-amri), "الْيَوْمِ الْاٰخِرِ" (al-yaumil-aakhiri), dan "الْكِتٰبَ" (al-kitaaba). Ketiga lafaz tersebut memiliki kesamaan hukum bacaan tajwid, yaitu ....',
      options: [
        'Alif Lam Syamsiyyah (Idgham Syamsiyyah) karena huruf Lam dilebur',
        'Alif Lam Qamariyah (Izhar Qamariyah) karena huruf Lam dibaca jelas',
        'Mad Wajib Muttasil karena mad bertemu hamzah dalam satu kata',
        'Ikhfa Syafawi karena mim sukun bertemu dengan huruf ba'
      ],
      correctIndex: 1,
      explanation:
        'الْاَمْرِ، الْيَوْمِ الْاٰخِرِ، الْكِتٰبَ semuanya mengandung Alif Lam Qamariyah karena huruf Lam bertanda sukun dibaca jelas.'
    },
    {
      id: 'pabp-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Hadis atau Sunah merupakan segala perkataan (qauliyah), perbuatan (fi\'liyah), dan ketetapan (taqririyah) Nabi Muhammad saw. yang berkedudukan sebagai sumber hukum Islam kedua setelah Al-Qur\'an. Di dalam Al-Qur\'an terdapat perintah kewajiban mendirikan salat, namun rincian jumlah rakaat, waktu pelaksanaan, dan gerakan salatnya dijelaskan secara detail oleh Hadis Nabi. Fungsi Hadis terhadap Al-Qur\'an pada contoh tersebut disebut ....',
      options: [
        'Bayan at-Taqrir (memperkuat hukum yang sudah jelas di Al-Qur\'an)',
        'Bayan at-Tasyri\' (menetapkan hukum baru yang belum ada di Al-Qur\'an)',
        'Bayan at-Tafsir (merinci ayat Al-Qur\'an yang masih global/mujmal)',
        'Bayan an-Nasakh (membatalkan ketentuan hukum sebelumnya)'
      ],
      correctIndex: 2,
      explanation:
        'Hadis yang merinci ayat Al-Qur\'an yang masih global (seperti tata cara dan rakaat salat) berfungsi sebagai Bayan at-Tafsir.'
    },
    {
      id: 'pabp-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Selain merinci ayat yang masih global, Hadis Nabi juga berfungsi memperkuat dan menegaskan kembali ketentuan hukum yang telah tercantum secara jelas di dalam Al-Qur\'an (misalnya hadis tentang kewajiban berpuasa Ramadan dan larangan durhaka kepada orang tua). Fungsi Hadis untuk mempertegas hukum dalam Al-Qur\'an tersebut dinamakan ....',
      options: [
        'Bayan at-Tafsir',
        'Bayan at-Tasyri\'',
        'Bayan an-Nasakh',
        'Bayan at-Taqrir'
      ],
      correctIndex: 3,
      explanation:
        'Hadis yang memperkuat dan menegaskan kembali hukum yang sudah ada di Al-Qur\'an disebut Bayan at-Taqrir.'
    },
    {
      id: 'pabp-8',
      number: 8,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Meneladani Nama dan Sifat Allah (Asmaulhusna)',
      prompt:
        'Allah Swt. memiliki 99 Asmaulhusna sebagaimana diterangkan dalam Q.S. al-A\'raf [7]: 180. Asmaulhusna "Al-\'Alim" (اَلْعَلِيْمُ) memiliki arti Allah Maha Mengetahui segala sesuatu yang tampak maupun tersembunyi tanpa batas ruang dan waktu. Perilaku terpuji pelajar SMP yang meneladani Asmaulhusna Al-\'Alim adalah ....',
      options: [
        'rajin menuntut ilmu, gemar membaca, dan bersikap rendah hati tidak sombong',
        'merasa paling pintar di kelas sehingga meremehkan teman yang bertanya',
        'malas belajar karena menganggap ilmu pengetahuan tidak penting bagi hidup',
        'menyembunyikan catatan pelajaran agar teman lain mendapat nilai rendah'
      ],
      correctIndex: 0,
      explanation:
        'Al-\'Alim (Maha Mengetahui) diteladani dengan rajin menuntut ilmu, gemar membaca, dan rendah hati tidak sombong.'
    },
    {
      id: 'pabp-9',
      number: 9,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Meneladani Nama dan Sifat Allah (Asmaulhusna)',
      prompt:
        'Asmaulhusna "Al-Khabir" (اَلْخَبِيْرُ) berarti Allah Swt. Mahateliti mengetahui segala perkara sedetail-detailnya hingga ke dalam lubuk hati dan batin makhluk-Nya (Q.S. at-Taubah [9]: 16). Sikap yang mencerminkan keteladanan terhadap Asmaulhusna Al-Khabir saat menghadapi ujian sekolah adalah ....',
      options: [
        'menjawab soal secara asal-asalan agar cepat keluar dari ruang ujian',
        'mengerjakan soal ujian dengan teliti, cermat, dan tidak tergesa-gesa',
        'menyontek pekerjaan teman sebangku ketika pengawas ujian lengah',
        'menyerahkan lembar jawaban kosong tanpa berusaha membaca soal'
      ],
      correctIndex: 1,
      explanation:
        'Al-Khabir (Mahateliti) diteladani dengan sikap teliti, cermat, dan tidak tergesa-gesa saat mengerjakan tugas/ujian.'
    },
    {
      id: 'pabp-10',
      number: 10,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Meneladani Nama dan Sifat Allah (Asmaulhusna)',
      prompt:
        'Allah Swt. memiliki sifat "As-Sami\'" (اَلسَّمِيْعُ) yang artinya Maha Mendengar segala suara sekecil apa pun, termasuk bisikan hati hamba-Nya (Q.S. al-Baqarah [2]: 256). Wujud nyata meneladani Asmaulhusna As-Sami\' dalam pergaulan sehari-hari adalah ....',
      options: [
        'membicarakan keburukan teman di belakangnya dengan suara berbisik',
        'memotong pembicaraan guru dan orang tua dengan suara keras',
        'menjadi pendengar yang baik, menjaga lisan dari ghibah, dan gemar berzikir',
        'mengucapkan kata-kata kasar dan kotor ketika sedang marah'
      ],
      correctIndex: 2,
      explanation:
        'As-Sami\' (Maha Mendengar) diteladani dengan menjadi pendengar yang baik, menjaga ucapan dari ghibah/kata kotor, dan rajin berzikir.'
    },
    {
      id: 'pabp-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Meneladani Nama dan Sifat Allah (Asmaulhusna)',
      prompt:
        'Seorang siswa selalu menjaga kejujurannya saat berbelanja di kantin kejujuran sekolah dengan membayar sesuai harga makanan yang diambilnya meskipun tidak ada penjaga kantin yang mengawasi, karena ia yakin Allah Swt. selalu melihat setiap perbuatannya. Perilaku mawas diri siswa tersebut meneladani Asmaulhusna ....',
      options: [
        'Al-\'Alim (Yang Maha Mengetahui)',
        'As-Sami\' (Yang Maha Mendengar)',
        'Al-Khabir (Yang Mahateliti)',
        'Al-Bashir (Yang Maha Melihat)'
      ],
      correctIndex: 3,
      explanation:
        'Bersikap jujur dan mawas diri karena yakin diawasi Allah setiap saat meneladani Asmaulhusna Al-Bashir (Maha Melihat).'
    },
    {
      id: 'pabp-12',
      number: 12,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Menghadirkan Salat dan Zikir dalam Kehidupan',
      prompt:
        'Secara bahasa Arab, kata "salat" berarti doa, sedangkan secara istilah fikih salat adalah ibadah yang tersusun dari beberapa perkataan dan perbuatan tertentu yang dimulai dengan takbiratul ihram dan diakhiri dengan salam sesuai syarat dan rukunnya. Kedudukan ibadah salat dalam ajaran Islam diibaratkan oleh Rasulullah saw. sebagai ....',
      options: [
        'tiang agama (\'imad ad-din) yang menegakkan keislaman seseorang',
        'amalan tambahan yang boleh ditinggalkan apabila sedang sibuk bekerja',
        'ibadah sunnah yang hanya dikerjakan pada hari raya Idulfitri saja',
        'tradisi budaya masyarakat Arab yang tidak wajib bagi umat masa kini'
      ],
      correctIndex: 0,
      explanation:
        'Salat merupakan tiang agama (\'imad ad-din) yang menegakkan keislaman seorang muslim.'
    },
    {
      id: 'pabp-13',
      number: 13,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Menghadirkan Salat dan Zikir dalam Kehidupan',
      prompt:
        'Perhatikan firman Allah Swt. dalam Q.S. al-\'Ankabut [29]: 45 berikut:\n"اِنَّ الصَّلٰوةَ تَنْهٰى عَنِ الْفَحْشَاۤءِ وَالْمُنْكَرِ"\nPenggalan ayat tersebut menjelaskan hikmah utama mendirikan salat secara khusyuk dan istikamah dalam kehidupan seorang muslim, yaitu salat mampu ....',
      options: [
        'mendatangkan kekayaan harta melimpah tanpa perlu bekerja keras',
        'mencegah seseorang dari perbuatan keji dan perbuatan mungkar',
        'menghapus kewajiban menuntut ilmu pengetahuan di bangku sekolah',
        'membebaskan manusia dari aturan tata tertib hidup bermasyarakat'
      ],
      correctIndex: 1,
      explanation:
        'Q.S. al-\'Ankabut [29]: 45 menegaskan bahwa salat mencegah dari perbuatan keji dan mungkar.'
    },
    {
      id: 'pabp-14',
      number: 14,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Menghadirkan Salat dan Zikir dalam Kehidupan',
      prompt:
        'Sedangkan hikmah membiasakan zikir mengingat Allah Swt. melalui bacaan tasbih, tahmid, tahlil, takbir, dan istigfar sebagaimana ditegaskan dalam Q.S. ar-Ra\'d [13]: 28 ("Alaa bidzikrillaahi tathma\'innul-quluub") adalah ....',
      options: [
        'membuat hati menjadi sombong dan merasa lebih suci dari orang lain',
        'menghilangkan kewajiban melaksanakan salat fardu lima waktu sehari',
        'menjadikan hati tenteram, damai, dan terhindar dari kegelisahan jiwa',
        'menjadikan seseorang malas berusaha dan hanya melamun sepanjang hari'
      ],
      correctIndex: 2,
      explanation:
        'Q.S. ar-Ra\'d [13]: 28 menegaskan bahwa dengan berzikir mengingat Allah hati menjadi tenteram dan damai.'
    },
    {
      id: 'pabp-15',
      number: 15,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Di dalam Bab IV dipelajari tiga macam sujud sunnah yaitu sujud syukur, sujud sahwi, dan sujud tilawah. Seseorang yang baru saja menerima pengumuman lulus sebagai juara pertama olimpiade sains tingkat kabupaten atau baru saja selamat dari kecelakaan lalu lintas disunnahkan melakukan sujud satu kali di luar salat sebagai ungkapan terima kasih kepada Allah Swt. yang disebut ....',
      options: [
        'sujud sahwi',
        'sujud tilawah',
        'sujud rukun salat',
        'sujud syukur'
      ],
      correctIndex: 3,
      explanation:
        'Sujud syukur dilakukan satu kali di luar salat sebagai ungkapan terima kasih karena mendapat nikmat atau terhindar dari musibah.'
    },
    {
      id: 'pabp-16',
      number: 16,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Perhatikan pernyataan-pernyataan mengenai tata cara sujud berikut:\n(1) Dilakukan di luar salat dalam keadaan suci dari hadas dan najis.\n(2) Menghadap ke arah kiblat lalu berniat melakukan sujud.\n(3) Bertakbir lalu turun bersujud sebanyak satu kali membaca doa tahmid/syukur.\n(4) Bangun dari sujud untuk duduk sejenak kemudian diakhiri salam.\nUrutan tata cara di atas merupakan pelaksanaan dari ibadah ....',
      options: [
        'sujud syukur atas nikmat atau terhindar dari musibah',
        'sujud sahwi karena ragu-ragu jumlah rakaat salat',
        'sujud tilawah ketika membaca ayat sajdah dalam salat',
        'sujud rukun pada setiap rakaat salat fardu lima waktu'
      ],
      correctIndex: 0,
      explanation:
        'Tata cara tersebut adalah tata cara pelaksanaan sujud syukur di luar salat.'
    },
    {
      id: 'pabp-17',
      number: 17,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Sujud sahwi merupakan sujud dua kali yang dilakukan di akhir salat (sebelum salam, atau sesudah salam jika baru teringat) karena lupa atau ragu-ragu dalam salat. Di bawah ini yang BUKAN merupakan sebab disunnahkannya sujud sahwi adalah ....',
      options: [
        'kelebihan atau kekurangan jumlah rakaat maupun rukun salat',
        'mendengar bacaan ayat sajdah dari imam saat salat berjamaah',
        'lupa meninggalkan sunnah ab\'ad seperti tasyahud awal atau qunut',
        'ragu-ragu mengenai jumlah rakaat salat yang telah dikerjakan'
      ],
      correctIndex: 1,
      explanation:
        'Mendengar ayat sajdah adalah sebab sujud tilawah, bukan sebab sujud sahwi.'
    },
    {
      id: 'pabp-18',
      number: 18,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Ketika sedang melaksanakan salat Zuhur, Ahmad merasa ragu apakah ia baru mengerjakan tiga rakaat atau sudah empat rakaat. Berdasarkan tuntunan fikih sujud sahwi, langkah yang wajib dilakukan Ahmad untuk mengatasi keraguan jumlah rakaat tersebut adalah ....',
      options: [
        'langsung mengucap salam mengakhiri salat tanpa menambah rakaat yang diragukan',
        'menetapkan bilangan rakaat yang terbanyak (empat rakaat) lalu segera salam tanpa sujud sahwi',
        'menetapkan bilangan rakaat yang lebih sedikit (tiga rakaat) lalu menambah satu rakaat dan sujud sahwi',
        'membatalkan salatnya dan tidak perlu mengulangi salat Zuhur pada hari itu'
      ],
      correctIndex: 2,
      explanation:
        'Jika ragu jumlah rakaat (3 atau 4), ambil bilangan yang lebih sedikit/diyakini (3 rakaat), tambah 1 rakaat, lalu sujud sahwi sebelum salam.'
    },
    {
      id: 'pabp-19',
      number: 19,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Bacaan doa yang disunnahkan untuk dibaca ketika melaksanakan dua kali sujud sahwi di akhir salat adalah ....',
      options: [
        'سَجَدَ وَجْهِيَ لِلَّذِيْ خَلَقَهٗ وَصَوَّرَهٗ (Sajada wajhiya lilladzii khalaqahuu...)',
        'رَبَّنَا اٰتِنَا فِى الدُّنْيَا حَسَنَةً وَفِى الْاٰخِرَةِ حَسَنَةً',
        'اَللّٰهُمَّ اغْفِرْ لِيْ ذُنُوْبِيْ وَلِوَالِدَيَّ وَارْحَمْهُمَا',
        'سُبْحَانَ مَنْ لَا يَنَامُ وَلَا يَسْهُوْ (Subhaana man laa yanaamu wa laa yashuu)'
      ],
      correctIndex: 3,
      explanation:
        'Bacaan sujud sahwi adalah "Subhaana man laa yanaamu wa laa yashuu" (Mahasuci Zat yang tidak tidur dan tidak lupa).'
    },
    {
      id: 'pabp-20',
      number: 20,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Sujud tilawah adalah sujud satu kali yang disunnahkan baik di dalam salat maupun di luar salat apabila seseorang membaca atau mendengar ayat-ayat tertentu di dalam Al-Qur\'an yang disebut Ayat Sajdah (berjumlah 15 ayat). Salah satu contoh Ayat Sajdah yang terdapat pada akhir surah juz ke-30 adalah ....',
      options: [
        'Q.S. al-\'Alaq ayat 19 ("Kallaa laa tuthi\'hu wasjud waqtarib")',
        'Q.S. al-Ikhlas ayat 1 ("Qul huwallaahu ahad")',
        'Q.S. al-Kautsar ayat 1 ("Innaa a\'thainaakal-kautsar")',
        'Q.S. an-Nas ayat 6 ("Minal-jinnati wan-naas")'
      ],
      correctIndex: 0,
      explanation:
        'Q.S. al-\'Alaq ayat 19 merupakan salah satu dari 15 Ayat Sajdah yang disunnahkan sujud tilawah saat membaca atau mendengarnya.'
    },
    {
      id: 'pabp-21',
      number: 21,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Perhatikan perbedaan tempat pelaksanaan ketiga sujud sunnah berikut: Sujud yang hanya boleh dikerjakan di dalam rangkaian salat adalah sujud sahwi, sujud yang hanya dikerjakan di luar salat adalah sujud syukur, sedangkan sujud yang dapat dikerjakan baik di dalam maupun di luar salat adalah ....',
      options: [
        'sujud syukur',
        'sujud tilawah',
        'sujud sahwi',
        'sujud syahadat'
      ],
      correctIndex: 1,
      explanation:
        'Sujud tilawah dapat dilakukan baik di dalam salat maupun di luar salat ketika membaca/mendengar ayat sajdah.'
    },
    {
      id: 'pabp-22',
      number: 22,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Dalam Bab V tentang Sejarah Peradaban Islam masa Bani Umayyah (661–750 M), berdirinya Dinasti Bani Umayyah dilatarbelakangi oleh peristiwa bersejarah pada tahun 41 Hijriah (661 M) ketika Hasan bin Ali r.a. dengan ikhlas menyerahkan kepemimpinan kekhalifahan kepada Mu\'awiyah bin Abi Sufyan demi mencegah pertumpahan darah dan menyatukan kembali umat Islam. Peristiwa tahun persatuan umat Islam tersebut dikenal dengan sebutan ....',
      options: [
        'Fathu Makkah (Pembebasan Kota Makkah)',
        'Baiat \'Aqabah (Perjanjian Setia Madinah)',
        '\'Amul Jama\'ah (Tahun Persatuan)',
        'Perang Jamal (Pertempuran Unta)'
      ],
      correctIndex: 2,
      explanation:
        'Peristiwa penyerahan kekhalifahan dari Hasan bin Ali r.a. kepada Mu\'awiyah bin Abi Sufyan tahun 41 H disebut \'Amul Jama\'ah (Tahun Persatuan).'
    },
    {
      id: 'pabp-23',
      number: 23,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Setelah resmi berdiri pada tahun 661 Masehi, Dinasti Bani Umayyah memindahkan pusat pemerintahan dan ibu kota kekhalifahan Islam dari Kufah ke sebuah kota megah yang menjadi pusat peradaban timur Islam selama kurang lebih 90 tahun (dengan 14 orang khalifah), yaitu Kota ....',
      options: [
        'Baghdad (Irak)',
        'Cordoba (Spanyol)',
        'Kairo (Mesir)',
        'Damaskus (Suriah)'
      ],
      correctIndex: 3,
      explanation:
        'Dinasti Bani Umayyah berpusat di Damaskus (Suriah) selama ±90 tahun (661–750 M) dengan 14 khalifah.'
    },
    {
      id: 'pabp-24',
      number: 24,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Perubahan mendasar dalam sistem pemerintahan yang terjadi sejak masa kekhalifahan Mu\'awiyah bin Abi Sufyan (pendiri Bani Umayyah) dibandingkan dengan masa Khulafaur Rasyidin adalah perubahan sistem pemilihan pemimpin dari musyawarah/demokrasi menjadi sistem ....',
      options: [
        'monarki atau kerajaan (pergantian pemimpin secara turun-temurun)',
        'pemilihan umum langsung oleh seluruh rakyat setiap lima tahun',
        'kepemimpinan bergilir antarsuku bangsa setiap satu bulan sekali',
        'pemerintahan tanpa kepala negara dan tanpa peraturan perundang-undangan'
      ],
      correctIndex: 0,
      explanation:
        'Bani Umayyah mengubah sistem pemilihan pemimpin dari musyawarah menjadi monarki (turun-temurun).'
    },
    {
      id: 'pabp-25',
      number: 25,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Pada masa pemerintahan Khalifah Abdul Malik bin Marwan, Dinasti Bani Umayyah mencapai kemajuan administrasi kenegaraan yang sangat penting bagi identitas peradaban Islam, di antaranya adalah menetapkan bahasa Arab sebagai bahasa resmi administrasi negara serta ....',
      options: [
        'memindahkan pusat pemerintahan Bani Umayyah ke Kota Madinah Al-Munawwarah',
        'mencetak mata uang resmi negara Islam (dinar emas dan dirham perak) pertama kali',
        'melarang penerjemahan buku-buku ilmu pengetahuan ke dalam bahasa Arab',
        'membubarkan seluruh departemen pemerintahan dan dinas pos negara'
      ],
      correctIndex: 1,
      explanation:
        'Khalifah Abdul Malik bin Marwan menetapkan bahasa Arab sebagai bahasa resmi administrasi dan mencetak mata uang dinar/dirham resmi pertama.'
    },
    {
      id: 'pabp-26',
      number: 26,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Puncak perluasan wilayah kekuasaan Dinasti Bani Umayyah tercapai pada masa kepemimpinan Khalifah Al-Walid bin Abdul Malik (705–715 M) hingga wilayah Islam membentang luas dari Afrika Utara sampai ke Semenanjung Iberia (Spanyol/Andalusia) di Eropa Barat. Panglima perang muslim pemberani yang berhasil memimpin penaklukan wilayah Andalusia (Spanyol) tersebut adalah ....',
      options: [
        'Muhammad bin Qasim',
        'Khalid bin Walid',
        'Thariq bin Ziyad',
        'Amr bin Ash'
      ],
      correctIndex: 2,
      explanation:
        'Panglima Thariq bin Ziyad memimpin penaklukan wilayah Andalusia (Spanyol) pada masa Khalifah Al-Walid bin Abdul Malik.'
    },
    {
      id: 'pabp-27',
      number: 27,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Di antara empat belas khalifah Dinasti Bani Umayyah di Damaskus, terdapat seorang khalifah yang terkenal sangat saleh, adil, jujur, dan hidup sangat sederhana (zuhud) sehingga rakyat merasakan kemakmuran luar biasa dan para ulama menjulukinya sebagai "Khulafaur Rasyidin Kelima". Khalifah Bani Umayyah yang dimaksud adalah ....',
      options: [
        'Khalifah Yazid bin Mu\'awiyah',
        'Khalifah Marwan bin Hakam',
        'Khalifah Sulaiman bin Abdul Malik',
        'Khalifah Umar bin Abdul Aziz'
      ],
      correctIndex: 3,
      explanation:
        'Khalifah Umar bin Abdul Aziz dijuluki Khulafaur Rasyidin kelima karena kesalehan, keadilan, dan kezuhudannya.'
    },
    {
      id: 'pabp-28',
      number: 28,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Salah satu jasa monumental Khalifah Umar bin Abdul Aziz bagi pelestarian ajaran Islam hingga masa kini adalah menginstruksikan pengumpulan dan pembukuan hadis-hadis Nabi Muhammad saw. secara resmi negara agar tidak hilang atau tercampur hadis palsu dengan menugaskan ulama besar bernama ....',
      options: [
        'Ibnu Syihab az-Zuhri',
        'Imam al-Ghazali',
        'Ibnu Sina',
        'Imam Syafi\'i'
      ],
      correctIndex: 0,
      explanation:
        'Khalifah Umar bin Abdul Aziz menugaskan ulama besar Ibnu Syihab az-Zuhri untuk membukukan hadis secara resmi.'
    },
    {
      id: 'pabp-29',
      number: 29,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Untuk memperlancar komunikasi pemerintahan di wilayah kekuasaan yang sangat luas dari Spanyol hingga perbatasan Tiongkok dan India, Dinasti Bani Umayyah membentuk lembaga departemen negara khusus yang mengurusi pelayanan pos dan pengiriman berita negara yang diberi nama ....',
      options: [
        'Diwan al-Kharaj (Departemen Pajak Tanah)',
        'Diwan al-Barid (Departemen Pos)',
        'Diwan al-Jundi (Departemen Pertahanan Militer)',
        'Baitul Hikmah (Perpustakaan dan Pusat Penerjemahan)'
      ],
      correctIndex: 1,
      explanation:
        'Lembaga departemen pos pada masa Dinasti Bani Umayyah bernama Diwan al-Barid.'
    },
    {
      id: 'pabp-30',
      number: 30,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Nilai keteladanan utama yang dapat dipetik oleh pelajar SMP dari sejarah perjuangan dan kemajuan peradaban Islam pada masa Dinasti Bani Umayyah (terutama dari sosok Hasan bin Ali r.a. dan Khalifah Umar bin Abdul Aziz) adalah ....',
      options: [
        'mempertahankan kekuasaan dengan cara memecah belah persaudaraan sesama umat Islam',
        'hidup bermewah-mewahan menggunakan harta negara tanpa mempedulikan rakyat miskin',
        'mengutamakan persatuan umat di atas ambisi kekuasaan, keadilan, dan cinta ilmu pengetahuan',
        'mengabaikan pengembangan ilmu pengetahuan dan kebudayaan demi kepentingan pribadi'
      ],
      correctIndex: 2,
      explanation:
        'Sejarah Bani Umayyah mengajarkan nilai mengutamakan persatuan umat, keadilan pemimpin, dan semangat mengembangkan ilmu pengetahuan.'
    }
  ]
};
