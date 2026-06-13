export type Role = "user" | "assistant" | "system";

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
  pdfContext?: string;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
  model: string;
  studyMode?: StudyMode;
  pdfName?: string;
  pdfText?: string;
}

export type StudyMode =
  | "default"
  | "teacher"
  | "notes"
  | "quiz"
  | "flashcards"
  | "mockexam"
  | "formula";

export interface StudyModeConfig {
  id: StudyMode;
  label: string;
  icon: string;
  description: string;
  systemPrompt: string;
  color: string;
}

export interface ModelOption {
  id: string;
  name: string;
  description: string;
  contextLength: number;
  isFree: boolean;
  provider: string;
}

export interface AppSettings {
  model: string;
  temperature: number;
  theme: "light" | "dark" | "system";
  streamingEnabled: boolean;
  showLineNumbers: boolean;
}

export interface FlashCard {
  id: string;
  front: string;
  back: string;
  difficulty?: "easy" | "medium" | "hard";
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface StudySession {
  chatId: string;
  mode: StudyMode;
  startedAt: number;
  questionsAnswered?: number;
  score?: number;
}
