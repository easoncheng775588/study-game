import { create } from 'zustand';

export interface Question {
  id: string;
  type: 'ADDITION' | 'SUBTRACTION' | 'MULTIPLICATION' | 'DIVISION' | 'WORD_PROBLEM';
  gradeLevel: number;
  difficulty: number;
  content: string;
  answer: string;
  knowledgePoints: string[];
}

export interface GameSession {
  id: string;
  userId: string;
  level: number;
  score: number;
  experienceEarned: number;
  status: 'IN_PROGRESS' | 'COMPLETED' | 'ABANDONED';
  startedAt: string;
  completedAt?: string;
}

interface GameState {
  currentSession: GameSession | null;
  currentQuestion: Question | null;
  combo: number;
  maxCombo: number;
  level: number;
  score: number;
  experience: number;
  
  startGame: (level: number) => void;
  endGame: () => void;
  setQuestion: (question: Question) => void;
  addScore: (points: number) => void;
  addExperience: (exp: number) => void;
  incrementCombo: () => void;
  resetCombo: () => void;
  nextLevel: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  currentSession: null,
  currentQuestion: null,
  combo: 0,
  maxCombo: 0,
  level: 1,
  score: 0,
  experience: 0,

  startGame: (level) =>
    set({
      level,
      score: 0,
      combo: 0,
      maxCombo: 0,
      experience: 0,
      currentSession: {
        id: Date.now().toString(),
        userId: '',
        level,
        score: 0,
        experienceEarned: 0,
        status: 'IN_PROGRESS',
        startedAt: new Date().toISOString(),
      },
    }),

  endGame: () =>
    set((state) => ({
      currentSession: state.currentSession
        ? { ...state.currentSession, status: 'COMPLETED', completedAt: new Date().toISOString() }
        : null,
    })),

  setQuestion: (question) => set({ currentQuestion: question }),

  addScore: (points) =>
    set((state) => ({
      score: state.score + points,
      currentSession: state.currentSession
        ? { ...state.currentSession, score: state.currentSession.score + points }
        : null,
    })),

  addExperience: (exp) =>
    set((state) => ({
      experience: state.experience + exp,
      currentSession: state.currentSession
        ? { ...state.currentSession, experienceEarned: state.currentSession.experienceEarned + exp }
        : null,
    })),

  incrementCombo: () =>
    set((state) => ({
      combo: state.combo + 1,
      maxCombo: Math.max(state.maxCombo, state.combo + 1),
    })),

  resetCombo: () => set({ combo: 0 }),

  nextLevel: () =>
    set((state) => ({
      level: state.level + 1,
      combo: 0,
    })),
}));
