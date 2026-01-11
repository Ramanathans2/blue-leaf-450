import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as Icons from 'lucide-react';
import quizImage from '../assets/quiz_interface.jpg';
import gameImage from '../assets/game_quiz.jpg';
import progressImage from '../assets/progress_bar.jpg';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const navigate = useNavigate();
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050506]/90 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-300"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Icon name="GraduationCap" className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">EduPortal</span>
        </button>
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => navigate('/student/dashboard')} className="text-white/60 hover:text-white text-sm transition-colors duration-300">Dashboard</button>
          <button onClick={() => navigate('/microlesson')} className="text-white/60 hover:text-white text-sm transition-colors duration-300">Lessons</button>
          <button onClick={() => navigate('/studentprofile')} className="text-white/60 hover:text-white text-sm transition-colors duration-300">Profile</button>
        </nav>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
            <Icon name="Bell" className="w-5 h-5 text-white/80" />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
            <span className="text-white font-semibold text-sm">AR</span>
          </div>
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="border-t border-white/10 bg-[#050506] py-8 px-6 lg:px-8">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-white/40 text-sm">© 2025 EduPortal. All rights reserved.</p>
      <div className="flex items-center gap-6 text-sm text-white/60">
        <a href="#" className="hover:text-white transition-colors duration-300">Privacy</a>
        <a href="#" className="hover:text-white transition-colors duration-300">Terms</a>
        <a href="#" className="hover:text-white transition-colors duration-300">Help</a>
      </div>
    </div>
  </footer>
);

const ProgressIndicator = ({ current, total, score }) => (
  <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-indigo-500/20">
          <Icon name="Target" className="w-5 h-5 text-indigo-400" />
        </div>
        <div>
          <p className="text-white font-semibold">Question {current} of {total}</p>
          <p className="text-white/50 text-sm">Keep going!</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-2xl font-bold text-white">{score}</p>
        <p className="text-white/50 text-sm">Points</p>
      </div>
    </div>
    <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-700 ease-out"
        style={{ width: `${(current / total) * 100}%` }}
      />
    </div>
    <div className="mt-3 flex justify-between text-xs text-white/40">
      <span>Progress</span>
      <span>{Math.round((current / total) * 100)}%</span>
    </div>
  </div>
);

const QuestionCard = ({ question, questionNumber, totalQuestions, difficulty }) => {
  const difficultyColors = {
    easy: 'bg-green-500/20 text-green-400',
    medium: 'bg-yellow-500/20 text-yellow-400',
    hard: 'bg-red-500/20 text-red-400'
  };

  return (
    <div className="p-8 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-xl rounded-3xl border border-indigo-500/20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-white/60">Q{questionNumber}</span>
          <span className={`px-3 py-1 rounded-full text-sm ${difficultyColors[difficulty]}`}>
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </span>
        </div>
        <div className="flex items-center gap-2 text-white/40 text-sm">
          <Icon name="Clock" className="w-4 h-4" />
          <span>No time limit</span>
        </div>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-white leading-relaxed">{question}</h2>
    </div>
  );
};

const AnswerOptions = ({ options, selectedAnswer, correctAnswer, showFeedback, onSelect }) => {
  const getOptionState = (index) => {
    if (!showFeedback) {
      if (selectedAnswer === index) return 'selected';
      return 'default';
    }
    if (index === correctAnswer) return 'correct';
    if (selectedAnswer === index && index !== correctAnswer) return 'incorrect';
    return 'disabled';
  };

  const optionStyles = {
    default: 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-indigo-500/50 cursor-pointer',
    selected: 'bg-indigo-500/20 border-indigo-500/50 cursor-pointer',
    correct: 'bg-green-500/20 border-green-500/50',
    incorrect: 'bg-red-500/20 border-red-500/50',
    disabled: 'bg-white/5 border-white/10 opacity-50'
  };

  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <div className="grid gap-4">
      {options.map((option, index) => {
        const state = getOptionState(index);
        return (
          <button
            key={index}
            onClick={() => !showFeedback && onSelect(index)}
            disabled={showFeedback}
            className={`p-5 rounded-2xl border transition-all duration-300 text-left flex items-center gap-4 group ${optionStyles[state]} ${!showFeedback ? 'active:scale-[0.98]' : ''}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-colors duration-300 ${
              state === 'correct' ? 'bg-green-500 text-white' :
              state === 'incorrect' ? 'bg-red-500 text-white' :
              state === 'selected' ? 'bg-indigo-500 text-white' :
              'bg-white/10 text-white/60 group-hover:bg-indigo-500/20 group-hover:text-indigo-400'
            }`}>
              {state === 'correct' ? <Icon name="Check" className="w-5 h-5" /> :
               state === 'incorrect' ? <Icon name="X" className="w-5 h-5" /> :
               optionLabels[index]}
            </div>
            <span className={`text-lg ${
              state === 'correct' ? 'text-green-400' :
              state === 'incorrect' ? 'text-red-400' :
              'text-white/90'
            }`}>{option}</span>
          </button>
        );
      })}
    </div>
  );
};

const FeedbackPanel = ({ isCorrect, explanation, pointsEarned, onContinue }) => (
  <div className={`p-6 rounded-3xl border backdrop-blur-xl transition-all duration-500 ${
    isCorrect 
      ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/30' 
      : 'bg-gradient-to-br from-red-500/20 to-orange-500/20 border-red-500/30'
  }`}>
    <div className="flex items-start gap-4">
      <div className={`p-3 rounded-2xl ${isCorrect ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
        <Icon 
          name={isCorrect ? 'PartyPopper' : 'Lightbulb'} 
          className={`w-8 h-8 ${isCorrect ? 'text-green-400' : 'text-red-400'}`} 
        />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <h3 className={`text-xl font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
            {isCorrect ? 'Excellent Work!' : 'Not Quite Right'}
          </h3>
          {isCorrect && (
            <span className="px-3 py-1 bg-green-500/20 rounded-full text-green-400 text-sm font-medium">
              +{pointsEarned} pts
            </span>
          )}
        </div>
        <p className="text-white/70 leading-relaxed mb-4">{explanation}</p>
        <button
          onClick={onContinue}
          className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
            isCorrect 
              ? 'bg-green-500 hover:bg-green-600 text-white' 
              : 'bg-indigo-500 hover:bg-indigo-600 text-white'
          }`}
        >
          <span>Continue</span>
          <Icon name="ArrowRight" className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);

const QuizComplete = ({ score, totalQuestions, correctAnswers, onRestart, onDashboard }) => {
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);
  const grade = percentage >= 80 ? 'A' : percentage >= 60 ? 'B' : percentage >= 40 ? 'C' : 'D';
  const gradeColors = {
    A: 'from-green-500 to-emerald-500',
    B: 'from-blue-500 to-cyan-500',
    C: 'from-yellow-500 to-orange-500',
    D: 'from-red-500 to-pink-500'
  };

  return (
    <div className="text-center py-12">
      <div className="relative inline-block mb-8">
        <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${gradeColors[grade]} flex items-center justify-center`}>
          <span className="text-5xl font-bold text-white">{grade}</span>
        </div>
        <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center border-4 border-[#050506]">
          <Icon name="Award" className="w-6 h-6 text-white" />
        </div>
      </div>
      
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Quiz Complete!</h2>
      <p className="text-white/60 text-lg mb-8">Great effort on Newton's Second Law</p>
      
      <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-8">
        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <div className="text-3xl font-bold text-white mb-1">{score}</div>
          <div className="text-sm text-white/50">Points</div>
        </div>
        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <div className="text-3xl font-bold text-white mb-1">{correctAnswers}/{totalQuestions}</div>
          <div className="text-sm text-white/50">Correct</div>
        </div>
        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <div className="text-3xl font-bold text-white mb-1">{percentage}%</div>
          <div className="text-sm text-white/50">Accuracy</div>
        </div>
      </div>
      
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={onRestart}
          className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white font-medium transition-colors duration-300 flex items-center gap-2"
        >
          <Icon name="RotateCcw" className="w-5 h-5" />
          <span>Try Again</span>
        </button>
        <button
          onClick={onDashboard}
          className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-xl text-white font-medium transition-colors duration-300 flex items-center gap-2"
        >
          <span>Back to Dashboard</span>
          <Icon name="ArrowRight" className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

const AIHint = ({ hint, isVisible }) => {
  if (!isVisible) return null;
  
  return (
    <div className="p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl border border-purple-500/30">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-xl bg-purple-500/20">
          <Icon name="Bot" className="w-5 h-5 text-purple-400" />
        </div>
        <div>
          <p className="text-purple-400 text-sm font-medium mb-1">AI Hint</p>
          <p className="text-white/70 text-sm">{hint}</p>
        </div>
      </div>
    </div>
  );
};

const Quiz = () => {
  const navigate = useNavigate();
  const { topicId } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    // TODO: connect API endpoint /api/student/quiz
    const fetchQuiz = async () => {
      try {
        // const response = await fetch(`/api/student/quiz/${topicId}`);
        // const data = await response.json();
        // setQuiz(data);
        
        setTimeout(() => {
          setQuiz({
            id: topicId || 'newtons-second-law',
            title: "Newton's Second Law",
            subject: 'Physics',
            description: 'Test your understanding of Force, Mass, and Acceleration',
            questions: [
              {
                id: 1,
                question: "What is the mathematical formula for Newton's Second Law of Motion?",
                options: ['F = mv', 'F = ma', 'F = m/a', 'F = a/m'],
                correctAnswer: 1,
                difficulty: 'easy',
                points: 100,
                explanation: "Newton's Second Law states that Force equals mass times acceleration (F = ma). This fundamental equation shows that the acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass.",
                hint: 'Think about how force relates to how quickly something speeds up...'
              },
              {
                id: 2,
                question: 'A 5 kg object experiences a net force of 20 N. What is its acceleration?',
                options: ['100 m/s²', '4 m/s²', '25 m/s²', '0.25 m/s²'],
                correctAnswer: 1,
                difficulty: 'medium',
                points: 150,
                explanation: 'Using F = ma, we can rearrange to find a = F/m. So a = 20 N ÷ 5 kg = 4 m/s². The object accelerates at 4 meters per second squared.',
                hint: 'Rearrange F = ma to solve for acceleration...'
              },
              {
                id: 3,
                question: 'If you double the force on an object while keeping its mass constant, what happens to its acceleration?',
                options: ['It stays the same', 'It doubles', 'It halves', 'It quadruples'],
                correctAnswer: 1,
                difficulty: 'medium',
                points: 150,
                explanation: 'According to F = ma, acceleration is directly proportional to force. If you double the force (2F = ma), the acceleration must also double to maintain the equation balance.',
                hint: 'Consider the direct relationship between force and acceleration...'
              },
              {
                id: 4,
                question: 'What is the SI unit of force named after Sir Isaac Newton?',
                options: ['Joule', 'Watt', 'Newton', 'Pascal'],
                correctAnswer: 2,
                difficulty: 'easy',
                points: 100,
                explanation: 'The SI unit of force is the Newton (N), named in honor of Sir Isaac Newton. One Newton is defined as the force needed to accelerate a 1 kg mass at 1 m/s².',
                hint: 'The unit shares a name with the scientist who discovered these laws...'
              },
              {
                id: 5,
                question: 'A car with mass 1000 kg accelerates from rest to 20 m/s in 10 seconds. What is the net force acting on it?',
                options: ['200 N', '2000 N', '20000 N', '500 N'],
                correctAnswer: 1,
                difficulty: 'hard',
                points: 200,
                explanation: 'First, calculate acceleration: a = (v - u) / t = (20 - 0) / 10 = 2 m/s². Then use F = ma: F = 1000 kg × 2 m/s² = 2000 N.',
                hint: 'First find the acceleration using the change in velocity over time...'
              }
            ]
          });
          setLoading(false);
        }, 1000);
      } catch (err) {
        setLoading(false);
      }
    };
    
    fetchQuiz();
  }, [topicId]);

  const handleSelectAnswer = (index) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    setShowFeedback(true);
    
    const currentQ = quiz.questions[currentQuestion];
    if (selectedAnswer === currentQ.correctAnswer) {
      setScore(prev => prev + currentQ.points);
      setCorrectAnswers(prev => prev + 1);
    }
  };

  const handleContinue = () => {
    if (currentQuestion + 1 < quiz.questions.length) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setShowHint(false);
    } else {
      setQuizComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setCorrectAnswers(0);
    setQuizComplete(false);
    setShowHint(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050506] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Icon name="Brain" className="w-8 h-8 text-white" />
          </div>
          <p className="text-white/60">Loading quiz...</p>
        </div>
      </div>
    );
  }

  const currentQ = quiz?.questions[currentQuestion];

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="relative px-6 lg:px-8 py-8 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-10 left-1/4 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-4xl mx-auto">
            {!quizComplete ? (
              <>
                {/* Quiz Header */}
                <div className="mb-8">
                  <button 
                    onClick={() => navigate('/student/dashboard')}
                    className="flex items-center gap-2 text-white/60 hover:text-white mb-4 transition-colors duration-300"
                  >
                    <Icon name="ArrowLeft" className="w-4 h-4" />
                    <span className="text-sm">Exit Quiz</span>
                  </button>
                  
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 rounded-full text-sm">{quiz.subject}</span>
                    <div className="flex items-center gap-2 text-white/50 text-sm">
                      <Icon name="Zap" className="w-4 h-4 text-yellow-400" />
                      <span>{quiz.questions.reduce((acc, q) => acc + q.points, 0)} total points</span>
                    </div>
                  </div>
                  
                  <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{quiz.title} Quiz</h1>
                  <p className="text-white/60">{quiz.description}</p>
                </div>

                {/* Progress */}
                <div className="mb-8">
                  <ProgressIndicator 
                    current={currentQuestion + 1} 
                    total={quiz.questions.length} 
                    score={score}
                  />
                </div>

                {/* Question */}
                <div className="mb-6">
                  <QuestionCard
                    question={currentQ.question}
                    questionNumber={currentQuestion + 1}
                    totalQuestions={quiz.questions.length}
                    difficulty={currentQ.difficulty}
                  />
                </div>

                {/* Answer Options */}
                <div className="mb-6">
                  <AnswerOptions
                    options={currentQ.options}
                    selectedAnswer={selectedAnswer}
                    correctAnswer={currentQ.correctAnswer}
                    showFeedback={showFeedback}
                    onSelect={handleSelectAnswer}
                  />
                </div>

                {/* AI Hint */}
                {!showFeedback && (
                  <div className="mb-6">
                    {!showHint ? (
                      <button
                        onClick={() => setShowHint(true)}
                        className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors duration-300"
                      >
                        <Icon name="Lightbulb" className="w-4 h-4" />
                        <span className="text-sm">Need a hint?</span>
                      </button>
                    ) : (
                      <AIHint hint={currentQ.hint} isVisible={showHint} />
                    )}
                  </div>
                )}

                {/* Feedback or Submit */}
                {showFeedback ? (
                  <FeedbackPanel
                    isCorrect={selectedAnswer === currentQ.correctAnswer}
                    explanation={currentQ.explanation}
                    pointsEarned={currentQ.points}
                    onContinue={handleContinue}
                  />
                ) : (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedAnswer === null}
                    className={`w-full py-4 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                      selectedAnswer !== null
                        ? 'bg-indigo-500 hover:bg-indigo-600 text-white'
                        : 'bg-white/10 text-white/40 cursor-not-allowed'
                    }`}
                  >
                    <span>Submit Answer</span>
                    <Icon name="Send" className="w-5 h-5" />
                  </button>
                )}
              </>
            ) : (
              <QuizComplete
                score={score}
                totalQuestions={quiz.questions.length}
                correctAnswers={correctAnswers}
                onRestart={handleRestart}
                onDashboard={() => navigate('/student/dashboard')}
              />
            )}
          </div>
        </section>

        {/* Decorative Images Section */}
        {!quizComplete && (
          <section className="px-6 lg:px-8 py-8">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 h-32">
                  <img 
                    src={quizImage} 
                    alt="Quiz Interface" 
                    className="w-full h-full object-cover opacity-50"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-transparent" />
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-white/10 h-32">
                  <img 
                    src={gameImage} 
                    alt="Game Quiz" 
                    className="w-full h-full object-cover opacity-50"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-purple-500/20 to-transparent" />
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Quiz;