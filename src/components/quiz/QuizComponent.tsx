import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Quiz, Question } from '../../types';

interface QuizComponentProps {
  quiz: Quiz;
  onComplete: (score: number) => void;
}

export const QuizComponent: React.FC<QuizComponentProps> = ({ quiz, onComplete }) => {
  const { t } = useTranslation();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;
  const hasAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  const handleAnswerSelect = (answerIndex: number) => {
    if (showFeedback) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    
    setShowFeedback(true);
    setShowExplanation(true);
    
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);
    
    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setQuizCompleted(true);
      onComplete(score + (isCorrect ? 1 : 0));
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setShowExplanation(false);
    }
  };

  const handleRetake = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowFeedback(false);
    setQuizCompleted(false);
    setScore(0);
    setShowExplanation(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / quiz.questions.length) * 100;
    if (percentage >= 80) return t('quiz.excellent');
    if (percentage >= 60) return t('quiz.good');
    return t('quiz.needsPractice');
  };

  const getScoreColor = () => {
    const percentage = (score / quiz.questions.length) * 100;
    if (percentage >= 80) return 'text-success-600';
    if (percentage >= 60) return 'text-warning-600';
    return 'text-red-600';
  };

  if (quizCompleted) {
    return (
      <div className="p-8 text-center">
        <div className="mb-8">
          <div className="text-8xl mb-4">
            {score === quiz.questions.length ? '🏆' : score >= quiz.questions.length * 0.8 ? '🎉' : '💪'}
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            {t('quiz.title')} {t('common.completed')}!
          </h2>
          <div className={`text-2xl font-bold mb-2 ${getScoreColor()}`}>
            {t('quiz.score')} {score}/{quiz.questions.length}
          </div>
          <p className="text-xl text-gray-600 mb-8">
            {getScoreMessage()}
          </p>
        </div>

        {/* Score Breakdown */}
        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Question Breakdown</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quiz.questions.map((question, index) => {
              const userAnswer = answers[index];
              const isQuestionCorrect = userAnswer === question.correctAnswer;
              
              return (
                <div key={question.id} className="flex items-center space-x-3 p-3 bg-white rounded-lg">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    isQuestionCorrect ? 'bg-success-500' : 'bg-red-500'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {question.question}
                    </p>
                    <p className={`text-xs ${isQuestionCorrect ? 'text-success-600' : 'text-red-600'}`}>
                      {isQuestionCorrect ? t('quiz.correct') : t('quiz.incorrect')}
                    </p>
                  </div>
                  <div className="text-lg">
                    {isQuestionCorrect ? '✓' : '✗'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleRetake}
            className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg transition-all duration-200"
          >
            {t('quiz.retakeQuiz')}
          </button>
          <button
            onClick={() => window.location.href = '/lessons'}
            className="btn-primary"
          >
            {t('quiz.continueToNext')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Progress Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold text-gray-800">
            {t('quiz.title')}
          </h2>
          <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
            {t('quiz.question')} {currentQuestionIndex + 1} {t('quiz.of')} {quiz.questions.length}
          </span>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">{t('quiz.score')}</p>
          <p className="text-lg font-bold text-primary-600">{score}/{currentQuestionIndex + (showFeedback && isCorrect ? 1 : 0)}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar mb-8">
        <div 
          className="progress-fill"
          style={{ width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
        ></div>
      </div>

      {/* Question */}
      <div className="bg-gray-50 rounded-xl p-6 mb-8">
        <h3 className="text-xl font-bold text-gray-800 mb-6">
          {currentQuestion.question}
        </h3>

        {/* Answer Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            let buttonClass = 'w-full p-4 text-left rounded-lg border-2 transition-all duration-200 font-medium ';
            
            if (showFeedback) {
              if (index === currentQuestion.correctAnswer) {
                buttonClass += 'border-success-500 bg-success-50 text-success-800';
              } else if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
                buttonClass += 'border-red-500 bg-red-50 text-red-800';
              } else {
                buttonClass += 'border-gray-200 bg-gray-100 text-gray-600';
              }
            } else {
              if (index === selectedAnswer) {
                buttonClass += 'border-primary-500 bg-primary-50 text-primary-800';
              } else {
                buttonClass += 'border-gray-200 bg-white text-gray-800 hover:border-primary-300 hover:bg-primary-25';
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showFeedback}
                className={buttonClass}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                    showFeedback && index === currentQuestion.correctAnswer
                      ? 'border-success-500 bg-success-500 text-white'
                      : showFeedback && index === selectedAnswer && index !== currentQuestion.correctAnswer
                      ? 'border-red-500 bg-red-500 text-white'
                      : index === selectedAnswer
                      ? 'border-primary-500 bg-primary-500 text-white'
                      : 'border-gray-300'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span>{option}</span>
                  {showFeedback && index === currentQuestion.correctAnswer && (
                    <span className="ml-auto text-success-600">✓</span>
                  )}
                  {showFeedback && index === selectedAnswer && index !== currentQuestion.correctAnswer && (
                    <span className="ml-auto text-red-600">✗</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback */}
      {showFeedback && (
        <div className={`p-4 rounded-lg mb-6 ${
          isCorrect ? 'bg-success-50 border border-success-200' : 'bg-red-50 border border-red-200'
        }`}>
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-xl">{isCorrect ? '✅' : '❌'}</span>
            <span className={`font-bold ${
              isCorrect ? 'text-success-800' : 'text-red-800'
            }`}>
              {isCorrect ? t('quiz.correct') : t('quiz.incorrect')}
            </span>
          </div>
          {showExplanation && (
            <div>
              <p className={`font-medium mb-1 ${
                isCorrect ? 'text-success-800' : 'text-red-800'
              }`}>
                {t('quiz.explanation')}
              </p>
              <p className={isCorrect ? 'text-success-700' : 'text-red-700'}>
                {currentQuestion.explanation}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-center">
        {!showFeedback ? (
          <button
            onClick={handleSubmit}
            disabled={!hasAnswered}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('quiz.submit')}
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="btn-success"
          >
            {isLastQuestion ? t('quiz.finish') : t('quiz.next')}
          </button>
        )}
      </div>
    </div>
  );
};