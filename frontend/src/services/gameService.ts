import apiClient from './api';
import type { Question, GameSession } from '../stores/gameStore';

export interface StartGameRequest {
  level: number;
}

export interface SubmitAnswerRequest {
  questionId: string;
  answer: string;
  timeSpent: number; // 秒
}

export interface SubmitAnswerResponse {
  correct: boolean;
  correctAnswer: string;
  pointsEarned: number;
  experienceEarned: number;
  combo: number;
}

export interface GameProgress {
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number;
  knowledgePoints: Record<string, { correct: number; total: number }>;
}

export const gameService = {
  // 开始游戏会话
  async startGame(level: number): Promise<{ session: GameSession; question: Question }> {
    const response = await apiClient.post<{ session: GameSession; question: Question }>(
      '/game/start',
      { level }
    );
    return response.data;
  },

  // 获取下一题
  async getNextQuestion(sessionId: string): Promise<Question> {
    const response = await apiClient.get<Question>(`/game/session/${sessionId}/next`);
    return response.data;
  },

  // 提交答案
  async submitAnswer(data: SubmitAnswerRequest): Promise<SubmitAnswerResponse> {
    const response = await apiClient.post<SubmitAnswerResponse>('/game/answer', data);
    return response.data;
  },

  // 结束游戏会话
  async endGame(sessionId: string): Promise<{
    session: GameSession;
    progress: GameProgress;
  }> {
    const response = await apiClient.post<{
      session: GameSession;
      progress: GameProgress;
    }>(`/game/session/${sessionId}/end`);
    return response.data;
  },

  // 获取用户等级和经验信息
  async getUserProfile(): Promise<{
    level: number;
    experience: number;
    totalExperience: number;
    nextLevelExp: number;
    achievements: Achievement[];
  }> {
    const response = await apiClient.get('/user/profile');
    return response.data;
  },

  // 获取学习进度
  async getProgress(): Promise<{
    totalGames: number;
    totalQuestions: number;
    correctAnswers: number;
    accuracy: number;
    knowledgePoints: KnowledgePointProgress[];
    recentSessions: GameSession[];
  }> {
    const response = await apiClient.get('/user/progress');
    return response.data;
  },
};

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface KnowledgePointProgress {
  name: string;
  total: number;
  correct: number;
  accuracy: number;
  trend: 'improving' | 'stable' | 'declining';
}

export default gameService;
