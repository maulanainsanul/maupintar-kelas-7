import type { SubjectData } from '../types/exam';

export const binggrisSubject: SubjectData = {
  id: 'binggris-7',
  code: 'ENG-7',
  name: 'Bahasa Inggris',
  shortName: 'B. Inggris',
  grade: 'Kelas 7',
  curriculum: 'Kurikulum Merdeka',
  audioLang: 'en-US',
  audioLabel: 'English (US)',
  accentColor: '#6b3fa0',
  pixelBlockTheme: 'amethyst',
  description:
    'Modul resmi English for Nusantara Edisi Revisi Kelas 7 TA 2026/2027 arahan Dindikbud Kab. Sidoarjo: Chapter 1 About Me (Greetings, Self-Introduction, Hobbies), Chapter 2 Culinary and Me (Food, Texture, Recipes), & Chapter 3 Home Sweet Home (Rooms, Things at Home, Prepositions).',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Chapter 1: About Me',
      subtitle: 'Greetings, Introducing Oneself & Others, Describing People, Pronouns, and Hobbies',
      summary:
        'Siswa mempelajari cara menyapa secara sopan, memperkenalkan jati diri dan orang lain, menanyakan informasi dengan WH-Questions, mendeskripsikan ciri fisik serta sifat, dan menggunakan Pronouns, To Be, serta Simple Present Tense secara tepat.',
      numberedPoints: [
        {
          heading: '1. Greetings, Leave-Taking, and Expressions of Politeness',
          detail:
            'Pengertian:\nUngkapan sapaan, perpisahan, dan kesantunan dasar dalam percakapan Bahasa Inggris sehari-hari.\n\nJenis & Waktu Pemakaian:\n1. Good morning: sapaan pagi (pukul 00.00–12.00).\n2. Good afternoon: sapaan siang hingga sore (pukul 12.00–18.00).\n3. Good evening: sapaan sore/malam saat bertemu.\n4. Good night: khusus ucapan perpisahan hendak tidur di malam hari.\n5. Leave-taking: Goodbye, See you later, See you tomorrow.\n6. Politeness: Thank you, You’re welcome, I’m sorry, Excuse me.',
        },
        {
          heading: '2. Introducing Oneself, Others, & WH-Questions',
          detail:
            'Pola Memperkenalkan Diri:\n1. Name & Origin: "Hello, my name is Galang. I come from Kalimantan and I live in Sidoarjo."\n2. Age & School: "I am 13 years old. I study at SMP Negeri Sidoarjo."\n3. Introducing Others: "This is my friend, Monita. She is from East Java."\n\nKata Tanya Identitas (WH-Questions):\n1. What: menanyakan nama/hobi ("What is your name?").\n2. Where: menanyakan asal/alamat ("Where do you live?").\n3. How old: menanyakan usia ("How old are you?").\n4. Who: menanyakan orang ("Who is your favorite athlete?").',
        },
        {
          heading: '3. Describing Physical Appearance & Personality Traits',
          detail:
            'Ciri Fisik (Physical Appearance):\n1. Height & Build: tall (tinggi), short (pendek), slim/thin (langsing), chubby/plump (berisi).\n2. Hair & Face: straight hair (rambut lurus), curly hair (keriting), wavy hair (bergelombang), round face, wearing glasses, hijab.\n3. Skin & Eyes: tan skin, fair skin, dark brown eyes.\n\nSifat Kepribadian (Personality Traits):\n1. Positive: friendly (ramah), kind (baik hati), cheerful (ceria), honest (jujur), polite (sopan), hardworking (rajin).\n2. Other Traits: shy (pemalu), quiet (pendiam), talkative (banyak bicara).',
        },
        {
          heading: '4. Pronouns, To Be, Simple Present Tense, & Adverbs of Frequency',
          detail:
            'Pasangan Pronoun & To Be:\n1. I -> am (object: me, possessive: my).\n2. You / We / They -> are (you/your, us/our, them/their).\n3. He / She / It -> is (him/his, her/her, it/its).\n\nPerbedaan Fungsi:\n1. Subject Pronoun diletakkan sebelum kata kerja ("I like him").\n2. Possessive Adjective wajib diikuti kata benda ("His hobby is cycling").\n\nPola Simple Present (+ / - / ?):\n1. Positif (+): I/You/We/They + Verb-1 ("They play"); He/She/It + Verb-1 + -s/-es ("Galang rides", "Monita watches").\n2. Negatif (-): don’t / doesn’t + Verb-1 murni tanpa -s ("She doesn’t like spicy food").\n3. Tanya (?): Do / Does + Subject + Verb-1? ("Does Galang cycle?").\n4. Adverbs of Frequency: always, usually, often, sometimes, seldom, never.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Grammar Matrix: Pronouns, Describing People & Simple Present (Chapter 1)',
          caption: 'Subject-Verb Agreement, WH-Questions, physical/personality adjectives, and pronouns (English for Nusantara).',
          illustrationType: 'english_about',
          headers: ['Grammar / Topic', 'Definition & Usage (English for Nusantara)', 'Characteristics & Form Rules', 'Example Sentence & SAS Test Focus'],
          rows: [
            [
              'Subject, Object & Possessive',
              'Pengertian:\nKata ganti pelaku, penerima aksi, dan kepemilikan.',
              'Aturan:\n1. Subject sebelum verb (I, you, we, they, he, she, it).\n2. Object setelah verb/preposisi (me, him, her, us, them).\n3. Possessive Adjective wajib + noun (my, your, his, her, its, our, their).',
              '"She loves comics, I know her, and her hobby is drawing."',
            ],
            [
              'To Be & WH-Questions',
              'Pengertian:\nKata hubung identitas/sifat dan kata tanya dasar.',
              'Pasangan To Be:\n1. I -> am.\n2. You/We/They -> are.\n3. He/She/It -> is.\n4. WH-Questions: What (apa), Where (di mana), How old (umur).',
              '"Where is Galang from? He is from Kalimantan and he is 13 years old."',
            ],
            [
              'Describing Appearance & Traits',
              'Pengertian:\nKata sifat untuk menggambarkan fisik dan watak seseorang.',
              'Jenis:\n1. Appearance: tall, curly hair, wearing glasses, tan skin.\n2. Personality: friendly, cheerful, polite, honest, shy.',
              '"Made has short curly hair and he is very friendly to classmates."',
            ],
            [
              'Simple Present (+ / - / ?)',
              'Pengertian:\nTense untuk kebiasaan, hobi, dan fakta sehari-hari.',
              'Ciri-Ciri:\n1. Positif: He/She/It wajib tambah -s/-es pada Verb-1.\n2. Negatif: don’t / doesn’t + Verb-1 murni.\n3. Tanya: Do / Does + Subject + Verb-1.',
              '"Galang rides his bike" vs "She doesn’t like bitter food."',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Textbook Reading: "Galang from Kalimantan" (Chapter 1)',
          exampleText:
            '"Hello, my name is Galang. I am from Kalimantan. I live on Jalan Sumatera. I am thirteen years old. My hobbies are fishing and cycling."',
          sasApplication:
            'Perhatikan kesesuaian "I am", "My name is", "My hobbies are" (jamak), serta kata benda hobi dalam teks asli English for Nusantara.',
        },
        {
          caseTitle: 'Textbook Reading: "Monita & Andre" (Third Person Singular)',
          exampleText:
            '"This is Monita. She has straight black hair and wears glasses. She is cheerful and usually practices cooking on weekends."',
          sasApplication:
            'Subjek tunggal "She" wajib memakai "has", "is", serta akhiran -s/-es pada kata kerja Simple Present ("wears", "practices").',
        },
      ],
      goldenRuleTitle: 'Golden Rule Chapter 1: Subject-Verb Agreement (-s/-es)',
      goldenRuleText:
        'Aturan Utama:\n1. Pasangan mutlak: I–am, You/We/They–are, He/She/It–is.\n2. Kalimat positif Simple Present subjek tunggal He/She/It wajib tambah -s/-es ("Galang rides", bukan "Galang ride").\n3. Setelah don’t/doesn’t/Do/Does, kata kerja kembali ke Verb-1 murni tanpa -s.',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Chapter 2: Culinary and Me',
      subtitle: 'Meals of the Day, Taste & Texture, Quantifiers, Utensils, and Simple Recipes',
      summary:
        'Chapter 2 membahas jenis waktu makan harian, kosakata makanan-minuman Nusantara, kata sifat rasa dan tekstur, artikel & quantifiers, daftar belanja, peralatan masak, serta teks prosedur resep.',
      numberedPoints: [
        {
          heading: '1. Meals of the Day, Favorite Foods, Tastes & Textures',
          detail:
            'Waktu Makan (Meals of the Day):\n1. Breakfast: makan pagi.\n2. Lunch: makan siang.\n3. Dinner / Supper: makan malam.\n4. Snack: camilan di antara waktu makan.\n\nKosakata Rasa (Tastes):\n1. Sweet (manis), Salty (asin), Sour (asam), Bitter (pahit), Spicy/Hot (pedas), Savory (gurih), Plain (tawar).\n\nKosakata Tekstur (Textures):\n1. Crispy/Crunchy (renyah), Soft (lembut), Chewy (kenyal), Greasy/Oily (berminyak), Juicy (berair segar).',
        },
        {
          heading: '2. Articles (a / an), Countable vs Uncountable Nouns, & Quantifiers',
          detail:
            'Penggunaan Artikel:\n1. "a": sebelum bunyi konsonan (a banana, a spoon, a bottle of water).\n2. "an": sebelum bunyi vokal saat diucapkan (an apple, an omelet, an hour).\n\nPerbedaan Kata Benda & Quantifiers:\n1. Countable Nouns (bisa dihitung): memakai jamak -s/-es (tomato -> tomatoes, knife -> knives) dan "many".\n2. Uncountable Nouns (tak terhitung): rice, sugar, oil, flour, salt memakai takaran ("a bowl of rice", "a pinch of salt") dan "much".\n3. Some vs Any: "some" untuk kalimat positif/menawarkan ("I have some eggs"); "any" untuk negatif/tanya ("Do we have any sugar?").',
        },
        {
          heading: '3. Asking Likes/Dislikes & Shopping List Vocabulary',
          detail:
            'Ungkapan Suka/Tidak Suka:\n1. Tanya: "What is your favorite food?" atau "Do you like fried rice?"\n2. Suka: "Yes, I do. I love savory fried rice."\n3. Tidak suka: "No, I don’t. She doesn’t like bitter food."\n\nIstilah Daftar Belanja (Shopping List):\n1. A pack of noodles (sebungkus mi).\n2. A bunch of spinach (seikat bayam).\n3. A bottle of soy sauce (sebotol kecap).\n4. A kilo of sugar (sekilo gula).',
        },
        {
          heading: '4. Procedure Text: Recipes (Goal, Ingredients, Utensils, & Steps)',
          detail:
            'Struktur Teks Prosedur Resep:\n1. Goal / Title: tujuan atau judul hidangan.\n2. Ingredients: bahan dan takaran.\n3. Utensils: peralatan masak (frying pan, knife, spatula, stove, cutting board, bowl, spoon).\n4. Steps: urutan langkah pembuatan.\n\nCiri Kebahasaan Resep:\n1. Imperative Action Verbs (Verb-1): cut, peel, slice, mix, stir, boil, fry, pour, serve.\n2. Sequence Connectors: first, second, next, then, after that, finally.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Taste, Texture, Quantifiers & Recipe Procedure (Chapter 2)',
          caption: 'Vocabulary of Indonesian cuisine, meals, article rules, utensils, and procedure imperative verbs.',
          illustrationType: 'english_culinary',
          headers: ['Culinary Category', 'Definition & Meaning (English for Nusantara)', 'Characteristics & Grammar Usage', 'Sample Sentence & SAS Focus'],
          rows: [
            [
              'Meals, Tastes & Textures',
              'Pengertian:\nWaktu makan harian serta kata sifat rasa dan tekstur makanan.',
              'Jenis:\n1. Meals: breakfast, lunch, dinner, snack.\n2. Tastes: sweet, salty, sour, bitter, spicy, savory, plain.\n3. Textures: crispy/crunchy, soft, chewy, greasy, juicy.',
              '"Galang eats savory fried rice for breakfast and crunchy banana fritters as a snack."',
            ],
            [
              'Articles & Quantifiers',
              'Pengertian:\nKata sandang dan penunjuk jumlah untuk benda terhitung/tak terhitung.',
              'Aturan:\n1. a (bunyi konsonan) vs an (bunyi vokal).\n2. some (positif/tawaran) vs any (negatif/tanya).\n3. many (countable) vs much (uncountable).',
              '"an omelet", "a pinch of salt", "Do we have any sugar?"',
            ],
            [
              'Ingredients & Utensils',
              'Pengertian:\nBahan makanan bertakaran serta alat dapur dalam resep.',
              'Contoh Utensils:\n1. Frying pan (wajan) & Stove (kompor).\n2. Knife & Cutting board (pisau & talenan).\n3. Spatula, Bowl, Spoon, Grater.',
              '"Prepare a frying pan, a spatula, a pack of noodles, and two eggs."',
            ],
            [
              'Procedure Text (Recipe)',
              'Pengertian:\nTeks instruksi berurutan untuk membuat makanan/minuman.',
              'Struktur & Ciri:\n1. Struktur: Goal -> Ingredients/Utensils -> Steps.\n2. Memakai Imperative Verb-1 di awal kalimat.\n3. Urutan: First, Next, Then, Finally.',
              '"First, slice the onions. Next, stir the soup gently."',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Textbook Reading: "Galang’s Favorite Food" (Banana Fritters & Rica-Rica Chicken)',
          exampleText:
            '"Galang loves spicy rica-rica chicken for lunch and crunchy banana fritters (pisang goreng) for his afternoon snack, served with sweet iced tea."',
          sasApplication:
            'Pada bacaan asli English for Nusantara Chapter 2, siswa membedakan meals (lunch/snack), taste (spicy, sweet), dan texture (crunchy/crispy).',
        },
        {
          caseTitle: 'Describing Traditional Sidoarjo Food & Procedure Steps',
          exampleText:
            '"Lontong Kupang tastes savory and slightly spicy. First, boil the clams; next, mix them with petis sauce and garlic."',
          sasApplication:
            'Perhatikan kata kerja perintah Verb-1 ("boil", "mix") dan penghubung urutan ("First", "next") dalam soal prosedur.',
        },
      ],
      goldenRuleTitle: 'Golden Rule Chapter 2: Imperative Verbs, Some/Any, & a/an',
      goldenRuleText:
        'Aturan Utama:\n1. Langkah resep selalu diawali Verb-1 murni ("Stir the soup", bukan "Stirring").\n2. Gunakan "an" berdasar bunyi vokal ("an orange", "an hour"), bukan sekadar huruf awal.\n3. "Some" untuk positif/menawarkan; "Any" untuk kalimat negatif dan tanya.',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Chapter 3: Home Sweet Home',
      subtitle: 'Rooms & Adjectives, There is / There are, Prepositions of Place, & House Chores (3R)',
      summary:
        'Chapter 3 mengajarkan nama ruangan di rumah beserta kata sifatnya, penggunaan "There is / There are", preposisi tempat, tugas kebersihan rumah (household chores), serta pengelolaan sampah 3R.',
      numberedPoints: [
        {
          heading: '1. Rooms, Furniture, & Adjectives Describing a House',
          detail:
            'Ruangan dan Benda Rumah:\n1. Living room: sofa, coffee table, television, carpet, wall clock.\n2. Bedroom: bed, pillow, blanket, wardrobe (lemari pakaian), desk, lamp.\n3. Kitchen: stove, frying pan, refrigerator, sink, trash can.\n4. Dining room: dining table, chairs.\n5. Bathroom: mirror, towel, dipper (gayung), bucket (ember).\n6. Garage & Yard/Porch: car, motorcycle, plants.\n\nKata Sifat Ruangan:\n1. Tidy/Neat (rapi), Clean (bersih), Cozy (nyaman), Spacious (luas).\n2. Messy/Untidy (berantakan), Dirty (kotor), Cramped/Narrow (sempit).',
        },
        {
          heading: '2. Using "There is" and "There are" (+ / - / ?)',
          detail:
            'Pengertian & Aturan:\n1. There is: untuk 1 benda tunggal (singular) atau uncountable noun ("There is a white refrigerator in the kitchen").\n2. There are: untuk 2 benda atau lebih jamak (plural) ("There are three chairs around the dining table").\n3. Bentuk Negatif (-): "There isn’t a TV" / "There aren’t any books".\n4. Bentuk Tanya (?): "Is there a sofa?" / "Are there two pillows?".',
        },
        {
          heading: '3. Prepositions of Place (Posisi Benda)',
          detail:
            'Daftar Preposisi Letak:\n1. In / Inside: di dalam ruangan atau wadah.\n2. On: menempel di atas permukaan (on the table, on the wall).\n3. Above / Over: menggantung di atas tanpa menempel.\n4. Under / Underneath: tepat di bawah benda.\n5. Beside / Next to: di sebelah/samping.\n6. Between: tepat di antara dua benda.\n7. In front of (di depan) vs Behind (di belakang) vs Opposite (berseberangan).',
        },
        {
          heading: '4. Household Chores, 3R Waste Sorting, & Imperative Signs',
          detail:
            'Tugas Kebersihan Rumah (Chores):\n1. Sweep the floor (menyapu) & Mop the floor (mengepel).\n2. Wash the dishes (mencuci piring) & Wipe the table (mengelap meja).\n3. Make the bed (merapikan tempat tidur) & Water the plants (menyiram tanaman).\n4. Take out the trash (membuang sampah).\n\nAksi Pemilahan Sampah (3R — Reduce, Reuse, Recycle):\n1. Memisahkan sampah organik (sisa makanan untuk kompos) dan anorganik (plastik/botol bersih untuk daur ulang).\n2. Kalimat Larangan: Don’t / Do not + Verb-1 ("Don’t litter!", "Don’t forget to turn off the tap!").',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Rooms, Prepositions of Place, & House Chores (Chapter 3)',
          caption: 'Vocabulary of rooms & adjectives, There is vs There are, prepositions, and household chores/3R.',
          illustrationType: 'english_about',
          headers: ['Concept / Vocabulary', 'Definition & Meaning (English for Nusantara)', 'Characteristics & Grammar Rule', 'Example Sentence & SAS Test Focus'],
          rows: [
            [
              'Rooms, Furniture & Adjectives',
              'Pengertian:\nNama ruangan, perabotan, dan kata sifat kondisi rumah.',
              'Jenis:\n1. Living room, bedroom, kitchen, dining room, bathroom.\n2. Adjectives: tidy, clean, cozy, spacious vs messy, dirty, narrow.',
              '"Galang’s bedroom is tidy and cozy with a bed and a study desk."',
            ],
            [
              'There is vs There are',
              'Pengertian:\nUngkapan menyatakan keberadaan benda di suatu tempat.',
              'Aturan:\n1. There is -> benda tunggal (1 item) atau uncountable.\n2. There are -> benda jamak (2+ items).\n3. Negatif/Tanya: There isn’t / Is there / Are there.',
              '"There is a clock on the wall" vs "There are four chairs in the room."',
            ],
            [
              'Prepositions of Place',
              'Pengertian:\nKata depan penunjuk letak benda secara tepat.',
              'Daftar:\n1. in (di dalam) & on (di atas menempel).\n2. above (di atas menggantung) vs under (di bawah).\n3. next to (di sebelah), between (di antara dua), behind (di belakang).',
              '"The cat sleeps under the table and the lamp is next to the bed."',
            ],
            [
              'House Chores, 3R & Signs',
              'Pengertian:\nKegiatan bersih rumah, daur ulang sampah, dan rambu perintah.',
              'Ciri-Ciri:\n1. Chores: sweep, mop, wash dishes, wipe table, water plants.\n2. 3R: pisah sampah organik vs plastik daur ulang.\n3. Prohibition: Don’t + Verb-1.',
              '"Rani sweeps the living room floor and separates plastic bottles for recycling."',
            ],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Textbook Reading: "Galang’s House" (Chapter 3)',
          exampleText:
            '"In Galang’s house, there is a living room with a brown sofa. Next to the living room, there is a dining room and a tidy kitchen."',
          sasApplication:
            'Perhatikan perbedaan "There is a..." (tunggal) vs "There are two..." (jamak) serta ketepatan "next to", "on", dan "under".',
        },
        {
          caseTitle: 'Textbook Reading: "Let’s Clean Up!" (Weekly House Chores & Recycling)',
          exampleText:
            '"Every Saturday morning, Rani sweeps the living room floor, washes the dishes in the kitchen, and puts clean plastic bottles into the recycling bin."',
          sasApplication:
            'Menghubungkan jenis pekerjaan rumah (sweep, mop, wash, recycle) dengan ruangan dan benda yang tepat menjadi fokus soal Chapter 3.',
        },
      ],
      goldenRuleTitle: 'Golden Rule Chapter 3: There is vs There are & Prepositions',
      goldenRuleText:
        'Aturan Utama:\n1. Cek jumlah bendanya: 1 benda -> "There is a/an..."; 2 benda atau lebih -> "There are two/some/many...".\n2. Bedakan letak: in = di dalam, on = menempel di atas permukaan, above = menggantung di atas, under = tepat di bawah.',
    },
  ],
  questions: [
    {
      id: 'eng-1',
      number: 1,
      chapterId: 'bab-1',
      chapterTitle: 'Chapter 1: About Me',
      prompt:
        'Bima meets his English teacher, Miss Rina, at the school gate at 07.15 a.m. What is the most polite greeting for Bima to say?',
      options: [
        'Good night, Miss Rina.',
        'Good morning, Miss Rina.',
        'Good evening, Miss Rina.',
        'Good afternoon, Miss Rina.',
      ],
      correctIndex: 1,
      explanation:
        'At 07.15 a.m. (in the morning before 12.00 p.m.), the correct and polite English greeting is "Good morning".',
    },
    {
      id: 'eng-2',
      number: 2,
      chapterId: 'bab-1',
      chapterTitle: 'Chapter 1: About Me',
      prompt:
        'Read the short introduction below!\n"Hello, my name is Galang. ... come from Kalimantan, and ... favorite sport is cycling every weekend."\nWhich pair of words best completes the blank spaces?',
      options: ['He — his', 'My — I', 'I — my', 'We — his'],
      correctIndex: 2,
      explanation:
        'Before a verb ("come"), we need the subject pronoun "I". Before a noun phrase ("favorite sport"), we need the possessive adjective "my".',
    },
    {
      id: 'eng-3',
      number: 3,
      chapterId: 'bab-1',
      chapterTitle: 'Chapter 1: About Me',
      prompt:
        'Choose the grammatically correct sentence using Simple Present Tense to describe Monita’s regular hobby!',
      options: [
        'Monita reads comic books every night.',
        'Monita read comic books every night.',
        'Monita are reading comics every night.',
        'Monita reading comic books every night.',
      ],
      correctIndex: 0,
      explanation:
        'In Simple Present Tense, a singular third-person subject ("Monita" = She) requires adding "-s" to the verb ("reads").',
    },
    {
      id: 'eng-4',
      number: 4,
      chapterId: 'bab-1',
      chapterTitle: 'Chapter 1: About Me',
      prompt:
        'Sinta wants to introduce her new classmate, Andre, to her cousin Dika. What is the best expression for Sinta to say?',
      options: [
        'Andre, how old is your bicycle?',
        'Andre, where did you buy this?',
        'Dika, please close the front door.',
        'Dika, this is my friend Andre.',
      ],
      correctIndex: 3,
      explanation:
        'To introduce someone else to another person, we commonly use "This is..." followed by the person’s relationship and name.',
    },
    {
      id: 'eng-5',
      number: 5,
      chapterId: 'bab-1',
      chapterTitle: 'Chapter 1: About Me',
      prompt:
        'Look at the student identity card table below! Based on the profile, which statement is TRUE about Lestari?',
      questionTable: {
        title: 'SMPN Student Profile Card — Class VII-C',
        subtitle: 'English for Nusantara Chapter 1 Practice',
        illustrationVariant: 'lapis',
        headers: ['Field', 'Information'],
        rows: [
          ['Full Name', 'Lestari Putri'],
          ['Age & Origin', '13 years old, Sidoarjo'],
          ['Hobbies', 'Painting and playing badminton'],
          ['Favorite Subject', 'Natural Science (IPA)'],
        ],
      },
      options: [
        'She lives in Surabaya and plays football.',
        'She is fourteen and dislikes badminton.',
        'She is thirteen and enjoys painting.',
        'She comes from Bali and loves music.',
      ],
      correctIndex: 2,
      explanation:
        'According to the profile table, Lestari is 13 years old, comes from Sidoarjo, and her hobbies are painting and playing badminton.',
    },
    {
      id: 'eng-6',
      number: 6,
      chapterId: 'bab-1',
      chapterTitle: 'Chapter 1: About Me',
      prompt:
        'Rafi and Edo are in the same class at SMP Merdeka. Complete the sentence: "Rafi and Edo ... classmates, and ... hobby is robotics."',
      options: ['is — our', 'are — their', 'am — his', 'are — its'],
      correctIndex: 1,
      explanation:
        'Two people ("Rafi and Edo" = They) require "are" as the verb "to be" and "their" as the possessive adjective.',
    },
    {
      id: 'eng-7',
      number: 7,
      chapterId: 'bab-1',
      chapterTitle: 'Chapter 1: About Me',
      prompt:
        'Read the dialogue:\nNadia: "Good evening, Uncle. I am sleepy now. I am going to bed."\nUncle: "..., Nadia. Have a nice dream!"\nWhich leave-taking phrase correctly completes the dialogue?',
      options: ['Good afternoon', 'Good morning', 'Good evening', 'Good night'],
      correctIndex: 3,
      explanation:
        '"Good night" is used in English as a farewell/leave-taking expression when someone is parting at night or going to bed.',
    },
    {
      id: 'eng-8',
      number: 8,
      chapterId: 'bab-1',
      chapterTitle: 'Chapter 1: About Me',
      prompt:
        'Which question is used to ask specifically about the location where a new classmate lives?',
      options: [
        'Where do you live now?',
        'What is your favorite meal?',
        'How many brothers have you?',
        'When does the class start?',
      ],
      correctIndex: 0,
      explanation:
        '"Where do you live?" asks for a person’s residential address or hometown.',
    },
    {
      id: 'eng-9',
      number: 9,
      chapterId: 'bab-1',
      chapterTitle: 'Chapter 1: About Me',
      prompt:
        'Read the passage carefully!\n"My name is Pak Edo. He is my father. He works as a farmer and always wakes up at five o’clock. He does not like loud music, so he enjoys quiet mornings in the garden."\nWhy does the father enjoy quiet mornings in the garden?',
      options: [
        'Because he works at a noisy factory',
        'Because he dislikes loud music sound',
        'Because he wakes up at noon',
        'Because he sells radios every morning',
      ],
      correctIndex: 1,
      explanation:
        'The passage clearly states: "He does not like loud music, so he enjoys quiet mornings in the garden."',
    },
    {
      id: 'eng-10',
      number: 10,
      chapterId: 'bab-2',
      chapterTitle: 'Chapter 2: Culinary and Me',
      prompt:
        'Monita eats freshly fried banana fritters (pisang goreng) from the canteen. They are crunchy outside and sweet inside. Which word means "renyah" in English?',
      options: ['bitter', 'sour', 'salty', 'crispy'],
      correctIndex: 3,
      explanation:
        '"Crispy" (or "crunchy") describes food texture that makes a pleasant snapping sound when bitten, meaning "renyah" in Indonesian.',
    },
    {
      id: 'eng-11',
      number: 11,
      chapterId: 'bab-2',
      chapterTitle: 'Chapter 2: Culinary and Me',
      prompt:
        'Choose the sentence that uses the indefinite articles "a" and "an" accurately for food items!',
      options: [
        'She brings an banana and a orange.',
        'She brings a apple and an sandwich.',
        'She brings an apple and a sandwich.',
        'She brings a omelet and an rice.',
      ],
      correctIndex: 2,
      explanation:
        '"An" is used before singular nouns starting with a vowel sound ("an apple"), while "a" precedes consonant sounds ("a sandwich").',
    },
    {
      id: 'eng-12',
      number: 12,
      chapterId: 'bab-2',
      chapterTitle: 'Chapter 2: Culinary and Me',
      prompt:
        'Look at the table of ingredients and steps below! Which action verb is MOST suitable to fill the blank step [X]?',
      questionTable: {
        title: 'Mini Recipe: Making Sweet Warm Tea',
        subtitle: 'Chapter 2 Procedure Text Practice',
        illustrationVariant: 'gold',
        headers: ['Step Number', 'Cooking Instruction'],
        rows: [
          ['First', 'Boil clean water in a kettle until hot.'],
          ['Next', 'Put one tea bag and two spoons of sugar into a cup.'],
          ['Then', '[ ... X ... ] the hot water carefully into the cup.'],
          ['Finally', 'Stir well with a spoon and serve it warm.'],
        ],
      },
      options: ['Pour', 'Freeze', 'Peel', 'Slice'],
      correctIndex: 0,
      explanation:
        'To transfer liquid (hot water) from a kettle into a cup, the proper English cooking verb is "Pour" (tuangkan).',
    },
    {
      id: 'eng-13',
      number: 13,
      chapterId: 'bab-2',
      chapterTitle: 'Chapter 2: Culinary and Me',
      prompt:
        'Read the short story!\n"After cycling for an hour, Galang felt very hungry. His mother cooked rica-rica chicken with lots of red chilies. Galang drank two glasses of cold iced tea right after eating it because his tongue felt hot."\nBased on the story, what taste did the rica-rica chicken have?',
      options: [
        'It was very sweet and soft.',
        'It was very plain and tasteless.',
        'It was very sour and cold.',
        'It was very spicy and hot.',
      ],
      correctIndex: 3,
      explanation:
        'The clue "cooked with lots of red chilies" and "his tongue felt hot" proves the dish tasted spicy.',
    },
    {
      id: 'eng-14',
      number: 14,
      chapterId: 'bab-2',
      chapterTitle: 'Chapter 2: Culinary and Me',
      prompt:
        'Look at the conversation:\nAyu: "Does your brother like black coffee without sugar?"\nRaka: "No, .... It tastes too bitter for him."\nWhich short answer completes Raka’s reply accurately?',
      options: [
        'he do not',
        'he does not',
        'they do not',
        'she is not',
      ],
      correctIndex: 1,
      explanation:
        'Because the question uses "Does your brother" (singular male = he), the negative short answer is "No, he does not" (or "he doesn’t").',
    },
    {
      id: 'eng-15',
      number: 15,
      chapterId: 'bab-2',
      chapterTitle: 'Chapter 2: Culinary and Me',
      prompt:
        'In a procedure text about "How to Make Fried Rice", the section that lists rice, garlic, eggs, and cooking oil is called the ....',
      options: ['ingredients list', 'main goal title', 'cooking steps', 'opening greeting'],
      correctIndex: 0,
      explanation:
        'In a recipe (procedure text), "Ingredients" lists all food materials required before starting the cooking steps.',
    },
    {
      id: 'eng-16',
      number: 16,
      chapterId: 'bab-2',
      chapterTitle: 'Chapter 2: Culinary and Me',
      prompt:
        'Which food description uses the correct uncountable noun measurement phrase for a traditional Indonesian drink?',
      options: [
        'a slice of iced tea',
        'a loaf of iced tea',
        'a glass of iced tea',
        'a bar of iced tea',
      ],
      correctIndex: 2,
      explanation:
        'Liquids such as iced tea are measured using containers like "a glass of iced tea" or "a cup of tea".',
    },
    {
      id: 'eng-17',
      number: 17,
      chapterId: 'bab-2',
      chapterTitle: 'Chapter 2: Culinary and Me',
      prompt:
        'Before slicing an orange or a mango to make fruit salad, what action verb tells you to remove its outer skin first?',
      options: ['Boil the water', 'Peel the skin', 'Bake the dough', 'Mash the rice'],
      correctIndex: 1,
      explanation:
        '"Peel" means mengupas kulit buah atau sayuran sebelum dipotong atau dimakan.',
    },
    {
      id: 'eng-18',
      number: 18,
      chapterId: 'bab-2',
      chapterTitle: 'Chapter 2: Culinary and Me',
      prompt:
        'Arrange these scrambled recipe steps into a logical sequence!\n1. Finally, serve the omelet on a plate.\n2. First, crack two eggs into a bowl.\n3. Then, fry the mixture in a hot pan.\n4. Next, beat the eggs with a pinch of salt.\nThe best sequence is ....',
      options: ['1 – 2 – 3 – 4', '2 – 3 – 4 – 1', '4 – 2 – 1 – 3', '2 – 4 – 3 – 1'],
      correctIndex: 3,
      explanation:
        'The logical cooking order follows the connectors: First (2: crack eggs) → Next (4: beat eggs) → Then (3: fry mixture) → Finally (1: serve).',
    },
    {
      id: 'eng-19',
      number: 19,
      chapterId: 'bab-2',
      chapterTitle: 'Chapter 2: Culinary and Me',
      prompt:
        'Which adjective best describes the taste of pure dark cocoa powder or unripe papaya leaves?',
      options: ['bitter', 'sweet', 'chewy', 'sticky'],
      correctIndex: 0,
      explanation:
        '"Bitter" means pahit, which describes unsweetened dark cocoa or papaya leaves.',
    },
    {
      id: 'eng-20',
      number: 20,
      chapterId: 'bab-2',
      chapterTitle: 'Chapter 2: Culinary and Me',
      prompt:
        'What is the main communicative purpose of writing a procedure text titled "How to Make Crispy Tempeh"?',
      options: [
        'To invite classmates to a birthday',
        'To describe a friend’s favorite hobby',
        'To tell steps for cooking tempeh',
        'To announce lost items at school',
      ],
      correctIndex: 2,
      explanation:
        'A procedure text aims to explain the sequential steps required to make or do something correctly.',
    },
    {
      id: 'eng-21',
      number: 21,
      chapterId: 'bab-3',
      chapterTitle: 'Chapter 3: Home Sweet Home',
      prompt:
        'Look at the sentence about a bedroom: "... two wooden bookshelves beside the study desk." Which phrase correctly starts the sentence?',
      options: ['There is', 'There has', 'There am', 'There are'],
      correctIndex: 3,
      explanation:
        'Because "two wooden bookshelves" is plural (more than one), we must use "There are".',
    },
    {
      id: 'eng-22',
      number: 22,
      chapterId: 'bab-3',
      chapterTitle: 'Chapter 3: Home Sweet Home',
      prompt:
        'In which room of a house do family members usually gather to cook daily meals using a stove, frying pan, and sink?',
      options: ['the living room', 'the kitchen', 'the bedroom', 'the garage'],
      correctIndex: 1,
      explanation:
        'A kitchen (dapur) is the room equipped with a stove, frying pan, and sink for preparing and cooking meals.',
    },
    {
      id: 'eng-23',
      number: 23,
      chapterId: 'bab-3',
      chapterTitle: 'Chapter 3: Home Sweet Home',
      prompt:
        'Read the room description!\n"In our living room, a cozy sofa stands right against the wall. A wooden coffee table stands in front of the sofa, and a colorful rug lies underneath the coffee table. A wall clock hangs right above the sofa."\nBased on the text, where is the colorful rug located?',
      options: [
        'Above the wooden coffee table',
        'Behind the wall clock frame',
        'Underneath the wooden coffee table',
        'Inside the kitchen cabinet drawer',
      ],
      correctIndex: 2,
      explanation:
        'The passage states directly: "a colorful rug lies underneath (under) the coffee table."',
    },
    {
      id: 'eng-24',
      number: 24,
      chapterId: 'bab-3',
      chapterTitle: 'Chapter 3: Home Sweet Home',
      prompt:
        'Look at the weekly house chores table below! What chore does Galang do every Sunday morning?',
      questionTable: {
        title: 'Family Weekend Chores Schedule',
        subtitle: 'Chapter 3 Home Sweet Home',
        illustrationVariant: 'emerald',
        headers: ['Family Member', 'Room / Area', 'Assigned Chore'],
        rows: [
          ['Galang', 'Front Yard & Garden', 'Water the plants and sweep dry leaves'],
          ['Sinta', 'Dining Room', 'Wipe the table and wash the dishes'],
          ['Father', 'Garage', 'Wash the motorcycle and arrange tools'],
        ],
      },
      options: [
        'Waters the plants outside house',
        'Wipes the dining table cleanly',
        'Washes the motorcycle in garage',
        'Mops the bathroom floor alone',
      ],
      correctIndex: 0,
      explanation:
        'From the schedule table, Galang is assigned to the Front Yard & Garden to water the plants and sweep dry leaves.',
    },
    {
      id: 'eng-25',
      number: 25,
      chapterId: 'bab-3',
      chapterTitle: 'Chapter 3: Home Sweet Home',
      prompt:
        'The red dictionary sits neatly right in the middle between the English textbook and the pencil case. Which preposition best completes: "The red dictionary is ... the textbook and the pencil case"?',
      options: ['under', 'behind', 'between', 'inside'],
      correctIndex: 2,
      explanation:
        '"Between" is the exact preposition used when an object is positioned in the middle of two other things.',
    },
    {
      id: 'eng-26',
      number: 26,
      chapterId: 'bab-3',
      chapterTitle: 'Chapter 3: Home Sweet Home',
      prompt:
        'Notice the sign on the school garden wall: "Keep the yard clean. ... throw plastic wrappers on the grass!" Which negative imperative fits the blank?',
      options: ['Have not', 'Does not', 'Are not', 'Do not'],
      correctIndex: 3,
      explanation:
        'Negative imperative sentences (prohibitions) in English always start with "Do not" (or "Don’t") followed by Verb-1.',
    },
    {
      id: 'eng-27',
      number: 27,
      chapterId: 'bab-3',
      chapterTitle: 'Chapter 3: Home Sweet Home',
      prompt:
        'Which household chore means "mengepel lantai" in Indonesian?',
      options: [
        'sweep the floor',
        'mop the floor',
        'make the bed',
        'iron the shirt',
      ],
      correctIndex: 1,
      explanation:
        '"Sweep the floor" means menyapu lantai, whereas "mop the floor" means mengepel lantai menggunakan kain pel basah.',
    },
    {
      id: 'eng-28',
      number: 28,
      chapterId: 'bab-3',
      chapterTitle: 'Chapter 3: Home Sweet Home',
      prompt:
        'Look at the sentence: "There ... a white refrigerator in the corner of our kitchen." Which verb completes the sentence?',
      options: ['is standing', 'are standing', 'am standing', 'were standing'],
      correctIndex: 0,
      explanation:
        '"A white refrigerator" is a singular countable noun, so it takes the singular present verb "is".',
    },
    {
      id: 'eng-29',
      number: 29,
      chapterId: 'bab-3',
      chapterTitle: 'Chapter 3: Home Sweet Home',
      prompt:
        'Why is it important to separate organic food scraps from dry plastic bottles before taking out the house trash?',
      options: [
        'So flies gather inside kitchen',
        'So trash bags become heavier',
        'So recyclable plastic stays clean',
        'So the floor stays wet',
      ],
      correctIndex: 2,
      explanation:
        'Separating organic waste from dry plastic makes recycling easier and prevents plastic bottles from getting dirty or smelly.',
    },
    {
      id: 'eng-30',
      number: 30,
      chapterId: 'bab-3',
      chapterTitle: 'Chapter 3: Home Sweet Home',
      prompt:
        'Read the note left by Mother on the fridge!\n"Dear Monita, please wash the dirty plates in the sink after lunch and put the clean spoons inside the drawer. Don’t forget to turn off the kitchen light before studying. Love, Mom."\nWhat must Monita do with the clean spoons?',
      options: [
        'Place them under the sofa',
        'Leave them on the yard',
        'Throw them into the bin',
        'Put them inside the drawer',
      ],
      correctIndex: 3,
      explanation:
        'Mother’s note clearly instructs: "put the clean spoons inside the drawer."',
    },
  ],
  quickReviewPoints: [
    'Greetings: Good morning (pagi), Good afternoon (siang), Good evening (sore/malam menyapa), Good night (pamit tidur).',
    'Subject + To Be: I am, You/We/They are, He/She/It is; Possessives: my, your, our, their, his, her, its.',
    'Simple Present (Subjek He/She/It): kata kerja wajib ditambah -s/-es (she reads, he plays, Monita cooks).',
    'Food tastes & textures: sweet, salty, sour, bitter, spicy, savory, crispy, chewy, soft.',
    'Procedure Text (Recipe) terdiri dari Goal, Ingredients, Steps dan memakai Verb-1 perintah (cut, mix, pour, stir, fry).',
    'There is (tunggal/uncountable) vs There are (jamak); Prepositions: in, on, under, next to, behind, in front of, between.',
  ],
  coreRules: [
    {
      title: 'Subject-Verb Agreement (Simple Present)',
      rule: 'I / You / We / They + Verb 1 (do / don’t). He / She / It + Verb 1 + -s/-es (does / doesn’t).',
    },
    {
      title: 'Imperative Sentences & Prohibitions',
      rule: 'Kalimat perintah langsung diawali Verb 1 ("Wash the plates!"). Kalimat larangan diawali "Don’t + Verb 1" ("Don’t litter!").',
    },
    {
      title: 'Articles "a" vs "an"',
      rule: 'Pakai "a" sebelum bunyi konsonan (a spoon, a uniform) dan "an" sebelum bunyi vokal (an apple, an omelet, an hour).',
    },
  ],
  sasTips: [
    {
      title: 'Cek Subjek Sebelum Memilih Kata Kerja atau To Be',
      tip: 'Jika subjeknya dua nama (contoh: "Galang and Andre"), anggap sebagai "They" sehingga memakai "are", "their", dan kata kerja tanpa -s.',
    },
    {
      title: 'Kenali Kata Kunci Sequence Connectors pada Soal Resep',
      tip: 'Urutan baku resep bahasa Inggris: First → Next → Then / After that → Finally.',
    },
    {
      title: 'Gunakan Audio Native en-US untuk Melatih Pelafalan',
      tip: 'Tekan tombol Bacakan Soal agar terbiasa mendengar intonasi kalimat bahasa Inggris Amerika secara natural.',
    },
  ],
  officialSources: [
    {
      title: 'English for Nusantara untuk SMP/MTs Kelas VII Edisi Revisi (Ika Lestari Damayanti, Yusnita Febrianti, dkk.)',
      publisher: 'Pusat Perbukuan BSKAP Kemendikdasmen (SIBI)',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Buku Paket Resmi Edisi Revisi Terbaru TA 2026/2027 arahan Dindikbud Kab. Sidoarjo (Chapter 1 About Me, Chapter 2 Culinary and Me, Chapter 3 Home Sweet Home).',
    },
    {
      title: 'Rangkuman Bahasa Inggris Kelas 7: Introduction, Pronouns, & Procedure Text',
      publisher: 'Ruangguru Blog (Ruangbelajar SMP)',
      url: 'https://www.ruangguru.com/blog/',
      description: 'Artikel pendamping Simple Present Tense, personal/possessive pronouns, describing food & recipe, serta prepositions of place.',
    },
    {
      title: 'Materi Lengkap Grammar & Vocabulary Bahasa Inggris SMP',
      publisher: 'Zenius Education Blog (zenius.net)',
      url: 'https://www.zenius.net/blog/',
      description: 'Artikel pembahasan kalimat deskriptif ruangan rumah, imperative sentence pada resep, dan penggunaan articles a/an/the.',
    },
    {
      title: 'Portal Latihan Soal Literasi Bahasa Inggris Pusmendik',
      publisher: 'Pusat Asesmen Pendidikan (Pusmendik) Kemendikdasmen',
      url: 'https://pusmendik.kemdikdasmen.go.id/',
      description: 'Referensi soal literasi membaca teks pendek, dialog, dan tabel konteks Nusantara untuk persiapan SAS SMP.',
    },
  ],
};
