export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export type SubjectId =
  | 'pabp-7'
  | 'pancasila-7'
  | 'bindo-7'
  | 'binggris-7'
  | 'matematika-7'
  | 'ipa-7'
  | 'ips-7'
  | 'informatika-7'
  | 'senibudaya-7'
  | 'senimusik-7'
  | 'senitari-7'
  | 'pjok-7'
  | 'prakarya-7'
  | 'bjawa-7'
  | 'btq-7';

export type PixelBlockTheme =
  | 'emerald'
  | 'gold'
  | 'lapis'
  | 'redstone'
  | 'diamond'
  | 'copper'
  | 'oak'
  | 'amethyst'
  | 'moss'
  | 'terracotta'
  | 'quartz'
  | 'obsidian'
  | 'prismarine'
  | 'crimson'
  | 'honey';

export type IllustrationType =
  | 'tajwid'
  | 'sujud'
  | 'umayyah'
  | 'deskripsi'
  | 'puisi'
  | 'prosedur'
  | 'pancasila'
  | 'norma'
  | 'bilangan'
  | 'rasio'
  | 'sains'
  | 'zat'
  | 'kalor'
  | 'gerak'
  | 'peta'
  | 'praaksara'
  | 'english_about'
  | 'english_culinary'
  | 'komputasional'
  | 'hardware'
  | 'senirupa'
  | 'pola'
  | 'bolabesar'
  | 'atletik'
  | 'kerajinan'
  | 'pengolahan'
  | 'jawadeskripsi'
  | 'unggahungguh'
  | 'musik'
  | 'tari'
  | 'btq'
  | 'aljabar';

export interface QuestionTableData {
  title: string;
  subtitle?: string;
  illustrationVariant?: 'emerald' | 'gold' | 'lapis' | 'copper';
  headers: string[];
  rows: string[][];
}

export interface QuestionItem {
  id: string;
  number: number;
  chapterId: string;
  chapterTitle: string;
  prompt: string;
  questionTable?: QuestionTableData;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface ChapterExample {
  caseTitle: string;
  exampleText: string;
  sasApplication: string;
}

export interface ChapterIllustratedTable {
  title: string;
  caption: string;
  illustrationType: IllustrationType;
  headers: string[];
  rows: string[][];
}

export interface StudyChapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  summary: string;
  numberedPoints: {
    heading: string;
    detail: string;
  }[];
  visualTables?: ChapterIllustratedTable[];
  examples: ChapterExample[];
  goldenRuleTitle: string;
  goldenRuleText: string;
}

export interface OfficialSourceLink {
  title: string;
  publisher: string;
  url: string;
  description: string;
}

export interface SubjectData {
  id: SubjectId;
  code: string;
  name: string;
  shortName: string;
  grade: 'Kelas 7';
  curriculum: 'Kurikulum Merdeka';
  audioLang: 'id-ID' | 'en-US';
  audioLabel: string;
  accentColor: string;
  pixelBlockTheme: PixelBlockTheme;
  description: string;
  chapters: StudyChapter[];
  questions: QuestionItem[];
  quickReviewPoints: string[];
  coreRules: {
    title: string;
    rule: string;
  }[];
  sasTips: {
    title: string;
    tip: string;
  }[];
  officialSources: OfficialSourceLink[];
}

export interface ViolationEntry {
  timestamp: string;
  isoTime: string;
  type:
    | 'tab_switch'
    | 'window_blur'
    | 'fullscreen_exit'
    | 'split_screen'
    | 'copy_paste'
    | 'context_menu'
    | 'shortcut_blocked';
  detail: string;
}

export type ExamMode = 'full' | 'quick';

export type ReadinessStatus =
  | 'Sudah Siap Ujian Besok'
  | 'Nilai Cukup, Jaga Kejujuran Besok'
  | 'Harus Belajar Lagi';

export interface AnsweredQuestionDetail {
  questionId: string;
  questionNumber: number;
  chapterId: string;
  chapterTitle: string;
  prompt: string;
  questionTable?: QuestionTableData;
  selectedOptionText: string | null;
  correctOptionText: string;
  isCorrect: boolean;
  explanation: string;
}

export interface SubmissionRecord {
  sessionId: string;
  studentName: string;
  grade: 'Kelas 7';
  subjectId: string;
  subjectName: string;
  mode: ExamMode;
  score: number;
  correctCount: number;
  totalQuestions: number;
  durationSeconds: number;
  attemptNumber: number;
  readinessStatus: ReadinessStatus;
  violationCount: number;
  violations: ViolationEntry[];
  honestySummary: string;
  submittedAt: string;
  sealCode?: string;
  driveSyncStatus?: 'synced' | 'pending' | 'local_only' | 'error';
  driveSyncMessage?: string;
}

export interface LocalExamSessionResult extends SubmissionRecord {
  details: AnsweredQuestionDetail[];
}

export interface DriveEnvStatus {
  teacherPasscodeConfigured: boolean;
  hasClaimedPasscode: boolean;
  appsScriptConfigured: boolean;
  appsScriptValidHttps: boolean;
  serviceAccountConfigured: boolean;
  driveFolderIdConfigured: boolean;
  geminiConfigured: boolean;
  storageMode: 'local_file' | 'tmp_fallback';
}

export type AppRoute = 'home' | 'study' | 'exam' | 'result' | 'teacher';
