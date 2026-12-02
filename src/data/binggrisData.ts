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
      subtitle: 'Greetings, Introducing Oneself & Others, Pronouns, and Hobbies',
      summary:
        'Siswa mempelajari cara menyapa secara sopan, memperkenalkan jati diri (nama, usia, asal sekolah, hobi), menggunakan kata ganti (pronouns) dan to be (am/is/are) secara tepat.',
      numberedPoints: [
        {
          heading: '1. Greetings, Leave-Taking, and Expressions of Politeness',
          detail:
            'Sapaan umum meliputi "Good morning" (pagi hingga pukul 12.00), "Good afternoon" (siang pukul 12.00–18.00), "Good evening" (sore/malam saat bertemu atau menyapa), dan "Good night" (khusus berpamitan hendak tidur/malam). Ungkapan berpisah mencakup "Goodbye", "See you later", "See you tomorrow", serta ungkapan terima kasih dan maaf ("Thank you", "You’re welcome", "I’m sorry").',
        },
        {
          heading: '2. Introducing Oneself and Others (Identity & Origin)',
          detail:
            'Memperkenalkan diri menggunakan pola: "Hello, my name is Galang. I am 13 years old. I come from Kalimantan and I live in Sidoarjo. My hobby is cycling." Untuk memperkenalkan teman kepada orang lain, gunakan: "This is my friend, Monita. She likes reading comics and she is from East Java."',
        },
        {
          heading: '3. Subject Pronouns, Object Pronouns, Possessive Adjectives, & To Be',
          detail:
            'Pasangan lengkap Pronoun dan "to be" Simple Present: I -> am (object: me, possessive: my); You -> are (you / your); We -> are (us / our); They -> are (them / their); He -> is (him / his); She -> is (her / her); It -> is (it / its). Ingat: Subject Pronoun di depan kata kerja ("I like him"), sedangkan Possessive Adjective selalu diikuti kata benda ("His favorite sport").',
        },
        {
          heading: '4. Simple Present Tense (+ / - / ?) & Adverbs of Frequency',
          detail:
            'Simple Present menyatakan kebiasaan/hobi. Kalimat positif (+): I/You/We/They + Verb 1 ("They play football"), sedangkan He/She/It + Verb 1 + -s/-es ("Monita reads comics", "Galang watches TV"). Kalimat negatif (-): don’t / doesn’t + Verb 1 murni tanpa -s ("She doesn’t like spicy food"). Kalimat tanya (?): Do / Does + Subjek + Verb 1? ("Does Galang cycle?"). Keterangan frekuensi: always, usually, often, sometimes, seldom, never.',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Grammar Matrix: Pronouns, To Be & Simple Present (Chapter 1)',
          caption: 'Subject-Verb Agreement rules, pronouns, and sentence patterns based on English for Nusantara Grade 7.',
          illustrationType: 'english_about',
          headers: ['Grammar Concept', 'Definition & Usage (English for Nusantara)', 'Characteristics & Form Rules', 'Example Sentence & SAS Test Focus'],
          rows: [
            ['Subject & Object Pronoun', 'Words replacing nouns as the doer (subject) or receiver (object)', 'Subject before verb (I, you, we, they, he, she, it); Object after verb (me, him, her, us)', '"She loves reading comics and I know her well"'],
            ['Possessive Adjective', 'Words indicating ownership; always followed immediately by a noun', 'my, your, our, their, his (male), her (female), its (thing/animal)', '"His name is Galang and her favorite color is blue"'],
            ['To Be (Simple Present)', 'Linking verb connecting subject with noun, adjective, or origin', 'I -> am; You / We / They -> are; He / She / It -> is', '"I am thirteen years old and they are my classmates"'],
            ['Simple Present (+ / - / ?)', 'Tense expressing daily routine, facts, and personal hobbies', 'He/She/It adds -s/-es in positive; negative uses doesn’t + Verb-1', '"Galang rides his bike to school" vs "She doesn’t like spicy food"'],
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
          caseTitle: 'Textbook Reading: "Monita" (Third Person Singular)',
          exampleText:
            '"This is Monita. She comes from East Java. She loves reading comics and usually practices cooking on weekends."',
          sasApplication:
            'Subjek tunggal "She" wajib memakai akhiran -s/-es pada kata kerja Simple Present ("comes", "loves", "practices").',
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
            'Kosakata rasa (tastes): sweet (manis), salty (asin), sour (asam), bitter (pahit), spicy/hot (pedas), savory (gurih), plain (tawar). Kosakata tekstur (textures): crispy/crunchy (renyah), soft (lembut), chewy (kenyal), greasy/oily (berminyak), juicy (berair segar), cold (dingin), warm (hangat).',
        },
        {
          heading: '2. Articles (a / an), Countable vs Uncountable Nouns, & Quantifiers',
          detail:
            'Gunakan "a" sebelum bunyi konsonan (a banana, a glass of iced tea, a spoon) dan "an" sebelum bunyi vokal (an apple, an omelet, an hour). Benda tak terhitung (rice, water, sugar, oil, flour, salt) memakai takaran ("a bowl of rice", "a pinch of salt") serta Quantifiers: some (kalimat positif/menawarkan), any (kalimat negatif/tanya: "Do we have any sugar?"), many (benda bisa dihitung jamak), dan much (benda tak terhitung). Perhatikan bentuk jamak beraturan/tak beraturan (tomato -> tomatoes, knife -> knives).',
        },
        {
          heading: '3. Asking & Stating Likes and Dislikes',
          detail:
            'Menanyakan kesukaan: "What is your favorite food?" atau "Do you like fried rice?" Jawaban positif: "Yes, I do. I love savory fried rice." Jawaban negatif: "No, I don’t. I don’t like bitter food." Untuk subjek He/She gunakan "Does she like...?" dan "She doesn’t like...".',
        },
        {
          heading: '4. Procedure Text: Recipes (Goal, Ingredients, Utensils, & Steps)',
          detail:
            'Teks prosedur resep memiliki struktur: Goal/Title (judul hidangan), Ingredients & Utensils (bahan takaran dan peralatan seperti pan, knife, spatula, stove), serta Steps (urutan langkah pembuatan). Ciri bahasanya memakai imperative action verbs Verb-1 (cut, peel, slice, mix, stir, boil, fry, pour) dan sequence connectors (first, second, next, then, after that, finally).',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Taste, Texture, Quantifiers & Recipe Action Verbs (Chapter 2)',
          caption: 'Vocabulary of Indonesian cuisine, food adjectives, article rules, and procedure imperative verbs.',
          illustrationType: 'english_culinary',
          headers: ['Culinary Category', 'Definition & Meaning (English for Nusantara)', 'Characteristics & Grammar Usage', 'Sample Sentence & SAS Focus'],
          rows: [
            ['Food Tastes & Flavors', 'Sensations perceived on tongue: sweet, salty, sour, spicy, savory', 'Adjective describing food taste; placed before noun or after taste/is', '"Lontong Kupang tastes savory and slightly spicy"'],
            ['Food Textures', 'Physical feel of food: crispy, crunchy, soft, chewy, greasy, juicy', 'Adjective describing mouthfeel; crunchy = renyah, chewy = kenyal', '"Fried tempeh is crispy on the outside and soft inside"'],
            ['Articles & Quantifiers', 'Determiners for countable and uncountable food items', '"a" before consonant sound, "an" before vowel sound; some (pos) vs any (neg/?)', '"an apple", "a glass of water", "Do we have any sugar?"'],
            ['Recipe Action Verbs', 'Imperative action verbs directing steps in cooking procedures', 'Verb-1 base form at the beginning of sentence; sequence: first, next, finally', '"First, slice the onions and stir the soup gently"'],
          ],
        },
      ],
      examples: [
        {
          caseTitle: 'Textbook Reading: "Galang’s Favorite Food" (Banana Fritters & Rica-Rica Chicken)',
          exampleText:
            '"Galang loves spicy rica-rica chicken for lunch and crunchy banana fritters (pisang goreng) for his afternoon snack, served with sweet iced tea."',
          sasApplication:
            'Pada bacaan asli English for Nusantara Chapter 2, siswa membedakan adjective rasa (spicy, sweet) dan tekstur (crunchy/crispy).',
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
          heading: '1. Rooms and Furniture Vocabulary at Home',
          detail:
            'Ruangan rumah: living room (sofa, coffee table, television, carpet), bedroom (bed, pillow, blanket, wardrobe/lemari pakaian, lamp), kitchen (stove, frying pan, refrigerator, sink), dining room (dining table, chairs), bathroom (sink, mirror, towel, dipper/gayung, bucket), garage (car, motorcycle, tools), serta garden/porch (teras/halaman).',
        },
        {
          heading: '2. Using "There is" and "There are" (+ / - / ?)',
          detail:
            '"There is" digunakan untuk benda tunggal (singular) atau uncountable noun: "There is a white refrigerator in the kitchen" / "Is there a sofa?" "There are" digunakan untuk benda jamak (plural, dua atau lebih): "There are three chairs around the dining table." Bentuk negatifnya: "There isn’t..." / "There aren’t...".',
        },
        {
          heading: '3. Prepositions of Place (Menjelaskan Posisi Benda Secara Tepat)',
          detail:
            'Preposisi letak: in / inside (di dalam), on (menempel di atas permukaan), above / over (menggantung di atas tanpa menempel, misal wall clock above the sofa), under / underneath (di bawah), beside / next to (di sebelah), behind (di belakang), in front of (di depan), opposite / across from (berseberangan), dan between (tepat di antara dua benda).',
        },
        {
          heading: '4. Household Chores, Recycling, & Imperative Signs',
          detail:
            'Kosakata bersih rumah (chores): sweep the floor (menyapu), mop the floor (mengepel), wash the dishes (mencuci piring), wipe the table (mengelap meja), water the plants (menyiram tanaman), make the bed (merapikan tempat tidur), iron clothes (menyetrika), dan take out the trash (membuang sampah serta memilah sampah plastik bersih untuk daur ulang). Kalimat larangan memakai "Do not / Don’t + Verb 1" ("Don’t throw trash here!").',
        },
      ],
      visualTables: [
        {
          title: 'Tabel Rooms, Prepositions of Place, & House Chores (Chapter 3)',
          caption: 'Vocabulary of rooms, preposition rules, There is vs There are, and household activities.',
          illustrationType: 'english_about',
          headers: ['Concept / Vocabulary', 'Definition & Meaning (English for Nusantara)', 'Characteristics & Grammar Rule', 'Example Sentence & SAS Test Focus'],
          rows: [
            ['Rooms & Furniture', 'Names of parts of house: living room, bedroom, kitchen, dining room', 'Identifies location of items: sofa, bed, stove, refrigerator, wardrobe', '"There is a cozy sofa in the living room and a stove in the kitchen"'],
            ['There is vs There are', 'Phrases indicating existence of items in a place', '"There is" for singular noun (1 item); "There are" for plural nouns (2+ items)', '"There is a clock on the wall" vs "There are four chairs in the room"'],
            ['Prepositions of Place', 'Words showing exact spatial position of objects', 'in (inside), on (surface), under (below), next to (beside), between (two things)', '"The cat sleeps under the table and the lamp is next to the bed"'],
            ['Household Chores & Signs', 'Daily cleaning activities maintaining a healthy home', 'sweep the floor, mop, wash dishes, take out trash; prohibition: Don’t + Verb-1', '"Galang waters the plants and wipes the dining table every morning"'],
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
          caseTitle: 'Textbook Reading: "Let’s Clean Up!" (Weekly House Chores)',
          exampleText:
            '"Every Saturday morning, Rani sweeps the living room floor and her brother washes the dishes in the kitchen."',
          sasApplication:
            'Menghubungkan jenis pekerjaan rumah (sweep, mop, wash, water) dengan ruangan yang sesuai menjadi soal bacaan utama Chapter 3.',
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
