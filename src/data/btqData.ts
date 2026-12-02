import type { SubjectData } from '../types/exam';

export const btqSubject: SubjectData = {
  id: 'btq-7',
  code: 'BTQ-7',
  name: 'Baca Tulis Al-Qur’an (BTQ)',
  shortName: 'BTQ',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Indonesia',
  accentColor: '#b56c16',
  pixelBlockTheme: 'honey',
  description:
    'Modul pendamping Muatan Lokal BTQ Kelas 7 TA 2026/2027 arahan Dindikbud & Kemenag Kab. Sidoarjo (Metode At-Tartil LP Ma’arif NU): Bab 1 Makharijul Huruf & Sifat Huruf, Bab 2 Hukum Nun Sukun/Tanwin & Mim Sukun, dan Bab 3 Hukum Mad & Kaidah Menulis Huruf Sambung Hijaiyah.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Makharijul Huruf, Sifatul Huruf Dasar, & Kaidah Tartil',
      subtitle: 'Lima Tempat Keluar Huruf, Sifatul Huruf Berlawanan, dan Kesempurnaan Qalqalah',
      summary:
        'Metode At-Tartil yang digunakan di SMP Kabupaten Sidoarjo menekankan pembacaan Al-Qur’an secara tartil (perlahan, fasih, sesuai makhraj, sifat huruf, dan tajwid) berdasarkan lima wilayah keluarnya huruf hijaiyah.',
      numberedPoints: [
        {
          heading: '1. Lima Tempat Utama Keluarnya Huruf (Makharijul Huruf)',
          detail:
            'Menurut Imam Ibnul Jazari dalam metode At-Tartil, huruf hijaiyah keluar dari 5 tempat pokok:\n1. Al-Jauf (rongga mulut & tenggorokan): untuk tiga huruf mad (Alif setelah fathah, Wau sukun setelah dhammah, Ya’ sukun setelah kasrah).\n2. Al-Halq (tenggorokan), terbagi 3 tingkat:\n- Pangkal tenggorokan: Hamzah, Ha’ besar.\n- Tengah tenggorokan: ’Ain, Ha kecil.\n- Ujung tenggorokan: Ghain, Kha’.\n3. Al-Lisan (lidah): tempat terbanyak meliputi 18 huruf (Qaf, Kaf, Jim, Syin, Ya’, Dhad, Lam, Nun, Ra’, Tha’, Dal, Ta’, Shad, Sin, Zai, Zha’, Dzal, Tsa’).\n4. Asy-Syafatan (dua bibir): untuk 4 huruf (Fa’, Mim, Ba’, Wau).\n5. Al-Khaisyum (pangkal hidung): khusus bunyi dengung/ghunnah pada Nun/Mim bertasydid, Idgham Bighunnah, Ikhfa’, dan Iqlab.',
        },
        {
          heading: '2. Sifatul Huruf Dasar & Perbedaan Huruf Mirip (Mutasyabihat)',
          detail:
            'Pasangan Sifatul Huruf Berlawanan:\n1. Hams (napas berhembus ringan saat sukun: fa-hatstsa-syakhshun sakat) vs Jahr (napas tertahan).\n2. Syiddah (suara tertahan/putus: a-ji-da qaththin bakat) vs Rakhawah (suara mengalir).\n3. Isti’la (pangkal lidah naik, bunyi tebal/tafkhim: khusha dhaghthin qizh) vs Istifal (pangkal lidah turun, bunyi tipis/tarqiq).\n\nPerbedaan Huruf Serupa:\n1. ’Ain (tengah tenggorokan jernih) vs Hamzah/Alif.\n2. Ha kecil (tengah tenggorokan bersih) vs Ha’ besar (pangkal) vs Kha’ (ujung menggesek).\n3. Tsa’ (ujung lidah di gigi atas) vs Sin (desis tipis gigi bawah) vs Syin (tengah lidah menyebar).',
        },
        {
          heading: '3. Kaidah Membaca Tartil dan Pembagian Qalqalah',
          detail:
            'Pengertian Tartil (QS. Al-Muzzammil: 4):\nmembaca Al-Qur’an dengan tenang, pelan, tepat makhraj, serta konsisten panjang-pendek.\n\nLima Huruf Qalqalah (Baju di Toko = Ba’, Jim, Dal, Tha’, Qaf):\n1. Qalqalah Sughra (kecil): huruf qalqalah bersukun asli di tengah kata atau tengah bacaan; dibaca memantul ringan (contoh: yadkhulun, abtar).\n2. Qalqalah Kubra (besar): huruf qalqalah mati karena waqaf di akhir bacaan; dibaca memantul lebih jelas dan mantap (contoh: Qul huwallahu ahad).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel 5 Wilayah Makharijul Huruf & Sifatul Huruf Dasar (Bab 1)',
          caption: 'Klasifikasi tempat keluar dan sifat huruf hijaiyah sesuai pedoman Metode At-Tartil Sidoarjo.',
          illustrationType: 'btq',
          headers: ['Wilayah Makhraj & Sifat', 'Pengertian Baku (Metode At-Tartil)', 'Ciri-Ciri Letak Alat Ucap & Kaidah', 'Contoh Huruf/Lafal & Trik SAS'],
          rows: [
            [
              'Al-Jauf & Al-Halq',
              'Pengertian:\nAl-Jauf = rongga terbuka; Al-Halq = tiga tingkatan tenggorokan.',
              'Pembagian:\n1. Jauf: Alif, Wau sukun, Ya sukun (huruf mad).\n2. Halq: Pangkal (ء، هـ), Tengah (ع، ح), Ujung (غ، خ).',
              '"Alhamdu" (Ha tengah jernih) beda dengan "Huwa" (Ha’ pangkal).',
            ],
            [
              'Al-Lisan & Asy-Syafatan',
              'Pengertian:\nAl-Lisan = 18 huruf lidah; Asy-Syafatan = 4 huruf dua bibir.',
              'Pembagian:\n1. Lisan: Qaf-Kaf (pangkal) hingga Tsa’-Sin (ujung).\n2. Syafatan: Fa’ (bibir bawah+gigi atas) & Ba’-Mim-Wau (dua bibir).',
              'Lafal "Ab-ta", "Am-ma", "Fa-laa" melatih ketepatan dua bibir.',
            ],
            [
              'Al-Khaisyum (Pangkal Hidung)',
              'Pengertian:\nRongga hidung tempat keluarnya bunyi dengung (ghunnah).',
              'Ciri-ciri:\n1. Suara keluar lewat hidung bukan mulut.\n2. Durasi dengung ditahan 2–3 harakat.',
              'Nun/Mim bertasydid ("Inna", "Tsumma"), Idgham Bighunnah, Ikhfa, Iqlab.',
            ],
            [
              'Sifatul Huruf & Qalqalah',
              'Pengertian:\nKarakter bunyi saat huruf keluar (napas, aliran suara, tebal-tipis, pantulan).',
              'Pasangan & Jenis:\n1. Hams (bernapas) vs Jahr (tertahan)\n2. Isti’la (tebal) vs Istifal (tipis)\n3. Qalqalah (Ba’, Jim, Dal, Tha’, Qaf): Sughra vs Kubra',
              'Qalqalah Sughra (tengah kata: "yakhluq") vs Kubra (waqaf: "ahad").',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Membedakan Makhraj Al-Halq vs Al-Khaisyum',
          exampleText:
            'Lafal "Inna" dibaca berdengung pada rongga hidung (2 harakat) karena terdapat Nun bertasydid, sedangkan huruf Ha kecil pada "Alhamdu" keluar bersih dari tengah tenggorokan.',
          sasApplication:
            'Dengung Nun/Mim bertasydid merupakan tugas makhraj Al-Khaisyum (pangkal hidung), sedangkan huruf Alhamdu memakai Al-Halq.',
        },
        {
          caseTitle: 'Penerapan Qalqalah Kubra Saat Waqaf',
          exampleText:
            'Membaca akhir ayat "Qul huwallahu ahad(u)" dengan berhenti (waqaf) menjadi "ahad" bersukun.',
          sasApplication:
            'Huruf Dal mati karena waqaf di akhir ayat memantul jelas sebagai Qalqalah Kubra.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: 5 Makhraj, Sifat Huruf, & 5 Qalqalah',
      goldenRuleText:
        'Hafal 5 Makhraj:\n1. Al-Jauf (rongga mulut)\n2. Al-Halq (tenggorokan: 6 huruf)\n3. Al-Lisan (lidah: 18 huruf)\n4. Asy-Syafatan (dua bibir: Fa’, Ba’, Mim, Wau)\n5. Al-Khaisyum (hidung: dengung).\nHuruf Qalqalah = Ba’, Jim, Dal, Tha’, Qaf; Sifat Tebal = Isti’la.',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Hukum Ghunnah Musyaddadah, Nun Sukun/Tanwin, & Mim Sukun',
      subtitle: 'Ghunnah Tasydid, Lima Hukum Nun Mati/Tanwin, Pengecualian Izhar Wajib, & Tiga Hukum Mim Mati',
      summary:
        'Penguasaan hukum Ghunnah Musyaddadah, pertemuan Nun Sukun atau Tanwin, serta Mim Sukun dengan huruf hijaiyah berikutnya adalah materi inti tajwid BTQ Kelas 7 untuk membaca Al-Qur’an tanpa salah dengung.',
      numberedPoints: [
        {
          heading: '1. Lima Hukum Nun Sukun / Tanwin (Bertemu Huruf Hijaiyah)',
          detail:
            'Pembagian 5 Hukum Nun Mati/Tanwin:\n1. Izhar Halqi (dibaca jelas tanpa dengung): bertemu 6 huruf tenggorokan (Hamzah, Ha’, ’Ain, Ha kecil, Ghain, Kha’), contoh: "man amana".\n2. Idgham Bighunnah (dimasukkan + dengung 2 harakat): bertemu 4 huruf Yanmu (Ya’, Nun, Mim, Wau) pada 2 kata terpisah, contoh: "min malin".\n3. Idgham Bilaghunnah (dimasukkan tanpa dengung): bertemu 2 huruf (Lam, Ra’), contoh: "mil ladunka".\n4. Iqlab (bunyi Nun berubah menjadi Mim + dengung): bertemu 1 huruf Ba’, contoh: "mim ba’di".\n5. Ikhfa’ Haqiqi (samar berdengung): bertemu 15 huruf sisa (Ta’, Tsa’, Jim, Dal, Dzal, Zai, Sin, Syin, Shad, Dhad, Tha’, Zha’, Fa’, Qaf, Kaf), contoh: "min syarri".',
        },
        {
          heading: '2. Pengecualian Izhar Wajib (Mutlaq) & Ghunnah Musyaddadah',
          detail:
            'Hukum Izhar Wajib (Mutlaq):\n1. Terjadi jika Nun Sukun bertemu huruf Ya’ atau Wau DALAM SATU KATA.\n2. Wajib dibaca jelas TIDAK melebur.\n3. Hanya ada 4 kata dalam Al-Qur’an: Ad-Dunya, Bun-yanun, Qin-wanun, dan Shin-wanun.\n\nHukum Ghunnah Musyaddadah:\n1. Terjadi apabila terdapat huruf Nun bertasydid (نّ) atau Mim bertasydid (مّ).\n2. Cara membaca: wajib ditahan berdengung jelas dari pangkal hidung (Al-Khaisyum) selama 2–3 harakat (contoh: "Inna", "Tsumma", "’Amma").',
        },
        {
          heading: '3. Tiga Hukum Mim Sukun (Mim Mati)',
          detail:
            'Pembagian 3 Hukum Mim Sukun:\n1. Ikhfa’ Syafawi (samar di bibir + dengung 2 harakat): apabila Mim Sukun bertemu Ba’, contoh: "tarmihim bihijaratin".\n2. Idgham Mimi / Mutamatsilain (lebur + dengung 2 harakat): apabila Mim Sukun bertemu Mim berharakat, contoh: "lahum ma yasyau".\n3. Izhar Syafawi (jelas di bibir tanpa dengung): apabila Mim Sukun bertemu 26 huruf selain Ba’ dan Mim, contoh: "lakum dinukum".',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Lengkap Hukum Ghunnah, Nun Sukun/Tanwin, & Mim Sukun (Bab 2)',
          caption: 'Ringkasan tajwid utama Metode At-Tartil SMP Kelas VII Sidoarjo.',
          illustrationType: 'btq',
          headers: ['Hukum Tajwid', 'Pengertian Baku (Metode At-Tartil)', 'Ciri-Ciri Huruf Pertemuan & Dengung', 'Contoh Lafal Ayat & Trik SAS'],
          rows: [
            [
              'Ghunnah Musyaddadah',
              'Pengertian:\nHukum bacaan dengung wajib pada huruf bertasydid tertentu.',
              'Ciri-ciri:\n1. Huruf Nun bertasydid (نّ) atau Mim bertasydid (مّ).\n2. Ditahan berdengung lewat hidung 2–3 ketukan harakat.',
              'Inna, Tsumma, ’Amma yatasa’alun (QS. An-Naba’ / Al-Kautsar).',
            ],
            [
              'Izhar Halqi vs Izhar Wajib',
              'Pengertian:\nIzhar = bacaan jelas tanpa dengung maupun lebur.',
              'Perbedaan:\n1. Izhar Halqi: bertemu 6 huruf tenggorokan.\n2. Izhar Wajib: Nun bertemu Ya/Wau DALAM 1 KATA.',
              '1. Halqi: Man amana, ’Alimun hakim\n2. Wajib (4 kata): Ad-Dunya, Bun-yanun, Qin-wanun, Shin-wanun',
            ],
            [
              'Idgham Bighunnah vs Bilaghunnah',
              'Pengertian:\nMeleburkan Nun mati/tanwin ke huruf sesudahnya.',
              'Perbedaan:\n1. Bighunnah: 4 huruf Yanmu (Ya, Nun, Mim, Wau) + dengung 2 harakat.\n2. Bilaghunnah: 2 huruf (Lam, Ra’) + tanpa dengung.',
              '1. Bighunnah: Man yaqulu, Min malin\n2. Bilaghunnah: Mil ladunka, Ghafurur rahim',
            ],
            [
              'Iqlab & Ikhfa’ Haqiqi',
              'Pengertian:\nIqlab = ganti bunyi jadi Mim; Ikhfa = baca samar berdengung.',
              'Perbedaan:\n1. Iqlab: bertemu 1 huruf Ba’.\n2. Ikhfa’: bertemu 15 huruf sisa selain huruf izhar, idgham, dan ba’.',
              '1. Iqlab: Mim ba’di, Sami’um bashir\n2. Ikhfa’: Min syarri, Kuntum',
            ],
            [
              'Tiga Hukum Mim Sukun',
              'Pengertian:\nHukum bacaan apabila Mim sukun bertemu huruf hijaiyah.',
              'Pembagian 3 Hukum:\n1. Ikhfa’ Syafawi (ketemu Ba’): samar + dengung\n2. Idgham Mimi (ketemu Mim): lebur + dengung\n3. Izhar Syafawi (26 huruf lain): jelas tanpa dengung',
              'Tarmihim bihijarah (Ikhfa), Lahum ma (Idgham), Lakum dinukum (Izhar).',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Identifikasi Hukum Iqlab & Ghunnah dalam Ayat Pendek',
          exampleText:
            'Pada QS. Al-Kautsar terdapat lafal "Inna a’thaina" dan pada QS. Al-Bayyinah terdapat bacaan "mim ba’di ma ja’athumul bayyinah".',
          sasApplication:
            'Nun bertasydid pada "Inna" dibaca dengung 2–3 harakat (Ghunnah Musyaddadah); Nun Sukun bertemu Ba’ pada "mim ba’di" berubah menjadi suara Mim berdengung (Iqlab).',
        },
        {
          caseTitle: 'Perbedaan Idgham Bighunnah vs Izhar Wajib',
          exampleText:
            'Pada kata "Ad-Dunya", Nun sukun bertemu Ya’ masih berada di dalam satu kata tunggal.',
          sasApplication:
            'Karena satu kata, tidak boleh dibaca melebur "Ad-Duyya", melainkan wajib jelas "Ad-Dunya" (Izhar Wajib).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Ghunnah, 5 Nun Mati, & 3 Mim Mati',
      goldenRuleText:
        'Hafal Runtut:\n1. Ghunnah = Nun/Mim tasydid (dengung 2–3 harakat).\n2. Nun Mati: 6 Halq (Izhar), Yanmu (Bighunnah, kecuali 1 kata Ad-Dunya), Lam/Ra’ (Bilaghunnah), Ba’ (Iqlab), 15 Sisa (Ikhfa’).\n3. Mim Mati: Ba’ = Ikhfa’ Syafawi, Mim = Idgham Mimi, Lainnya = Izhar Syafawi.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Hukum Mad, Tanda Waqaf Al-Qur’an, & Kaidah Huruf Sambung',
      subtitle: 'Mad Thabi’i, Wajib, Jaiz, Aridh, Iwadh, Badal, Enam Tanda Waqaf, serta Huruf Sambung Kanan-Kiri vs Tolak Kiri',
      summary:
        'Materi BTQ Kelas VII mengajarkan ketepatan durasi harakat mad, adab berhenti pada enam tanda waqaf Al-Qur’an, serta pemisahan kelompok huruf yang bisa disambung ke kiri dengan enam huruf yang hanya menyambung dari kanan.',
      numberedPoints: [
        {
          heading: '1. Mad Thabi’i, Wajib Muttashil, Jaiz Munfashil, Aridh, Iwadh, & Badal',
          detail:
            'Pembagian Hukum Mad:\n1. Mad Thabi’i (Asli): fathah+Alif, kasrah+Ya’ sukun, dhammah+Wau sukun (panjang 2 harakat, contoh: qala, qila, yaqulu).\n2. Mad Wajib Muttashil: Mad Thabi’i bertemu Hamzah DALAM SATU KATA (panjang 4–5 harakat, contoh: ja’a, as-sama’u).\n3. Mad Jaiz Munfashil: Mad Thabi’i bertemu Hamzah DI KATA BERBEDA (panjang 2, 4, atau 5 harakat, contoh: inna a’thaina).\n4. Mad Aridh Lissukun: Mad Thabi’i sebelum huruf akhir yang diwaqafkan (panjang 2, 4, atau 6 harakat, contoh: Al-’Alamiin).\n5. Mad Iwadh: berhenti (waqaf) pada huruf berharakat tanwin fathah (-an) selain Ta’ Marbuthah; tanwin diganti bacaan panjang 2 harakat (contoh: ’aliiman → ’aliimaa).\n6. Mad Badal: dua huruf hamzah bertemu lalu hamzah kedua diganti huruf mad, panjang 2 harakat (contoh: aamana, uutu, iimaanan).',
        },
        {
          heading: '2. Enam Tanda Waqaf Utama dalam Al-Qur’an',
          detail:
            'Kaidah Berhenti (Waqaf) & Lanjut (Washal):\n1. Waqaf Lazim (م): WAJIB berhenti sempurna agar arti ayat tidak rusak.\n2. Waqaf Mamnu’ / Laa Washal (لا): DILARANG berhenti di tengah bacaan; wajib disambung.\n3. Waqaf Jaiz (ج): BOLEH berhenti atau boleh terus (sama kuat).\n4. Waqaf Al-Waqfu Aula (قلى): DIUTAMAKAN berhenti, meski boleh terus.\n5. Waqaf Al-Washlu Aula (صلى): DIUTAMAKAN terus/lanjut, meski boleh berhenti.\n6. Waqaf Mu’anaqah (∴ ... ∴): terdapat sepasang titik tiga; WAJIB berhenti di salah satu tanda saja (tidak boleh berhenti di keduanya).',
        },
        {
          heading: '3. Kaidah Menulis Arab: Huruf Sambung Kanan-Kiri vs 6 Huruf Tolak Kiri',
          detail:
            'Aturan Khat / Imla’:\n1. Penulisan aksara Arab dimulai dari KANAN ke KIRI.\n2. Sebanyak 22 huruf hijaiyah bisa menyambung ke kanan maupun ke kiri (berubah bentuk awal, tengah, akhir).\n3. Terdapat 6 HURUF KHUSUS TOLAK KIRI (hanya bisa disambung dari kanan, TIDAK BISA menyambung ke kiri): Alif (ا), Dal (د), Dzal (ذ), Ra’ (ر), Zai (ز), dan Wau (و) ditambah Ta’ Marbuthah (ة) di akhir kata.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Hukum Mad, 6 Tanda Waqaf, & Kaidah Huruf Sambung (Bab 3)',
          caption: 'Panduan bacaan panjang, tanda berhenti Al-Qur’an, dan penulisan sambung metode At-Tartil Sidoarjo.',
          illustrationType: 'btq',
          headers: ['Hukum Mad / Waqaf / Khat', 'Pengertian Baku (Metode At-Tartil)', 'Ciri-Ciri Syarat & Panjang Harakat', 'Contoh Lafal / Kata & Trik SAS'],
          rows: [
            [
              'Mad Thabi’i, Iwadh, & Badal',
              'Pengertian:\nTiga mad dasar berdurasi tepat 2 harakat (1 alif).',
              'Syarat Masing-Masing:\n1. Thabi’i: fathah+alif, kasrah+ya, dhammah+wau\n2. Iwadh: waqaf pada tanwin fathah (-an)\n3. Badal: hamzah berharakat dipanjangkan 2 harakat',
              '1. Thabi’i: Qo-la, Qi-la\n2. Iwadh: ’Aliimaa (waqaf)\n3. Badal: Aamana, Iimaanan',
            ],
            [
              'Wajib Muttashil, Jaiz, & Aridh',
              'Pengertian:\nMad cabang akibat pertemuan hamzah atau waqaf di akhir ayat.',
              'Perbedaan Panjang:\n1. Wajib (1 kata + hamzah): 4–5 harakat\n2. Jaiz (beda kata + hamzah): 2, 4, atau 5 harakat\n3. Aridh (waqaf akhir): 2, 4, atau 6 harakat',
              '1. Wajib: Ja’a, As-Sama’u\n2. Jaiz: Inna a’thaina\n3. Aridh: Al-’Alamiin, Ar-Rahiim',
            ],
            [
              '6 Tanda Waqaf Al-Qur’an',
              'Pengertian:\nRambu berhenti atau melanjutkan napas saat membaca ayat suci.',
              'Arti Tanda:\n1. م = Wajib berhenti\n2. لا = Dilarang berhenti\n3. ج = Boleh berhenti/lanjut\n4. قلى = Utama berhenti | صلى = Utama lanjut\n5. ∴...∴ = Berhenti di satu titik saja',
              'Waqaf Mim (م) wajib putus suara; tanda Mu’anaqah (∴...∴) hanya pilih satu.',
            ],
            [
              '6 Huruf Tolak Kiri (Khat)',
              'Pengertian:\nEnam huruf hijaiyah yang TIDAK DAPAT MENYAMBUNG ke huruf kirinya.',
              'Ciri-ciri:\n1. Hanya menerima sambung dari sebelah kanan.\n2. Huruf di sebelah kirinya wajib ditulis terpisah.',
              'Alif (ا), Dal (د), Dzal (ذ), Ra (ر), Zai (ز), Wau (و) + Ta Marbuthah.',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Mengurai Huruf Sambung Kata "Rasulun" & Waqaf Mu’anaqah',
          exampleText:
            'Kata "Rasulun" terdiri dari huruf Ra’ + Sin + Wau + Lam. Sementara pada awal QS. Al-Baqarah ayat 2 terdapat tanda titik tiga sepasang (∴ laa raiba ∴ fiihi ∴).',
          sasApplication:
            'Ra’ dan Wau menolak sambung kiri sehingga huruf setelahnya terpisah; pada Waqaf Mu’anaqah pembaca wajib berhenti pada salah satu titik tiga saja.',
        },
        {
          caseTitle: 'Membedakan Mad Aridh Lissukun dengan Mad Iwadh',
          exampleText:
            'Pada akhir ayat pertama: "Al-’Alamiin" vs waqaf pada akhir ayat QS. Al-’Adiyat: "...dhabhaa(n)" dibaca "dhabhaa".',
          sasApplication:
            'Waqaf setelah ya’ sukun pada "Al-’Alamiin" adalah Mad Aridh Lissukun (2/4/6 harakat), sedangkan waqaf mengganti tanwin fathah menjadi alif panjang pada "dhabhaa" adalah Mad Iwadh (2 harakat).',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Klasifikasi Mad, 6 Waqaf, & 6 Huruf Putus Kiri',
      goldenRuleText:
        'Hafal Runtut:\n1. 6 Huruf Tolak Kiri: Alif, Dal, Dzal, Ra’, Zai, Wau.\n2. Mad 2 harakat: Thabi’i, Iwadh (tanwin fathah waqaf), Badal.\n3. Mad Cabang: Wajib (1 kata = 4–5), Jaiz (beda kata = 2/4/5), Aridh (waqaf akhir = 2/4/6).\n4. Waqaf: م (wajib), لا (dilarang), ج (boleh), قلى (utama berhenti), صلى (utama lanjut), ∴...∴ (pilih satu).',
    },
  ],
  questions: [
    {
      id: 'btq-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Makharijul Huruf',
      prompt:
        'Perintah membaca Al-Qur’an secara tartil yang menjadi landasan pembelajaran metode At-Tartil di sekolah-sekolah Sidoarjo berarti membaca Al-Qur’an dengan ....',
      options: [
        'perlahan, fasih, dan tepat sesuai kaidah tajwidnya',
        'suara paling cepat agar segera khatam dalam satu jam',
        'lagu bebas tanpa memperhatikan panjang pendek harakat',
        'suara lirih di dalam hati tanpa menggerakkan bibir',
      ],
      correctIndex: 0,
      explanation:
        'Tartil menurut ulama dan QS. Al-Muzzammil ayat 4 berarti membaca dengan tenang, jelas setiap makhraj hurufnya, serta tepat hukum tajwid dan waqafnya.',
    },
    {
      id: 'btq-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Makharijul Huruf',
      prompt:
        'Dalam pembagian lima makharijul huruf utama, tempat keluarnya enam huruf tenggorokan yaitu Hamzah, Ha’, ’Ain, Ha kecil, Ghain, dan Kha’ disebut ....',
      options: [
        'Al-Lisan (lidah)',
        'Al-Halq (tenggorokan)',
        'Al-Jauf (rongga mulut)',
        'Asy-Syafatan (dua bibir)',
      ],
      correctIndex: 1,
      explanation:
        'Al-Halq artinya tenggorokan, yang menjadi makhraj bagi enam huruf izhar halqi: Hamzah, Ha’, ’Ain, Ha kecil, Ghain, dan Kha’.',
    },
    {
      id: 'btq-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Makharijul Huruf',
      prompt:
        'Perhatikan tabel pemetaan lima makharijul huruf hijaiyah berikut! Pasangan makhraj dan huruf yang tepat untuk mengisi nomor (X) adalah ....',
      questionTable: {
        title: 'Tabel Pemetaan Lima Makharijul Huruf At-Tartil',
        subtitle: 'Klasifikasi letak anatomi keluarnya bunyi huruf Al-Qur’an',
        illustrationVariant: 'lapis',
        headers: ['Makhraj', 'Bagian Alat Ucap', 'Contoh Huruf'],
        rows: [
          ['Al-Jauf', 'Rongga mulut & tenggorokan', 'Alif, Wau sukun, Ya’ sukun (mad)'],
          ['Asy-Syafatan', 'Bibir atas dan bibir bawah', 'Ba’, Mim, Wau, Fa’'],
          ['( X )', 'Pangkal rongga hidung', 'Bunyi dengung (ghunnah) Nun/Mim tasydid'],
        ],
      },
      options: [
        'makhraj Al-Halq',
        'makhraj Al-Lisan',
        'makhraj Al-Khaisyum',
        'makhraj Asy-Syafatan',
      ],
      correctIndex: 2,
      explanation:
        'Pangkal rongga hidung tempat keluarnya suara dengung (ghunnah) pada bacaan bertasydid, idgham bighunnah, iqlab, dan ikhfa’ adalah Al-Khaisyum.',
    },
    {
      id: 'btq-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Makharijul Huruf',
      prompt:
        'Kelompok empat huruf hijaiyah berikut ini yang seluruhnya keluar melalui organ dua bibir (Asy-Syafatan) saat dilafalkan adalah ....',
      options: [
        'Qaf, Kaf, Jim, Syin',
        'Hamzah, ’Ain, Ghain, Kha’',
        'Lam, Ra’, Dal, Ta’',
        'Ba’, Mim, Wau, Fa’',
      ],
      correctIndex: 3,
      explanation:
        'Empat huruf yang makhrajnya di bibir (Asy-Syafatan) ialah Ba’, Mim, Wau (dua bibir) serta Fa’ (bibir bawah bagian dalam menempel ujung gigi seri atas).',
    },
    {
      id: 'btq-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Makharijul Huruf',
      prompt:
        'Saat membaca kata "Alhamdulillahi", siswa harus membedakan huruf Ha kecil pada "Alhamdu" dengan huruf Ha’ besar pada "llahi". Perbedaan makhraj kedua huruf tersebut adalah ....',
      options: [
        'Ha kecil keluar di tengah tenggorokan; Ha’ besar di pangkal tenggorokan',
        'Ha kecil keluar di ujung dua bibir; Ha’ besar di ujung rongga hidung',
        'Ha kecil keluar di pangkal lidah dalam; Ha’ besar di tengah rongga mulut',
        'Ha kecil keluar di tepi gigi seri atas; Ha’ besar di ujung lidah depan',
      ],
      correctIndex: 0,
      explanation:
        'Huruf Ha kecil (seperti pada Alhamdu) keluar bersih dari tengah tenggorokan (Wasthul Halqi), sedangkan Ha’ besar (seperti pada Allahi) keluar dari pangkal tenggorokan (Aqshal Halqi).',
    },
    {
      id: 'btq-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Makharijul Huruf',
      prompt:
        'Apabila dalam satu ayat Al-Qur’an terdapat huruf Ba’, Jim, Dal, Tha’, atau Qaf berharakat sukun asli di tengah-tengah bacaan tanpa berhenti, cara membacanya harus memantul ringan. Hukum bacaan tersebut dinamakan ....',
      options: [
        'Hukum Qalqalah Sughra (pantulan ringan)',
        'Hukum Qalqalah Kubra (pantulan besar)',
        'Hukum Ghunnah Musyaddadah (dengung)',
        'Hukum Mad Thabi’i (panjang dua ketuk)',
      ],
      correctIndex: 0,
      explanation:
        'Lima huruf Qalqalah (Ba’, Jim, Dal, Tha’, Qaf) yang bersukun asli di tengah kalimat dibaca memantul ringan disebut Qalqalah Sughra.',
    },
    {
      id: 'btq-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Makharijul Huruf',
      prompt:
        'Ketika mewaqafkan (menghentikan) bacaan pada akhir surat Al-Ikhlas ayat 1 "Qul huwallahu ahad", huruf Dal terakhir disukunkan sehingga pantulannya terdengar kuat jelas. Bacaan tersebut merupakan contoh ....',
      options: [
        'hukum bacaan Izhar Halqi',
        'hukum bacaan Idgham Mimi',
        'hukum bacaan Mad Wajib',
        'hukum bacaan Qalqalah Kubra',
      ],
      correctIndex: 3,
      explanation:
        'Huruf Qalqalah yang dimatikan karena berhenti (waqaf) di akhir kalimat dibaca memantul lebih kuat dan disebut Qalqalah Kubra.',
    },
    {
      id: 'btq-8',
      number: 8,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Makharijul Huruf',
      prompt:
        'Dalam lafal "Inna a’thainakal kautsar", huruf Nun berharakat tasydid (sabdu) wajib ditahan dengan dengung yang mengalir masuk ke rongga hidung sekitar dua harakat. Istilah tajwid untuk bacaan dengung ini adalah ....',
      options: [
        'Qalqalah',
        'Ghunnah',
        'Tarqiq',
        'Tafkhim',
      ],
      correctIndex: 1,
      explanation:
        'Nun bertasydid dan Mim bertasydid wajib dibaca dengung (ghunnah) melalui pangkal hidung (Al-Khaisyum) sepanjang dua harakat.',
    },
    {
      id: 'btq-9',
      number: 9,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Makharijul Huruf',
      prompt:
        'Bacalah cerita singkat berikut! Pada jam pelajaran BTQ di SMP Sidoarjo, Farhan membaca kalimat "Al-Kautsar" dengan melafalkan huruf Tsa’ sama persis seperti huruf Sin tipis sehingga terdengar "Al-Kausar". Kesalahan makhraj apakah yang perlu dibenarkan oleh guru BTQ?',
      options: [
        'Ujung lidah kurang menempel pada ujung gigi seri atas saat ucap Tsa’',
        'Kedua bibir kurang dirapatkan kuat ketika melafalkan huruf Sin',
        'Suara dengung dari pangkal hidung dipanjangkan hingga empat ketukan',
        'Tenggorokan bagian bawah ditekan terlalu keras saat memulai hamzah',
      ],
      correctIndex: 0,
      explanation:
        'Huruf Tsa’, Dzal, dan Zha’ keluar dari ujung lidah yang menempel lembut pada ujung gigi seri atas, berbeda dengan Sin yang berdesis di belakang gigi seri bawah.',
    },
    {
      id: 'btq-10',
      number: 10,
      chapterId: 'bab-1',
      chapterTitle: 'Bab 1: Makharijul Huruf',
      prompt:
        'Makhraj huruf yang memiliki cakupan paling luas hingga menghasilkan 18 huruf hijaiyah (seperti Qaf, Kaf, Jim, Syin, Lam, Nun, Ra’, Dal, Ta’) terletak pada organ ....',
      options: [
        'pangkal hidung (Al-Khaisyum)',
        'rongga mulut (Al-Jauf)',
        'dua bibir (Asy-Syafatan)',
        'organ lidah (Al-Lisan)',
      ],
      correctIndex: 3,
      explanation:
        'Al-Lisan (lidah: pangkal, tengah, tepi, dan ujung lidah) merupakan makhraj dengan jumlah huruf terbanyak yaitu 18 huruf hijaiyah.',
    },
    {
      id: 'btq-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Hukum Nun Sukun & Mim Sukun',
      prompt:
        'Ketika Nun Sukun atau Tanwin bertemu salah satu huruf tenggorokan seperti ’Ain, Hamzah, atau Ha kecil (contoh: "Man amana"), hukum bacaan yang berlaku agar dilafalkan jelas tanpa dengung adalah ....',
      options: [
        'hukum bacaan Izhar Halqi',
        'hukum bacaan Iqlab mim',
        'hukum bacaan Ikhfa’ Haqiqi',
        'hukum bacaan Idgham Bighunnah',
      ],
      correctIndex: 0,
      explanation:
        'Izhar Halqi terjadi bila Nun Sukun atau Tanwin bertemu 6 huruf tenggorokan (Hamzah, Ha’, ’Ain, Ha kecil, Ghain, Kha’), dibaca jelas tanpa dengung.',
    },
    {
      id: 'btq-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Hukum Nun Sukun & Mim Sukun',
      prompt:
        'Perhatikan lafal bacaan "Mim ba’di" atau "Sami’um bashir"! Bunyi huruf Nun Sukun atau Tanwin di dalamnya berubah lebur menjadi suara Mim sambil berdengung karena bertemu huruf Ba’. Hukum tajwid ini dinamakan ....',
      options: [
        'hukum Idgham Bilaghunnah',
        'hukum bacaan Iqlab',
        'hukum Izhar Syafawi',
        'hukum Ikhfa’ Syafawi',
      ],
      correctIndex: 1,
      explanation:
        'Iqlab adalah hukum Nun Sukun atau Tanwin bertemu huruf Ba’, cara membacanya menukar bunyi Nun/Tanwin menjadi Mim kecil disertai dengung.',
    },
    {
      id: 'btq-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Hukum Nun Sukun & Mim Sukun',
      prompt:
        'Perhatikan tabel empat contoh ayat hukum Nun Sukun/Tanwin berikut! Manakah contoh bacaan yang hukumnya IDGHAM BILAGHUNNAH (dimasukkan tanpa berdengung)?',
      questionTable: {
        title: 'Tabel Identifikasi Contoh Hukum Nun Sukun & Tanwin',
        subtitle: 'Latihan analisis tajwid Metode At-Tartil Kelas VII',
        illustrationVariant: 'emerald',
        headers: ['No.', 'Potongan Bacaan', 'Pertemuan Huruf'],
        rows: [
          ['Contoh 1', 'Min khaufin', 'Nun sukun bertemu huruf Kha’'],
          ['Contoh 2', 'Faman ya’mal', 'Nun sukun bertemu huruf Ya’'],
          ['Contoh 3', 'Mil ladunka / Min rabbihim', 'Nun sukun bertemu huruf Lam / Ra’'],
          ['Contoh 4', 'Min syarril waswas', 'Nun sukun bertemu huruf Syin'],
        ],
      },
      options: [
        'Contoh 1 karena bertemu huruf tenggorokan Kha’',
        'Contoh 2 karena bertemu huruf Ya’ berdengung',
        'Contoh 4 karena bertemu huruf Syin yang samar',
        'Contoh 3 karena bertemu huruf Lam dan Ra’',
      ],
      correctIndex: 3,
      explanation:
        'Idgham Bilaghunnah (melebur tanpa dengung) terjadi khusus ketika Nun Sukun atau Tanwin bertemu huruf Lam atau Ra’ (Contoh 1=Izhar Halqi, Contoh 2=Idgham Bighunnah, Contoh 4=Ikhfa’).',
    },
    {
      id: 'btq-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Hukum Nun Sukun & Mim Sukun',
      prompt:
        'Empat huruf yang termasuk kelompok huruf IDGHAM BIGHUNNAH (dimasukkan sambil berdengung dua harakat jika Nun Sukun/Tanwin bertemu dengannya di dua kata terpisah) dirangkum dalam singkatan ....',
      options: [
        'Huruf Halqi (Lam, Ra’, Ain, Ghain)',
        'Huruf Yanmu (Ya’, Nun, Mim, Wau)',
        'Huruf Qutbu (Qaf, Tha’, Ba’, Jim)',
        'Huruf Syafawi (Ba’, Mim, Fa’, Nun)',
      ],
      correctIndex: 1,
      explanation:
        'Huruf Idgham Bighunnah ada empat yang disingkat "Yanmu": Ya’, Nun, Mim, dan Wau.',
    },
    {
      id: 'btq-15',
      number: 15,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Hukum Nun Sukun & Mim Sukun',
      prompt:
        'Mengapa kata "Ad-Dunya" dan "Bun-yanun" di dalam Al-Qur’an tetap dibaca jelas (Izhar Wajib/Mutlaq) meskipun huruf Nun Sukun bertemu dengan huruf Ya’ secara langsung?',
      options: [
        'Karena huruf Ya’ merupakan huruf tenggorokan yang wajib dibaca jelas',
        'Karena bacaan tersebut selalu berada tepat di akhir surat Al-Qur’an',
        'Karena pertemuan Nun sukun dan Ya’ terjadi di dalam satu kata tunggal',
        'Karena huruf Nun sukun pada kata tersebut berharakat tasydid ganda',
      ],
      correctIndex: 2,
      explanation:
        'Syarat Idgham Bighunnah harus berada pada dua kata terpisah; jika bertemu dalam satu kata (Ad-Dunya, Bun-yanun, Qin-wanun, Shin-wanun) wajib dibaca jelas (Izhar Wajib).',
    },
    {
      id: 'btq-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Hukum Nun Sukun & Mim Sukun',
      prompt:
        'Pada potongan ayat QS. Al-Fil "Tarmihim bihijaratin", huruf Mim Sukun (m mati) bertemu dengan huruf Ba’. Hukum tajwid Mim Sukun yang berlaku pada bacaan tersebut adalah ....',
      options: [
        'hukum bacaan Izhar Halqi',
        'hukum bacaan Ikhfa’ Haqiqi',
        'hukum bacaan Ikhfa’ Syafawi',
        'hukum Idgham Bilaghunnah',
      ],
      correctIndex: 2,
      explanation:
        'Mim Sukun bertemu huruf Ba’ menghasilkan bacaan samar di bibir disertai dengung dua harakat yang disebut Ikhfa’ Syafawi.',
    },
    {
      id: 'btq-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Hukum Nun Sukun & Mim Sukun',
      prompt:
        'Apabila huruf Mim Sukun (m mati) bertemu secara langsung dengan huruf Mim berharakat (seperti pada lafal "Lahum ma yasyau"), hukum tajwidnya disebut ....',
      options: [
        'Izhar Syafawi tanpa dengung',
        'Ikhfa’ Syafawi samar di bibir',
        'Iqlab karena berganti bunyi',
        'Idgham Mimi (Mutamatsilain)',
      ],
      correctIndex: 3,
      explanation:
        'Mim Sukun bertemu dengan huruf sejenisnya yaitu Mim berharakat disebut Idgham Mimi atau Idgham Mutamatsilain, dibaca melebur berdengung 2 harakat.',
    },
    {
      id: 'btq-18',
      number: 18,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Hukum Nun Sukun & Mim Sukun',
      prompt:
        'Pada ayat QS. Al-Kafirun "Lakum dinukum waliya din", huruf Mim Sukun pada kata "Lakum" bertemu huruf Dal. Hukum bacaannya ialah Izhar Syafawi, yang berarti ....',
      options: [
        'dibaca melebur ke huruf Dal sambil mendengung dua harakat',
        'dibaca jelas merapatkan bibir tanpa memanjangkan dengung',
        'dibaca samar di antara suara Mim dan suara Nun hidung',
        'dibaca memantul keras seperti huruf Qalqalah di akhir ayat',
      ],
      correctIndex: 1,
      explanation:
        'Mim Sukun bertemu salah satu dari 26 huruf selain Mim dan Ba’ dihukumi Izhar Syafawi: dibaca jelas dengan bibir tertutup rapat tanpa dengung panjang.',
    },
    {
      id: 'btq-19',
      number: 19,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Hukum Nun Sukun & Mim Sukun',
      prompt:
        'Di antara lima hukum Nun Sukun atau Tanwin, hukum bacaan manakah yang memiliki jumlah huruf paling banyak yaitu 15 huruf hijaiyah (seperti Ta’, Jim, Dal, Sin, Syin, Shad, Fa’, Qaf, Kaf)?',
      options: [
        'hukum Izhar Halqi',
        'hukum bacaan Iqlab',
        'hukum Idgham Bilaghunnah',
        'hukum Ikhfa’ Haqiqi',
      ],
      correctIndex: 3,
      explanation:
        'Ikhfa’ Haqiqi menaungi 15 huruf hijaiyah selain huruf Izhar (6), Idgham (6), dan Iqlab (1).',
    },
    {
      id: 'btq-20',
      number: 20,
      chapterId: 'bab-2',
      chapterTitle: 'Bab 2: Hukum Nun Sukun & Mim Sukun',
      prompt:
        'Bacalah cerita singkat berikut! Saat tes mengaji At-Tartil di kelas VII-A, Aisyah membaca QS. Al-Falaq ayat 2 "Min syarri ma khalaq". Ia meleburkan Nun sukun ke huruf Syin dengan samar berdengung 2 harakat. Mengapa bacaan Aisyah sudah dinilai benar?',
      options: [
        'Karena Nun sukun bertemu Syin termasuk hukum Izhar Halqi',
        'Karena Nun sukun bertemu Syin termasuk hukum Iqlab',
        'Karena Nun sukun bertemu Syin termasuk hukum Ikhfa’ Haqiqi',
        'Karena Nun sukun bertemu Syin termasuk hukum Idgham Mimi',
      ],
      correctIndex: 2,
      explanation:
        'Huruf Syin merupakan salah satu dari 15 huruf Ikhfa’ Haqiqi, sehingga Nun sukun di depannya wajib dibaca samar berdengung sekitar dua harakat.',
    },
    {
      id: 'btq-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hukum Mad & Menulis Sambung',
      prompt:
        'Hukum bacaan panjang Mad Thabi’i (Mad Asli) yang dibaca tepat dua harakat (satu alif) terjadi apabila huruf berharakat Dhammah diikuti langsung oleh huruf ....',
      options: [
        'Alif mati tanpa harakat',
        'Ya’ sukun di tengah kata',
        'Wau sukun setelah dhammah',
        'Hamzah berharakat fathah',
      ],
      correctIndex: 2,
      explanation:
        'Tiga pasangan syarat Mad Thabi’i adalah Fathah + Alif, Kasrah + Ya’ sukun, dan Dhammah + Wau sukun.',
    },
    {
      id: 'btq-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hukum Mad & Menulis Sambung',
      prompt:
        'Dalam QS. An-Nasr terdapat kata "Idza ja’a" (huruf Mad Thabi’i bertemu huruf Hamzah masih dalam satu kata yang sama). Hukum bacaan panjang pada kata "ja’a" adalah ....',
      options: [
        'Mad Thabi’i biasa sepanjang 2 harakat',
        'Mad Wajib Muttashil sepanjang 4–5 harakat',
        'Mad Jaiz Munfashil karena di dua kata beda',
        'Mad Aridh Lissukun karena berhenti di ujung',
      ],
      correctIndex: 1,
      explanation:
        'Mad Thabi’i bertemu Hamzah di dalam satu kata yang sama (Muttashil = bersambung) dihukumi Mad Wajib Muttashil dengan panjang 4 hingga 5 harakat.',
    },
    {
      id: 'btq-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hukum Mad & Menulis Sambung',
      prompt:
        'Perhatikan tabel contoh hukum Mad dalam Al-Qur’an berikut ini! Manakah pasangan yang menunjukkan bacaan MAD JAIZ MUNFASHIL dengan benar?',
      questionTable: {
        title: 'Tabel Identifikasi Ragam Hukum Mad Dasar',
        subtitle: 'Membedakan posisi Hamzah dan tanda Waqaf pada akhir kata',
        illustrationVariant: 'copper',
        headers: ['Kode Bacaan', 'Potongan Lafal', 'Ciri Pertemuan Huruf'],
        rows: [
          ['Mad A', 'Qala — Yaqulu — Qila', 'Mad asli tanpa diikuti Hamzah/sukun'],
          ['Mad B', 'As-Sama’u — Ja’a', 'Mad bertemu Hamzah masih dalam satu kata'],
          ['Mad C', 'Inna a’thaina — Bima unzila', 'Mad bertemu Hamzah di awal kata terpisah'],
          ['Mad D', 'Al-’Alamiin (waqaf)', 'Mad asli sebelum huruf akhir yang dimatikan'],
        ],
      },
      options: [
        'Mad A karena panjangnya tepat dua ketuk',
        'Mad B karena berada di dalam satu kata',
        'Mad C karena bertemu Hamzah di kata baru',
        'Mad D karena berhenti pada akhir ayat',
      ],
      correctIndex: 2,
      explanation:
        'Mad Jaiz Munfashil terjadi saat Mad Thabi’i di akhir kata bertemu huruf Hamzah pada awal kata berikutnya yang terpisah (Munfashil = terpisah).',
    },
    {
      id: 'btq-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hukum Mad & Menulis Sambung',
      prompt:
        'Pada saat berhenti (waqaf) di ujung setiap ayat surat Al-Fatihah seperti "Ar-Rahiim" dan "Nasta’iin", hukum bacaan panjang sebelum huruf terakhir yang disukunkan tersebut adalah ....',
      options: [
        'Mad Wajib Muttashil',
        'Mad Aridh Lissukun',
        'Mad Jaiz Munfashil',
        'Idgham Bilaghunnah',
      ],
      correctIndex: 1,
      explanation:
        'Mad Thabi’i yang diikuti satu huruf hidup lalu dimatikan karena waqaf disebut Mad Aridh Lissukun (boleh dibaca 2, 4, atau 6 harakat).',
    },
    {
      id: 'btq-25',
      number: 25,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hukum Mad & Menulis Sambung',
      prompt:
        'Arah penulisan huruf sambung aksara Arab dalam pelajaran menulis BTQ yang benar adalah ....',
      options: [
        'dari sisi kanan menuju ke sisi kiri',
        'dari sisi kiri menuju ke sisi kanan',
        'dari bagian tengah ke arah dua tepi',
        'dari baris bawah naik ke baris atas',
      ],
      correctIndex: 0,
      explanation:
        'Seluruh penulisan kalimat dan huruf hijaiyah dalam bahasa Arab bergerak dari kanan ke kiri.',
    },
    {
      id: 'btq-26',
      number: 26,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hukum Mad & Menulis Sambung',
      prompt:
        'Kelompok enam huruf hijaiyah khusus yang HANYA dapat disambung dari sebelah kanan tetapi TIDAK BISA menyambung ke huruf sebelah kirinya terdiri atas ....',
      options: [
        'Ba’, Ta’, Tsa’, Jim, Ha, Kha’',
        'Alif, Dal, Dzal, Ra’, Zai, Wau',
        'Sin, Syin, Shad, Dhad, Tha’, Zha’',
        'Kaf, Lam, Mim, Nun, Ha’, Ya’',
      ],
      correctIndex: 1,
      explanation:
        'Keenam huruf yang menolak disambung ke kiri adalah Alif, Dal, Dzal, Ra’, Zai, dan Wau (ditambah Ta’ Marbuthah di ujung kata).',
    },
    {
      id: 'btq-27',
      number: 27,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hukum Mad & Menulis Sambung',
      prompt:
        'Jika huruf Kaf, Ta’, Alif, dan Ba’ dirangkai secara sambung menjadi kata "Kitabun" (Kaf + Ta’ + Alif + Ba’), bagian manakah yang tetap harus TERPUTUS sambungannya?',
      options: [
        'Antara Kaf dan Ta’ karena huruf depan tidak bisa sambung',
        'Antara Ta’ dan Alif karena Ta’ menolak huruf di sebelah kiri',
        'Antara Alif dan Ba’ karena Alif tidak bisa sambung ke kiri',
        'Semua huruf wajib terpisah sendiri-sendiri tanpa garis sambung',
      ],
      correctIndex: 2,
      explanation:
        'Kaf-Ta’-Alif dapat bersambung berurutan, namun setelah huruf Alif tidak boleh disambungkan ke huruf Ba’ di sebelah kirinya karena Alif termasuk 6 huruf putus kiri.',
    },
    {
      id: 'btq-28',
      number: 28,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hukum Mad & Menulis Sambung',
      prompt:
        'Manakah di antara rangkaian huruf hijaiyah empat huruf berikut yang dapat ditulis BERSAMBUNG SEMUA dari kanan sampai ke kiri tanpa terputus di tengah?',
      options: [
        'Kaf + Ta’ + Mim + Nun',
        'Dal + Ra’ + Sin + Mim',
        'Wau + Lam + Dal + Nun',
        'Zai + Ra’ + Alif + Kaf',
      ],
      correctIndex: 0,
      explanation:
        'Huruf Kaf, Ta’, Mim, dan Nun semuanya termasuk 22 huruf yang bisa disambung baik dari sisi kanan maupun sisi kirinya.',
    },
    {
      id: 'btq-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hukum Mad & Menulis Sambung',
      prompt:
        'Mengapa panjang bacaan Mad Thabi’i dalam Al-Qur’an harus dijaga konsisten 2 harakat (tidak dikurangi menjadi 1 harakat atau dilebihkan sembarangan)?',
      options: [
        'Karena panjang 2 harakat hanya berlaku bagi siswa kelas tinggi saja',
        'Karena membaca cepat 1 harakat membuat suara terdengar lebih merdu',
        'Karena tanda mad hanya hiasan tulisan tanpa fungsi bunyi apa pun',
        'Karena mengubah panjang pendek huruf dapat merusak arti kata Arab',
      ],
      correctIndex: 3,
      explanation:
        'Dalam bahasa Arab dan Al-Qur’an, panjang-pendek (mad) membedakan makna kosakata sehingga wajib dijaga ketepatan harakatnya.',
    },
    {
      id: 'btq-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Bab 3: Hukum Mad & Menulis Sambung',
      prompt:
        'Bacalah cerita singkat berikut! Saat pelajaran imla’ menulis huruf sambung di SMP Sidoarjo, Bima menulis kata "Rasulun" (Ra’ + Sin + Wau + Lam) dengan menyambung ekor huruf Ra’ ke huruf Sin dan menyambung Wau ke huruf Lam. Koreksi manakah yang tepat diberikan oleh guru?',
      options: [
        'Ra’ dan Wau tidak boleh disambung ke kiri karena huruf putus kiri',
        'Sin dan Lam yang seharusnya terpisah karena berada di tengah kata',
        'Seluruh empat huruf harus ditulis terbalik dimulai dari arah kiri',
        'Huruf Wau harus diubah menjadi Alif apabila berada sebelum Lam',
      ],
      correctIndex: 0,
      explanation:
        'Baik huruf Ra’ maupun huruf Wau termasuk 6 huruf khusus yang tidak dapat disambung ke kiri (Alif, Dal, Dzal, Ra’, Zai, Wau), sedangkan Sin ke Wau tetap disambung.',
    },
  ],
  quickReviewPoints: [
    '5 Makhraj Huruf: Al-Jauf (rongga mulut: huruf mad), Al-Halq (tenggorokan: Hamzah, Ha’, ’Ain, Ha kecil, Ghain, Kha’), Al-Lisan (lidah: 18 huruf), Asy-Syafatan (dua bibir: Ba’, Mim, Wau, Fa’), Al-Khaisyum (pangkal hidung: dengung).',
    '5 Huruf Qalqalah: Ba’, Jim, Dal, Tha’, Qaf. Di tengah kata = Sughra (ringan); waqaf di akhir = Kubra (jelas).',
    '5 Hukum Nun Sukun/Tanwin: Izhar Halqi (6 huruf tenggorokan, jelas), Idgham Bighunnah (Yanmu beda kata, dengung), Idgham Bilaghunnah (Lam/Ra’, tanpa dengung), Iqlab (Ba’, ubah bunyi jadi Mim+dengung), Ikhfa’ Haqiqi (15 huruf sisa, samar dengung).',
    'Pengecualian 1 kata: Ad-Dunya, Bun-yanun, Qin-wanun, Shin-wanun tetap dibaca jelas (Izhar Wajib).',
    '3 Hukum Mim Sukun: ketemu Ba’ = Ikhfa’ Syafawi; ketemu Mim = Idgham Mimi; ketemu 26 huruf lain = Izhar Syafawi.',
    'Mad Dasar & Khat: Mad Thabi’i (2 harakat), Wajib Muttashil (ketemu Hamzah 1 kata: 4–5 harakat), Jaiz Munfashil (ketemu Hamzah beda kata: 2/4/5 harakat), Aridh Lissukun (waqaf akhir: 2/4/6 harakat). 6 Huruf Tolak Kiri: Alif, Dal, Dzal, Ra’, Zai, Wau.',
  ],
  coreRules: [
    {
      title: 'Rumus Cepat 5 Hukum Nun Mati / Tanwin',
      rule: '6 Tenggorokan = Izhar (Jelas). Ya-Nun-Mim-Wau = Idgham Bighunnah (Dengung, kecuali 1 kata Ad-Dunya). Lam-Ra’ = Idgham Bilaghunnah (Tanpa dengung). Ba’ = Iqlab (Suara Mim). 15 Sisa = Ikhfa’ (Samar).',
    },
    {
      title: 'Rumus Cepat 3 Hukum Mim Mati',
      rule: 'Mim Sukun bertemu Ba’ = Ikhfa’ Syafawi (dengung). Mim Sukun bertemu Mim = Idgham Mimi (dengung). Mim Sukun bertemu 26 huruf lain = Izhar Syafawi (jelas tanpa dengung).',
    },
    {
      title: 'Rumus 6 Huruf yang Tidak Bisa Sambung ke Kiri',
      rule: 'Hafalkan: Alif, Dal, Dzal, Ra’, Zai, Wau! Keenam huruf ini boleh menerima sambungan dari kanan, tetapi wajib terputus dari huruf setelahnya di sebelah kiri.',
    },
  ],
  sasTips: [
    {
      title: 'Cek Posisi Hamzah pada Soal Mad',
      tip: 'Mad ketemu Hamzah di SATU kata = Wajib Muttashil; ketemu Hamzah di KATA BERIKUTNYA = Jaiz Munfashil; tidak ada Hamzah tapi berhenti di ujung ayat = Aridh Lissukun.',
    },
    {
      title: 'Hati-Hati Izhar Wajib Satu Kata',
      tip: 'Meskipun Nun sukun bertemu Ya’ atau Wau, periksa apakah masih satu kata (Ad-Dunya/Bun-yanun) — jika satu kata maka BUKAN Idgham Bighunnah melainkan Izhar Wajib.',
    },
  ],
  officialSources: [
    {
      title: 'Panduan Praktis Metode At-Tartil (Jilid 1–6 & Ilmu Tajwid Dasar) — Edisi TA 2026/2027',
      publisher: 'LP Ma’arif NU, Dindikbud & Kemenag Kabupaten Sidoarjo',
      url: 'https://pendis.kemenag.go.id/',
      description: 'Buku standar Muatan Lokal BTQ SMP/MTs Kabupaten Sidoarjo TA 2026/2027 untuk makharijul huruf, hukum nun/mim sukun, qalqalah, mad, dan imla’.',
    },
    {
      title: 'Qur’an Kemenag RI Daring & Ilmu Tajwid Resmi',
      publisher: 'Lajnah Pentashihan Mushaf Al-Qur’an Kemenag RI',
      url: 'https://quran.kemenag.go.id/',
      description: 'Rujukan resmi penulisan rasm Utsmani, harakat, tanda waqaf, dan kaidah bacaan Al-Qur’an standar Indonesia.',
    },
    {
      title: 'Rangkuman Tajwid Lengkap: Hukum Nun Sukun/Tanwin, Mim Sukun, & Mad',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping pengelompokan huruf Izhar, Idgham Bighunnah/Bilaghunnah, Iqlab, Ikhfa’, Qalqalah Kubra/Sughra, dan Mad Thabi’i.',
    },
    {
      title: 'Materi Baca Tulis Al-Qur’an & Asesmen Literasi (Zenius & Pusmendik)',
      publisher: 'Zenius Education Blog & Pusmendik Kemendikdasmen',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel pendukung identifikasi Izhar Wajib, kaidah penyambungan huruf hijaiyah (imla’), serta latihan soal analisis ayat tajwid.',
    },
  ],
};
