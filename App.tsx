
import React, { useState, useEffect, useCallback } from 'react';
import { AppStep, Language, Student, Question, UserAnswer } from './types';
import { TRANSLATIONS, QUESTION_BANK } from './constants';
import Layout from './components/Layout';
import LanguageSelection from './components/LanguageSelection';
import LoginForm from './components/LoginForm';
import QuizInterface from './components/QuizInterface';
import ResultView from './components/ResultView';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.LANGUAGE_SELECTION);
  const [language, setLanguage] = useState<Language>('ar');
  const [student, setStudent] = useState<Student | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [timeLeft, setTimeLeft] = useState<number>(40 * 60);
  const [cheatWarnings, setCheatWarnings] = useState(0);
  const [showWarning, setShowWarning] = useState(false);

  const shuffleAndSelectQuestions = useCallback(() => {
    const shuffled = [...QUESTION_BANK].sort(() => 0.5 - Math.random());
    setActiveQuestions(shuffled.slice(0, 20));
  }, []);

  const handleQuizFinish = useCallback((answers: UserAnswer[]) => {
    setUserAnswers(answers);
    setStep(AppStep.RESULT);
    setShowWarning(false);
  }, []);

  // Anti-Cheat: Enhanced Focus Monitoring
  useEffect(() => {
    if (step !== AppStep.QUIZ) return;

    const onViolation = () => {
      setCheatWarnings(prev => {
        const nextCount = prev + 1;
        if (nextCount >= 3) {
          // Automatic failure on 3 strikes
          handleQuizFinish(activeQuestions.map(q => ({ 
            questionId: q.id, 
            selectedOptionIndex: -1 
          })));
          return nextCount;
        }
        setShowWarning(true);
        return nextCount;
      });
    };

    const handleVisibilityChange = () => {
      if (document.hidden) onViolation();
    };

    const handleBlur = () => {
      onViolation();
    };

    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Block common cheat keys
      if (
        e.key === 'F12' || 
        ((e.ctrlKey || e.metaKey) && ['c', 'v', 'u', 's', 'p', 't', 'n', 'w'].includes(e.key.toLowerCase()))
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [step, activeQuestions, handleQuizFinish]);

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setStep(AppStep.LOGIN);
  };

  const handleLogin = (name: string) => {
    setStudent({ name, language });
    shuffleAndSelectQuestions();
    setStep(AppStep.QUIZ);
    setCheatWarnings(0);
  };

  const handleRestart = () => {
    setStep(AppStep.LANGUAGE_SELECTION);
    setStudent(null);
    setUserAnswers([]);
    setTimeLeft(40 * 60);
    setCheatWarnings(0);
  };

  return (
    <Layout language={language}>
      {/* Anti-Cheat Overlay */}
      {showWarning && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-md p-6">
          <div className="bg-white dark:bg-slate-900 p-10 rounded-[30px] max-w-lg w-full text-center shadow-2xl border-4 border-red-500 animate-fadeIn transition-colors">
            <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-3xl flex items-center justify-center mx-auto mb-8 transform rotate-12">
              <i className="fas fa-user-secret text-5xl"></i>
            </div>
            <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-4 uppercase tracking-tight">
              {language === 'ar' ? 'تحذير أمني هام!' : 'Security Warning!'}
            </h2>
            <p className="text-xl text-gray-600 dark:text-slate-400 mb-8 leading-relaxed">
              {language === 'ar' 
                ? `لقد حاولت مغادرة نافذة الاختبار. تم رصد ${cheatWarnings} من أصل 3 محاولات. مغادرة الصفحة مرة أخرى سيؤدي لإلغاء اختبارك فوراً.`
                : `You attempted to leave the exam window. Detected ${cheatWarnings} out of 3 attempts. Leaving again will result in immediate disqualification.`}
            </p>
            <button 
              onClick={() => setShowWarning(false)}
              className="w-full py-5 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl shadow-lg shadow-red-200 transition-all text-xl"
            >
              {language === 'ar' ? 'فهمت، العودة للاختبار' : 'I Understand, Return'}
            </button>
          </div>
        </div>
      )}

      {step === AppStep.LANGUAGE_SELECTION && (
        <LanguageSelection onSelect={handleLanguageSelect} />
      )}
      {step === AppStep.LOGIN && (
        <LoginForm language={language} onLogin={handleLogin} />
      )}
      {step === AppStep.QUIZ && student && (
        <QuizInterface 
          language={language} 
          questions={activeQuestions} 
          onFinish={handleQuizFinish} 
          timeLeft={timeLeft}
          setTimeLeft={setTimeLeft}
        />
      )}
      {step === AppStep.RESULT && student && (
        <ResultView 
          language={language} 
          student={student} 
          questions={activeQuestions} 
          userAnswers={userAnswers}
          onRestart={handleRestart}
        />
      )}
    </Layout>
  );
};

export default App;
