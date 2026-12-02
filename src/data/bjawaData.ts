import type { SubjectData } from '../types/exam';

export const bjawaSubject: SubjectData = {
  id: 'bjawa-7',
  code: 'BJW-7',
  name: 'Bahasa Jawa (Jawa Timur)',
  shortName: 'Bahasa Jawa',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'id-ID',
  audioLabel: 'Indonesia / Jawa',
  accentColor: '#3f5266',
  pixelBlockTheme: 'quartz',
  description:
    'Modul lengkap Muatan Lokal Bahasa Jawa SMP Kelas 7 Semester Ganjil Kabupaten Sidoarjo TA 2026/2027 mengacu Buku Waskito Basa Jawa (Kurikulum Merdeka) & Kirtya Basa (Dindik Jatim): Teks Dheskriptif-Narasi, Unggah-Ungguh Basa, Tembang Macapat (Piwulang), Geguritan, & Crita Rakyat.',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Wulangan 1: Teks Tanggapan Dheskriptif & Swara Jejeg-Miring',
      subtitle: 'Struktur Teks Dheskriptif, Swara Jejeg lan Swara Miring, Tembung Lingga, saha Tembung Andhahan',
      summary:
        'Teks tanggapan dheskriptif yaiku teks kang nggambarake sawijining obyek, panggonan, utawa kahanan kanthi rinci satemah pamaca kaya-kaya bisa nyawang, krungu, lan ngrasakake dhewe obyek kasebut.',
      numberedPoints: [
        {
          heading: '1. Pangerten, Titikan, & Struktur Baku Teks Dheskriptif (Kirtya Basa VII)',
          detail:
            'Pangerten:\nTeks tanggapan dheskriptif njlentrehake ciri fisik obyek (rupa, ukuran, swasana, warna, ambu) lumantar panca indra (tuladha: Pulo Lusi Sidoarjo, Candhi Pari Porong, Museum Mpu Tantular).\n\nStruktur Baku:\n1. Idhentifikasi: pambuka kang ngenalake jeneng, panggonan, lan gambaran umum obyek.\n2. Klasifikasi / Dheskripsi Bagean: nggambarake perincian saben bagean obyek kanthi cetha.\n3. Dheskripsi Manfaat / Kesan: panutup kang ngrembug guna utawa kesan marang obyek.',
        },
        {
          heading: '2. Swara Jejeg lan Swara Miring (Vokal a, i, u, e, o)',
          detail:
            'Bedane Pocapan Vokal Basa Jawa:\n1. Swara Jejeg (Sempurna): pocapan vokal cocog karo aksara asline.\n- a jejeg (diwaca å/o): sapa, bata, wana, pira.\n- i jejeg: siji, pipi, pari, wani.\n- u jejeg: buku, turu, tuku, guru.\n- e jejeg (taling): sate, lele, kene, dhewe.\n- o jejeg: soto, loro, toko, kebo.\n2. Swara Miring (Owahi): pocapan vokal owah/miring saka aksara asline.\n- a miring: bapak, anak, pangan, jajan.\n- i miring: lading, duwit, pasir, manis.\n- u miring: warung, kalung, sarung, gunung.\n- e miring (pepet): sega, telu, kembang, seneng.\n- o miring: bolong, kopong, adhoh, kodhok.',
        },
        {
          heading: '3. Tembung Lingga (Kata Dasar) & Tembung Andhahan (Kata Berimbuhan)',
          detail:
            'Pangerten:\n1. Tembung Lingga: tembung kang durung owah saka asale (tuladha: tuku, tulis, gambar, pangan, jupuk).\n2. Tembung Andhahan: tembung kang wis owah saka asale amarga oleh wuwuhan (imbuhan).\n\nTelung Jinis Wuwuhan:\n1. Ater-ater (Awalan): hanuswara (m-, n-, ny-, ng-), tri purusa (dak-, ko-, di-), lan liyane (ka-, ke-, sa-, pa-). Tuladha: nulis (n + tulis).\n2. Seselan (Sisipan): -in-, -um-, -el-, -er-. Tuladha: tinulis (t + in + ulis), tumindak.\n3. Panambang (Akhiran): -i, -ake, -en, -an, -ku, -mu, -e. Tuladha: digambarake (di + gambar + ake).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Swara Jejeg-Miring & Jinis Wuwuhan Tembung Andhahan (Bab 1)',
          caption: 'Pandhuan paramasastra adhedhasar buku Kirtya Basa & Waskito Basa Jawa Kelas VII Jatim.',
          illustrationType: 'jawadeskripsi',
          headers: ['Konsep Paramasastra', 'Pangerten Baku (Kirtya Basa Jatim)', 'Ciri-Ciri & Paugeran Paramasastra', 'Tuladha Tembung & Trik SAS'],
          rows: [
            [
              'Struktur Dheskripsi',
              'Pangerten:\nUrutan perangan baku teks tanggapan dheskriptif.',
              'Perangan Baku:\n1. Idhentifikasi (jeneng & lokasi)\n2. Klasifikasi / Bagean (rincian panca indra)\n3. Dheskripsi Manfaat / Kesan',
              'Candhi Pari Porong Sidoarjo digambarake bata abang Majapahit lan tamane.',
            ],
            [
              'Swara Jejeg vs Miring',
              'Pangerten:\nSwara Jejeg = pocapan wutuh asli; Swara Miring = pocapan owah.',
              'Bedane Tuladha:\n1. a jejeg (sapa, bata) vs a miring (bapak, mangan)\n2. i jejeg (pari) vs i miring (lading)\n3. u jejeg (turu) vs u miring (gunung)',
              'Ukara: "Bapak (a miring) tindak menyang wana (a jejeg) nggawa lading (i miring)."',
            ],
            [
              'Ater-ater Hanuswara & Tri Purusa',
              'Pangerten:\nAwalan swara irung lan awalan sesulih purusa.',
              'Wujud Ater-ater:\n1. Hanuswara (kriya tanduk): m-, n-, ny-, ng-\n2. Tri Purusa (tanggap/purusa): dak-, ko-, di-',
              '1. nulis (n + tulis), nyapu (ny + sapu)\n2. dakwaca (dak + waca), dituku (di + tuku)',
            ],
            [
              'Seselan & Panambang',
              'Pangerten:\nSeselan = sisipan ing tengah; Panambang = akhiran ing mburi.',
              'Wujud Wuwuhan:\n1. Seselan: -in-, -um-, -el-, -er-\n2. Panambang: -i, -ake, -en, -an, -na',
              '1. tinulis (t + in + ulis), tumindak\n2. jupuken (jupuk + en), wacakake',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Idhentifikasi Bagean Teks Dheskripsi Candhi Pari Sidoarjo',
          exampleText:
            '"Candhi Pari mapan ing Kecamatan Porong, Kabupaten Sidoarjo. Wujude bata abang klasik tinggalan Majapahit kang katon gagah lan resik tamane."',
          sasApplication:
            'Paragraf pambuka kang nyebutake jeneng lan lokasi obyek minangka perangan Idhentifikasi.',
        },
        {
          caseTitle: 'Ngudhari Tembung Andhahan',
          exampleText:
            'Ing ukara: "Pemandhangan ing Pulo Lusi katon endah lan nyenengake ati."',
          sasApplication:
            'Tembung "nyenengake" asale saka tembung lingga "seneng" + ater-ater hanuswara "ny-" + panambang "-ake".',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 1: Struktur Dheskripsi, Swara Jejeg-Miring, & Wuwuhan',
      goldenRuleText:
        'Struktur Dheskripsi:\n1. Idhentifikasi\n2. Dheskripsi Bagean\n3. Manfaat/Kesan.\nSwara: a jejeg (sapa, bata) vs a miring (bapak, anak).\nWuwuhan: ater-ater (ngarep), seselan (-in-/-um- tengah), panambang (mburi) mbentuk Tembung Andhahan!',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Wulangan 2: Crita Pengalaman & Unggah-Ungguh Basa',
      subtitle: 'Ngoko Lugu, Ngoko Alus, Krama Lugu, Krama Inggil, saha Kosakata Kunci Trap-Trapan',
      summary:
        'Wulangan iki ngajarake tata krama wicara (unggah-ungguh basa Jawa) nalika nyeritake pengalaman pribadi marang kanca sabaya, wong tuwa, utawa guru kanthi basa kang bener lan santun.',
      numberedPoints: [
        {
          heading: '1. Patang Tingkatan Unggah-Ungguh Basa Jawa',
          detail:
            'Pangerten & Guna:\n1. Ngoko Lugu: kabeh tembunge ngoko tanpa campuran krama. Kanggo kanca akrab utawa wong tuwa marang bocah.\n2. Ngoko Alus: basa ngoko kacampur tembung krama inggil tumrap wong sing diajeni (sesulih "kowe" dadi "panjenengan"). Kanggo kanca luwih tuwa utawa sadulur sing diajeni.\n3. Krama Lugu (Madya): tembunge krama lugu kabeh tanpa krama inggil. Kanggo wong anyar dikenal utawa bakul marang panuku.\n4. Krama Alus (Krama Inggil): kabeh tembunge krama kacampur krama inggil tumrap wong tuwa, guru, utawa wong sing diajeni (kanggo awake dhewe tetep nganggo krama lugu/andhap).',
        },
        {
          heading: '2. Daftar Kosakata Kunci: Ngoko – Krama Lugu (Kula) – Krama Inggil (Bapak/Ibu/Guru)',
          detail:
            'Kosakata Wajib Hapal:\n1. mangan (ngoko) → nedha (krama lugu/kula) → dhahar (krama inggil).\n2. turu (ngoko) → tilem (krama lugu/kula) → sare (krama inggil).\n3. lunga (ngoko) → kesah (krama lugu/kula) → tindak (krama inggil).\n4. mulih (ngoko) → wangsul (krama lugu/kula) → kondur (krama inggil).\n5. tuku (ngoko) → tumbas (krama lugu/kula) → mundhut (krama inggil).\n6. adus (ngoko) → adus (krama lugu/kula) → siram (krama inggil).',
        },
        {
          heading: '3. Paugeran Jebakan Soal: Krama Inggil Ora Kanggo Awake Dhewe',
          detail:
            'Kaidah Trapsila:\n1. Tembung Krama Inggil (dhahar, sare, tindak, kondur, siram, mundhut) MUNG kanggo ngurmati wong liya.\n2. Tumrap awake dhewe ("kula") wajib nganggo tembung krama lugu/andhap (nedha, tilem, kesah, wangsul, adus, tumbas).\n3. Tuladha bener: "Bapak sampun kondur saking kantor, dene kula nembe wangsul saking sekolah."',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Unggah-Ungguh Basa & Daftar Kosakata Kunci Ngoko–Krama (Bab 2)',
          caption: 'Tabel unggah-ungguh basa Jawa baku adhedhasar Modul Kirtya Basa Jawa Timur.',
          illustrationType: 'unggahungguh',
          headers: ['Tingkat / Kosakata', 'Pangerten Baku (Modul Kirtya Basa)', 'Ciri-Ciri Trap-Trapan & Subjek Bener', 'Tuladha Ukara & Trik SAS'],
          rows: [
            [
              'Ngoko Lugu vs Ngoko Alus',
              'Pengertian:\nNgoko Lugu = ngoko wutuh; Ngoko Alus = ngoko + krama inggil.',
              'Perbedaan:\n1. Lugu: kanggo kanca akrab.\n2. Alus: kowe dadi panjenengan, kriya dadi krama inggil.',
              '1. Lugu: "Kowe mau lunga nyang endi?"\n2. Alus: "Panjenengan mau tindak menyang endi?"',
            ],
            [
              'Krama Lugu vs Krama Alus',
              'Pengertian:\nKrama Lugu = krama tanpa krama inggil; Krama Alus = krama + krama inggil.',
              'Perbedaan:\n1. Lugu: sampeyan + kesah/nedha.\n2. Alus: panjenengan + tindak/dhahar (kula tetep andhap).',
              '1. Lugu: "Sampeyan badhe kesah pundi?"\n2. Alus: "Ibu dhahar, dene kula nedha."',
            ],
            [
              'Kosakata Kunci 1–3',
              'Pengertian:\nPadanan tembung mangan, turu, lan lunga.',
              'Urutan (Ngoko / Kula / Wong Tuwa):\n1. mangan / nedha / dhahar\n2. turu / tilem / sare\n3. lunga / kesah / tindak',
              '"Kula sampun nedha, dene Simbah nembe dhahar."',
            ],
            [
              'Kosakata Kunci 4–6',
              'Pengertian:\nPadanan tembung mulih, tuku, lan adus.',
              'Urutan (Ngoko / Kula / Wong Tuwa):\n4. mulih / wangsul / kondur\n5. tuku / tumbas / mundhut\n6. adus / adus / siram',
              '"Bapak mundhut buku, dene kula tumbas potlot."',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Ngowahi Ukara Ngoko Dadi Krama Alus sing Bener',
          exampleText:
            'Ukara Ngoko: "Bapak wis mulih saka kantor, aku lagi wae mulih saka sekolah."',
          sasApplication:
            'Krama Alus kang bener: "Bapak sampun kondur saking kantor, dene kula nembe wangsul saking sekolah." (Ora kena: "kula nembe kondur"!).',
        },
        {
          caseTitle: 'Crita Pengalaman Pribadi kang Nggambarake Swasana',
          exampleText:
            'Siti nulis pengalaman sepisanan melu lomba maca geguritan ing Pendopo Sidoarjo kanthi runtut wiwit persiapan, rasa dheg-dhegan, nganti menang.',
          sasApplication:
            'Crita pengalaman kudu runtut wektu lan ngemot pitutur/hikmah kang bisa dijupuk.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 2: Kula = Andhap, Bapak/Ibu/Guru = Krama Inggil',
      goldenRuleText:
        'Aja nganti kliru:\n1. Kanggo wong tuwa/guru (Krama Inggil): dhahar, sare, tindak, kondur, siram, mundhut.\n2. Kanggo awake dhewe/"kula" (Krama Lugu): nedha, tilem, kesah, wangsul, adus, tumbas.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Wulangan 3: Macapat, Geguritan (Purwakanthi), Aksara Jawa, & Crita Rakyat',
      subtitle: 'Tembang Gambuh, Geguritan 4W & Purwakanthi, 20 Aksara Carakan + Sandhangan Swara, lan Legenda Jatim',
      summary:
        'Miturut buku Waskito Basa Jawa lan Kirtya Basa, wulangan iki ngrembug Tembang Macapat (Gambuh), Geguritan 4W lan Purwakanthi, Aksara Jawa dasar (Carakan & Sandhangan Swara), saha Crita Rakyat Jawa Timur.',
      numberedPoints: [
        {
          heading: '1. Tembang Macapat (Gambuh) vs Geguritan 4W & Purwakanthi',
          detail:
            'Perbedaan Puisi Jawa:\n1. Tembang Macapat: puisi tembang kaiket telung paugeran: Guru Gatra (cacah larik sapada), Guru Wilangan (cacah wanda saben gatra), lan Guru Lagu (dhong-dhing vokal akhir). Paugeran Gambuh: 5 gatra = 7u, 10u, 12i, 8u, 8o.\n2. Geguritan: puisi Jawa gagrag anyar kang bebas ora kaiket guru gatra/wilangan/lagu. Maca geguritan nggatekake 4W:\n- Wicara: pocapan cetha.\n- Wirama: intonasi lan alon-cepete swara.\n- Wirasa: penghayatan isi.\n- Wiraga: ekspresi rai lan gerak awak.\n\nTelung Jinis Purwakanthi (Rima Indah):\n1. Purwakanthi Guru Swara: padha vokale (tuladha: becik ketitik, ala ketara).\n2. Purwakanthi Guru Sastra: padha konsonane (tuladha: bobot, bibit, bebet).\n3. Purwakanthi Guru Basa / Lumaksita: tembung ing pungkasan larik dibaleni ing wiwitan larik sabanjure.',
        },
        {
          heading: '2. Aksara Jawa Dasar: 20 Carakan Legena & 5 Sandhangan Swara',
          detail:
            '20 Aksara Carakan Legena (Wutuh):\n1. ha – na – ca – ra – ka\n2. da – ta – sa – wa – la\n3. pa – dha – ja – ya – nya\n4. ma – ga – ba – tha – nga\n\nLima Sandhangan Swara (Pengowah Vokal):\n1. Wulu (◌ꦶ): ngowahi swara dadi "i" (tuladha: siji).\n2. Suku (◌ꦸ): ngowahi swara dadi "u" (tuladha: buku).\n3. Taling (ꦺ): ngowahi swara dadi "é/è" (tuladha: sate).\n4. Pepet (◌ꦼ): ngowahi swara dadi "ê" (tuladha: sega).\n5. Taling Tarung (ꦺ◌ꦴ): ngowahi swara dadi "o" (tuladha: soto).',
        },
        {
          heading: '3. Crita Rakyat Jawa Timur (Legenda) lan Unsur Intrinsik',
          detail:
            'Pangerten:\nCrita rakyat yaiku crita turun-temurun saka masyarakat kang ora dimangerteni sapa pangarange (anonim).\n\nTuladha & Amanat Crita Jatim:\n1. Sura lan Baya (Surabaya): ngelingake supaya tansah netepi janji lan ora serakah.\n2. Sri Tanjung (Banyuwangi): ngajarake kasetyan lan aja gampang kena fitnah tanpa bukti.\n3. Reog Ponorogo & Andhe-Andhe Lumut: ngutamakake kabecikan budi pekerti lan tanggung jawab.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Macapat, Purwakanthi, Aksara Jawa, & Crita Rakyat Jatim (Bab 3)',
          caption: 'Materi Wulangan 3 Buku Waskito Basa Jawa (Kurikulum Merdeka Sidoarjo) & Kirtya Basa Dindik Jatim.',
          illustrationType: 'unggahungguh',
          headers: ['Bab / Unsur Sastra Jawa', 'Pangerten Baku (Waskito & Kirtya Basa)', 'Ciri-Ciri & Paugeran Pokok', 'Tuladha Nyata & Pitutur Luhur SAS'],
          rows: [
            [
              'Tembang Macapat (Gambuh)',
              'Pengertian:\nPuisi tembang Jawa tradisional kang kaiket paugeran baku.',
              'Telung Paugeran:\n1. Guru Gatra (larik = 5)\n2. Guru Wilangan (suku kata = 7,10,12,8,8)\n3. Guru Lagu (vokal akhir = u,u,i,u,o)',
              'Serat Wulangreh ngemot piwulang luhur supados tansah andhap asor.',
            ],
            [
              'Geguritan (4W) & Purwakanthi',
              'Pengertian:\nPuisi bebas gagrag anyar kang ngutamakake kaendahan rima (purwakanthi).',
              '3 Purwakanthi & 4W:\n1. Guru Swara (vokal), Sastra (konsonan), Basa (balen tembung)\n2. 4W: Wicara, Wirama, Wirasa, Wiraga',
              '1. Guru Swara: becik ketitik, ala ketara\n2. Guru Sastra: bobot, bibit, bebet',
            ],
            [
              'Aksara Jawa & Sandhangan Swara',
              'Pengertian:\n20 aksara legena (ha-na-ca-ra-ka s.d. ma-ga-ba-tha-nga) lan sandhangan vokal.',
              '5 Sandhangan Swara:\n1. Wulu (i)\n2. Suku (u)\n3. Taling (é)\n4. Pepet (ê)\n5. Taling Tarung (o)',
              '"Buku siji" nganggo suku (u) lan wulu (i); "Sega soto" nganggo pepet (ê) lan taling tarung (o).',
            ],
            [
              'Crita Rakyat Jawa Timur',
              'Pengertian:\nCrita fabel/legenda anonim turun-temurun khas daerah Jawa Timur.',
              'Unsur Intrinsik:\n1. Tema & Paraga (watak)\n2. Latar (panggonan-wektu)\n3. Alur & Amanat luhur',
              '1. Sura & Baya (Surabaya): netepi janji\n2. Sri Tanjung (Banyuwangi): aja gampang kena fitnah',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Nggatekake Wirasa & Purwakanthi ing Geguritan',
          exampleText:
            'Ing geguritan ana larik: "Becik ketitik ala ketara, sapa nandur bakal ngundhuh." Nalika maca tema ibu, siswa maca kanthi swara alus lan polatan kurmat.',
          sasApplication:
            'Rima vokal a-a lan i-i iku Purwakanthi Guru Swara; penghayatan rasa alus iku Wirasa.',
        },
        {
          caseTitle: 'Nentokake Sandhangan Swara Aksara Jawa',
          exampleText:
            'Kanggo nulis tembung "suku", aksara sa lan ka diwenehi sandhangan swara sing padha supaya muni "u".',
          sasApplication:
            'Sandhangan sing ngowahi aksara "a" dadi vokal "u" jenenge Suku, dene kanggo vokal "i" jenenge Wulu.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Macapat, 4W, Purwakanthi, & Aksara Jawa',
      goldenRuleText:
        'Hafal Runtut:\n1. Geguritan 4W = Wicara, Wirama, Wirasa, Wiraga.\n2. Purwakanthi = Guru Swara (vokal), Sastra (konsonan), Basa (tembung).\n3. 5 Sandhangan Swara = Wulu (i), Suku (u), Taling (é), Pepet (ê), Taling Tarung (o).',
    },
  ],
  questions: [
    {
      id: 'bjw-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Wulangan 1: Teks Dheskriptif',
      prompt:
        'Teks kang isine nggambarake sawijining panggonan wisata utawa obyek kanthi cetha lan rinci satemah pamaca kaya-kaya bisa nyawang lan ngrasakake dhewe diarani teks ....',
      options: [
        'teks pacelathon drama',
        'teks tanggapan dheskriptif',
        'teks tembang macapat',
        'teks pawarta kriminal',
      ],
      correctIndex: 1,
      explanation:
        'Teks tanggapan dheskriptif nduweni ancas nggambarake obyek utawa kahanan lumantar panca indra pamaca kanthi rinci.',
    },
    {
      id: 'bjw-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Wulangan 1: Teks Dheskriptif',
      prompt:
        'Urutan struktur teks tanggapan dheskriptif kang runtut miturut buku Kirtya Basa Kelas VII Jawa Timur yaiku ....',
      options: [
        'Tesis → Argumentasi → Panegasan Ulang',
        'Orientasi → Komplikasi → Resolusi Akhir',
        'Idhentifikasi → Dheskripsi Bagean → Manfaat',
        'Ancas → Bahan Alat → Urutan Langkah',
      ],
      correctIndex: 2,
      explanation:
        'Struktur teks tanggapan dheskriptif kasusun saka Idhentifikasi (gambaran umum obyek), Klasifikasi/Dheskripsi Bagean (perincian obyek), lan Dheskripsi Manfaat/Kesan.',
    },
    {
      id: 'bjw-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Wulangan 1: Teks Dheskriptif',
      prompt:
        'Ing ngisor iki kelompok tembung kang kabeh isih awujud tembung lingga (kata dasar) durung oleh wuwuhan yaiku ....',
      options: [
        'tuku, tulis, gambar, pangan',
        'nulis, nggambar, dituku, dipangan',
        'tinulis, tumindak, kumelip, jupuken',
        'nyapu, macul, wacakake, tulisan',
      ],
      correctIndex: 0,
      explanation:
        'Tuku, tulis, gambar, lan pangan durung oleh imbuhan (ater-ater, seselan, utawa panambang) saengga klebu tembung lingga.',
    },
    {
      id: 'bjw-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Wulangan 1: Teks Dheskriptif',
      prompt:
        'Gatekna ukara ing ngisor iki!\n"Bukune basa Jawa kuwi mau wis dakwaca nganti rampung."\nTembung "dakwaca" ing ukara kasebut kalebu tembung andhahan kang oleh ....',
      options: [
        'ater-ater hanuswara ny-',
        'seselan ing tengah -in-',
        'panambang ing mburi -ake',
        'ater-ater tri purusa dak-',
      ],
      correctIndex: 3,
      explanation:
        'Tembung "dakwaca" dumadi saka ater-ater tri purusa "dak-" (kanggo wong kapisan/aku) + tembung lingga "waca".',
    },
    {
      id: 'bjw-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Wulangan 1: Teks Dheskriptif',
      prompt:
        'Gatekna tabel pangudhare tembung andhahan ing ngisor iki! Wujud tembung andhahan kang bener kanggo ngisi titik-titik [X] lan [Y] kanthi urut yaiku ....',
      questionTable: {
        title: 'Tabel Pangudhare Tembung Lingga lan Wuwuhan Basa Jawa',
        subtitle: 'Latihan Paramasastra Wulangan 1 Kirtya Basa VII',
        illustrationVariant: 'lapis',
        headers: ['Tembung Lingga', 'Wuwuhan kang Diwenehake', 'Tembung Andhahan'],
        rows: [
          ['tulis', 'Seselan -in- ing tengah', '[ ... X ... ]'],
          ['sapu', 'Ater-ater hanuswara ny-', 'nyapu'],
          ['jupuk', 'Panambang -ake ing mburi', '[ ... Y ... ]'],
        ],
      },
      options: [
        'tulisan lan njupuk',
        'nulis lan dijupuk',
        'tinulis lan jupukake',
        'dakwaca lan sapunen',
      ],
      correctIndex: 2,
      explanation:
        'Tembung lingga "tulis" oleh seselan "-in-" dadi "tinulis" [X], dene "jupuk" oleh panambang "-ake" dadi "jupukake" [Y].',
    },
    {
      id: 'bjw-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Wulangan 1: Teks Dheskriptif',
      prompt:
        'Wacanen pethikan teks wisata Jawa Timur iki!\n"Gunung Bromo dumunung ing wilayah Taman Nasional Bromo Tengger Semeru. Saben esuk para wisatawan padha nyawang srengenge mlethek kang warnane jingga sumunar ing sadhuwure segara wedhi. Hawane adhem banget nanging sesawangane tansah gawe tentreme ati."\nPethikan ukara kapindho kang nggambarake srengenge mlethek ing sadhuwure segara wedhi kasebut nuduhake struktur teks ....',
      options: [
        'amanat crita rakyat Jawa',
        'dheskripsi bagean obyek iku',
        'idhentifikasi jeneng panggonan',
        'dheskripsi pangajak tuku iku',
      ],
      correctIndex: 1,
      explanation:
        'Nggambarake rinci sesawangan warna jingga srengenge, segara wedhi, lan hawa adhem minangka perangan Dheskripsi Bagean.',
    },
    {
      id: 'bjw-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Wulangan 1: Teks Dheskriptif',
      prompt:
        'Tembung lingga "tindak" menawa diwenehi seselan "-um-" ing satengahe tembung bakal owah dadi tembung andhahan ....',
      options: ['ditindak', 'tinindak', 'nindakake', 'tumindak'],
      correctIndex: 3,
      explanation:
        'Seselan "-um-" kang disisipake sawise aksara wiwitan "t" ing tembung "tindak" bakal dadi "tumindak".',
    },
    {
      id: 'bjw-8',
      number: 8,
      chapterId: 'bab-1',
      chapterTitle: 'Wulangan 1: Teks Dheskriptif',
      prompt:
        'Tembung ing ngisor iki kang oleh ater-ater hanuswara "ng-" saka tembung lingga "gambar" yaiku ....',
      options: ['nggambar', 'digambar', 'gambaran', 'gambare'],
      correctIndex: 0,
      explanation:
        'Ater-ater hanuswara "ng-" digabungake karo tembung lingga "gambar" dadi tembung kriya tanduk "nggambar".',
    },
    {
      id: 'bjw-9',
      number: 9,
      chapterId: 'bab-1',
      chapterTitle: 'Wulangan 1: Teks Dheskriptif',
      prompt:
        'Ing teks dheskripsi panggonan wisata Sidoarjo "Pulo Lusi", paragraf kang njlentrehake mupangate pulo kasebut kanggo njaga tanduran mangrove lan papan wisata edukasi diarani ....',
      options: [
        'dheskripsi bagean',
        'dheskripsi manfaat',
        'idhentifikasi umum',
        'pacelathon paraga',
      ],
      correctIndex: 1,
      explanation:
        'Bagean panutup teks tanggapan dheskriptif kang ngrembug kagunan utawa kesan marang obyek diarani Dheskripsi Manfaat.',
    },
    {
      id: 'bjw-10',
      number: 10,
      chapterId: 'bab-2',
      chapterTitle: 'Wulangan 2: Unggah-Ungguh Basa',
      prompt:
        'Ragam basa Jawa kang kabeh tembunge nganggo tembung ngoko tanpa kacampur krama sarta cocog dienggo guneman kanca raket sapantaran yaiku ....',
      options: ['krama alus', 'ngoko alus', 'krama lugu', 'ngoko lugu'],
      correctIndex: 3,
      explanation:
        'Ngoko Lugu digunakake antarane kanca raket utawa wong tuwa marang bocah enom kanthi tembung ngoko wutuh.',
    },
    {
      id: 'bjw-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Wulangan 2: Unggah-Ungguh Basa',
      prompt:
        'Nalika siswa kelas VII matur lan nyuwun ijin marang Bapak utawa Ibu Guru ing sekolah, ragam basa Jawa kang paling trep lan sopan digunakake yaiku ....',
      options: ['ngoko alus', 'ngoko lugu', 'krama alus', 'basa kasar'],
      correctIndex: 2,
      explanation:
        'Krama Alus (Krama Inggil) wajib digunakake wong enom utawa siswa nalika matur marang wong tuwa lan guru minangka wujud pakurmatan.',
    },
    {
      id: 'bjw-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Wulangan 2: Unggah-Ungguh Basa',
      prompt:
        'Gatekna tabel unggah-ungguh tembung ing ngisor iki! Tembung krama lugu (kanggo awake dhewe) lan krama inggil (kanggo wong tuwa) kang bener kanggo ngisi [P] lan [Q] yaiku ....',
      questionTable: {
        title: 'Tabel Pamilih Tembung Unggah-Ungguh Basa Jawa',
        subtitle: 'Wulangan 2 Kirtya Basa Kelas VII Jawa Timur',
        illustrationVariant: 'emerald',
        headers: ['Basa Ngoko', 'Krama Lugu (Kanggo Dhewe)', 'Krama Inggil (Kanggo Wong Tuwa/Guru)'],
        rows: [
          ['mangan', 'nedha', 'dhahar'],
          ['turu', '[ ... P ... ]', 'sare'],
          ['mulih', 'wangsul', '[ ... Q ... ]'],
        ],
      },
      options: [
        'tilem lan kondur',
        'sare lan wangsul',
        'turu lan tindak',
        'tilem lan kesah',
      ],
      correctIndex: 0,
      explanation:
        'Krama lugu saka "turu" (kanggo awake dhewe) yaiku "tilem" [P], dene krama inggil saka "mulih" (kanggo wong tuwa) yaiku "kondur" [Q].',
    },
    {
      id: 'bjw-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Wulangan 2: Unggah-Ungguh Basa',
      prompt:
        'Pilih ukara Krama Alus ing ngisor iki kang paling bener miturut paugeran unggah-ungguh basa Jawa!',
      options: [
        'Bapak sampun wangsul, kula dereng kondur.',
        'Ibu sampun nedha, dene kula nembe dhahar.',
        'Kula sampun dhahar lan sare ing kamar.',
        'Ibu sampun dhahar, dene kula nembe nedha.',
      ],
      correctIndex: 3,
      explanation:
        'Tembung krama inggil "dhahar" ditujokake kanggo Ibu, dene kanggo awake dhewe ("kula") tetep nganggo krama lugu "nedha".',
    },
    {
      id: 'bjw-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Wulangan 2: Unggah-Ungguh Basa',
      prompt:
        'Wacanen crita pengalaman iki!\nEsuk iki Raka diutus Ibu ngeterake layang ulem menyang daleme Pakdhe. Tekan ngarep lawang, Raka uluk salam banjur matur alus, "Nuwun sewu Pakdhe, kula dipunutus Ibu maringaken serat punika. Kalawau Ibu sampun tindak nyambut damel."\nMiturut unggah-ungguh basa ing pacelathon kasebut, ukara kang diaturake Raka wis bener amarga ....',
      options: [
        'nggunakake basa ngoko lugu kanggo Pakdhe',
        'nggunakake tembung tindak tumrap Ibu',
        'nyebutake awak dhewe nganggo tembung dhahar',
        'ora gelem uluk salam nalika mlebu omah',
      ],
      correctIndex: 1,
      explanation:
        'Raka nggunakake krama alus kanthi trep: kanggo awake dhewe nganggo "kula" lan kanggo Ibu nganggo krama inggil "tindak".',
    },
    {
      id: 'bjw-15',
      number: 15,
      chapterId: 'bab-2',
      chapterTitle: 'Wulangan 2: Unggah-Ungguh Basa',
      prompt:
        'Ukara Ngoko Lugu: "Simbah lagi lara untu mulane ora gelem mangan." Menawa diowahi dadi Krama Alus kang trep unine ....',
      options: [
        'Simbah nembe gerah waja mila mboten kersa dhahar.',
        'Simbah nembe sakit untu mila mboten purun nedha.',
        'Kula nembe gerah waja mila mboten kersa dhahar.',
        'Simbah nembe lara waja mila mboten gelem mangan.',
      ],
      correctIndex: 0,
      explanation:
        'Krama inggil tumrap Simbah: lara = gerah, untu = waja, gelem = kersa, mangan = dhahar. Dadi: "Simbah nembe gerah waja mila mboten kersa dhahar."',
    },
    {
      id: 'bjw-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Wulangan 2: Unggah-Ungguh Basa',
      prompt:
        'Ing ngisor iki ukara kang nggunakake ragam Ngoko Alus (basa ngoko kacampur krama inggil tumrap wong sing diajeni) yaiku ....',
      options: [
        'Panjenengan badhe tindak dhateng pundi, Bu?',
        'Kowe mengko arep lunga menyang toko jam pira?',
        'Mas Budi arep tindak menyang kutha jam pira?',
        'Sampeyan napa sampun nedha sekul pecel enjing?',
      ],
      correctIndex: 2,
      explanation:
        'Ukara "Mas Budi arep tindak menyang kutha jam pira?" migunakake tembung ngoko ("arep", "menyang", "jam pira") kacampur krama inggil "tindak".',
    },
    {
      id: 'bjw-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Wulangan 2: Unggah-Ungguh Basa',
      prompt:
        'Tembung krama inggil kanggo wong tuwa kang tegese "turu" lan "tuku" kanthi urut yaiku ....',
      options: [
        'tilem lan tumbas',
        'sare lan mundhut',
        'siraman lan dhahar',
        'wangsul lan nedha',
      ],
      correctIndex: 1,
      explanation:
        'Tembung krama inggil (kanggo wong tuwa/diajeni): turu = sare, tuku = mundhut. (Dene tilem lan tumbas kanggo awake dhewe).',
    },
    {
      id: 'bjw-18',
      number: 18,
      chapterId: 'bab-2',
      chapterTitle: 'Wulangan 2: Unggah-Ungguh Basa',
      prompt:
        'Nalika nulis teks crita pengalaman pribadi kang paling nyenengake utawa nrenyuhake ati, bab utama kang kudu digatekake supaya pamaca gampang mangerteni lakuning crita yaiku ....',
      options: [
        'ngilangake paraga lan papan kadadeyan crita',
        'kabeh ukara digawe dawa tanpa tandha titik',
        'nggunakake basa manca kang angel dimangerteni',
        'urutan wektu prastawa runtut lan cetha',
      ],
      correctIndex: 3,
      explanation:
        'Crita pengalaman kudu nyritakake urutan wektu (alur), latar panggonan, paraga, lan amanat kanthi runtut sarta komunikatif.',
    },
    {
      id: 'bjw-19',
      number: 19,
      chapterId: 'bab-2',
      chapterTitle: 'Wulangan 2: Unggah-Ungguh Basa',
      prompt:
        'Basa Jawa kanggo takon marang kanca sabaya kang durung pati raket nggunakake Krama Lugu: "Sampeyan badhe kesah dhateng pundi?" Tembung "sampeyan" tegese padha karo ....',
      options: ['kowe (kamu)', 'aku (saya)', 'dheweke (dia)', 'kabeh (semua)'],
      correctIndex: 0,
      explanation:
        '"Sampeyan" minangka tembung sesulih wong kapindho ing ragam Krama Lugu kang tegese padha karo "kowe" (basa Indonesia: kamu/Anda).',
    },
    {
      id: 'bjw-20',
      number: 20,
      chapterId: 'bab-3',
      chapterTitle: 'Wulangan 3: Geguritan & Crita Rakyat',
      prompt:
        'Karya sastra Jawa wujud puisi gagrag anyar kang mardika tanpa kaiket aturan guru gatra, guru wilangan, lan guru lagu diarani ....',
      options: ['parikan', 'macapat', 'geguritan', 'wangsalan'],
      correctIndex: 2,
      explanation:
        'Geguritan yaiku puisi Jawa modern (gagrag anyar) kang ora kaiket guru gatra, guru wilangan, lan guru lagu kaya tembang macapat.',
    },
    {
      id: 'bjw-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Wulangan 3: Geguritan & Crita Rakyat',
      prompt:
        'Ing teknik maca geguritan, kang diarani "Wicara" supaya para pamiyarsa bisa nangkep isine geguritan kanthi cetha yaiku ....',
      options: [
        'werna klambi adat kang dienggo maca',
        'gerake tangan lan polatan rai panggung',
        'alon cepete irama musik pengiring panggung',
        'kejelasane pangucapan vokal lan konsonan',
      ],
      correctIndex: 3,
      explanation:
        'Wicara (lafal/artikulasi) gegayutan karo cetha orane pangucapan aksara swara (a, i, u, e, o) lan konsonan (t/th, d/dh).',
    },
    {
      id: 'bjw-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Wulangan 3: Geguritan & Crita Rakyat',
      prompt:
        'Gatekna tabel patang unsur maca geguritan (4W) ing ngisor iki! Unsur kang tepat kanggo ngisi titik-titik [Z] tumrap pangrasa sedhih utawa semangat nalika maca yaiku ....',
      questionTable: {
        title: 'Pandhuan Pambiji Maca Geguritan Jawa (4W)',
        subtitle: 'Wulangan 3 Kirtya Basa Kelas VII Jawa Timur',
        illustrationVariant: 'gold',
        headers: ['Unsur 4W', 'Katranagan / Teges Baku'],
        rows: [
          ['Wicara', 'Pangucapane tetembungan lan aksara vokal/konsonan kang cetha'],
          ['Wirama', 'Endhek-dhuwure swara (intonasi), jeda, lan cepet-alone maca'],
          ['[ ... Z ... ]', 'Pangrasa/penghayatan batin (sedhih, gembira, khidmat) cocog isi geguritan'],
          ['Wiraga', 'Polatan rai (mimik/ekspresi) lan obahe awak (gestur) kang wajar'],
        ],
      },
      options: ['Wiyaga', 'Wirasa', 'Wibawa', 'Wiwaha'],
      correctIndex: 1,
      explanation:
        'Wirasa asale saka tembung "rasa", tegese penghayatan batin pamaca geguritan marang swasana sedhih, trenyuh, utawa semangat ing sajroning geguritan.',
    },
    {
      id: 'bjw-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Wulangan 3: Geguritan & Crita Rakyat',
      prompt:
        'Wacanen pethikan geguritan ing ngisor iki!\n"Esuk umun-umun bapa wis tindak menyang sawah,\nNggendhong pacul nantang adheme angin esuk,\nKringet tumetes nyiram lemah panguripan,\nMung kanggo nguripi putra-putri kang lagi sinau."\nTema utama kang dicritakake dening pethikan geguritan kasebut yaiku ....',
      options: [
        'kegiatane siswa melu lomba olahraga ing stadion',
        'kaendahan segara biru ing wektu liburan sekolah',
        'perjuangane wong tuwa golek rejeki kanggo anak',
        'keramean pasar tradisional nalika wayah awan',
      ],
      correctIndex: 2,
      explanation:
        'Geguritan kasebut nggambarake leluhuran semangat bapa tani kang kerja keras wiwit esuk umun-umun demi masa depan putra-putrine.',
    },
    {
      id: 'bjw-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Wulangan 3: Geguritan & Crita Rakyat',
      prompt:
        'Salah sawijining titikan utama crita rakyat nusantara (kalebu legenda ing Jawa Timur) yaiku sipate kang "anonim", tegese ....',
      options: [
        'ora dimangerteni sapa jeneng pangarange',
        'ditulis nganggo aksara latin ing buku cetak',
        'mung nyritakake kedadeyan ing kutha gedhe',
        'ora duwe piwulang budi pekerti babar pisan',
      ],
      correctIndex: 0,
      explanation:
        'Anonim tegese crita rakyat nyebar kanthi lesan saka generasi menyang generasi tanpa dicathet sapa pangriptane kang sepisanan.',
    },
    {
      id: 'bjw-25',
      number: 25,
      chapterId: 'bab-3',
      chapterTitle: 'Wulangan 3: Geguritan & Crita Rakyat',
      prompt:
        'Crita rakyat legendaris saka Jawa Timur kang nyritakake kadadeyan peperangan antarane iwak hiu (Sura) lan baya (Baya) minangka asal-usul jeneng sawijining kutha gedhe yaiku legenda ....',
      options: [
        'Asal-Usul Rawa Pening',
        'Asal-Usul Tlaga Sarangan',
        'Asal-Usul Kutha Surabaya',
        'Asal-Usul Danau Toba',
      ],
      correctIndex: 2,
      explanation:
        'Legenda Sura lan Baya minangka crita rakyat kondhang asal-usule jeneng Kutha Surabaya ing Provinsi Jawa Timur.',
    },
    {
      id: 'bjw-26',
      number: 26,
      chapterId: 'bab-3',
      chapterTitle: 'Wulangan 3: Tembang Macapat & Geguritan',
      prompt:
        'Ing buku Waskito Basa Jawa Kelas VII, Tembang Macapat Gambuh ngemot piwulang luhur lan kaiket paugeran baku. Cacahing wanda (suku kata) saben sapada/larik ing tembang macapat diarani ....',
      options: ['guru gatra tembang', 'guru lagu swara', 'purwakanthi guru', 'guru wilangan'],
      correctIndex: 3,
      explanation:
        'Guru wilangan yaiku cacahing wanda (suku kata) saben sagatra/larik; guru gatra = cacahing larik saben sapada; guru lagu = tibaning swara vokal pungkasan gatra.',
    },
    {
      id: 'bjw-27',
      number: 27,
      chapterId: 'bab-3',
      chapterTitle: 'Wulangan 3: Geguritan & Crita Rakyat',
      prompt:
        'Basa kang endah ing geguritan asring migunakake purwakanthi guru swara utawa guru sastra. Tembung "bapa tani adus kringet" ing geguritan ngemot teges entar (kiasan) kang tegese ....',
      options: [
        'adus nganggo banyu udan ing kali',
        'nyambut gawe kanthi mempeng banget',
        'turu kepenak ing ngisor wit gedhe',
        'dolanan banyu ing pinggir sawah esuk',
      ],
      correctIndex: 1,
      explanation:
        'Tembung entar (makna kiasan) "adus kringet" tegese kerja keras banget nganti ngetokake akeh kringet.',
    },
    {
      id: 'bjw-28',
      number: 28,
      chapterId: 'bab-3',
      chapterTitle: 'Wulangan 3: Geguritan & Crita Rakyat',
      prompt:
        'Nalika maca geguritan kanthi isi swasana sedhih kelangan, polatan rai (ekspresi) lan obahe tangan kang trep karo unsur Wiraga yaiku ....',
      options: [
        'polatan trenyuh lan obah awak tenang wajar',
        'mesem ngguyu cekakakan karo mlumpat dhuwur',
        'maca cepet banget tanpa ndeleng pamirsa',
        'mengo menyang mburi supaya ora katon rai',
      ],
      correctIndex: 0,
      explanation:
        'Wiraga nuntut polatan rai (mimik) lan obahe awak (gestur) tansah selaras karo swasana batin isi geguritan tanpa digawe-gawe.',
    },
    {
      id: 'bjw-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Wulangan 3: Geguritan & Crita Rakyat',
      prompt:
        'Crita rakyat saka Jawa Timur kanthi paraga utama Raden Sidapaksa lan Dewi Sri Tanjung kang mbuktekake kasuciane kanthi banyu kali kang mambu wangi minangka asal-usule daerah ....',
      options: ['Lamongan', 'Ponorogo', 'Banyuwangi', 'Mojokerto'],
      correctIndex: 2,
      explanation:
        'Legenda Sri Tanjung kang nyemplung kali banjur banyune dadi arum wangi ("Banyu Wangi") minangka crita rakyat asal-usul Kabupaten Banyuwangi, Jawa Timur.',
    },
    {
      id: 'bjw-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Wulangan 3: Geguritan & Crita Rakyat',
      prompt:
        'Wacanen pethikan crita rakyat iki!\n"Ing sawijining dina, Sura lan Baya gawe prajanjen wates papan golek pangan. Sura entuk bagean ing segara, dene Baya ing kali. Nanging suwe-suwe Sura mlebu kali kanthi sesidheman amarga iwak ing segara saya entek."\nPitutur luhur utama kang paling pas dijupuk saka tumindake Sura ing crita kasebut yaiku ....',
      options: [
        'kanca cedhak kudu tansah diwenehi tantangan',
        'luwih becik rebutan pangan tinimbang rukun',
        'wates wilayah kudu dilanggar saben wektu',
        'aja nganti mblenjani janji kang wis disepakati',
      ],
      correctIndex: 3,
      explanation:
        'Tumindak mblenjani janji (ingkar janji) mung bakal nuwuhake dredah lan rugi tumrap sakabehe pihak.',
    },
  ],
  quickReviewPoints: [
    'Struktur Teks Tanggapan Dheskriptif: Idhentifikasi → Klasifikasi/Dheskripsi Bagean → Dheskripsi Manfaat/Kesan.',
    'Tembung Lingga = kata dasar (tuku, tulis, sapu); Tembung Andhahan = oleh wuwuhan: ater-ater (dak-/ko-/di-/m-/n-/ny-/ng-), seselan (-in-/-um-), panambang (-i/-ake/-en).',
    'Unggah-ungguh basa: Ngoko Lugu, Ngoko Alus, Krama Lugu, Krama Alus; Krama Inggil (dhahar, sare, tindak, kondur) MUNG kanggo wong liya, dudu awake dhewe ("kula").',
    'Tembang Macapat (Waskito Basa Jawa): kaiket guru gatra (cacah larik), guru wilangan (cacah wanda/suku kata), lan guru lagu (vokal akhir); Gambuh = 7u, 10u, 12i, 8u, 8o.',
    'Geguritan = puisi Jawa bebas (gagrag anyar) tanpa guru gatra/wilangan/lagu; maca nganggo 4W (Wicara, Wirama, Wirasa, Wiraga).',
  ],
  coreRules: [
    {
      title: 'Aturan Emas Krama Alus (Aja Nganti Kliru!)',
      rule: 'Aja nggunakake krama inggil (dhahar, sare, tindak, kondur) kanggo awak dhewe ("kula"). Trepna nedha, tilem, kesah, wangsul kanggo awak dhewe.',
    },
    {
      title: 'Rumus Paugeran Macapat vs Geguritan',
      rule: 'Macapat kaiket Guru Gatra (baris), Guru Wilangan (suku kata), Guru Lagu (vokal akhir). Geguritan iku puisi bebas ora kaiket paugeran kasebut.',
    },
    {
      title: 'Paugeran 4W Maca Geguritan',
      rule: 'Wicara (kejelasan pengucapan), Wirama (irama & intonasi), Wirasa (penghayatan emosi), Wiraga (ekspresi wajah & gerak tubuh).',
    },
  ],
  sasTips: [
    {
      title: 'Cek Subjek Ukara Sadurunge Milih Tembung Krama',
      tip: 'Yen subjeke "Bapak/Ibu/Simbah/Pak Guru", pilih dhahar, sare, kondur, tindak, mundhut. Yen subjeke "Kula", pilih nedha, tilem, wangsul, kesah, tumbas.',
    },
    {
      title: 'Titikake Seselan -in- lan -um- ing Soal Paramasastra',
      tip: 'Seselan tansah manggon ing tengah sawise aksara konsonan kapisan: tulis → tinulis, tindak → tumindak, kelip → kumelip.',
    },
    {
      title: 'Bedakake Geguritan karo Tembang Macapat',
      tip: 'Yen soal nyebut puisi bebas tanpa guru gatra/wilangan/lagu = Geguritan. Yen nyebut pathokan 7u, 10u, 12i, 8u, 8o = Tembang Gambuh (Macapat).',
    },
  ],
  officialSources: [
    {
      title: 'Waskito Basa Jawa SMP/MTs Kelas VII Kurikulum Merdeka (Pegangan Muatan Lokal Sidoarjo)',
      publisher: 'Suparlan, dkk. — Rujukan Sekolah SMP Kabupaten Sidoarjo TA 2026/2027',
      url: 'https://dindik.jatimprov.go.id/',
      description: 'Buku paket pendamping wajib Muatan Lokal Bahasa Jawa Kurikulum Merdeka SMP di Kabupaten Sidoarjo (Narasi, Unggah-Ungguh, Piwulang Macapat Gambuh, & Legenda).',
    },
    {
      title: 'Kirtya Basa Kanggo SMP/MTs Kelas VII (Samsul Hadi, dkk.)',
      publisher: 'Dinas Pendidikan Provinsi Jawa Timur & Balai Bahasa Jatim',
      url: 'https://balaibahasajatim.kemdikbud.go.id/',
      description: 'Buku rujukan utama teks dheskriptif, paramasastra (lingga/andhahan), unggah-ungguh basa, lan geguritan Jawa Timur.',
    },
    {
      title: 'Rangkuman Bahasa Jawa SMP: Unggah-Ungguh, Macapat Gambuh, Seselan, & Geguritan',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping struktur teks deskripsi Jawa, guru gatra-wilangan-lagu macapat, seselan (-in-, -um-), dan perbandingan geguritan.',
    },
    {
      title: 'Materi Bahasa Daerah & Literasi Nusantara (Zenius & Pusmendik)',
      publisher: 'Zenius Education Blog & Pusmendik Kemendikdasmen',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel pendukung pemahaman paribasan, tembung saroja, basa rinengga, serta latihan soal cerita dan tabel unggah-ungguh basa.',
    },
  ],
};
