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
    'Modul resmi English for Nusantara Kelas 7 Semester Ganjil: Chapter 1 About Me (Greetings, Self-Introduction, Hobbies), Chapter 2 Culinary and Me (Food, Texture, Recipes), & Chapter 3 Home Sweet Home (Rooms, Things at Home, Prepositions).',
  chapters: [
    {
      id: 'bab-1',
      number: 1,
      title: 'Chapter 1: About Me',
      subtitle: 'Greetings, Introducing Oneself & Others, Pronouns, and Hobbies',
      summary:
        'Siswa mempelajari cara menyapa secara sopan, memperkenalkan jati diri (nama, usia, asal sekolah, hobi), menggunakan kata ganti (pronouns) dan to be (am/is/are) secara tepat.',
      numberedPoints: [
        {
          heading: '1. Greetings, Leave-Taking, and Expressions of Politeness',
          detail:
            'Sapaan umum meliputi "Good morning" (pagi hingga pukul 12.00), "Good afternoon" (siang pukul 12.00–18.00), "Good evening" (sore/malam untuk menyapa), dan "Good night" (pamit hendak tidur). Ungkapan berpisah mencakup "Goodbye", "See you later", atau "See you tomorrow".',
        },
        {
          heading: '2. Introducing Oneself and Others',
          detail:
            'Memperkenalkan diri menggunakan pola: "Hello, my name is Galang. I am 13 years old. I live in Sidoarjo. My hobby is cycling." Untuk memperkenalkan teman kepada orang lain, gunakan "This is my friend, Monita. She likes reading comics."',
        },
        {
          heading: '3. Subject Pronouns, Possessive Adjectives, and Verb "To Be"',
          detail:
            'Pasangan subjek dan "to be" dalam Simple Present Tense: I → am (possessive: my), You / We / They → are (your / our / their), He / She / It → is (his / her / its). Contoh: "Galang is a student. His favorite sport is badminton."',
        },
        {
          heading: '4. Expressing Hobbies and Regular Activities (Simple Present)',
          detail:
            'Untuk menyatakan hobi atau kebiasaan rutin gunakan Simple Present Tense. Subjek I/You/We/They memakai kata kerja dasar (verb 1), sedangkan subjek orang ketiga tunggal He/She/It menambahkan -s atau -es pada kata kerja (contoh: "She plays the guitar", "He watches movies").',
        },
      ],
      visualTables: [
        {
          title: 'Grammar Matrix: Subject Pronouns, Possessive Adjectives & To Be',
          caption: 'Panduan penggunaan kata ganti dan kata kerja bantu berdasarkan English for Nusantara Class VII.',
          illustrationType: 'english_about',
          headers: ['Subject Pronoun', 'To Be', 'Possessive Adjective', 'Example Sentence'],
          rows: [
            ['I', 'am', 'my', 'I am a seventh grader. My school is in Sidoarjo.'],
            ['You / We / They', 'are', 'your / our / their', 'They are classmates. Their classroom is clean.'],
            ['He (laki-laki)', 'is', 'his', 'He is Galang. His hobby is fishing.'],
            ['She (perempuan)', 'is', 'her', 'She is Monita. Her favorite color is blue.'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Introducing Yourself Clearly',
          exampleText:
            '"Good morning, everyone. Let me introduce myself. My name is Andre. I am twelve years old, and I like playing futsal every Sunday."',
          sasApplication:
            'Perhatikan kesesuaian "I am", "My name is", dan "I like + verb-ing" dalam teks perkenalan.',
        },
        {
          caseTitle: 'Describing a Friend (Third Person Singular)',
          exampleText:
            '"This is Ayu. She comes from East Java. She loves drawing pixel houses and usually practices every afternoon."',
          sasApplication:
            'Subjek "She" wajib memakai akhiran -s/-es pada kata kerja Simple Present ("comes", "loves", "practices").',
        },
      ],
      goldenRuleTitle: 'Golden Rule Chapter 1: Subject-Verb Agreement (-s/-es)',
      goldenRuleText:
        'Ingat pasangan mutlak: I–am, You/We/They–are, He/She/It–is. Dalam kalimat positif Simple Present, subjek tunggal He/She/It/Nama Orang (1 orang) wajib menambah -s/-es pada kata kerja utama ("Galang rides a bike", bukan "Galang ride").',
    },
    {
      id: 'bab-2',
      number: 2,
      title: 'Chapter 2: Culinary and Me',
      subtitle: 'Describing Favorite Food, Taste & Texture, and Simple Recipes',
      summary:
        'Chapter 2 membahas kosakata makanan dan minuman khas Nusantara, kata sifat rasa dan tekstur, ungkapan suka/tidak suka, serta teks prosedur resep masakan sederhana.',
      numberedPoints: [
        {
          heading: '1. Describing Tastes and Textures of Food & Drinks',
          detail:
            'Kosakata rasa (tastes): sweet (manis), salty (asin), sour (asam), bitter (pahit), spicy/hot (pedas), savory (gurih). Kosakata tekstur (textures): crispy/crunchy (renyah), soft (lembut), chewy (kenyal), greasy (berminyak), cold (dingin), warm (hangat).',
        },
        {
          heading: '2. Articles (a / an) and Countable vs Uncountable Nouns',
          detail:
            'Gunakan "a" sebelum kata benda tunggal berbunyi huruf mati (a banana, a glass of iced tea) dan "an" sebelum bunyi huruf vokal (an apple, an omelet). Benda yang tidak bisa dihitung satuan langsung (rice, water, sugar, oil) tidak memakai a/an, melainkan satuan ukur seperti "a bowl of rice" atau "a spoonful of sugar".',
        },
        {
          heading: '3. Asking & Stating Likes and Dislikes',
          detail:
            'Menanyakan kesukaan: "What is your favorite food?" atau "Do you like fried rice?" Jawaban positif: "Yes, I do. I love savory fried rice." Jawaban negatif: "No, I don’t. I don’t like spicy food." Untuk He/She gunakan "Does she like...?" dan "She doesn’t like...".',
        },
        {
          heading: '4. Procedure Text: Recipes (Ingredients & Steps)',
          detail:
            'Teks prosedur resep memiliki struktur: Goal/Title (judul masakan), Ingredients (bahan dan alat), dan Steps (langkah pembuatan). Ciri bahasanya menggunakan action verbs/kalimat perintah (cut, peel, fry, stir, pour) dan kata hubung urutan (first, next, then, after that, finally).',
        },
      ],
      visualTables: [
        {
          title: 'Taste, Texture & Action Verbs in Procedure Text (Recipes)',
          caption: 'Kosakata inti Chapter 2 Culinary and Me dalam buku English for Nusantara.',
          illustrationType: 'english_culinary',
          headers: ['Category', 'English Words', 'Meaning (Indonesian)', 'Sample Use in Sentence'],
          rows: [
            ['Tastes', 'sweet, salty, sour, spicy, savory', 'manis, asin, asam, pedas, gurih', 'Pecel has a savory and spicy peanut sauce.'],
            ['Textures', 'crispy, soft, chewy, juicy', 'renyah, lembut, kenyal, berair', 'Fried tempeh is crispy on the outside.'],
            ['Action Verbs', 'slice, mix, boil, fry, pour', 'mengiris, mencampur, merebus, menggoreng, menuang', 'First, slice the onions and garlic thinly.'],
            ['Connectors', 'first, next, then, finally', 'pertama, berikutnya, lalu, akhirnya', 'Finally, serve the banana fritters warm.'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Reading a Simple Recipe',
          exampleText:
            '"How to Make Iced Lemon Tea: First, brew a tea bag in a cup of hot water. Next, add two teaspoons of sugar and stir well. Then, squeeze half a lemon into the tea. Finally, add some ice cubes and serve cold."',
          sasApplication:
            'Kata "brew", "add", "stir", "squeeze", dan "serve" semuanya berbentuk Verb-1 (imperative verbs) karena berada di awal langkah resep.',
        },
        {
          caseTitle: 'Describing Traditional Sidoarjo Food',
          exampleText:
            '"Lontong Kupang is a famous traditional dish from Sidoarjo. It tastes savory, slightly sweet, and a little spicy when served with chili."',
          sasApplication:
            'Kombinasi nama hidangan dan adjective rasa memudahkan siswa menjawab soal deskripsi makanan.',
        },
      ],
      goldenRuleTitle: 'Golden Rule Chapter 2: Imperative Verbs & a/an',
      goldenRuleText:
        'Di dalam langkah resep (Procedure Text), selalu gunakan Verb-1 murni di awal kalimat (contoh: "Stir the soup", bukan "Stirring"). Gunakan "an" berdasarkan bunyi huruf vokal saat diucapkan (an orange, an hour).',
    },
    {
      id: 'bab-3',
      number: 3,
      title: 'Chapter 3: Home Sweet Home',
      subtitle: 'Rooms in a House, Things at Home, Prepositions of Place, & House Chores',
      summary:
        'Chapter 3 mengajarkan nama-nama ruangan di rumah, benda-benda di setiap ruangan, preposisi tempat (in, on, under, next to, between), penggunaan "There is / There are", serta tugas kebersihan rumah.',
      numberedPoints: [
        {
          heading: '1. Rooms and Parts of the House',
          detail:
            'Ruangan di dalam rumah meliputi: living room (ruang tamu), bedroom (kamar tidur), kitchen (dapur), dining room (ruang makan), bathroom (kamar mandi), garage (garasi), garden/yard (halaman), dan attic/porch (loteng/teras).',
        },
        {
          heading: '2. Using "There is" and "There are"',
          detail:
            '"There is" digunakan untuk benda tunggal (singular) atau uncountable noun, contoh: "There is a sofa in the living room" dan "There is some milk in the fridge." "There are" digunakan untuk benda jamak (plural, lebih dari satu), contoh: "There are three chairs around the dining table."',
        },
        {
          heading: '3. Prepositions of Place (Kata Depan Letak Benda)',
          detail:
            'Preposisi letak menjelaskan posisi benda secara akurat: in (di dalam), on (di atas menempel), under (di bawah), beside / next to (di sebelah), behind (di belakang), in front of (di depan), dan between (di antara dua benda).',
        },
        {
          heading: '4. Talking about Household Chores and Imperative Signs',
          detail:
            'Aktivitas bersih rumah (chores): sweep the floor (menyapu lantai), mop the floor (mengepel), wash the dishes (mencuci piring), water the plants (menyiram tanaman), make the bed (merapikan tempat tidur), dan take out the trash (membuang sampah). Kalimat larangan memakai "Don’t + Verb 1" (contoh: "Don’t litter!").',
        },
      ],
      examples: [
        {
          caseTitle: 'Describing a Bedroom',
          exampleText:
            '"There is a study desk next to my bed. On the desk, there are two notebooks and a lamp. Under the desk, there is a small trash bin."',
          sasApplication:
            'Perhatikan perbedaan "There is a..." (tunggal) vs "There are two..." (jamak) serta ketepatan "next to", "on", dan "under".',
        },
        {
          caseTitle: 'Weekly Chores Schedule',
          exampleText:
            '"Every Saturday morning, Rani sweeps the living room floor and her brother washes the dishes in the kitchen."',
          sasApplication:
            'Menghubungkan jenis pekerjaan rumah dengan ruangan yang sesuai menjadi soal pemahaman bacaan yang umum.',
        },
      ],
      goldenRuleTitle: 'Golden Rule Chapter 3: There is vs There are & Prepositions',
      goldenRuleText:
        'Cek jumlah bendanya: 1 benda → "There is a/an..."; 2 benda atau lebih → "There are two/some/many...". Untuk letak benda: in = di dalam, on = menempel di atas permukaan, under = tepat di bawah.',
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
      options: ['Good afternoon', 'Good morning', 'Good job', 'Good night'],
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
      options: ['ingredients', 'goal', 'steps', 'greetings'],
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
      options: ['living room', 'kitchen', 'bedroom', 'garage'],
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
      options: ['is', 'are', 'am', 'were'],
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
      title: 'English for Nusantara untuk SMP/MTs Kelas VII',
      publisher: 'Ika Lestari Damayanti, dkk. — Kemendikbudristek (SIBI)',
      url: 'https://buku.kemdikbud.go.id/katalog/english-for-nusantara-untuk-smpmts-kelas-vii',
      description: 'Buku Paket Resmi Bahasa Inggris Kelas 7 (Chapter 1 About Me, Chapter 2 Culinary and Me, Chapter 3 Home Sweet Home).',
    },
    {
      title: 'Sistem Informasi Perbukuan Indonesia (SIBI Kemendikbudristek)',
      publisher: 'Pusat Perbukuan Kemendikbudristek',
      url: 'https://buku.kemdikbud.go.id/',
      description: 'Portal resmi unduhan buku siswa dan panduan guru English for Nusantara.',
    },
    {
      title: 'Cambridge Learner’s Dictionary (English Definitions & Usage)',
      publisher: 'Cambridge University Press',
      url: 'https://dictionary.cambridge.org/',
      description: 'Referensi resmi makna, kelas kata, dan pelafalan kosakata bahasa Inggris baku.',
    },
  ],
};
