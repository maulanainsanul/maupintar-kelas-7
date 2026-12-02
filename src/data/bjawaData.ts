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
      title: 'Wulangan 1: Teks Tanggapan Dheskriptif',
      subtitle: 'Struktur Teks Dheskriptif Panggonan Wisata, Tembung Lingga, lan Tembung Andhahan',
      summary:
        'Teks tanggapan dheskriptif yaiku teks kang nggambarake sawijining obyek, panggonan, utawa kahanan kanthi rinci satemah pamaca kaya-kaya bisa nyawang, krungu, lan ngrasakake dhewe obyek kasebut.',
      numberedPoints: [
        {
          heading: '1. Pangerten lan Titikan Teks Tanggapan Dheskriptif',
          detail:
            'Teks tanggapan dheskriptif njlentrehake ciri-ciri fisik obyek (rupa, ukuran, swasana, warna, ambu) kanthi cetha. Ing Jawa Timur lan Sidoarjo, tuladhane nggambarake Pulo Lusi (Pulau Lumpur Sidoarjo), Candhi Pari ing Porong, Museum Mpu Tantular, utawa Gunung Bromo.',
        },
        {
          heading: '2. Struktur Baku Teks Tanggapan Dheskriptif (Kirtya Basa VII)',
          detail:
            'Teks dheskriptif kaperang dadi telung bagean utama: (1) Idhentifikasi (pambuka kang ngenalake jeneng, panggonan, lan gambaran umum obyek), (2) Klasifikasi / Dheskripsi Bagean (nggambarake perincian saben bagean obyek kanthi cetha lumantar panca indra), lan (3) Dheskripsi Manfaat / Kesan (panutup kang ngrembug guna utawa kesan marang obyek).',
        },
        {
          heading: '3. Tembung Lingga (Kata Dasar) lan Tembung Andhahan (Kata Berimbuhan)',
          detail:
            'Tembung lingga yaiku tembung kang durung owah saka asale (tuladha: tuku, tulis, gambar, pangan, jupuk). Tembung andhahan yaiku tembung kang wis owah saka asale amarga oleh wuwuhan (imbuhan): ater-ater (awalan: dak-, ko-, di-, m-, n-, ny-, ng-, ka-, ke-, sa-, pa-), seselan (sisipan: -um-, -in-, -el-, -er-), utawa panambang (akhiran: -i, -ake, -en, -an, -ku, -mu, -e). Tuladha: tulis + ater-ater n- → nulis; tulis + seselan -in- → tinulis; gambar + ater-ater di- + panambang -ake → digambarake.',
        },
      ],
      visualTables: [
        {
          title: 'Tuladha Jinis Wuwuhan (Imbuhan) Basa Jawa ing Tembung Andhahan',
          caption: 'Pandhuan paramasastra adhedhasar buku muatan lokal Kirtya Basa Kelas VII Dinas Pendidikan Jawa Timur.',
          illustrationType: 'jawadeskripsi',
          headers: ['Jinis Wuwuhan & Konsep', 'Pangerten Baku (Kirtya Basa Jatim)', 'Ciri-Ciri & Paugeran Paramasastra', 'Tuladha Tembung & Trik SAS'],
          rows: [
            ['Ater-ater Hanuswara', 'Awalan swara irung (nasal) kang ngowahi tembung kriya tanduk', 'Wujud imbuhan: m-, n-, ny-, ng- manggon ing ngarep tembung', 'nulis (n + tulis), nyapu (ny + sapu), nggambar (ng + gambar)'],
            ['Ater-ater Tri Purusa', 'Awalan sesulih purusa (wong kapisan, kapindho, katelu)', 'Wujud imbuhan: dak- (aku), ko- (kowe), di- (dheweke/kriya tanggap)', 'dakwaca (dak + waca), kokjupuk (ko + jupuk), dituku (di + tuku)'],
            ['Seselan (Sisipan)', 'Wuwuhan kang diseselake ing satengahing tembung lingga', 'Wujud imbuhan: -in-, -um-, -el-, -er- sawise konsonan kapisan', 'tinulis (t + in + ulis), tumindak (t + um + indak), kumelip'],
            ['Panambang (Akhiran)', 'Wuwuhan kang dipasang ing mburine tembung lingga', 'Wujud imbuhan: -i, -ake, -en, -an, -na manggon ing pungkasan', 'jupuken (jupuk + en), wacakake (waca + ake), tulisan (tulis + an)'],
            ['Struktur Dheskripsi', 'Urutan bagean baku teks tanggapan dheskriptif', 'Kaperang dadi: Idhentifikasi → Klasifikasi/Bagean → Simpulan/Kesan', 'Candhi Pari Porong Sidoarjo digambarake bagean bata abang Majapahit'],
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
      goldenRuleTitle: 'Kaidah Emas Bab 1: Struktur Dheskripsi & Lingga-Andhahan',
      goldenRuleText:
        'Struktur Teks Dheskripsi: Idhentifikasi → Klasifikasi/Dheskripsi Bagean → Dheskripsi Manfaat/Kesan. Yen nemokake ater-ater (ngarep), seselan (tengah: -in-/-um-), utawa panambang (mburi), kuwi mesthi Tembung Andhahan!',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Wulangan 2: Crita Pengalaman & Unggah-Ungguh Basa',
      subtitle: 'Ngoko Lugu, Ngoko Alus, Krama Lugu, lan Krama Alus (Inggil)',
      summary:
        'Wulangan iki ngajarake tata krama wicara (unggah-ungguh basa Jawa) nalika nyeritake pengalaman pribadi marang kanca sabaya, wong tuwa, utawa guru kanthi basa kang bener lan santun.',
      numberedPoints: [
        {
          heading: '1. Ngoko Lugu lan Ngoko Alus',
          detail:
            'Ngoko Lugu kabeh tembunge nganggo tembung ngoko tanpa campuran krama, digunakake kanca raket utawa wong tuwa marang bocah cilik (tuladha: "Kowe mau lunga menyang pasar tuku apa?"). Ngoko Alus nggunakake basa ngoko kacampur tembung krama inggil tumrap wong sing diajeni (ora oleh kanggo awake dhewe), digunakake marang kanca kang luwih tuwa utawa sadulur sing diajeni (tuladha: "Pakdhe arep tindak menyang Surabaya jam pira?").',
        },
        {
          heading: '2. Krama Lugu lan Krama Alus (Krama Inggil)',
          detail:
            'Krama Lugu tembunge kabeh krama madya/lugu tanpa krama inggil, kanggo wong kang durung kulina utawa bakul marang wong tuku (tuladha: "Sampeyan badhe kesah dhateng pundi?"). Krama Alus kabeh tembunge krama dicampur krama inggil tumrap wong sing diajeni (nanging kanggo awake dhewe tetep nganggo krama lugu/andhap, tuladha: "Ibu sampun kondur saking kantor, dene kula nembe wangsul saking sekolah").',
        },
        {
          heading: '3. Paugeran Penting: Tembung Krama Inggil Ora Kanggo Awake Dhewe',
          detail:
            'Kesalahan kang kerep metu ing soal ujian yaiku nggunakake tembung krama inggil (tuladha: dhahar, sare, tindak, kondur, siram, mundhut) kanggo awake dhewe ("kula"). Sing bener: kanggo wong liya sing diajeni = dhahar/sare/tindak/kondur; kanggo awake dhewe ("kula") = nedha/tilem/kesah/wangsul.',
        },
      ],
      visualTables: [
        {
          title: 'Bedane Tembung Ngoko, Krama Lugu (Kanggo Dhewe), lan Krama Inggil (Kanggo Wong Tuwa/Guru)',
          caption: 'Tabel unggah-ungguh basa Jawa baku adhedhasar Modul Kirtya Basa Jawa Timur.',
          illustrationType: 'unggahungguh',
          headers: ['Tingkat Unggah-Ungguh', 'Pangerten Baku (Modul Kirtya Basa)', 'Ciri-Ciri Trap-Trapan & Subjek Bener', 'Tuladha Ukara & Trap SAS'],
          rows: [
            ['Ngoko Lugu', 'Basa Jawa lugu tanpa kacampuran tembung krama babar pisan', 'Kanggo kanca akrab, sapadha-padha, utawa wong tuwa marang bocah', '"Kowe sesuk apa sida melu sinau kelompok ing omahe Budi?"'],
            ['Ngoko Alus', 'Basa ngoko kacampuran tembung krama inggil kanggo ngurmati wong liya', 'Tembung sesulih kowe dadi panjenengan, kriya dadi krama inggil', '"Panjenengan mau apa wis dhahar sega rawon ing kantin sekolah?"'],
            ['Krama Lugu (Madya)', 'Basa krama kang tembunge lugu kabeh tanpa tembung krama inggil', 'Kanggo marang wong anyar dikenal utawa bakul marang panuku', '"Sampeyan badhe kesah dhateng pundi numpak sepedha montor?"'],
            ['Krama Alus (Inggil)', 'Basa krama alus pakurmatan dhuwur marang wong tuwa utawa guru', 'Tembung krama inggil MUNG kanggo wong liya, dudu awake dhewe', '"Bapak nembe kondur saking kantor, dene kula nembe wangsul sekolah"'],
            ['Paugeran "Kula" vs Wong Tuwa', 'Kaidah trapsila: awake dhewe ora pareng ngurmati awake dhewe', 'Awake dhewe nganggo tembung andhap (nedha, tilem, kesah, wangsul)', '"Kula nedha sekul" (bener) vs "Kula dhahar sekul" (kliru total)'],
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
        'Aja nganti kliru! Tembung dhahar, sare, tindak, kondur, siram, mundhut kuwi Krama Inggil kanggo wong tuwa, guru, utawa wong sing diajeni. Kanggo awake dhewe ("kula") tetep nganggo: nedha, tilem, kesah, wangsul, adus, tumbas.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Wulangan 3: Tembang Piwulang, Geguritan, & Crita Rakyat',
      subtitle: 'Tembang Macapat (Gambuh: Guru Gatra/Wilangan/Lagu), Geguritan 4W, lan Legenda Jawa Timur',
      summary:
        'Miturut buku Waskito Basa Jawa lan Kirtya Basa, wulangan iki ngrembug Tembang Macapat minangka piwulang luhur kang kaiket paugeran guru gatra, wilangan, lan lagu; Geguritan (puisi bebas 4W); saha Crita Rakyat Jawa Timur.',
      numberedPoints: [
        {
          heading: '1. Teks Piwulang Tembang Macapat (Gambuh) vs Geguritan Bebas',
          detail:
            'Ing buku Waskito Basa Jawa Kurikulum Merdeka Sidoarjo, tembang piwulang (Serat Wulangreh) nggunakake Tembang Macapat kang kaiket telung paugeran: Guru Gatra (cacahing gatra/larik saben sapada), Guru Wilangan (cacahing wanda/suku kata saben gatra), lan Guru Lagu (dhong-dhinging swara vokal pungkasan gatra). Tuladhane Tembang Gambuh nduweni paugeran: 7u, 10u, 12i, 8u, 8o (5 gatra). Kosok baline, Geguritan yaiku puisi Jawa gagrag anyar kang mardika tanpa kaiket guru gatra, wilangan, lan lagu, nanging tetep ngutamakake pilihan tembung endah (purwakanthi).',
        },
        {
          heading: '2. Patang Perangan Penting Maca Geguritan (4W)',
          detail:
            'Nalika maca geguritan ing ngarep kelas, siswa kudu nggatekake: (1) Wicara (pocapan vokal lan konsonan kang cetha ora groyok), (2) Wirama (irama, alon-cepete, lan endhek-dhuwure swara/intonasi), (3) Wirasa (pangrasa utawa penghayatan isi geguritan: sedhih, bungah, semangat), lan (4) Wiraga (polatan rai/ekspresi lan obahe awak kang salaras).',
        },
        {
          heading: '3. Crita Rakyat (Dongeng/Legenda) Jawa Timur lan Pitutur Luhur',
          detail:
            'Crita rakyat yaiku crita turun-temurun saka masyarakat daerah kang ora dimangerteni sapa pangarange (anonim). Tuladha crita rakyat ing Jawa Timur yaiku Asal-Usul Kutha Surabaya (Sura lan Baya), Asal-Usul Banyuwangi (Sri Tanjung), Reog Ponorogo, lan Andhe-Andhe Lumut. Saben crita ngemot unsur intrinsik (tema, paraga lan watake, latar, alur, lan amanat/piwulang becik).',
        },
      ],
      visualTables: [
        {
          title: 'Paugeran Tembang Macapat, Geguritan (4W), & Crita Rakyat Jawa Timur',
          caption: 'Materi Wulangan 3 Buku Waskito Basa Jawa (Kurikulum Merdeka Sidoarjo) & Kirtya Basa Dindik Jatim.',
          illustrationType: 'unggahungguh',
          headers: ['Bab / Unsur Sastra Jawa', 'Pangerten Baku (Waskito & Kirtya Basa)', 'Ciri-Ciri & Paugeran Pokok', 'Tuladha Nyata & Pitutur Luhur SAS'],
          rows: [
            ['Tembang Macapat (Gambuh)', 'Puisi tembang Jawa tradisional kang kaiket paugeran baku', 'Guru Gatra (baris), Guru Wilangan (suku kata), Guru Lagu (vokal akhir): 7u,10u,12i,8u,8o', 'Serat Wulangreh ngemot piwulang luhur supados tansah andhap asor'],
            ['Geguritan & 4W', 'Puisi Jawa gagrag anyar bebas tanpa kaiket paugeran macapat', 'Maca nggatekake 4W: Wicara (lafal), Wirama (intonasi), Wirasa (jiwa), Wiraga (mimik)', 'Geguritan tema ibu diwaca alus (wirama) lan polatan khidmat (wiraga)'],
            ['Crita Rakyat Sura & Baya', 'Crita fabel-legenda anonim asal mula jeneng Kutha Surabaya', 'Kewan hiu Sura lan baya Baya rebutan mangsa ing kali & segara', 'Piwulang luhur: aja serakah, tansah netepi janji, lan njaga karukunan'],
            ['Legenda Sri Tanjung', 'Crita asal-usul kutha Banyuwangi Jawa Timur', 'Patih Sidapaksa salah tampa marang kasetyane garwane Dewi Sri Tanjung', 'Piwulang luhur: aja gampang kena hasutan utawa fitnah tanpa bukti'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Nggatekake Wirasa Nalika Maca Geguritan Tema Ibu',
          exampleText:
            'Nalika maca larik "Ibu, pangorbananmu tan bisa dakwales nganggo emas...", siswa maca kanthi swara alus, jero, lan polatan kurmat.',
          sasApplication:
            'Keselarasan rasa sedhih/khidmat karo swara lan rai kasebut diarani Wirasa lan Wiraga.',
        },
        {
          caseTitle: 'Amanat Crita Sura lan Baya',
          exampleText:
            'Iwak hiu Sura lan baya Baya padha rebutan papan golek pangan amarga padha-padha mblenjani janji wates wilayah kali lan segara.',
          sasApplication:
            'Amanat crita rakyat iki ngelingake supaya tansah netepi janji lan ngendhani sipat serakah kang nuwuhake pasulayan.',
        },
      ],
      goldenRuleTitle: 'Kaidah Emas Bab 3: Paugeran 4W Geguritan & Amanat Crita Rakyat',
      goldenRuleText:
        'Maca geguritan kudu ngugemi 4W: Wicara (pocapan cetha), Wirama (intonasi/irama), Wirasa (penghayatan rasa), lan Wiraga (ekspresi rai & gerak awak). Geguritan iku puisi bebas ora kaiket guru gatra/wilangan/lagu.',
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
