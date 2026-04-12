import React, { useState, useEffect, useRef } from 'react';
import { Button, Card, Progress, message, Typography, Space } from 'antd';
import { TrophyOutlined, FireOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useGameStore } from '../stores/gameStore';
import gameService from '../services/gameService';
import type { Question } from '../stores/gameStore';
import './Game.css';

const { Title, Text } = Typography;

const Game: React.FC = () => {
  const {
    currentSession,
    currentQuestion,
    combo,
    maxCombo,
    level,
    score,
    experience,
    startGame,
    endGame,
    setQuestion,
    addScore,
    addExperience,
    incrementCombo,
    resetCombo,
    nextLevel,
  } = useGameStore();

  const [loading, setLoading] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answerStatus, setAnswerStatus] = useState<'correct' | 'wrong' | null>(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showCombo, setShowCombo] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const answerRef = useRef<HTMLButtonElement | null>(null);

  // 初始化游戏
  useEffect(() => {
    if (!currentSession) {
      handleStartGame(1);
    }
  }, []);

  // 计时器
  useEffect(() => {
    if (currentQuestion && !answerStatus) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimeUp();
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [currentQuestion, answerStatus]);

  const handleStartGame = async (gameLevel: number) => {
    setLoading(true);
    try {
      const data = await gameService.startGame(gameLevel);
      startGame(gameLevel);
      setQuestion(data.question);
      setTimeLeft(30);
    } catch (error: any) {
      message.error(error.response?.data?.message || '无法开始游戏');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = async (answer: string) => {
    if (!currentQuestion || answerStatus) return;

    setSelectedAnswer(answer);
    setLoading(true);

    try {
      const result = await gameService.submitAnswer({
        questionId: currentQuestion.id,
        answer,
        timeSpent: 30 - timeLeft,
      });

      setAnswerStatus(result.correct ? 'correct' : 'wrong');

      if (result.correct) {
        addScore(result.pointsEarned);
        addExperience(result.experienceEarned);
        incrementCombo();

        // 显示连击特效
        if (result.combo >= 3) {
          setShowCombo(true);
          setTimeout(() => setShowCombo(false), 1000);
        }

        // 播放正确音效和动画
        if (answerRef.current) {
          answerRef.current.classList.add('correct-animation');
        }
      } else {
        resetCombo();
        // 播放错误动画
        if (answerRef.current) {
          answerRef.current.classList.add('wrong-animation');
        }
      }

      // 等待动画完成后加载下一题
      setTimeout(async () => {
        try {
          const nextQuestion = await gameService.getNextQuestion(currentSession!.id);
          setQuestion(nextQuestion);
          setSelectedAnswer(null);
          setAnswerStatus(null);
          setTimeLeft(30);
        } catch (error: any) {
          // 可能游戏结束
          if (error.response?.status === 404) {
            handleEndGame();
          } else {
            message.error('加载下一题失败');
          }
        }
      }, 1500);
    } catch (error: any) {
      message.error(error.response?.data?.message || '提交答案失败');
    } finally {
      setLoading(false);
    }
  };

  const handleTimeUp = async () => {
    if (!currentQuestion || answerStatus) return;

    resetCombo();
    setAnswerStatus('wrong');

    try {
      await gameService.submitAnswer({
        questionId: currentQuestion.id,
        answer: '',
        timeSpent: 30,
      });
    } catch (error) {
      // 忽略错误
    }

    setTimeout(async () => {
      try {
        const nextQuestion = await gameService.getNextQuestion(currentSession!.id);
        setQuestion(nextQuestion);
        setSelectedAnswer(null);
        setAnswerStatus(null);
        setTimeLeft(30);
      } catch (error: any) {
        if (error.response?.status === 404) {
          handleEndGame();
        }
      }
    }, 1500);
  };

  const handleEndGame = async () => {
    if (!currentSession) return;

    setLoading(true);
    try {
      const result = await gameService.endGame(currentSession.id);
      endGame();
      message.success(`游戏结束！得分: ${result.session.score}, 经验: +${result.session.experienceEarned}`);

      // 如果经验足够升级
      if (result.session.experienceEarned > 100) {
        message.success('🎉 升级了！');
        nextLevel();
      }
    } catch (error: any) {
      message.error(error.response?.data?.message || '结束游戏失败');
    } finally {
      setLoading(false);
    }
  };

  if (!currentQuestion) {
    return (
      <div className="game-container">
        <Card className="game-card">
          <Title level={3}>准备开始游戏</Title>
          <Button
            type="primary"
            size="large"
            onClick={() => handleStartGame(1)}
            loading={loading}
            className="game-button"
          >
            开始游戏
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="game-container">
      {/* 顶部信息栏 */}
      <div className="game-header">
        <Card className="info-card">
          <Space size="large">
            <div className="info-item">
              <TrophyOutlined style={{ color: 'var(--warning-color)', fontSize: 24 }} />
              <Text strong style={{ fontSize: 20 }}>{score}</Text>
            </div>
            <div className="info-item">
              <FireOutlined style={{ color: '#FF6B6B', fontSize: 24 }} />
              <Text strong style={{ fontSize: 20 }}>连击: {combo}</Text>
            </div>
            <div className="info-item">
              <ClockCircleOutlined style={{ color: timeLeft <= 10 ? '#FF6B6B' : 'var(--primary-color)', fontSize: 24 }} />
              <Text strong style={{ fontSize: 20, color: timeLeft <= 10 ? '#FF6B6B' : 'inherit' }}>
                {timeLeft}秒
              </Text>
            </div>
          </Space>
        </Card>
      </div>

      {/* 题目区域 */}
      <Card className="question-card">
        <div className="question-header">
          <Text type="secondary" style={{ fontSize: 16 }}>
            第 {level} 关
          </Text>
        </div>

        <Title level={2} className="question-content" style={{ fontSize: 32, margin: '40px 0' }}>
          {currentQuestion.content}
        </Title>

        {/* 计时器进度条 */}
        <Progress
          percent={(timeLeft / 30) * 100}
          strokeColor={timeLeft <= 10 ? '#FF6B6B' : 'var(--primary-color)'}
          showInfo={false}
          style={{ marginBottom: 40 }}
        />

        {/* 选项区域 */}
        <div className="options-grid">
          {['A', 'B', 'C', 'D'].map((option) => {
            const answerValue = currentQuestion[`option${option}` as keyof Question] as string;
            if (!answerValue) return null;

            const isSelected = selectedAnswer === answerValue.toString();
            const isCorrect = answerStatus === 'correct' && isSelected;
            const isWrong = answerStatus === 'wrong' && isSelected;

            return (
              <Button
                key={option}
                ref={isSelected ? answerRef : undefined}
                size="large"
                className={`option-button ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                onClick={() => handleAnswer(answerValue.toString())}
                disabled={!!answerStatus}
                loading={loading && isSelected}
                style={{
                  height: 80,
                  fontSize: 20,
                  fontWeight: 600,
                }}
              >
                {answerValue}
              </Button>
            );
          })}
        </div>
      </Card>

      {/* 连击特效 */}
      {showCombo && (
        <div className="combo-popup">
          <Text style={{ fontSize: 48, fontWeight: 'bold', color: 'var(--warning-color)' }}>
            🔥 {combo} 连击！
          </Text>
        </div>
      )}
    </div>
  );
};

export default Game;
