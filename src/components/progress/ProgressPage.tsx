import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { lessons } from '../../data/lessons';

export const ProgressPage: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <p className="text-gray-600">{t('common.loading')}</p>
      </div>
    );
  }

  const { progress } = user;
  const completedLessons = progress.completedLessons.length;
  const totalLessons = lessons.length;
  const overallProgress = (completedLessons / totalLessons) * 100;
  const averageScore = completedLessons > 0 
    ? Object.values(progress.lessonScores).reduce((sum, score) => sum + score, 0) / completedLessons
    : 0;

  const achievements = [
    {
      id: 'first-lesson',
      name: t('progress.firstSteps'),
      description: 'Complete your first lesson',
      icon: '🎆',
      unlocked: completedLessons >= 1,
      progress: Math.min(completedLessons, 1)
    },
    {
      id: 'quick-learner',
      name: t('progress.quickLearner'),
      description: 'Complete 3 lessons',
      icon: '⚡',
      unlocked: completedLessons >= 3,
      progress: Math.min(completedLessons / 3, 1)
    },
    {
      id: 'math-star',
      name: t('progress.mathStar'),
      description: 'Complete 5 lessons',
      icon: '⭐',
      unlocked: completedLessons >= 5,
      progress: Math.min(completedLessons / 5, 1)
    },
    {
      id: 'perfect-score',
      name: t('progress.perfectScore'),
      description: 'Get 100% on any quiz',
      icon: '🏆',
      unlocked: Object.values(progress.lessonScores).some(score => score === 100),
      progress: Object.values(progress.lessonScores).some(score => score === 100) ? 1 : 0
    },
    {
      id: 'dedicated',
      name: t('progress.dedicated'),
      description: 'Complete all 10 lessons',
      icon: '🏅',
      unlocked: completedLessons >= 10,
      progress: completedLessons / 10
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-4">
          {t('progress.title')}
        </h1>
        <p className="text-xl text-gray-600">
          Track your learning journey and celebrate your achievements!
        </p>
      </div>

      {/* Overall Progress */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="card text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">📚</span>
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-2">{t('progress.lessonsCompleted')}</h3>
          <p className="text-3xl font-bold text-primary-600">{completedLessons}/{totalLessons}</p>
          <div className="progress-bar mt-3">
            <div className="progress-fill" style={{ width: `${overallProgress}%` }}></div>
          </div>
        </div>

        <div className="card text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-success-400 to-success-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">📈</span>
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-2">{t('progress.totalScore')}</h3>
          <p className="text-3xl font-bold text-success-600">{Math.round(averageScore)}%</p>
          <p className="text-sm text-gray-600 mt-1">Average Score</p>
        </div>

        <div className="card text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-warning-400 to-warning-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">⭐</span>
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-2">{t('progress.stars')}</h3>
          <p className="text-3xl font-bold text-warning-600">{progress.stars}</p>
          <p className="text-sm text-gray-600 mt-1">Collected</p>
        </div>

        <div className="card text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">🏆</span>
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-2">{t('progress.badges')}</h3>
          <p className="text-3xl font-bold text-purple-600">{progress.badges.length}</p>
          <p className="text-sm text-gray-600 mt-1">Earned</p>
        </div>
      </div>

      {/* Achievements */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">{t('progress.achievements')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`card relative overflow-hidden ${
                achievement.unlocked 
                  ? 'bg-gradient-to-br from-success-50 to-success-100 border-2 border-success-200' 
                  : 'bg-gray-50 border-2 border-gray-200'
              }`}
            >
              {achievement.unlocked && (
                <div className="absolute top-2 right-2 w-8 h-8 bg-success-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
              )}
              
              <div className="text-center">
                <div className={`text-6xl mb-4 ${achievement.unlocked ? 'animate-bounce' : 'grayscale opacity-50'}`}>
                  {achievement.icon}
                </div>
                <h3 className={`text-lg font-bold mb-2 ${
                  achievement.unlocked ? 'text-success-800' : 'text-gray-600'
                }`}>
                  {achievement.name}
                </h3>
                <p className={`text-sm mb-4 ${
                  achievement.unlocked ? 'text-success-700' : 'text-gray-500'
                }`}>
                  {achievement.description}
                </p>
                
                {!achievement.unlocked && (
                  <div className="">
                    <div className="progress-bar mb-2">
                      <div 
                        className="h-full bg-gradient-to-r from-gray-400 to-gray-500 rounded-full transition-all duration-500"
                        style={{ width: `${achievement.progress * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500">
                      {Math.round(achievement.progress * 100)}% Complete
                    </p>
                  </div>
                )}
                
                {achievement.unlocked && (
                  <div className="bg-success-500 text-white px-3 py-1 rounded-full text-sm font-medium inline-block">
                    Unlocked!
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lesson Progress Details */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Lesson Progress</h2>
        <div className="space-y-4">
          {lessons.map((lesson) => {
            const isCompleted = progress.completedLessons.includes(lesson.id);
            const score = progress.lessonScores[lesson.id];
            const isPurchased = lesson.isFree || progress.purchasedLessons.includes(lesson.id);
            
            return (
              <div
                key={lesson.id}
                className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                  isCompleted 
                    ? 'bg-success-50 border-success-200'
                    : isPurchased
                    ? 'bg-blue-50 border-blue-200'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                    isCompleted 
                      ? 'bg-success-500'
                      : isPurchased
                      ? 'bg-blue-500'
                      : 'bg-gray-400'
                  }`}>
                    {isCompleted ? '✓' : lesson.id}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{lesson.title}</h3>
                    <p className="text-sm text-gray-600">{lesson.description}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  {isCompleted ? (
                    <div>
                      <div className="text-lg font-bold text-success-600">{score}%</div>
                      <div className="text-sm text-success-700">Completed</div>
                    </div>
                  ) : isPurchased ? (
                    <div className="text-blue-600 font-medium">Available</div>
                  ) : (
                    <div className="text-gray-500 font-medium">Locked</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};