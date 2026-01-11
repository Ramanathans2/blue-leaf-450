import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import heroImage from '../assets/student_dashboard.jpg';
import subjectImage from '../assets/subject_cards.jpg';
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
          <a href="/student/dashboard" className="text-white font-medium text-sm">Dashboard</a>
          <a href="/microlesson" className="text-white/60 hover:text-white text-sm transition-colors duration-300">Lessons</a>
          <a href="/studentprofile" className="text-white/60 hover:text-white text-sm transition-colors duration-300">Profile</a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
            <Icon name="Bell" className="w-5 h-5 text-white/80" />
          </button>
          <button className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
            <Icon name="Settings" className="w-5 h-5 text-white/80" />
          </button>
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="border-t border-white/10 bg-[#050506] py-12 px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Icon name="GraduationCap" className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold">EduPortal</span>
          </div>
          <p className="text-white/40 text-sm">Empowering learners with AI-driven education.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Platform</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><a href="#" className="hover:text-white transition-colors duration-300">Features</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Pricing</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Updates</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><a href="#" className="hover:text-white transition-colors duration-300">Documentation</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Help Center</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Community</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Legal</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><a href="#" className="hover:text-white transition-colors duration-300">Privacy</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Terms</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Cookies</a></li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/40 text-sm">© 2025 EduPortal. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
            <Icon name="Twitter" className="w-4 h-4 text-white/60" />
          </a>
          <a href="#" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
            <Icon name="Github" className="w-4 h-4 text-white/60" />
          </a>
          <a href="#" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
            <Icon name="Linkedin" className="w-4 h-4 text-white/60" />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

const AIAvatar = ({ message, tip }) => (
  <div className="relative p-6 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden">
    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/30 rounded-full blur-3xl" />
    <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/30 rounded-full blur-3xl" />
    <div className="relative z-10">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
          <Icon name="Bot" className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-white font-semibold">Newton AI</span>
            <span className="px-2 py-0.5 bg-indigo-500/30 rounded-full text-xs text-indigo-300">Online</span>
          </div>
          <p className="text-white/80 text-sm leading-relaxed mb-3">{message}</p>
          <div className="p-3 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <Icon name="Lightbulb" className="w-4 h-4 text-yellow-400" />
              <span className="text-xs text-white/60 uppercase tracking-wider">Daily Tip</span>
            </div>
            <p className="text-white/70 text-sm">{tip}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ProgressBar = ({ value, label, color = 'indigo' }) => {
  const colorClasses = {
    indigo: 'from-indigo-500 to-indigo-400',
    purple: 'from-purple-500 to-purple-400',
    cyan: 'from-cyan-500 to-cyan-400',
    pink: 'from-pink-500 to-pink-400',
    green: 'from-green-500 to-green-400',
    yellow: 'from-yellow-500 to-yellow-400'
  };
  
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-white/70">{label}</span>
        <span className="text-white font-medium">{value}%</span>
      </div>
      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${colorClasses[color] || colorClasses.indigo} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
};

const SubjectCard = ({ title, icon, progress, color, lessonsCount, nextLesson }) => {
  const navigate = useNavigate();
  const colorStyles = {
    cyan: { bg: 'bg-cyan-500', glow: 'bg-cyan-500/30', text: 'text-cyan-400' },
    pink: { bg: 'bg-pink-500', glow: 'bg-pink-500/30', text: 'text-pink-400' },
    yellow: { bg: 'bg-yellow-500', glow: 'bg-yellow-500/30', text: 'text-yellow-400' },
    green: { bg: 'bg-green-500', glow: 'bg-green-500/30', text: 'text-green-400' },
    purple: { bg: 'bg-purple-500', glow: 'bg-purple-500/30', text: 'text-purple-400' },
    indigo: { bg: 'bg-indigo-500', glow: 'bg-indigo-500/30', text: 'text-indigo-400' }
  };
  
  const style = colorStyles[color] || colorStyles.indigo;
  
  return (
    <div className="group relative p-6 bg-[#0a0a0b] border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-500 cursor-pointer"
         onClick={() => navigate('/microlesson')}>
      <div className={`absolute -top-16 -right-16 w-40 h-40 ${style.glow} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className={`p-4 rounded-2xl ${style.bg}/10 border border-white/10`}>
            <Icon name={icon} className={`w-7 h-7 ${style.text}`} />
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-white">{progress}%</span>
            <p className="text-xs text-white/40">Complete</p>
          </div>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-white/50 text-sm mb-4">{lessonsCount} lessons · {nextLesson}</p>
        <ProgressBar value={progress} label="" color={color} />
        <button className={`mt-4 flex items-center gap-2 text-sm ${style.text} group-hover:gap-3 transition-all duration-300`}>
          <span>Continue Learning</span>
          <Icon name="ArrowRight" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const TopicCard = ({ title, duration, difficulty, icon, topicId }) => {
  const navigate = useNavigate();
  const difficultyColors = {
    Easy: 'bg-green-500/20 text-green-400',
    Medium: 'bg-yellow-500/20 text-yellow-400',
    Hard: 'bg-red-500/20 text-red-400'
  };
  
  return (
    <div 
      onClick={() => navigate(`/student/quiz/${topicId}`)}
      className="group p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
    >
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-indigo-500/10 border border-white/10 group-hover:bg-indigo-500/20 transition-colors duration-300">
          <Icon name={icon} className="w-5 h-5 text-indigo-400" />
        </div>
        <div className="flex-1">
          <h4 className="text-white font-medium mb-1">{title}</h4>
          <div className="flex items-center gap-3">
            <span className="text-white/50 text-sm flex items-center gap-1">
              <Icon name="Clock" className="w-3 h-3" />
              {duration}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${difficultyColors[difficulty]}`}>
              {difficulty}
            </span>
          </div>
        </div>
        <Icon name="PlayCircle" className="w-8 h-8 text-indigo-400 group-hover:text-indigo-300 group-hover:scale-110 transition-all duration-300" />
      </div>
    </div>
  );
};

const StatCard = ({ icon, value, label, trend }) => (
  <div className="p-5 bg-white/5 rounded-2xl border border-white/10">
    <div className="flex items-center justify-between mb-3">
      <div className="p-2 rounded-xl bg-indigo-500/10">
        <Icon name={icon} className="w-5 h-5 text-indigo-400" />
      </div>
      {trend && (
        <span className={`text-xs px-2 py-1 rounded-full ${trend > 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
          {trend > 0 ? '+' : ''}{trend}%
        </span>
      )}
    </div>
    <div className="text-2xl font-bold text-white mb-1">{value}</div>
    <div className="text-sm text-white/50">{label}</div>
  </div>
);

const StudentDashboard = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // TODO: connect API endpoint /api/student/dashboard
        // const response = await fetch('/api/student/dashboard');
        // const data = await response.json();
        // setStudent(data);
        
        setTimeout(() => {
          setStudent({
            name: 'Alex Rivera',
            avatar: null,
            subjects: [
              { 
                title: 'Physics', 
                icon: 'Atom', 
                progress: 78, 
                color: 'cyan',
                lessonsCount: 24,
                nextLesson: "Newton's Second Law"
              },
              { 
                title: 'Mathematics', 
                icon: 'Sigma', 
                progress: 65, 
                color: 'pink',
                lessonsCount: 32,
                nextLesson: 'Vector Spaces'
              },
              { 
                title: 'Computer Science', 
                icon: 'Brain', 
                progress: 92, 
                color: 'purple',
                lessonsCount: 28,
                nextLesson: 'Neural Networks'
              },
              { 
                title: 'Chemistry', 
                icon: 'FlaskConical', 
                progress: 54, 
                color: 'green',
                lessonsCount: 20,
                nextLesson: 'Organic Compounds'
              }
            ],
            stats: {
              weeklyGoal: 85,
              streak: 12,
              totalHours: 47,
              quizzesPassed: 28,
              averageScore: 87
            },
            aiMessage: "Great progress on Physics! You're 78% through the curriculum. I noticed you excel at understanding force concepts.",
            aiTip: "Focus on Newton's Second Law today—your pattern recognition scores suggest you'll master F=ma quickly with practice problems.",
            upcoming: [
              { title: "Newton's Second Law", duration: '15 min', difficulty: 'Medium', icon: 'Atom', topicId: 'newtons-second-law' },
              { title: 'Wave Functions', duration: '20 min', difficulty: 'Hard', icon: 'Waves', topicId: 'wave-functions' },
              { title: 'Neural Networks Intro', duration: '12 min', difficulty: 'Easy', icon: 'Brain', topicId: 'neural-networks' },
              { title: 'Organic Reactions', duration: '18 min', difficulty: 'Medium', icon: 'FlaskConical', topicId: 'organic-reactions' }
            ],
            recentActivity: [
              { action: 'Completed Quiz', subject: 'Physics', score: 92, time: '2 hours ago' },
              { action: 'Finished Lesson', subject: 'Mathematics', score: null, time: '5 hours ago' },
              { action: 'Started Course', subject: 'Chemistry', score: null, time: '1 day ago' }
            ]
          });
          setLoading(false);
        }, 800);
      } catch (err) {
        setError('Failed to load dashboard data');
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050506] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Icon name="Loader" className="w-8 h-8 text-white animate-spin" />
          </div>
          <p className="text-white/60">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#050506] flex items-center justify-center">
        <div className="text-center p-8 bg-red-500/10 rounded-3xl border border-red-500/20">
          <Icon name="AlertCircle" className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <p className="text-white mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-colors duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="relative px-6 lg:px-8 py-12 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-2 px-4 py-2 bg-orange-500/20 rounded-full">
                    <Icon name="Flame" className="w-4 h-4 text-orange-400" />
                    <span className="text-orange-400 text-sm font-medium">{student.stats.streak} Day Streak</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-indigo-500/20 rounded-full">
                    <Icon name="Trophy" className="w-4 h-4 text-indigo-400" />
                    <span className="text-indigo-400 text-sm font-medium">Top 10%</span>
                  </div>
                </div>
                
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                    Welcome back,
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    {student.name}
                  </span>
                </h1>
                
                <p className="text-lg text-white/60 mb-8 max-w-lg">
                  You're making excellent progress. Continue where you left off and reach your weekly learning goal.
                </p>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <StatCard icon="Target" value={`${student.stats.weeklyGoal}%`} label="Weekly Goal" trend={12} />
                  <StatCard icon="Clock" value={`${student.stats.totalHours}h`} label="Total Hours" trend={8} />
                  <StatCard icon="CheckCircle" value={student.stats.quizzesPassed} label="Quizzes Passed" trend={15} />
                  <StatCard icon="TrendingUp" value={`${student.stats.averageScore}%`} label="Avg Score" trend={5} />
                </div>
              </div>
              
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden border border-white/10">
                  <img 
                    src={heroImage} 
                    alt="Student Dashboard Overview" 
                    className="w-full h-auto object-cover"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Avatar Section */}
        <section className="px-6 lg:px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <AIAvatar message={student.aiMessage} tip={student.aiTip} />
          </div>
        </section>

        {/* Subjects Grid */}
        <section className="px-6 lg:px-8 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Your Subjects</h2>
                <p className="text-white/50">Continue learning where you left off</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors duration-300">
                <Icon name="Plus" className="w-4 h-4 text-white/70" />
                <span className="text-white/70 text-sm">Add Subject</span>
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {student.subjects.map((subject, idx) => (
                <SubjectCard key={idx} {...subject} />
              ))}
            </div>
          </div>
        </section>

        {/* Upcoming Lessons & Progress */}
        <section className="px-6 lg:px-8 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Upcoming Lessons */}
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl md:text-2xl font-bold text-white">Up Next</h2>
                  <a href="/microlesson" className="text-indigo-400 text-sm hover:text-indigo-300 transition-colors duration-300 flex items-center gap-1">
                    View All <Icon name="ArrowRight" className="w-4 h-4" />
                  </a>
                </div>
                <div className="space-y-4">
                  {student.upcoming.map((topic, idx) => (
                    <TopicCard key={idx} {...topic} />
                  ))}
                </div>
              </div>
              
              {/* Progress Overview */}
              <div className="space-y-6">
                <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-6">Weekly Progress</h3>
                  <div className="relative mb-6">
                    <div className="w-32 h-32 mx-auto relative">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
                        <circle 
                          cx="50" cy="50" r="40" 
                          stroke="url(#progressGradient)" 
                          strokeWidth="8" 
                          fill="none" 
                          strokeLinecap="round"
                          strokeDasharray={`${student.stats.weeklyGoal * 2.51} 251`}
                        />
                        <defs>
                          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#a855f7" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <span className="text-3xl font-bold text-white">{student.stats.weeklyGoal}%</span>
                          <p className="text-xs text-white/50">Complete</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-white/60 text-sm">15% more to reach your goal!</p>
                    <button className="mt-4 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-medium rounded-xl transition-all duration-300 w-full">
                      Continue Learning
                    </button>
                  </div>
                </div>
                
                {/* Recent Activity */}
                <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
                  <div className="space-y-4">
                    {student.recentActivity.map((activity, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl ${activity.score ? 'bg-green-500/10' : 'bg-indigo-500/10'}`}>
                          <Icon 
                            name={activity.score ? 'CheckCircle' : 'BookOpen'} 
                            className={`w-4 h-4 ${activity.score ? 'text-green-400' : 'text-indigo-400'}`} 
                          />
                        </div>
                        <div className="flex-1">
                          <p className="text-white text-sm">{activity.action}</p>
                          <p className="text-white/40 text-xs">{activity.subject} · {activity.time}</p>
                        </div>
                        {activity.score && (
                          <span className="text-green-400 font-medium text-sm">{activity.score}%</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default StudentDashboard;