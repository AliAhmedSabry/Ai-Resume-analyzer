export interface Course {
  id: string;
  title: string;
  titleArabic: string;
  description: string;
  descriptionArabic: string;
  instructor: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: number;
  image: string;
  videoUrl: string;
  lessons: number;
  students: number;
  rating: number;
  category: string;
}

export interface FloatingLetter {
  id: number;
  letter: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
}
export interface Flashcard {
  question: string;
  answer: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface DocumentType {
  _id: string;
  title: string;
  summary: string;
  flashcards: Flashcard[];
  quizzes: QuizQuestion[];
}
