export interface User {
  id: string;
  name: string;
  email: string;
  progress: UserProgress;
}

export interface UserProgress {
  completedLessons: number[];
  lessonScores: { [lessonId: number]: number };
  purchasedLessons: number[];
  totalScore: number;
  badges: Badge[];
  stars: number;
}

export interface Lesson {
  id: number;
  title: string;
  description: string;
  videoUrl: string;
  duration: string;
  isFree: boolean;
  price: number;
  thumbnail: string;
  quiz: Quiz;
}

export interface Quiz {
  id: number;
  lessonId: number;
  questions: Question[];
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  hint?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
}

export interface PaymentData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardHolder: string;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  answers: { questionId: number; selectedAnswer: number; isCorrect: boolean }[];
  completedAt: Date;
}

export type Language = 'en' | 'ro';

export type LessonStatus = 'locked' | 'available' | 'in-progress' | 'completed';

export interface AppState {
  user: User | null;
  currentLanguage: Language;
  isAuthenticated: boolean;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  updateProgress: (progress: Partial<UserProgress>) => void;
}