
export type Language = 'ar' | 'en';

export interface Question {
  id: number;
  text: {
    ar: string;
    en: string;
  };
  code?: string;
  options: {
    ar: string[];
    en: string[];
  };
  correctAnswerIndex: number;
  category: 'variables' | 'loops' | 'conditions' | 'arrays' | 'functions';
}

export interface Student {
  name: string;
  language: Language;
}

export interface UserAnswer {
  questionId: number;
  selectedOptionIndex: number;
}

export enum AppStep {
  LANGUAGE_SELECTION = 'language_selection',
  LOGIN = 'login',
  QUIZ = 'quiz',
  RESULT = 'result'
}
