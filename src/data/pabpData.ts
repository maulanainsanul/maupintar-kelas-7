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
    'Modul pendamping lengkap SAS Ganjil Kelas 7 TA 2026/2027 Kabupaten Sidoarjo sesuai Buku Siswa PAI & Budi Pekerti Edisi Revisi Kemendikdasmen (Bab I–V): Al-Qur’an & Sunah, Asmaulhusna, Salat & Zikir, Sujud Sunah, serta Damaskus Pusat Peradaban Bani Umayyah.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      subtitle: 'Q.S. an-Nisa’ [4]: 59, Q.S. an-Nahl [16]: 64, Tajwid Alif Lam & Waqaf, serta Kedudukan & Fungsi Hadis',
      summary:
        'Bab I membahas Al-Qur’an sebagai sumber hukum pertama dan Sunah/Hadis Nabi Muhammad saw. sebagai sumber hukum kedua, hukum tajwid Alif Lam dan Waqaf, serta sikap toleransi dan musyawarah menyikapi perbedaan pendapat.',
      numberedPoints: [
        {
          heading: '1. Kandungan Q.S. an-Nisa’ [4]: 59 & Q.S. an-Nahl [16]: 64',
          detail:
            'Pengertian & Pesan Utama:\n1. Q.S. an-Nisa’ [4]: 59 memerintahkan orang beriman menaati Allah Swt., Rasul-Nya, dan Ululamri (pemimpin/pemerintah/orang tua/guru).\n2. Q.S. an-Nahl [16]: 64 menegaskan Al-Qur’an diturunkan untuk menjelaskan perkara yang diperselisihkan serta menjadi petunjuk (huda) dan rahmat bagi orang beriman.\n\nPerbedaan Tingkat Ketaatan:\n1. Taat kepada Allah Swt. dan Rasul-Nya bersifat mutlak (tidak bersyarat).\n2. Taat kepada Ululamri bersifat wajib bersyarat, yakni selama perintahnya tidak bertentangan dengan ajaran Allah dan Rasul-Nya.\n3. Jika terjadi perselisihan pendapat, wajib dikembalikan penyelesaiannya kepada Al-Qur’an dan Sunah serta diselesaikan dengan musyawarah dan toleransi.'
        },
        {
          heading: '2. Tajwid Alif Lam Syamsiyyah vs Alif Lam Qamariyah & Tanda Waqaf',
          detail:
            'Perbedaan Alif Lam Ta’rif (ال):\n1. Alif Lam Syamsiyyah (Idgham Syamsiyyah): Lam melebur ke huruf berikutnya sehingga bunyi "al-" hilang.\n   Ciri-ciri: Huruf setelah ال bertanda tasydid (ّ); terdiri dari 14 huruf (ت ث د ذ ر ز س ش ص ض ط ظ ل ن).\n   Contoh: الرَّسُوْلَ (ar-rasuula), الشَّمْسُ (asy-syamsu).\n2. Alif Lam Qamariyah (Izhar Qamariyah): Lam dibaca terang dan jelas berbunyi "al-".\n   Ciri-ciri: Huruf Lam bertanda sukun (ْ); terdiri dari 14 huruf (ا ب غ ح ج ك و خ ف ع ق ي م هـ).\n   Contoh: الْاَمْرِ (al-amri), الْيَوْمِ الْاٰخِرِ (al-yaumil-aakhiri), الْكِتٰبَ (al-kitaaba).\n\nTanda Waqaf (Berhenti) Penting:\n1. Mim (مـ / Waqaf Lazim): Wajib berhenti.\n2. Laa (لا): Dilarang berhenti (lanjutkan bacaan).\n3. Jim (ج / Waqaf Jaiz): Boleh berhenti atau lanjut.\n4. Qalli (قلى): Lebih utama berhenti.\n5. Shalli (صلى): Lebih utama diteruskan.'
        },
        {
          heading: '3. Pengertian, Bentuk, Perbedaan, & Fungsi Hadis terhadap Al-Qur’an',
          detail:
            'Pengertian:\nHadis/Sunah adalah sumber hukum Islam kedua setelah Al-Qur’an berupa segala perkataan, perbuatan, ketetapan, dan sifat Nabi Muhammad saw.\n\n4 Bentuk Hadis:\n1. Qauliyah: ucapan/sabda Nabi saw.\n2. Fi’liyah: perbuatan/tindakan nyata Nabi saw.\n3. Taqririyah: ketetapan/persetujuan Nabi saw. atas perbuatan sahabat.\n4. Hammiyah: keinginan/rencana Nabi saw. yang belum terlaksana.\n\nPerbedaan Hadis Nabawi vs Hadis Qudsi:\n1. Hadis Nabawi: makna dan redaksi lafal berasal dari Nabi saw. (dengan bimbingan wahyu).\n2. Hadis Qudsi: makna berasal langsung dari Allah Swt., sedangkan susunan redaksi katanya berasal dari Nabi saw.\n\nFungsi Hadis terhadap Al-Qur’an:\n1. Bayan at-Taqrir (at-Ta’kid): memperkuat dan menegaskan hukum yang sudah ada di Al-Qur’an.\n2. Bayan at-Tafsir: merinci dan menjelaskan ayat Al-Qur’an yang masih bersifat global/umum (contoh: tata cara & rakaat salat).\n3. Bayan at-Tasyri’: menetapkan hukum baru yang belum dirinci di Al-Qur’an.\n4. Bayan an-Nasakh: mengganti ketentuan hukum terdahulu (menurut sebagian ulama).'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Pemetaan Konsep Tajwid & Sumber Hukum Islam (Bab 1)',
          caption: 'Pengertian resmi, ciri kaidah huruf/bacaan, perbedaan, dan contoh konkret ayat.',
          illustrationType: 'tajwid',
          headers: ['Materi Pokok / Sumber', 'Pengertian Baku (Buku Kemendikdasmen)', 'Ciri-Ciri & Kaidah Khusus', 'Contoh Nyata & Trik Ujian SAS'],
          rows: [
            ['Taat Ululamri & Pedoman', 'Pengertian:\nKewajiban menaati ketetapan pemimpin/guru/orang tua.', 'Ciri-ciri:\n1. Mutlak untuk Allah & Rasul.\n2. Bersyarat untuk Ululamri (selama bukan maksiat).\n3. Sengketa kembali ke Al-Qur’an & Hadis.', 'Tata tertib sekolah wajib dipatuhi demi ketertiban bersama.'],
            ['Alif Lam Syamsiyyah (Idgham)', 'Pengertian:\nHuruf Lam melebur masuk ke huruf sesudahnya (bunyi "al-" hilang).', 'Ciri-ciri:\n1. Huruf sesudah ال bertanda tasydid (ّ).\n2. Ada 14 huruf (Ta, Tsa, Dal, Dzal, Ra, Zai, Sin, Syin, Shad, Dhad, Tha, Zha, Lam, Nun).', 'Ar-Rasuula (الرَّسُوْلَ), Asy-Syamsu (الشَّمْسُ).'],
            ['Alif Lam Qamariyah (Izhar)', 'Pengertian:\nHuruf Lam dibaca terang, jelas, dan bersuara "al-".', 'Ciri-ciri:\n1. Huruf Lam bertanda sukun (ْ).\n2. Ada 14 huruf (Alif, Ba, Ghain, Ha, Jim, Kaf, Wau, Kha, Fa, Ain, Qaf, Ya, Mim, Ha’).', 'Al-Amri (الْاَمْرِ), Al-Yaumil-aakhiri, Al-Kitaaba.'],
            ['Fungsi & Jenis Hadis', 'Pengertian:\nSumber hukum Islam kedua setelah Al-Qur’an (Qauliyah, Fi’liyah, Taqririyah, Hammiyah).', 'Fungsi:\n1. Bayan at-Taqrir (memperkuat).\n2. Bayan at-Tafsir (merinci ayat global).\n3. Bayan at-Tasyri’ (hukum baru).', 'Hadis merinci gerakan & rakaat salat = Bayan at-Tafsir.'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Penerapan Soal SAS: Ketaatan kepada Ululamri',
          exampleText:
            'Guru dan kepala sekolah menetapkan tata tertib sekolah demi kedisiplinan, keamanan, dan kenyamanan belajar siswa.',
          sasApplication:
            'Perintah ululamri (orang tua, guru, dan pemimpin) wajib ditaati selama tidak memerintahkan kemaksiatan atau melanggar syariat Allah Swt. dan Rasul-Nya.'
        },
        {
          caseTitle: 'Penerapan Soal SAS: Membedakan Fungsi Hadis',
          exampleText:
            'Al-Qur’an memerintahkan "dirikanlah salat", lalu Hadis Nabi saw. mencontohkan gerakan takbir hingga salam beserta jumlah rakaatnya.',
          sasApplication:
            'Hadis yang merinci perintah global di Al-Qur’an disebut Bayan at-Tafsir; yang menegaskan hukum yang sudah jelas disebut Bayan at-Taqrir; yang menetapkan hukum baru disebut Bayan at-Tasyri’.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1',
      goldenRuleText:
        '1. Taat Allah & Rasul = Mutlak; Taat Ululamri = Wajib selama bukan maksiat.\n2. Alif Lam + Tasydid = Syamsiyyah; Alif Lam Sukun = Qamariyah.\n3. Fungsi Hadis: Taqrir (memperkuat), Tafsir (merinci), Tasyri’ (hukum baru).'
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Meneladani Nama dan Sifat Allah untuk Kebaikan Hidup',
      subtitle: 'Iman kepada Allah lewat Asmaulhusna Al-‘Alim, Al-Khabir, As-Sami’, dan Al-Bashir serta Perilaku Tercela yang Dihindari',
      summary:
        'Allah Swt. memiliki 99 nama yang baik dan indah (Asmaulhusna) sesuai Q.S. al-A’raf [7]: 180. Bab II memfokuskan empat sifat agung pembentuk karakter pelajar cerdas, teliti, santun berucap, jujur, serta menjauhi riya’ dan kebohongan.',
      numberedPoints: [
        {
          heading: '1. Hakikat Asmaulhusna & Makna Al-‘Alim (اَلْعَلِيْمُ)',
          detail:
            'Pengertian:\nAsmaulhusna adalah 99 nama Allah Swt. yang baik dan indah (Q.S. al-A’raf [7]: 180). Al-‘Alim berarti Allah Swt. Maha Mengetahui segala sesuatu di langit dan bumi (Q.S. al-An’am [6]: 59).\n\nCiri-ciri Sifat Al-‘Alim:\n1. Ilmu Allah tidak terbatas ruang, waktu, dan jumlah.\n2. Mengetahui hal tampak maupun gaib (tersembunyi).\n\nKeteladanan Pelajar:\n1. Semangat menuntut ilmu dan gemar membaca.\n2. Bersikap rendah hati (tawaduk) dan menjauhi sifat sombong.'
        },
        {
          heading: '2. Makna & Keteladanan Al-Khabir (اَلْخَبِيْرُ)',
          detail:
            'Pengertian:\nAl-Khabir berarti Allah Swt. Mahateliti hingga mengetahui hal-hal paling halus dan rahasia niat di dalam hati makhluk-Nya (Q.S. at-Taubah [9]: 16).\n\nCiri-ciri Keteladanan Pelajar:\n1. Cermat membaca perintah soal dan materi pelajaran.\n2. Memeriksa kembali hasil pekerjaan sebelum dikumpulkan.\n3. Tidak tergesa-gesa atau ceroboh dalam bertindak.'
        },
        {
          heading: '3. Makna & Keteladanan As-Sami’ (اَلسَّمِيْعُ)',
          detail:
            'Pengertian:\nAs-Sami’ berarti Allah Swt. Maha Mendengar seluruh suara, doa, dan bisikan makhluk sekecil apa pun tanpa perantara (Q.S. al-Baqarah [2]: 256).\n\nCiri-ciri Keteladanan Pelajar:\n1. Menjadi pendengar yang baik saat guru dan orang tua menasihati.\n2. Menjaga lisan dari perkataan kotor, gibah, dan fitnah.\n3. Membiasakan berdoa dan berzikir dengan tulus.'
        },
        {
          heading: '4. Makna Al-Bashir (اَلْبَصِيْرُ) & Perilaku yang Harus Dijauhi',
          detail:
            'Pengertian:\nAl-Bashir berarti Allah Swt. Maha Melihat seluruh amal perbuatan makhluk baik yang tampak maupun sembunyi-sembunyi (Q.S. al-Hujurat [49]: 18).\n\nKeteladanan Pelajar:\n1. Menumbuhkan sikap muraqabah (merasa selalu diawasi Allah Swt.).\n2. Berlaku jujur saat ujian maupun membayar di kantin kejujuran tanpa pengawas.\n\nPerilaku Tercela yang Bertentangan:\n1. Riya’ (beramal karena ingin dipuji orang lain).\n2. Menyontek, berbohong, sombong atas kepandaian, dan bergunjing (gibah).'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Karakteristik Asmaulhusna & Pengamalan Pelajar (Bab 2)',
          caption: 'Pengertian resmi, dalil Al-Qur’an, ciri sifat kemuliaan Allah Swt., dan contoh keteladanan siswa SMP.',
          illustrationType: 'tajwid',
          headers: ['Asmaulhusna', 'Pengertian & Dalil (Kemendikdasmen)', 'Ciri-Ciri Sifat & Pengamalan', 'Contoh Perilaku Pelajar & Trik SAS'],
          rows: [
            ['Al-‘Alim (اَلْعَلِيْمُ)', 'Pengertian:\nAllah Maha Mengetahui segala rahasia langit dan bumi (Q.S. al-An’am: 59).', 'Ciri-ciri:\n1. Ilmu tak terbatas.\n2. Melahirkan semangat belajar & sikap tawaduk.', 'Rajin belajar dan tidak menyombongkan nilai tinggi kepada teman.'],
            ['Al-Khabir (اَلْخَبِيْرُ)', 'Pengertian:\nAllah Mahateliti atas perkara halus dan niat batin (Q.S. at-Taubah: 16).', 'Ciri-ciri:\n1. Cermat hingga detail terkecil.\n2. Melahirkan sikap teliti dan tidak ceroboh.', 'Membaca soal SAS dengan cermat dan meneliti ulang jawaban.'],
            ['As-Sami’ (اَلسَّمِيْعُ)', 'Pengertian:\nAllah Maha Mendengar seluruh suara dan doa (Q.S. al-Baqarah: 256).', 'Ciri-ciri:\n1. Mendengar tanpa alat bantu.\n2. Melahirkan adab menyimak & menjaga lisan.', 'Menyimak nasihat guru dengan sopan serta menjauhi ucapan gibah.'],
            ['Al-Bashir (اَلْبَصِيْرُ)', 'Pengertian:\nAllah Maha Melihat seluruh amal terang maupun rahasia (Q.S. al-Hujurat: 18).', 'Ciri-ciri:\n1. Penglihatan sempurna tanpa terhalang.\n2. Melahirkan sikap jujur & muraqabah.', 'Tidak menyontek saat ujian dan jujur di kantin kejujuran sekolah.'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Studi Kasus Kantin Kejujuran Sekolah',
          exampleText:
            'Seorang siswa mengambil makanan dan membayar sesuai harga ke dalam kotak kantin kejujuran meskipun tidak ada petugas atau kamera pengawas.',
          sasApplication:
            'Kesadaran bahwa Allah Swt. selalu melihat setiap amal perbuatan mencerminkan keteladanan terhadap Asmaulhusna Al-Bashir.'
        },
        {
          caseTitle: 'Studi Kasus Ketelitian Saat Ujian',
          exampleText:
            'Siswa meneliti ulang seluruh jawaban ujian sebelum menekan tombol selesai agar tidak ada soal yang terlewat.',
          sasApplication:
            'Sikap teliti, cermat, dan tidak ceroboh merupakan wujud meneladani Asmaulhusna Al-Khabir.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2',
      goldenRuleText:
        '1. Al-‘Alim (al-An’am: 59) = Gemar ilmu & tawaduk.\n2. Al-Khabir (at-Taubah: 16) = Teliti & cermat.\n3. As-Sami’ (al-Baqarah: 256) = Pendengar baik & jaga lisan.\n4. Al-Bashir (al-Hujurat: 18) = Jujur & mawas diri di mana saja.'
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Menghadirkan Salat dan Zikir dalam Kehidupan',
      subtitle: 'Hakikat, Syarat, 13 Rukun, Pembatal Salat, Berjamaah & Makmum Masbuq, serta Hikmah Salat & Zikir',
      summary:
        'Salat merupakan tiang agama (‘imad ad-din) yang mencegah perbuatan keji dan mungkar, sedangkan zikir menenteramkan hati. Bab ini merinci syarat, rukun, pembatal salat, ketentuan berjamaah, dan adab berzikir.',
      numberedPoints: [
        {
          heading: '1. Pengertian, Syarat Wajib, Syarat Sah, & Hal Pembatal Salat',
          detail:
            'Pengertian:\nSecara bahasa salat berarti doa. Secara istilah, salat adalah ibadah ucapan dan perbuatan tertentu diawali takbiratul ihram dan diakhiri salam.\n\nSyarat Wajib Salat:\n1. Beragama Islam.\n2. Balig (cukup umur).\n3. Berakal sehat.\n\nSyarat Sah Salat:\n1. Suci dari hadas kecil/besar dan najis.\n2. Menutup aurat.\n3. Telah masuk waktu salat.\n4. Menghadap kiblat.\n\nHal-Hal yang Membatalkan Salat:\n1. Berhadas kecil atau besar.\n2. Terkena najis yang tidak dimaafkan.\n3. Terbuka aurat secara sengaja.\n4. Mengucap kata di luar bacaan salat dengan sengaja atau banyak bergerak 3 kali berturut-turut di luar gerakan salat.\n5. Makan/minum, tertawa terbahak, atau membelakangi kiblat.'
        },
        {
          heading: '2. Tiga Belas Rukun Salat & Hikmah Salat (Q.S. al-‘Ankabut [29]: 45)',
          detail:
            '13 Rukun Salat (Wajib Dikerjakan):\n1. Niat.\n2. Berdiri tegak bagi yang mampu.\n3. Takbiratul ihram.\n4. Membaca Surah al-Fatihah.\n5. Rukuk dengan tuma’ninah.\n6. I’tidal dengan tuma’ninah.\n7. Sujud dua kali dengan tuma’ninah.\n8. Duduk di antara dua sujud dengan tuma’ninah.\n9. Duduk tasyahud akhir.\n10. Membaca tasyahud akhir.\n11. Membaca selawat Nabi pada tasyahud akhir.\n12. Mengucap salam pertama.\n13. Tertib (berurutan).\n\nHikmah Salat (Q.S. al-‘Ankabut [29]: 45):\nSalat mencegah perbuatan keji (fahsya’ = dosa melanggar kesusilaan) dan perbuatan mungkar (melanggar syariat & akal sehat), serta melatih disiplin waktu.'
        },
        {
          heading: '3. Salat Berjamaah, Saf, & Perbedaan Makmum Muwafiq vs Masbuq',
          detail:
            'Pengertian & Keutamaan:\nSalat berjamaah dipimpin seorang imam dengan pahala 27 derajat lebih utama dibanding salat sendiri (munfarid). Saf laki-laki lurus rapat di belakang imam, diikuti saf anak-anak, dan saf perempuan di belakangnya.\n\nPerbedaan Jenis Makmum:\n1. Makmum Muwafiq: makmum yang datang tepat waktu sehingga dapat membaca al-Fatihah bersama imam sebelum rukuk.\n2. Makmum Masbuq: makmum yang datang terlambat saat imam sudah mulai salat.\n   Kaidah Masbuq: Jika sempat rukuk tuma’ninah bersama imam, terhitung mendapat rakaat itu; jika tertinggal rukuk, wajib menyempurnakan kekurangan rakaat setelah imam mengucap salam.'
        },
        {
          heading: '4. Makna, Bacaan, Adab, & Hikmah Zikir (Q.S. ar-Ra’d [13]: 28)',
          detail:
            'Pengertian:\nZikir berarti mengingat dan menyebut Allah Swt. dengan hati dan lisan.\n\nBacaan Kalimat Tayibah Utama:\n1. Tasbih (Subhaanallaah).\n2. Tahmid (Alhamdulillaah).\n3. Tahlil (Laa ilaaha illallaah).\n4. Takbir (Allaahu Akbar).\n5. Istigfar (Astaghfirullaah).\n\nAdab & Hikmah Zikir:\nDilakukan dengan khusyuk, merendahkan suara, dan meresapi maknanya sehingga hati menjadi tenteram dan damai (Q.S. ar-Ra’d [13]: 28).'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Fikih Ibadah Salat, Rukun, & Hakikat Zikir (Bab 3)',
          caption: 'Pengertian fikih, syarat wajib vs sah, makmum muwafiq vs masbuq, dan hikmah salat-zikir.',
          illustrationType: 'sujud',
          headers: ['Konsep Ibadah', 'Pengertian Baku Fikih (Kemendikdasmen)', 'Ciri-Ciri, Rukun & Perbedaan', 'Contoh Pelaksanaan & Trik SAS'],
          rows: [
            ['Hakikat & Hikmah Salat', 'Pengertian:\nIbadah diawali takbiratul ihram diakhiri salam; tiang agama.', 'Hikmah (al-‘Ankabut: 45):\n1. Mencegah fahsya’ (keji).\n2. Mencegah mungkar.\n3. Melatih kedisiplinan.', 'Pelajar yang menjaga salat menjauhi perilaku menyontek dan berkata kasar.'],
            ['Syarat Wajib vs Sah', 'Pengertian:\nKetentuan sebelum salat dimulai.', 'Perbedaan:\n1. Wajib: Islam, balig, berakal.\n2. Sah: suci hadas/najis, tutup aurat, masuk waktu, hadap kiblat.', 'Jika belum berwudu (syarat sah), salat tidak sah dan wajib diulang.'],
            ['Muwafiq vs Masbuq', 'Pengertian:\nJenis makmum dalam salat berjamaah (27 derajat pahala).', 'Perbedaan:\n1. Muwafiq: ikut sejak awal rakaat.\n2. Masbuq: terlambat; dapat rakaat jika sempat rukuk tuma’ninah bersama imam.', 'Masbuq tertinggal rukuk berdiri menambah sisa rakaat usai imam salam.'],
            ['Hakikat & Bacaan Zikir', 'Pengertian:\nMengingat Allah dengan hati dan lisan (Q.S. ar-Ra’d: 28).', 'Bacaan:\n1. Tasbih, Tahmid, Tahlil, Takbir, Istigfar.\n2. Hikmah: menenteramkan hati.', 'Berzikir sebelum ulangan menjadikan pikiran tenang dan fokus.'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Salat sebagai Benteng Akhlak Pelajar',
          exampleText:
            'Pelajar yang menjaga salat lima waktu secara khusyuk, jujur, dan tepat waktu terdorong menjauhi perilaku menyontek, berkata kasar, dan perundungan.',
          sasApplication:
            'Sesuai Q.S. al-‘Ankabut [29]: 45, salat yang benar mencegah perbuatan keji (fahsya’) dan mungkar.'
        },
        {
          caseTitle: 'Zikir Menenteramkan Jiwa Sebelum Ujian',
          exampleText:
            'Sebelum mengerjakan soal SAS, siswa berdoa dan berzikir agar hati tenang serta tidak gugup.',
          sasApplication:
            'Sesuai Q.S. ar-Ra’d [13]: 28, berzikir mengingat Allah Swt. membuat hati menjadi tenteram dan damai.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3',
      goldenRuleText:
        '1. al-‘Ankabut: 45 = Salat mencegah keji (fahsya’) & mungkar.\n2. ar-Ra’d: 28 = Zikir menenteramkan hati.\n3. Masbuq sempat rukuk bersama imam = dapat rakaat; tertinggal rukuk = tambah rakaat setelah imam salam.'
    },
    {
      id: 'bab-4',
      number: 4,
      title: 'Mengagungkan Allah Swt. dengan Tunduk pada Perintah-Nya',
      subtitle: 'Hukum, Sebab, Tata Cara, Bacaan, & Perbedaan Sujud Syukur, Sujud Sahwi, dan Sujud Tilawah',
      summary:
        'Bab IV membahas tiga macam sujud sunah dalam syariat Islam beserta perbedaannya secara rinci: tempat pelaksanaan (di dalam atau di luar salat), jumlah sujud, sebab disunahkan, bacaan doa, dan 15 Ayat Sajdah.',
      numberedPoints: [
        {
          heading: '1. Sujud Syukur (1 Kali di Luar Salat)',
          detail:
            'Pengertian:\nSujud sunah 1 kali di luar salat sebagai ungkapan syukur kepada Allah Swt.\n\n2 Sebab Utama:\n1. Memperoleh nikmat besar (lulus ujian, juara lomba).\n2. Selamat dari bahaya atau musibah.\n\nLangkah Tata Cara:\n1. Suci dari hadas dan najis, menghadap kiblat, dan berniat sujud syukur.\n2. Takbiratul ihram lalu sujud 1 kali membaca doa syukur/tahmid (atau Q.S. an-Naml [27]: 19).\n3. Bangun duduk tasyahud sejenak lalu mengucap salam.'
        },
        {
          heading: '2. Sujud Sahwi (2 Kali di Dalam Salat)',
          detail:
            'Pengertian:\nSujud sunah 2 kali pada akhir salat (sebelum salam setelah tahiyat akhir) karena lupa atau ragu.\n\n3 Sebab Sujud Sahwi:\n1. Kelebihan atau kekurangan bilangan rakaat atau rukun salat.\n2. Lupa meninggalkan sunah ab’ad (seperti tasyahud awal atau qunut).\n3. Ragu mengenai jumlah rakaat (sesuai HR. Muslim: pegang bilangan paling sedikit yang diyakini, tambah kekurangannya, lalu sujud sahwi 2 kali).\n\nBacaan Doa:\n"Subhaana man laa yanaamu wa laa yashuu" (Mahasuci Zat yang tidak tidur dan tidak lupa).'
        },
        {
          heading: '3. Sujud Tilawah (1 Kali di Dalam atau di Luar Salat)',
          detail:
            'Pengertian:\nSujud sunah 1 kali ketika membaca atau mendengar salah satu dari 15 Ayat Sajdah (bertanda lambang ۩).\n\nCiri Pelaksanaan:\n1. Boleh dilakukan di dalam salat maupun di luar salat.\n2. Membaca doa: "Sajada wajhiya lilladzii khalaqahuu wa shawwarahuu wa syaqqa sam’ahuu wa basharahuu bihaulihii wa quwwatihii fatabaarakallaahu ahsanul-khaaliqiin".\n\nDaftar 15 Ayat Sajdah dalam Al-Qur’an:\nal-A’raf: 206, ar-Ra’d: 15, an-Nahl: 49–50, al-Isra’: 107–109, Maryam: 58, al-Hajj: 18 & 77, al-Furqan: 60, an-Naml: 25–26, as-Sajdah: 15, Shad: 24, Fushshilat: 37–38, an-Najm: 62, al-Insyiqaq: 21, dan al-‘Alaq: 19 (Juz 30).'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Perbandingan 3 Macam Sujud Sunah (Bab 4)',
          caption: 'Pengertian, tempat pelaksanaan, jumlah sujud, sebab utama, dan bacaan doa resmi.',
          illustrationType: 'sujud',
          headers: ['Macam Sujud Sunah', 'Pengertian & Tempat Pelaksanaan', 'Ciri-Ciri, Jumlah & Sebab Baku', 'Bacaan Doa & Trik Kasus SAS'],
          rows: [
            ['Sujud Syukur', 'Pengertian:\nSujud terima kasih kepada Allah; hanya di LUAR salat.', 'Ciri-ciri:\n1. Jumlah: 1 kali sujud.\n2. Sebab: dapat nikmat besar atau selamat dari musibah.', 'Doa: Subhaanallaahi walhamdulillaahi... / Q.S. an-Naml: 19.'],
            ['Sujud Sahwi', 'Pengertian:\nSujud karena lupa/ragu; di DALAM salat (akhir salat).', 'Ciri-ciri:\n1. Jumlah: 2 kali sujud.\n2. Sebab: ragu rakaat, lebih/kurang rakaat, lupa tasyahud awal.', 'Doa: Subhaana man laa yanaamu wa laa yashuu (ambil rakaat terkecil yang yakin).'],
            ['Sujud Tilawah', 'Pengertian:\nSujud penghormatan ayat sajdah; di DALAM atau di LUAR salat.', 'Ciri-ciri:\n1. Jumlah: 1 kali sujud.\n2. Sebab: membaca/mendengar 15 Ayat Sajdah.', 'Doa: Sajada wajhiya lilladzii khalaqahuu... (contoh Juz 30: al-‘Alaq: 19).'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Solusi Fikih Ragu Jumlah Rakaat Salat',
          exampleText:
            'Saat salat Zuhur, Ahmad ragu apakah ia baru mengerjakan 3 rakaat atau sudah 4 rakaat.',
          sasApplication:
            'Sesuai tuntunan Rasulullah saw. (HR. Muslim), Ahmad wajib menetapkan bilangan yang lebih sedikit dan paling diyakini (3 rakaat), menambah 1 rakaat lagi, lalu sujud sahwi 2 kali sebelum salam.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 4',
      goldenRuleText:
        '1. Syukur = 1x di luar salat (nikmat/selamat).\n2. Sahwi = 2x di akhir salat (lupa/ragu).\n3. Tilawah = 1x di dalam atau luar salat (15 Ayat Sajdah, contoh Juz 30: Q.S. al-‘Alaq ayat 19).'
    },
    {
      id: 'bab-5',
      number: 5,
      title: 'Damaskus: Pusat Peradaban Timur Islam (661–750 M)',
      subtitle: '‘Amul Jama’ah, Sistem Pemerintahan, 5 Diwan, Khalifah Besar, Ilmuwan Muslim, & Hikmah Sejarah Bani Umayyah',
      summary:
        'Bab V mengulas berdirinya Dinasti Bani Umayyah lewat peristiwa ‘Amul Jama’ah (41 H/661 M), pemindahan ibu kota ke Damaskus, 5 lembaga negara (diwan), kejayaan ilmu pengetahuan & tokoh ilmuwan muslim, serta keteladanan khalifahnya.',
      numberedPoints: [
        {
          heading: '1. Peristiwa ‘Amul Jama’ah, Ibu Kota Damaskus, & Sistem Monarki',
          detail:
            'Pengertian & Latar Sejarah:\n1. Pada tahun 41 H (661 M), Hasan bin Ali r.a. menyerahkan kepemimpinan kepada Mu’awiyah bin Abi Sufyan demi menghindari perang saudara (disebut ‘Amul Jama’ah / Tahun Persatuan).\n2. Ibu kota negara dipindahkan dari Kufah (Irak) ke Damaskus (Suriah).\n3. Dinasti Bani Umayyah berkuasa ±90 tahun (661–750 M) dengan 14 khalifah.\n\nPerbedaan Sistem Pemerintahan:\n1. Khulafaur Rasyidin: dipilih melalui musyawarah.\n2. Bani Umayyah: sistem monarki (kerajaan turun-temurun).'
        },
        {
          heading: '2. Lima Departemen Pemerintahan (Diwan) Bani Umayyah',
          detail:
            '1. Diwan al-Kharaj: mengurus keuangan, pajak tanah, dan anggaran negara.\n2. Diwan al-Barid: mengurus pelayanan pos dan pengiriman berita resmi negara.\n3. Diwan al-Jundi: mengurus pertahanan dan ketentaraan.\n4. Diwan ar-Rasa’il: mengurus sekretariat dan surat-menyurat istana.\n5. Diwan al-Khatam: mengurus pencatatan, pengarsipan, dan stempel resmi negara.\nCatatan Penting: Baitul Hikmah berdiri pada masa Dinasti Bani Abbasiyah di Baghdad, bukan Bani Umayyah.'
        },
        {
          heading: '3. Khalifah Abdul Malik bin Marwan & Al-Walid bin Abdul Malik',
          detail:
            'Prestasi Abdul Malik bin Marwan (685–705 M):\n1. Menetapkan bahasa Arab sebagai bahasa resmi administrasi negara.\n2. Mencetak mata uang resmi Islam pertama (dinar emas dan dirham perak).\n3. Membangun Kubah Batu (Dome of the Rock) di Yerusalem.\n\nPrestasi Al-Walid bin Abdul Malik (705–715 M):\n1. Puncak perluasan wilayah ke Andalusia/Spanyol (711 M, Thariq bin Ziyad & Musa bin Nushair), Sind/India (Muhammad bin Qasim), dan Asia Tengah (Qutaibah bin Muslim).\n2. Membangun Masjid Agung Damaskus, jalan raya, dan rumah sakit pertama.'
        },
        {
          heading: '4. Umar bin Abdul Aziz, Tokoh Ilmuwan Muslim, & Nilai Keteladanan',
          detail:
            'Khalifah Umar bin Abdul Aziz (717–720 M):\n1. Dijuluki Khulafaur Rasyidin Kelima karena keadilan, kesalehan, dan sifat zuhud.\n2. Menginstruksikan pembukuan hadis resmi pertama kepada Ibnu Syihab az-Zuhri.\n\nPerkembangan Ilmuwan & Cabang Ilmu:\n1. Ilmu Hadis: Ibnu Syihab az-Zuhri.\n2. Ilmu Bahasa Arab (Nahwu): Abul Aswad ad-Du’ali & Khalil bin Ahmad (ilmu Arudh/kamus).\n3. Ilmu Tafsir & Sejarah: Abdullah bin Abbas, Mujahid, serta Urwah bin az-Zubair.\n\nHikmah Sejarah:\nMengutamakan persatuan umat, keadilan pemimpin, dan semangat mengembangkan ilmu pengetahuan.'
        }
      ],
      visualTables: [
        {
          title: 'Tabel Tokoh, Lembaga (Diwan), & Peradaban Bani Umayyah di Damaskus (Bab 5)',
          caption: 'Pemetaan tokoh pendiri, inovasi lembaga diwan, ilmuwan, serta karya kemajuan ilmu pengetahuan.',
          illustrationType: 'umayyah',
          headers: ['Tokoh / Lembaga Umayyah', 'Pengertian & Peran Sejarah', 'Ciri-Ciri Terobosan & Karakteristik', 'Contoh Hasil Karya & Pembahasan SAS'],
          rows: [
            ['Mu’awiyah bin Abi Sufyan', 'Pengertian:\nPendiri Dinasti Bani Umayyah di Damaskus (41 H / 661 M).', 'Ciri-ciri:\n1. Peristiwa ‘Amul Jama’ah.\n2. Mengubah sistem musyawarah menjadi monarki.', 'Memindahkan ibu kota ke Damaskus dan membentuk 5 Diwan.'],
            ['5 Departemen (Diwan)', 'Pengertian:\nLembaga administrasi resmi negara Bani Umayyah.', 'Jenis-jenis:\n1. Kharaj (pajak), 2. Barid (pos), 3. Jundi (militer), 4. Rasail (surat), 5. Khatam (stempel).', 'Diwan al-Barid mempercepat pengiriman perintah khalifah antarwilayah.'],
            ['Abdul Malik & Al-Walid', 'Pengertian:\nKhalifah pemantap kedaulatan dan puncak ekspansi wilayah.', 'Terobosan:\n1. Bahasa Arab resmi & mata uang dinar-dirham.\n2. Ekspansi ke Spanyol (711 M) & India.', 'Dome of the Rock, Masjid Agung Damaskus, Thariq bin Ziyad ke Andalusia.'],
            ['Umar bin Abdul Aziz & Ilmuwan', 'Pengertian:\nKhalifah zuhud dan adil ("Khulafaur Rasyidin Kelima").', 'Karya Ilmu:\n1. Ibnu Syihab az-Zuhri (pembukuan hadis).\n2. Abul Aswad ad-Du’ali (ilmu Nahwu).', 'Pembukuan hadis menjaga kemurnian sunah hingga generasi berikutnya.'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Keteladanan Persatuan & Kepemimpinan Adil',
          exampleText:
            'Hasan bin Ali r.a. rela menyerahkan kepemimpinan demi menghindari perang saudara, sedangkan Khalifah Umar bin Abdul Aziz mengembalikan harta negara dan hidup sederhana.',
          sasApplication:
            'Nilai teladan Bani Umayyah: mengutamakan persatuan umat di atas ambisi kekuasaan, keadilan pemimpin, dan semangat mengembangkan ilmu pengetahuan.'
        }
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 5',
      goldenRuleText:
        '1. 41 H / 661 M = ‘Amul Jama’ah; Damaskus = ±90 thn, 14 khalifah, sistem monarki.\n2. Abdul Malik = Bahasa Arab resmi & Dinar/Dirham; Al-Walid = Thariq bin Ziyad (Spanyol).\n3. Umar bin Abdul Aziz = Az-Zuhri (pembukuan hadis); Pos = Diwan al-Barid; Nahwu = Abul Aswad ad-Du’ali.'
    }
  ],
  quickReviewPoints: [
    'Q.S. an-Nisa’ [4]: 59 memerintahkan taat kepada Allah Swt. dan Rasul secara mutlak, taat kepada ululamri selama tidak memerintahkan maksiat, serta mengembalikan perselisihan kepada Al-Qur’an dan Sunah.',
    'Q.S. an-Nahl [16]: 64 menjelaskan bahwa Al-Qur’an diturunkan untuk menjelaskan perkara yang diperselisihkan serta menjadi petunjuk (huda) dan rahmat bagi kaum yang beriman.',
    'Alif Lam Syamsiyyah meleburkan bunyi Lam ke huruf berikutnya yang bertasydid (الرَّسُوْلَ); Alif Lam Qamariyah membaca Lam sukun secara terang dan jelas (الْاَمْرِ، الْيَوْمِ، الْكِتٰبَ).',
    'Fungsi Hadis terhadap Al-Qur’an: Bayan at-Tafsir (merinci ayat global), Bayan at-Taqrir (memperkuat hukum yang sudah ada), Bayan at-Tasyri’ (menetapkan hukum baru), dan menurut sebagian ulama Bayan an-Nasakh.',
    'Empat Asmaulhusna Kelas 7: Al-‘Alim (Maha Mengetahui), Al-Khabir (Mahateliti), As-Sami’ (Maha Mendengar), dan Al-Bashir (Maha Melihat).',
    'Salat adalah tiang agama (‘imad ad-din) yang mencegah perbuatan keji dan mungkar (Q.S. al-‘Ankabut [29]: 45); zikir menjadikan hati tenteram (Q.S. ar-Ra’d [13]: 28).',
    'Sujud Syukur (1x di luar salat), Sujud Sahwi (2x di dalam salat), dan Sujud Tilawah (1x di dalam atau di luar salat saat membaca/mendengar 15 Ayat Sajdah, misal Q.S. al-‘Alaq: 19).',
    'Dinasti Bani Umayyah berdiri tahun 661 M (‘Amul Jama’ah), berpusat di Damaskus dengan sistem monarki, memiliki Diwan al-Barid (pos), mencetak dinar/dirham (Abdul Malik), menaklukkan Spanyol (Thariq bin Ziyad), dan membukukan hadis melalui Ibnu Syihab az-Zuhri (Umar bin Abdul Aziz).'
  ],
  coreRules: [
    {
      title: 'Rumus Cepat Menentukan Tajwid Alif Lam',
      rule: 'Lihat huruf sesudah ال: jika huruf setelahnya bertanda tasydid = Alif Lam Syamsiyyah (Lam tidak dibaca); jika huruf Lam bertanda sukun dan dibaca jelas "al-" = Alif Lam Qamariyah.'
    },
    {
      title: 'Rumus Perbedaan 3 Sujud Sunah',
      rule: 'Syukur (1x, hanya di luar salat, karena nikmat/selamat) · Sahwi (2x, di dalam salat, karena lupa/ragu) · Tilawah (1x, di dalam atau luar salat, karena membaca/mendengar Ayat Sajdah).'
    },
    {
      title: 'Rumus Mengatasi Ragu Jumlah Rakaat Salat',
      rule: 'Buang keraguan dengan mengambil bilangan rakaat yang paling sedikit yang diyakini (HR. Muslim), tambah kekurangannya, lalu kerjakan Sujud Sahwi 2 kali sebelum salam.'
    }
  ],
  sasTips: [
    {
      title: 'Cermati Kata Kunci pada Soal Studi Kasus Asmaulhusna',
      tip: 'Teliti & cermat saat memeriksa pekerjaan = Al-Khabir · Jujur membayar di kantin tanpa penjaga = Al-Bashir · Mendengar dengan baik & menjaga lisan dari gibah = As-Sami’ · Rajin menuntut ilmu & tawaduk = Al-‘Alim.'
    },
    {
      title: 'Bedakan Fungsi Hadis Tafsir, Taqrir, dan Tasyri’',
      tip: 'Tafsir berarti Al-Qur’an memerintahkan secara garis besar lalu Hadis merinci tata caranya (seperti salat). Taqrir berarti Al-Qur’an sudah menyebutkan hukumnya lalu Hadis mempertegasnya kembali. Tasyri’ berarti Hadis menetapkan aturan baru yang tidak dirinci di Al-Qur’an.'
    },
    {
      title: 'Jangan Tertukar Dinasti Bani Umayyah dan Bani Abbasiyah',
      tip: 'Bani Umayyah berpusat di Damaskus (661–750 M, pendiri Mu’awiyah, terkenal pembukuan hadis oleh Az-Zuhri & Diwan al-Barid), sedangkan Baitul Hikmah di Baghdad merupakan puncak kejayaan Bani Abbasiyah.'
    }
  ],
  officialSources: [
    {
      title: 'Pendidikan Agama Islam dan Budi Pekerti SMP/MTs Kelas VII Edisi Revisi (Rudi Ahmad Suryadi & Sumiyati)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Paket Resmi Edisi Revisi Terbaru TA 2026/2027 arahan Dindikbud Kab. Sidoarjo (Bab I Al-Qur’an & Hadis hingga Bab V Damaskus/Bani Umayyah).'
    },
    {
      title: 'Al-Qur’an Digital & Tafsir Resmi Kementerian Agama RI',
      publisher: 'Lajnah Pentashihan Mushaf Al-Qur’an Kemenag RI',
      url: 'https://quran.kemenag.go.id/',
      description: 'Referensi resmi teks Arab, terjemah, dan tafsir Q.S. an-Nisa’ [4]: 59, an-Nahl [16]: 64, al-‘Ankabut [29]: 45, dan ar-Ra’d [13]: 28.'
    },
    {
      title: 'Rangkuman PAI Kelas 7: Tajwid Alif Lam, Asmaulhusna, Sujud, & Bani Umayyah',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping hukum Alif Lam Syamsiyah/Qamariyah, makna Asmaulhusna, syarat rukun salat, tata cara sujud, dan sejarah Bani Umayyah.'
    },
    {
      title: 'Materi Lengkap PAI SMP & Asesmen Literasi Pusmendik',
      publisher: 'Zenius Education Blog & Pusmendik Kemendikdasmen',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel pengayaan pemahaman dalil Al-Qur’an, akhlak ikhlas/tawaduk, serta contoh latihan soal cerita & tabel PAI Kurikulum Merdeka.'
    }
  ],
  questions: [
    {
      id: 'pabp-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Perhatikan potongan ayat Q.S. an-Nisa’ [4]: 59 berikut:\n"يٰٓاَيُّهَا الَّذِيْنَ اٰمَنُوْٓا اَطِيْعُوا اللّٰهَ وَاَطِيْعُوا الرَّسُوْلَ وَاُولِى الْاَمْرِ مِنْكُمْۚ"\nPerintah utama yang terkandung di dalam potongan ayat tersebut adalah kewajiban orang-orang yang beriman untuk menaati Allah Swt., menaati Rasul-Nya, serta menaati ululamri (pemegang kekuasaan) dengan ketentuan bahwa ketaatan kepada ululamri wajib dilaksanakan selama ....',
      options: [
        'perintahnya menguntungkan kelompok dan keluarga sendiri saja',
        'perintahnya tidak bertentangan dengan ajaran Allah Swt. dan Rasul-Nya',
        'aturan tersebut dibuat tanpa memperhatikan kepentingan rakyat kecil',
        'ululamri memerintahkan meninggalkan ibadah wajib umat Islam'
      ],
      correctIndex: 1,
      explanation:
        'Berdasarkan Q.S. an-Nisa’ [4]: 59 dan penjelasannya dalam Buku Siswa PAI Kelas VII, ketaatan kepada Allah Swt. dan Rasul-Nya bersifat mutlak, sedangkan ketaatan kepada ululamri (pemimpin, pemerintah, orang tua, guru) wajib dijalankan selama perintahnya tidak bertentangan dengan syariat Allah Swt. dan Rasul-Nya (tidak memerintahkan kemaksiatan).'
    },
    {
      id: 'pabp-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Lanjutan bunyi ayat Q.S. an-Nisa’ [4]: 59 setelah perintah menaati Allah, Rasul, dan ululamri menjelaskan solusi terbaik apabila umat Islam mengalami perselisihan atau perbedaan pendapat dalam suatu perkara. Berdasarkan ayat tersebut, apabila terjadi perbedaan pendapat tentang sesuatu, umat Islam wajib ....',
      options: [
        'menyelesaikannya dengan pertengkaran fisik dan permusuhan',
        'memaksakan pendapat golongan yang jumlahnya paling banyak',
        'mengembalikannya kepada Al-Qur’an dan Sunah Rasul',
        'membiarkan perselisihan berlarut-larut tanpa mencari solusi'
      ],
      correctIndex: 2,
      explanation:
        'Penggalan "fa in tanaaza’tum fii syai’in farudduuhu ilallaahi war-rasuul" dalam Q.S. an-Nisa’ [4]: 59 memerintahkan bahwa apabila terjadi perbedaan pendapat, umat Islam wajib mengembalikan penyelesaiannya kepada Allah Swt. (Al-Qur’an) dan Rasul-Nya (Sunah/Hadis).'
    },
    {
      id: 'pabp-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Perhatikan lafaz Q.S. an-Nahl [16]: 64 berikut:\n"وَمَآ اَنْزَلْنَا عَلَيْكَ الْكِتٰبَ اِلَّا لِتُبَيِّنَ لَهُمُ الَّذِى اخْتَلَفُوْا فِيْهِۙ وَهُدًى وَّرَحْمَةً لِّقَوْمٍ يُّؤْمِنُوْنَ"\nBerdasarkan kandungan ayat tersebut, fungsi diturunkannya Kitab Suci Al-Qur’an kepada Nabi Muhammad saw. bagi orang-orang yang beriman adalah untuk menjelaskan perkara yang diperselisihkan umat serta sebagai ....',
      options: [
        'bahan perdebatan panjang tanpa diamalkan isinya',
        'bacaan indah saat perlombaan tilawah tingkat nasional saja',
        'buku sejarah bangsa Arab pada masa sebelum Islam datang',
        'petunjuk (huda) dan rahmat bagi kaum yang beriman'
      ],
      correctIndex: 3,
      explanation:
        'Lafaz "wa hudan wa rahmatan liqaumiy-yu’minuun" dalam Q.S. an-Nahl [16]: 64 menerangkan bahwa selain menjelaskan perkara yang diperselisihkan manusia, Al-Qur’an diturunkan sebagai petunjuk hidup (huda) dan rahmat bagi orang-orang yang beriman.'
    },
    {
      id: 'pabp-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Dalam hukum bacaan tajwid pada Q.S. an-Nisa’ [4]: 59 terdapat lafaz "الرَّسُوْلَ" (ar-rasuula) dan "الَّذِيْنَ" (alladziina). Kedua lafaz tersebut dikelompokkan ke dalam hukum bacaan Alif Lam Syamsiyyah (Idgham Syamsiyyah), yang cara membacanya adalah ....',
      options: [
        'huruf Lam dileburkan ke huruf berikutnya yang bertasydid',
        'huruf Lam dibaca sangat jelas dengan tanda sukun',
        'huruf Lam dipantulkan kuat seperti bacaan hukum qalqalah',
        'huruf Lam disamarkan panjang disertai dengung dua harakat'
      ],
      correctIndex: 0,
      explanation:
        'Alif Lam Syamsiyyah (Idgham Syamsiyyah) terjadi apabila ال bertemu salah satu dari 14 huruf Syamsiyyah (seperti ر pada الرَّسُوْلَ atau ل pada الَّذِيْنَ). Cara membacanya adalah meleburkan bunyi huruf Lam sehingga tidak terdengar "al-" dan langsung masuk ke huruf berikutnya yang bertanda tasydid (ar-rasuula, alladziina).'
    },
    {
      id: 'pabp-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Perhatikan tabel pengelompokan lafaz Alif Lam dalam Q.S. an-Nisa’ [4]: 59 dan Q.S. an-Nahl [16]: 64 berikut! Hukum bacaan yang paling tepat untuk mengisi kotak kosong [X] dan [Y] secara berurutan adalah ....',
      questionTable: {
        title: 'Identifikasi Hukum Tajwid Alif Lam dalam Ayat Pilihan',
        subtitle: 'Bab 1 PAI & Budi Pekerti Kelas VII',
        illustrationVariant: 'emerald',
        headers: ['Potongan Lafaz Ayat', 'Ciri Tanda Baca', 'Hukum Bacaan Tajwid'],
        rows: [
          ['الرَّسُوْلَ (ar-rasuula)', 'Lam tanpa sukun + huruf Ra bertasydid', 'Alif Lam Syamsiyyah'],
          ['الْاَمْرِ (al-amri)', 'Lam bertanda sukun, dibaca jelas "al-"', '[ ... X ... ]'],
          ['الْكِتٰبَ (al-kitaaba)', 'Lam bertanda sukun, bertemu Kaf', '[ ... Y ... ]'],
        ],
      },
      options: [
        'Alif Lam Syamsiyyah dan Alif Lam Qamariyah',
        'Alif Lam Qamariyah dan Alif Lam Qamariyah',
        'Alif Lam Qamariyah dan Alif Lam Syamsiyyah',
        'Alif Lam Syamsiyyah dan Alif Lam Syamsiyyah'
      ],
      correctIndex: 1,
      explanation:
        'Pada lafaz الْاَمْرِ (bertemu alif/hamzah ا) dan الْكِتٰبَ (bertemu kaf ك), huruf Alif Lam bertemu huruf Qamariyah dan huruf Lam bertanda sukun (ْ) sehingga dibaca terang serta jelas bunyi "al-" (keduanya Alif Lam Qamariyah).'
    },
    {
      id: 'pabp-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Hadis atau Sunah merupakan segala perkataan (qauliyah), perbuatan (fi’liyah), dan ketetapan (taqririyah) Nabi Muhammad saw. yang berkedudukan sebagai sumber hukum Islam kedua setelah Al-Qur’an. Di dalam Al-Qur’an terdapat perintah kewajiban mendirikan salat, sedangkan rincian jumlah rakaat, waktu pelaksanaan, dan gerakan salatnya dijelaskan melalui Hadis Nabi. Fungsi Hadis terhadap Al-Qur’an pada contoh tersebut disebut ....',
      options: [
        'Bayan at-Taqrir (memperkuat hukum yang tertulis jelas)',
        'Bayan at-Tasyri’ (menetapkan aturan hukum syariat baru)',
        'Bayan at-Tafsir (merinci ayat yang masih global)',
        'Bayan an-Nasakh (mengganti hukum yang telah lalu)'
      ],
      correctIndex: 2,
      explanation:
        'Bayan at-Tafsir adalah fungsi hadis untuk menjelaskan dan merinci ayat-ayat Al-Qur’an yang masih bersifat global (mujmal), umum (‘am), atau mutlak—seperti hadis Nabi saw. yang menjelaskan tata cara, waktu, dan rakaat salat fardu.'
    },
    {
      id: 'pabp-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Al-Qur’an dan Sunah sebagai Pedoman Hidup',
      prompt:
        'Selain merinci ayat yang masih global, Hadis Nabi juga berfungsi memperkuat dan menegaskan kembali ketentuan hukum yang telah tercantum secara jelas di dalam Al-Qur’an (misalnya hadis tentang kewajiban berpuasa Ramadan saat melihat hilal atau larangan durhaka kepada orang tua). Fungsi Hadis untuk mempertegas hukum dalam Al-Qur’an tersebut dinamakan ....',
      options: [
        'Bayan at-Tafsir',
        'Bayan at-Tasyri’',
        'Bayan an-Nasakh',
        'Bayan at-Taqrir'
      ],
      correctIndex: 3,
      explanation:
        'Bayan at-Taqrir (disebut juga bayan at-ta’kid) ialah fungsi hadis untuk memperkuat, mengokohkan, dan menegaskan kembali ketentuan hukum yang sudah tercantum jelas di dalam Al-Qur’an.'
    },
    {
      id: 'pabp-8',
      number: 8,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Meneladani Nama dan Sifat Allah (Asmaulhusna)',
      prompt:
        'Allah Swt. memiliki 99 Asmaulhusna sebagaimana diterangkan dalam Q.S. al-A’raf [7]: 180. Asmaulhusna "Al-‘Alim" (اَلْعَلِيْمُ) berarti Allah Maha Mengetahui segala sesuatu yang tampak maupun tersembunyi tanpa batas ruang dan waktu. Perilaku terpuji pelajar SMP yang meneladani Asmaulhusna Al-‘Alim adalah ....',
      options: [
        'rajin menuntut ilmu, gemar membaca, dan bersikap rendah hati tidak sombong',
        'merasa paling pintar di kelas sehingga meremehkan teman yang bertanya',
        'malas belajar karena menganggap ilmu pengetahuan tidak penting bagi hidup',
        'menyembunyikan catatan pelajaran agar teman lain mendapat nilai rendah'
      ],
      correctIndex: 0,
      explanation:
        'Meneladani sifat Al-‘Alim (Maha Mengetahui, Q.S. al-An’am [6]: 59) diwujudkan dengan rajin menuntut ilmu, gemar membaca, mau berbagi pengetahuan, serta tetap rendah hati (tawaduk) karena menyadari betapa luasnya ilmu Allah Swt.'
    },
    {
      id: 'pabp-9',
      number: 9,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Meneladani Nama dan Sifat Allah (Asmaulhusna)',
      prompt:
        'Asmaulhusna "Al-Khabir" (اَلْخَبِيْرُ) berarti Allah Swt. Mahateliti mengetahui segala perkara sekecil apa pun hingga ke lubuk hati dan batin makhluk-Nya (Q.S. at-Taubah [9]: 16). Sikap yang mencerminkan keteladanan terhadap Asmaulhusna Al-Khabir saat menghadapi ujian sekolah adalah ....',
      options: [
        'menjawab soal secara asal-asalan agar cepat keluar dari ruang ujian',
        'mengerjakan soal ujian dengan teliti, cermat, dan tidak tergesa-gesa',
        'menyontek pekerjaan teman sebangku ketika pengawas ujian lengah',
        'menyerahkan lembar jawaban kosong tanpa berusaha membaca soal'
      ],
      correctIndex: 1,
      explanation:
        'Al-Khabir (Mahateliti, Q.S. at-Taubah [9]: 16) diteladani dengan membiasakan ketelitian, kecermatan, kehati-hatian, dan mengecek kembali jawaban saat belajar atau mengerjakan ujian agar tidak ceroboh.'
    },
    {
      id: 'pabp-10',
      number: 10,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Meneladani Nama dan Sifat Allah (Asmaulhusna)',
      prompt:
        'Allah Swt. memiliki sifat "As-Sami’" (اَلسَّمِيْعُ) yang artinya Maha Mendengar segala suara sekecil apa pun, termasuk bisikan hati hamba-Nya (Q.S. al-Baqarah [2]: 256). Wujud nyata meneladani Asmaulhusna As-Sami’ dalam pergaulan sehari-hari adalah ....',
      options: [
        'membicarakan keburukan teman dekat dengan berbisik pelan',
        'memotong pembicaraan guru dan orang tua dengan keras',
        'menjaga lisan dari gibah serta menjadi pendengar baik',
        'mengucapkan perkataan kasar ketika sedang merasa sangat marah'
      ],
      correctIndex: 2,
      explanation:
        'Meneladani As-Sami’ (Maha Mendengar, Q.S. al-Baqarah [2]: 256) berarti meyakini setiap ucapan didengar Allah Swt., sehingga pelajar menjadi pendengar yang baik, menjauhi gibah dan kata kasar, serta gemar berdoa dan berzikir.'
    },
    {
      id: 'pabp-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Meneladani Nama dan Sifat Allah (Asmaulhusna)',
      prompt:
        'Perhatikan tabel keterkaitan Asmaulhusna dan perilaku pelajar berikut! Asmaulhusna yang paling tepat mengisi kotak [Z] bagi perilaku membayar pas di kantin kejuran sekolah adalah ....',
      questionTable: {
        title: 'Pemetaan Asmaulhusna dan Akhlak Pelajar Kelas VII',
        subtitle: 'Bab 2 PAI & Budi Pekerti Kurikulum Merdeka',
        illustrationVariant: 'gold',
        headers: ['Asmaulhusna', 'Makna Utama', 'Contoh Sikap Pelajar'],
        rows: [
          ['Al-‘Alim', 'Maha Mengetahui', 'Rajin belajar dan bersikap rendah hati'],
          ['Al-Khabir', 'Mahateliti', 'Mengecek ulang jawaban ujian dengan cermat'],
          ['[ ... Z ... ]', 'Maha Melihat', 'Membayar jujur di kantin meski tanpa penjaga'],
        ],
      },
      options: [
        'Al-‘Alim (Yang Maha Mengetahui)',
        'As-Sami’ (Yang Maha Mendengar)',
        'Al-Khabir (Yang Mahateliti)',
        'Al-Bashir (Yang Maha Melihat)'
      ],
      correctIndex: 3,
      explanation:
        'Al-Bashir (Maha Melihat, Q.S. al-Hujurat [49]: 18) mengajarkan sikap mawas diri (muraqabah): jujur dan menjaga amanah di mana pun berada karena yakin penglihatan Allah Swt. meliputi perbuatan yang tampak maupun tersembunyi.'
    },
    {
      id: 'pabp-12',
      number: 12,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Menghadirkan Salat dan Zikir dalam Kehidupan',
      prompt:
        'Secara bahasa Arab, kata "salat" berarti doa, sedangkan secara istilah fikih salat adalah ibadah yang tersusun dari beberapa perkataan dan perbuatan tertentu yang dimulai dengan takbiratul ihram dan diakhiri dengan salam sesuai syarat dan rukunnya. Kedudukan ibadah salat dalam ajaran Islam diibaratkan oleh Rasulullah saw. sebagai ....',
      options: [
        'tiang agama (‘imad ad-din) yang menegakkan keislaman seseorang',
        'amalan tambahan yang boleh ditinggalkan apabila sedang sibuk bekerja',
        'ibadah sunah yang hanya dikerjakan pada hari raya Idulfitri saja',
        'tradisi budaya masyarakat Arab yang tidak wajib bagi umat masa kini'
      ],
      correctIndex: 0,
      explanation:
        'Dalam hadis Nabi Muhammad saw. disebutkan "Ash-shalaatu ‘imaadud-diin" (Salat adalah tiang agama). Salat wajib lima waktu menegakkan keislaman seorang muslim dan menjadi amalan pertama yang dihisab pada hari kiamat.'
    },
    {
      id: 'pabp-13',
      number: 13,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Menghadirkan Salat dan Zikir dalam Kehidupan',
      prompt:
        'Perhatikan firman Allah Swt. dalam Q.S. al-‘Ankabut [29]: 45 berikut:\n"اِنَّ الصَّلٰوةَ تَنْهٰى عَنِ الْفَحْشَاۤءِ وَالْمُنْكَرِ"\nPenggalan ayat tersebut menjelaskan hikmah utama mendirikan salat secara khusyuk dan istikamah dalam kehidupan seorang muslim, yaitu salat mampu ....',
      options: [
        'mendatangkan kekayaan harta melimpah tanpa perlu bekerja keras',
        'mencegah seseorang dari perbuatan keji dan perbuatan mungkar',
        'menghapus kewajiban menuntut ilmu pengetahuan di bangku sekolah',
        'membebaskan manusia dari aturan tata tertib hidup bermasyarakat'
      ],
      correctIndex: 1,
      explanation:
        'Q.S. al-‘Ankabut [29]: 45 secara tegas menyatakan bahwa salat yang dilaksanakan dengan khusyuk dan benar dapat mencegah pelakunya dari perbuatan keji (fahsya’, dosa yang melanggar kesusilaan) dan perbuatan mungkar (tindakan yang bertentangan dengan syariat).'
    },
    {
      id: 'pabp-14',
      number: 14,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Menghadirkan Salat dan Zikir dalam Kehidupan',
      prompt:
        'Hikmah membiasakan zikir mengingat Allah Swt. melalui bacaan tasbih, tahmid, tahlil, takbir, dan istigfar sebagaimana ditegaskan dalam Q.S. ar-Ra’d [13]: 28 ("Alaa bidzikrillaahi tathma’innul-quluub") adalah ....',
      options: [
        'membuat hati menjadi sombong dan merasa lebih suci dari orang lain',
        'menghilangkan kewajiban melaksanakan salat fardu lima waktu sehari',
        'menjadikan hati tenteram, damai, dan terhindar dari kegelisahan jiwa',
        'menjadikan seseorang malas berusaha dan hanya melamun sepanjang hari'
      ],
      correctIndex: 2,
      explanation:
        'Lafaz "Alaa bidzikrillaahi tathma’innul-quluub" dalam Q.S. ar-Ra’d [13]: 28 berarti "Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram." Berzikir menumbuhkan ketenangan batin dan kekuatan mental dalam menghadapi berbagai persoalan.'
    },
    {
      id: 'pabp-15',
      number: 15,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Di dalam Bab IV dipelajari tiga macam sujud sunah, yaitu sujud syukur, sujud sahwi, dan sujud tilawah. Seseorang yang baru saja menerima pengumuman lulus sebagai juara pertama olimpiade sains tingkat kabupaten atau baru saja selamat dari kecelakaan lalu lintas disunahkan melakukan sujud satu kali di luar salat sebagai ungkapan terima kasih kepada Allah Swt. yang disebut ....',
      options: [
        'sujud sahwi',
        'sujud tilawah',
        'sujud salat',
        'sujud syukur'
      ],
      correctIndex: 3,
      explanation:
        'Sujud syukur dilakukan sebanyak satu kali di luar salat sebagai ungkapan rasa syukur kepada Allah Swt. saat memperoleh nikmat besar atau terhindar dari bahaya/musibah.'
    },
    {
      id: 'pabp-16',
      number: 16,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Perhatikan pernyataan mengenai tata cara sujud berikut:\n(1) Dilakukan di luar salat dalam keadaan suci dari hadas dan najis.\n(2) Menghadap ke arah kiblat lalu berniat melakukan sujud.\n(3) Bertakbir lalu turun bersujud sebanyak satu kali membaca doa tahmid/syukur.\n(4) Bangun dari sujud untuk duduk sejenak kemudian diakhiri salam.\nUrutan tata cara di atas merupakan pelaksanaan dari ibadah ....',
      options: [
        'sujud syukur atas nikmat atau terhindar dari musibah',
        'sujud sahwi karena ragu-ragu jumlah rakaat salat',
        'sujud tilawah ketika membaca ayat sajdah dalam salat',
        'sujud rukun pada setiap rakaat salat fardu lima waktu'
      ],
      correctIndex: 0,
      explanation:
        'Ciri utama sujud syukur ialah dikerjakan di luar salat (1 kali sujud) setelah suci dari hadas/najis dan menghadap kiblat untuk berterima kasih atas nikmat atau keselamatan dari musibah.'
    },
    {
      id: 'pabp-17',
      number: 17,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Sujud sahwi merupakan sujud dua kali yang dilakukan di akhir salat (sebelum salam, atau sesudah salam jika baru teringat) karena lupa atau ragu dalam salat. Di bawah ini yang BUKAN merupakan sebab disunahkannya sujud sahwi adalah ....',
      options: [
        'kelebihan atau kekurangan jumlah rakaat maupun rukun salat',
        'mendengar bacaan ayat sajdah dari imam saat salat berjamaah',
        'lupa meninggalkan sunah ab’ad seperti tasyahud awal atau qunut',
        'ragu mengenai jumlah rakaat salat yang telah dikerjakan'
      ],
      correctIndex: 1,
      explanation:
        'Membaca atau mendengar Ayat Sajdah merupakan sebab disunahkannya sujud tilawah (1 kali), bukan sujud sahwi. Adapun sujud sahwi (2 kali) dilakukan karena ragu jumlah rakaat, kelebihan/kekurangan rakaat atau rukun, atau lupa meninggalkan sunah ab’ad seperti tasyahud awal.'
    },
    {
      id: 'pabp-18',
      number: 18,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Ketika sedang melaksanakan salat Zuhur, Ahmad merasa ragu apakah ia baru mengerjakan tiga rakaat atau sudah empat rakaat. Berdasarkan tuntunan fikih sujud sahwi, langkah yang wajib dilakukan Ahmad untuk mengatasi keraguan jumlah rakaat tersebut adalah ....',
      options: [
        'mengucap salam langsung tanpa menambah rakaat salat yang diragukan',
        'memilih bilangan terbanyak empat rakaat lalu salam tanpa sujud sahwi',
        'memilih bilangan sedikit tiga rakaat, tambah satu rakaat, sujud sahwi',
        'membatalkan seluruh salatnya dan tidak mengulangi salat Zuhur lagi'
      ],
      correctIndex: 2,
      explanation:
        'Sesuai hadis sahih riwayat Muslim dari Abu Sa’id al-Khudri r.a., apabila seseorang ragu tentang bilangan rakaat salatnya (3 atau 4), ia wajib membuang keraguan dengan berpegang pada bilangan yang paling sedikit yang diyakini (3 rakaat), menambah 1 rakaat untuk menyempurnakannya, lalu sujud sahwi 2 kali sebelum salam.'
    },
    {
      id: 'pabp-19',
      number: 19,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Bacaan doa yang disunahkan dan diajarkan secara luas dalam buku pelajaran ketika melaksanakan dua kali sujud sahwi di akhir salat adalah ....',
      options: [
        'Sajada wajhiya lilladzii khalaqahuu wa shawwarahuu wa syaqqa sam’ahuu',
        'Rabbanaa aatinaa fid-dunyaa hasanatan wa fil-aakhirati hasanah',
        'Allaahummaghfir lii dzunuubii wa liwaalidayya warhamhumaa kamaa',
        'Subhaana man laa yanaamu wa laa yashuu (Mahasuci Allah)'
      ],
      correctIndex: 3,
      explanation:
        'Lafaz doa yang diajarkan pada materi sujud sahwi ialah "Subhaana man laa yanaamu wa laa yashuu" yang artinya "Mahasuci Zat yang tidak pernah tidur dan tidak pernah lupa." Sementara "Sajada wajhiya lilladzii khalaqahuu..." adalah doa sujud tilawah.'
    },
    {
      id: 'pabp-20',
      number: 20,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Sujud tilawah adalah sujud satu kali yang disunahkan baik di dalam salat maupun di luar salat apabila seseorang membaca atau mendengar ayat-ayat tertentu di dalam Al-Qur’an yang disebut Ayat Sajdah (berjumlah 15 ayat). Salah satu contoh Ayat Sajdah yang terdapat pada akhir surah juz ke-30 adalah ....',
      options: [
        'Q.S. al-‘Alaq ayat 19 (wasjud waqtarib)',
        'Q.S. al-Ikhlas ayat 1 (qul huwallaahu)',
        'Q.S. al-Kautsar ayat 1 (innaa a’thainaakal)',
        'Q.S. an-Nas ayat 6 (minal-jinnati wan-naas)'
      ],
      correctIndex: 0,
      explanation:
        'Q.S. al-‘Alaq [96]: 19 merupakan salah satu dari 15 Ayat Sajdah dalam Al-Qur’an dan menjadi ayat sajdah terakhir yang terdapat di Juz 30 (terdapat tanda sajdah ۩ dan perintah "wasjud waqtarib" — bersujudlah dan dekatkanlah dirimu kepada Allah).'
    },
    {
      id: 'pabp-21',
      number: 21,
      chapterId: 'bab-4',
      chapterTitle: 'Bab 4: Mengagungkan Allah dengan Tunduk pada Perintah-Nya',
      prompt:
        'Perhatikan tabel perbandingan ketiga sujud sunah di bawah ini! Nama sujud yang tepat mengisi bagian kosong bertanda [P] adalah ....',
      questionTable: {
        title: 'Perbandingan Tempat, Jumlah, dan Sebab Tiga Sujud Sunah',
        subtitle: 'Bab 4 PAI & Budi Pekerti Kelas VII',
        illustrationVariant: 'lapis',
        headers: ['Jenis Sujud', 'Tempat Pelaksanaan', 'Jumlah', 'Sebab Utama'],
        rows: [
          ['Sujud Syukur', 'Hanya di LUAR salat', '1 kali', 'Mendapat nikmat atau selamat dari bahaya'],
          ['[ ... P ... ]', 'Di DALAM atau di LUAR salat', '1 kali', 'Membaca/mendengar salah satu dari 15 Ayat Sajdah'],
          ['Sujud Sahwi', 'Di DALAM akhir salat', '2 kali', 'Lupa rukun/sunah ab’ad atau ragu jumlah rakaat'],
        ],
      },
      options: [
        'sujud syukur',
        'sujud tilawah',
        'sujud sahwi',
        'sujud syahadat'
      ],
      correctIndex: 1,
      explanation:
        'Sujud tilawah (1 kali sujud) bersifat fleksibel: dapat dikerjakan di dalam salat (ketika imam/munfarid membaca Ayat Sajdah) maupun di luar salat (saat tilawah atau mendengar Ayat Sajdah dibacakan).'
    },
    {
      id: 'pabp-22',
      number: 22,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Dalam Bab V tentang Sejarah Peradaban Islam masa Bani Umayyah (661–750 M), berdirinya Dinasti Bani Umayyah dilatarbelakangi oleh peristiwa bersejarah pada tahun 41 Hijriah (661 M) ketika Hasan bin Ali r.a. dengan ikhlas menyerahkan kepemimpinan kekhalifahan kepada Mu’awiyah bin Abi Sufyan demi mencegah pertumpahan darah dan menyatukan kembali umat Islam. Peristiwa tahun persatuan umat Islam tersebut dikenal dengan sebutan ....',
      options: [
        'Fathu Makkah (Pembebasan Kota Makkah)',
        'Baiat ‘Aqabah (Perjanjian Setia Madinah)',
        '‘Amul Jama’ah (Tahun Persatuan)',
        'Perang Jamal (Pertempuran Unta)'
      ],
      correctIndex: 2,
      explanation:
        'Peristiwa damai ketika Hasan bin Ali r.a. menyerahkan jabatan khalifah kepada Mu’awiyah bin Abi Sufyan pada tahun 41 H (661 M) demi menjaga persatuan kaum muslimin disebut ‘Amul Jama’ah (Tahun Persatuan).'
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
        'Mu’awiyah bin Abi Sufyan memindahkan ibu kota pemerintahan Islam dari Kufah (Irak) ke Damaskus (Suriah). Dinasti Bani Umayyah di Damaskus berkuasa selama ±90 tahun (661–750 M) dipimpin oleh 14 orang khalifah. (Catatan: Baghdad adalah pusat Bani Abbasiyah, sedangkan Cordoba adalah pusat Bani Umayyah II di Andalusia).'
    },
    {
      id: 'pabp-24',
      number: 24,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Perubahan mendasar dalam sistem pemerintahan yang terjadi sejak masa kekhalifahan Mu’awiyah bin Abi Sufyan (pendiri Bani Umayyah) dibandingkan dengan masa Khulafaur Rasyidin adalah perubahan sistem pemilihan pemimpin dari musyawarah menjadi sistem ....',
      options: [
        'monarki atau kerajaan (pergantian pemimpin secara turun-temurun)',
        'pemilihan umum langsung oleh seluruh rakyat setiap lima tahun',
        'kepemimpinan bergilir antarsuku bangsa setiap satu bulan sekali',
        'pemerintahan tanpa kepala negara dan tanpa peraturan perundang-undangan'
      ],
      correctIndex: 0,
      explanation:
        'Pada masa Khulafaur Rasyidin, pemilihan khalifah dilakukan secara musyawarah. Sejak berdirinya Dinasti Bani Umayyah oleh Mu’awiyah bin Abi Sufyan, sistem suksesi kepemimpinan diubah menjadi monarki (turun-temurun dalam satu dinasti).'
    },
    {
      id: 'pabp-25',
      number: 25,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Pada masa pemerintahan Khalifah Abdul Malik bin Marwan, Dinasti Bani Umayyah mencapai kemajuan administrasi kenegaraan yang sangat penting bagi identitas peradaban Islam, di antaranya adalah menetapkan bahasa Arab sebagai bahasa resmi administrasi negara serta ....',
      options: [
        'memindahkan ibu kota Bani Umayyah menuju Kota Madinah Al-Munawwarah',
        'mencetak mata uang resmi negara Islam berupa dinar dan dirham',
        'melarang penerjemahan seluruh buku ilmu pengetahuan ke bahasa Arab',
        'membubarkan seluruh departemen pemerintahan dan dinas pos surat negara'
      ],
      correctIndex: 1,
      explanation:
        'Khalifah Abdul Malik bin Marwan (685–705 M) melakukan arabisasi administrasi pemerintahan dengan menjadikan bahasa Arab sebagai bahasa resmi negara serta mencetak mata uang resmi Islam pertama berupa dinar emas dan dirham perak.'
    },
    {
      id: 'pabp-26',
      number: 26,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Puncak perluasan wilayah kekuasaan Dinasti Bani Umayyah tercapai pada masa kepemimpinan Khalifah Al-Walid bin Abdul Malik (705–715 M) hingga wilayah Islam membentang luas dari Afrika Utara sampai ke Semenanjung Iberia (Spanyol/Andalusia) di Eropa Barat. Panglima perang muslim pemberani yang berhasil memimpin penaklukan wilayah Andalusia (Spanyol) tersebut adalah ....',
      options: [
        'Panglima Muhammad bin Qasim',
        'Panglima Khalid bin Walid',
        'Panglima Thariq bin Ziyad',
        'Panglima Amr bin Ash'
      ],
      correctIndex: 2,
      explanation:
        'Pada masa Khalifah Al-Walid bin Abdul Malik, panglima Thariq bin Ziyad (bersama gubernur Musa bin Nushair) memimpin penaklukan wilayah Andalusia/Spanyol pada tahun 711 M. Adapun Muhammad bin Qasim memimpin ekspansi ke Lembah Sungai Indus (Sind/India).'
    },
    {
      id: 'pabp-27',
      number: 27,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Di antara empat belas khalifah Dinasti Bani Umayyah di Damaskus, terdapat seorang khalifah yang terkenal sangat saleh, adil, jujur, dan hidup sangat sederhana (zuhud) sehingga rakyat merasakan kemakmuran luar biasa dan para ulama menjulukinya sebagai "Khulafaur Rasyidin Kelima". Khalifah Bani Umayyah yang dimaksud adalah ....',
      options: [
        'Khalifah Yazid bin Mu’awiyah',
        'Khalifah Marwan bin Hakam',
        'Khalifah Sulaiman bin Abdul Malik',
        'Khalifah Umar bin Abdul Aziz'
      ],
      correctIndex: 3,
      explanation:
        'Khalifah Umar bin Abdul Aziz (717–720 M) dijuluki Khulafaur Rasyidin kelima karena kejujuran, keadilan sosial, kezuhudan (mengembalikan harta yang tidak sah ke kas negara), dan kepeduliannya terhadap rakyat serta ilmu pengetahuan.'
    },
    {
      id: 'pabp-28',
      number: 28,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Salah satu jasa monumental Khalifah Umar bin Abdul Aziz bagi pelestarian ajaran Islam hingga masa kini adalah menginstruksikan pengumpulan dan pembukuan hadis-hadis Nabi Muhammad saw. secara resmi negara agar tidak hilang atau tercampur hadis palsu dengan menugaskan ulama besar bernama ....',
      options: [
        'Imam Ibnu Syihab az-Zuhri',
        'Imam Abu Hamid al-Ghazali',
        'Ilmuwan Abu Ali Ibnu Sina',
        'Imam Ahmad bin Hanbal'
      ],
      correctIndex: 0,
      explanation:
        'Khalifah Umar bin Abdul Aziz memelopori kodifikasi (pembukuan) hadis Nabi saw. secara resmi oleh negara dengan memerintahkan gubernur Madinah (Abu Bakar bin Muhammad bin Hazm) dan ulama besar Ibnu Syihab az-Zuhri untuk menghimpun hadis.'
    },
    {
      id: 'pabp-29',
      number: 29,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Untuk memperlancar komunikasi pemerintahan di wilayah kekuasaan yang sangat luas dari Spanyol hingga perbatasan Tiongkok dan India, Dinasti Bani Umayyah membentuk lembaga departemen negara khusus yang mengurusi pelayanan pos dan pengiriman berita negara yang diberi nama ....',
      options: [
        'Diwan al-Kharaj (Departemen Pajak)',
        'Diwan al-Barid (Departemen Pos)',
        'Diwan al-Jundi (Departemen Militer)',
        'Baitul Hikmah (Pusat Penerjemahan)'
      ],
      correctIndex: 1,
      explanation:
        'Diwan al-Barid adalah departemen pos dan komunikasi negara pada masa Dinasti Bani Umayyah. (Catatan: Diwan al-Kharaj mengurus pajak, Diwan al-Jundi mengurus militer, sedangkan Baitul Hikmah adalah pusat keilmuan yang didirikan pada masa Dinasti Bani Abbasiyah di Baghdad).'
    },
    {
      id: 'pabp-30',
      number: 30,
      chapterId: 'bab-5',
      chapterTitle: 'Bab 5: Damaskus Pusat Peradaban Timur Islam (Bani Umayyah)',
      prompt:
        'Nilai keteladanan utama yang dapat dipetik oleh pelajar SMP dari sejarah perjuangan dan kemajuan peradaban Islam pada masa Dinasti Bani Umayyah (terutama dari sosok Hasan bin Ali r.a. dan Khalifah Umar bin Abdul Aziz) adalah ....',
      options: [
        'mempertahankan kekuasaan dengan memecah belah persaudaraan sesama umat',
        'hidup bermewah-mewahan memakai harta negara tanpa mempedulikan rakyat',
        'mengutamakan persatuan umat, menegakkan keadilan, serta mencintai ilmu',
        'mengabaikan pengembangan ilmu pengetahuan demi kepentingan diri sendiri'
      ],
      correctIndex: 2,
      explanation:
        'Dalam Buku Siswa PAI Kelas VII Bab V, ibrah sejarah Bani Umayyah di Damaskus menekankan pentingnya mengutamakan persatuan umat (sikap Hasan bin Ali r.a.), kepemimpinan adil dan jujur (Umar bin Abdul Aziz), serta semangat menuntut dan mengembangkan ilmu pengetahuan.'
    }
  ]
};
