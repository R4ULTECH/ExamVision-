export interface Question {
  id: number;
  correctOption: string; // "A", "B", "C", "D", "E"
}

export interface Exam {
  id: string;
  title: string;
  createdAt: string;
  questions: Question[];
}

export interface StudentAnswer {
  questionId: number;
  markedOption: string | null; // null if not detected or blank
  isCorrect: boolean;
}

export interface ScanResult {
  id: string;
  examId: string;
  studentName: string; // For now, we might just use "Student #1" or prompt
  score: number;
  totalQuestions: number;
  timestamp: string;
  answers: StudentAnswer[];
  imageUrl: string;
}

export enum AppRoute {
  DASHBOARD = 'dashboard',
  CREATE_EXAM = 'create-exam',
  SCANNER = 'scanner',
  RESULT = 'result',
  PAPER_ASSETS = 'paper-assets'
}