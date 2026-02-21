import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      documents: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          content: string;
          file_url: string | null;
          file_type: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          content: string;
          file_url?: string | null;
          file_type?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          content?: string;
          file_url?: string | null;
          file_type?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      flashcards: {
        Row: {
          id: string;
          user_id: string;
          document_id: string | null;
          question: string;
          answer: string;
          difficulty: 'easy' | 'medium' | 'hard';
          mastery_level: number;
          last_reviewed: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          document_id?: string | null;
          question: string;
          answer: string;
          difficulty?: 'easy' | 'medium' | 'hard';
          mastery_level?: number;
          last_reviewed?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          document_id?: string | null;
          question?: string;
          answer?: string;
          difficulty?: 'easy' | 'medium' | 'hard';
          mastery_level?: number;
          last_reviewed?: string | null;
          created_at?: string;
        };
      };
      quizzes: {
        Row: {
          id: string;
          user_id: string;
          document_id: string | null;
          title: string;
          questions: QuizQuestion[];
          total_questions: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          document_id?: string | null;
          title: string;
          questions?: QuizQuestion[];
          total_questions?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          document_id?: string | null;
          title?: string;
          questions?: QuizQuestion[];
          total_questions?: number;
          created_at?: string;
        };
      };
      study_sessions: {
        Row: {
          id: string;
          user_id: string;
          session_type: 'flashcard' | 'quiz' | 'chat';
          content_id: string | null;
          score: number | null;
          duration_minutes: number;
          completed: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          session_type: 'flashcard' | 'quiz' | 'chat';
          content_id?: string | null;
          score?: number | null;
          duration_minutes?: number;
          completed?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          session_type?: 'flashcard' | 'quiz' | 'chat';
          content_id?: string | null;
          score?: number | null;
          duration_minutes?: number;
          completed?: boolean;
          created_at?: string;
        };
      };
    };
  };
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correct_answer: number;
  explanation?: string;
};
