import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { lessons } from '../../data/lessons';
import { VideoPlayer } from './VideoPlayer';
import { QuizComponent } from '../quiz/QuizComponent';
import { Lesson } from '../../types';

export const LessonView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user, updateProgress } = useAuth();
  const [currentView, setCurrentView] = useState<'video' | 'quiz'>('video');
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [videoCompleted, setVideoCompleted] = useState(false);

  useEffect(() => {
    const lessonId = parseInt(id || '1');
    const foundLesson = lessons.find(l => l.id === lessonId);
    
    if (!foundLesson) {
      navigate('/lessons');
      return;
    }

    // Check if user has access to this lesson
    if (!user) {
      navigate('/lessons');
      return;
    }

    const hasAccess = foundLesson.isFree || 
                     user.progress.purchasedLessons.includes(lessonId) ||
                     user.progress.completedLessons.includes(lessonId);

    if (!hasAccess) {
      navigate('/lessons');
      return;
    }

    setLesson(foundLesson);
  }, [id, user, navigate]);

  const handleVideoComplete = () => {
    setVideoCompleted(true);
  };

  const handleQuizComplete = (score: number) => {
    if (!lesson || !user) return;

    const stars = Math.ceil((score / lesson.quiz.questions.length) * 3);
    const lessonScore = Math.round((score / lesson.quiz.questions.length) * 100);

    // Update progress
    const updatedProgress = {
      completedLessons: [...user.progress.completedLessons, lesson.id].filter((value, index, self) => self.indexOf(value) === index),
      lessonScores: {
        ...user.progress.lessonScores,
        [lesson.id]: Math.max(user.progress.lessonScores[lesson.id] || 0, lessonScore)
      },
      stars: user.progress.stars + stars,
      totalScore: user.progress.totalScore + lessonScore
    };

    // Add badges for achievements
    const newBadges = [...user.progress.badges];
    
    if (lesson.id === 1 && !newBadges.some(b => b.id === 'first-lesson')) {
      newBadges.push({
        id: 'first-lesson',
        name: t('progress.firstSteps'),
        description: 'Completed your first lesson!',
        icon: '🎆',
        unlockedAt: new Date()
      });
    }

    if (score === lesson.quiz.questions.length && !newBadges.some(b => b.id === 'perfect-score')) {
      newBadges.push({
        id: 'perfect-score',
        name: t('progress.perfectScore'),
        description: 'Got all questions correct!',
        icon: '🏆',
        unlockedAt: new Date()
      });
    }

    updatedProgress.badges = newBadges;
    updateProgress(updatedProgress);
  };

  if (!lesson) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Lesson {lesson.id}: {lesson.title}
          </h1>
          <p className="text-gray-600">{lesson.description}</p>
        </div>
        <button
          onClick={() => navigate('/lessons')}
          className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium rounded-lg hover:bg-gray-100 transition-all duration-200"
        >
          ← {t('common.back')}
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setCurrentView('video')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
            currentView === 'video'
              ? 'bg-white text-primary-600 shadow-md'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          🎥 {t('lessons.watchVideo')}
        </button>
        <button
          onClick={() => setCurrentView('quiz')}
          disabled={!videoCompleted && !user?.progress.completedLessons.includes(lesson.id)}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
            currentView === 'quiz'
              ? 'bg-white text-primary-600 shadow-md'
              : videoCompleted || user?.progress.completedLessons.includes(lesson.id)
              ? 'text-gray-600 hover:text-gray-800'
              : 'text-gray-400 cursor-not-allowed'
          }`}
        >
          🧠 {t('lessons.takeQuiz')}
          {!videoCompleted && !user?.progress.completedLessons.includes(lesson.id) && (
            <span className="ml-2 text-xs">🔒</span>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {currentView === 'video' ? (
          <VideoPlayer
            lesson={lesson}
            onComplete={handleVideoComplete}
          />
        ) : (
          <QuizComponent
            quiz={lesson.quiz}
            onComplete={handleQuizComplete}
          />
        )}
      </div>
    </div>
  );
};