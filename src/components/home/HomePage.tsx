import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const completedLessons = user?.progress.completedLessons.length || 0;
  const totalLessons = 10;
  const progressPercentage = (completedLessons / totalLessons) * 100;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Welcome Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-4">
          Welcome back, {user?.name}! 🎉
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Ready to continue your math adventure?
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="card text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">📚</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Lessons Progress</h3>
          <p className="text-3xl font-bold text-primary-600">{completedLessons}/{totalLessons}</p>
          <div className="progress-bar mt-3">
            <div 
              className="progress-fill" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        <div className="card text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-warning-400 to-warning-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">⭐</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Stars Earned</h3>
          <p className="text-3xl font-bold text-warning-600">{user?.progress.stars || 0}</p>
          <p className="text-gray-600 mt-2">Keep learning to earn more!</p>
        </div>

        <div className="card text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-success-400 to-success-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl text-white">🏆</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Badges</h3>
          <p className="text-3xl font-bold text-success-600">{user?.progress.badges.length || 0}</p>
          <p className="text-gray-600 mt-2">Unlock achievements!</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="card hover:scale-105 transform transition-all duration-300">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-lg flex items-center justify-center">
              <span className="text-xl text-white">🚀</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Continue Learning</h3>
              <p className="text-gray-600">Pick up where you left off</p>
            </div>
          </div>
          <Link to="/lessons" className="btn-secondary inline-block">
            Go to Lessons
          </Link>
        </div>

        <div className="card hover:scale-105 transform transition-all duration-300">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-xl text-white">📈</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">View Progress</h3>
              <p className="text-gray-600">Check your achievements</p>
            </div>
          </div>
          <Link to="/progress" className="btn-primary inline-block">
            View Progress
          </Link>
        </div>
      </div>

      {/* Fun Facts */}
      <div className="card bg-gradient-to-r from-purple-500 to-pink-500 text-white">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">🎆 Did You Know?</h3>
          <p className="text-lg mb-4">
            Mathematics helps develop critical thinking and problem-solving skills that are useful in everyday life!
          </p>
          <div className="flex justify-center space-x-8 text-center">
            <div>
              <p className="text-3xl font-bold">10</p>
              <p className="text-sm opacity-90">Fun Lessons</p>
            </div>
            <div>
              <p className="text-3xl font-bold">30</p>
              <p className="text-sm opacity-90">Interactive Quizzes</p>
            </div>
            <div>
              <p className="text-3xl font-bold">∞</p>
              <p className="text-sm opacity-90">Learning Fun</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};