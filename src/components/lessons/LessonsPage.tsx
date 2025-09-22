import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { lessons } from '../../data/lessons';
import { PaymentModal } from '../payment/PaymentModal';
import { LessonStatus } from '../../types';

export const LessonsPage: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [selectedLessonForPurchase, setSelectedLessonForPurchase] = useState<number | null>(null);

  const getLessonStatus = (lessonId: number): LessonStatus => {
    if (!user) return 'locked';
    
    const { completedLessons, purchasedLessons } = user.progress;
    
    if (completedLessons.includes(lessonId)) {
      return 'completed';
    }
    
    if (lessonId === 1 || purchasedLessons.includes(lessonId)) {
      return 'available';
    }
    
    return 'locked';
  };

  const getStatusColor = (status: LessonStatus) => {
    switch (status) {
      case 'completed':
        return 'from-success-400 to-success-600';
      case 'available':
        return 'from-primary-400 to-primary-600';
      case 'in-progress':
        return 'from-warning-400 to-warning-600';
      default:
        return 'from-gray-400 to-gray-500';
    }
  };

  const getStatusIcon = (status: LessonStatus) => {
    switch (status) {
      case 'completed':
        return '✓';
      case 'available':
        return '▶️';
      case 'in-progress':
        return '🔄';
      default:
        return '🔒';
    }
  };

  const getStatusText = (status: LessonStatus) => {
    switch (status) {
      case 'completed':
        return t('lessons.completed');
      case 'available':
        return t('lessons.watchVideo');
      case 'in-progress':
        return t('lessons.inProgress');
      default:
        return t('lessons.locked');
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-4">
          {t('lessons.title')}
        </h1>
        <p className="text-xl text-gray-600">
          Interactive video lessons with fun quizzes!
        </p>
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => {
          const status = getLessonStatus(lesson.id);
          const isLocked = status === 'locked';
          const isCompleted = status === 'completed';

          return (
            <div
              key={lesson.id}
              className={`card relative overflow-hidden transform transition-all duration-300 ${
                isLocked ? 'opacity-75' : 'hover:scale-105'
              }`}
            >
              {/* Lesson Number Badge */}
              <div className={`absolute top-4 left-4 w-12 h-12 bg-gradient-to-br ${getStatusColor(status)} rounded-full flex items-center justify-center text-white font-bold text-lg z-10`}>
                {isCompleted ? '✓' : lesson.id}
              </div>

              {/* Free/Paid Badge */}
              <div className="absolute top-4 right-4 z-10">
                {lesson.isFree ? (
                  <span className="bg-success-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {t('lessons.free')}
                  </span>
                ) : (
                  <span className="bg-warning-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {t('lessons.paid')}
                  </span>
                )}
              </div>

              {/* Thumbnail */}
              <div className="h-48 bg-gradient-to-br from-purple-200 to-pink-200 mb-4 rounded-lg flex items-center justify-center">
                <span className="text-6xl">
                  {lesson.id === 1 && '🔢'}
                  {lesson.id === 2 && '➕'}
                  {lesson.id === 3 && '➖'}
                  {lesson.id === 4 && '🔶'}
                  {lesson.id === 5 && '⚖️'}
                  {lesson.id === 6 && '🌀'}
                  {lesson.id === 7 && '🕕'}
                  {lesson.id === 8 && '💰'}
                  {lesson.id === 9 && '📏'}
                  {lesson.id === 10 && '🧩'}
                </span>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-gray-800">{lesson.title}</h3>
                <p className="text-gray-600 text-sm">{lesson.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>🕰️ {lesson.duration}</span>
                  <span className={`flex items-center space-x-1 font-medium ${
                    isCompleted ? 'text-success-600' : 
                    status === 'available' ? 'text-primary-600' : 'text-gray-500'
                  }`}>
                    <span>{getStatusIcon(status)}</span>
                    <span>{getStatusText(status)}</span>
                  </span>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  {isLocked && !lesson.isFree ? (
                    <button
                      onClick={() => setSelectedLessonForPurchase(lesson.id)}
                      className="w-full bg-gradient-to-r from-warning-500 to-warning-600 hover:from-warning-600 hover:to-warning-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200"
                    >
                      {t('lessons.buyLesson')} (50 MDL)
                    </button>
                  ) : (
                    <Link
                      to={`/lesson/${lesson.id}`}
                      className={`block w-full text-center font-semibold py-3 px-4 rounded-lg transition-all duration-200 ${
                        isCompleted 
                          ? 'bg-gradient-to-r from-success-500 to-success-600 hover:from-success-600 hover:to-success-700 text-white'
                          : 'btn-primary'
                      }`}
                    >
                      {isCompleted ? 'Review Lesson' : t('lessons.watchVideo')}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Payment Modal */}
      {selectedLessonForPurchase && (
        <PaymentModal
          lessonId={selectedLessonForPurchase}
          onClose={() => setSelectedLessonForPurchase(null)}
        />
      )}
    </div>
  );
};