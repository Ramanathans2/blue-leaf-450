import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import heroImage from '../assets/teacher_dashboard.jpg';
import classroomImage from '../assets/classroom_analytics.jpg';
import conceptImage from '../assets/concept_charts.jpg';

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
          <a href="/teacher/dashboard" className="text-white font-medium text-sm">Dashboard</a>
          <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-300">Classes</a>
          <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-300">Analytics</a>
          <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-300">Resources</a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
            <Icon name="Bell" className="w-5 h-5 text-white/80" />
          </button>
          <button className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
            <Icon name="Settings" className="w-5 h-5 text-white/80" />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <span className="text-white font-semibold text-sm">AD</span>
          </div>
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
          <p className="text-white/40 text-sm">Empowering educators with AI-driven insights.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Platform</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><a href="#" className="hover:text-white transition-colors duration-300">Features</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Analytics</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-300">Integrations</a></li>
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
            <li><a href="#" className="hover:text-white transition-colors duration-300">Security</a></li>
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
            <Icon name="Linkedin" className="w-4 h-4 text-white/60" />
          </a>
          <a href="#" className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
            <Icon name="Youtube" className="w-4 h-4 text-white/60" />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

const AnalyticsChart = ({ data, title }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  return (
    <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-semibold text-lg">{title}</h3>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 text-xs rounded-full bg-indigo-500/20 text-indigo-400">Week</button>
          <button className="px-3 py-1 text-xs rounded-full bg-white/5 text-white/60 hover:bg-white/10 transition-colors duration-300">Month</button>
        </div>
      </div>
      <div className="flex items-end justify-between gap-2 h-48">
        {data.map((item, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full relative" style={{ height: '160px' }}>
              <div
                className="absolute bottom-0 w-full rounded-t-lg bg-gradient-to-t from-indigo-500 to-purple-500 transition-all duration-500 hover:from-indigo-400 hover:to-purple-400"
                style={{ height: `${(item.value / maxValue) * 100}%` }}
              />
            </div>
            <span className="text-xs text-white/60">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ConceptInsights = ({ concepts }) => (
  <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-white font-semibold text-lg">Concept Struggle Analysis</h3>
      <Icon name="AlertTriangle" className="w-5 h-5 text-amber-400" />
    </div>
    <div className="space-y-4">
      {concepts.map((concept, idx) => (
        <div key={idx} className="group">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${concept.struggle > 60 ? 'bg-red-400' : concept.struggle > 40 ? 'bg-amber-400' : 'bg-green-400'}`} />
              <span className="text-white/90 text-sm font-medium">{concept.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white/60 text-sm">{concept.studentsAffected} students</span>
              <span className={`text-sm font-semibold ${concept.struggle > 60 ? 'text-red-400' : concept.struggle > 40 ? 'text-amber-400' : 'text-green-400'}`}>
                {concept.struggle}%
              </span>
            </div>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${concept.struggle > 60 ? 'bg-gradient-to-r from-red-500 to-red-400' : concept.struggle > 40 ? 'bg-gradient-to-r from-amber-500 to-amber-400' : 'bg-gradient-to-r from-green-500 to-green-400'}`}
              style={{ width: `${concept.struggle}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {concept.recommendation}
          </p>
        </div>
      ))}
    </div>
  </div>
);

const ClassOverview = ({ classData }) => (
  <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-indigo-500/50 transition-all duration-300">
    <div className="flex items-start justify-between mb-4">
      <div>
        <h3 className="text-white font-semibold text-lg">{classData.name}</h3>
        <p className="text-white/50 text-sm">{classData.subject}</p>
      </div>
      <div className={`px-3 py-1 rounded-full text-xs font-medium ${classData.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/60'}`}>
        {classData.status === 'active' ? 'Live Now' : 'Scheduled'}
      </div>
    </div>
    <div className="grid grid-cols-2 gap-4 mb-4">
      <div className="p-3 bg-white/5 rounded-xl">
        <div className="flex items-center gap-2 mb-1">
          <Icon name="Users" className="w-4 h-4 text-indigo-400" />
          <span className="text-xs text-white/60">Students</span>
        </div>
        <span className="text-xl font-bold text-white">{classData.students}</span>
      </div>
      <div className="p-3 bg-white/5 rounded-xl">
        <div className="flex items-center gap-2 mb-1">
          <Icon name="Target" className="w-4 h-4 text-purple-400" />
          <span className="text-xs text-white/60">Avg Score</span>
        </div>
        <span className="text-xl font-bold text-white">{classData.avgScore}%</span>
      </div>
      <div className="p-3 bg-white/5 rounded-xl">
        <div className="flex items-center gap-2 mb-1">
          <Icon name="CheckCircle" className="w-4 h-4 text-green-400" />
          <span className="text-xs text-white/60">Attendance</span>
        </div>
        <span className="text-xl font-bold text-white">{classData.attendance}%</span>
      </div>
      <div className="p-3 bg-white/5 rounded-xl">
        <div className="flex items-center gap-2 mb-1">
          <Icon name="Zap" className="w-4 h-4 text-amber-400" />
          <span className="text-xs text-white/60">Active</span>
        </div>
        <span className="text-xl font-bold text-white">{classData.activeNow}</span>
      </div>
    </div>
    <button className="w-full py-3 rounded-xl bg-indigo-500/20 text-indigo-400 font-medium text-sm hover:bg-indigo-500/30 transition-colors duration-300 flex items-center justify-center gap-2">
      <Icon name="ArrowRight" className="w-4 h-4" />
      View Details
    </button>
  </div>
);

const StatCard = ({ icon, value, label, trend, color }) => {
  const colorClasses = {
    indigo: 'from-indigo-500 to-indigo-400',
    purple: 'from-purple-500 to-purple-400',
    green: 'from-green-500 to-green-400',
    amber: 'from-amber-500 to-amber-400'
  };
  
  return (
    <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-2xl bg-gradient-to-br ${colorClasses[color]} bg-opacity-20`}>
          <Icon name={icon} className="w-6 h-6 text-white" />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-sm ${trend >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            <Icon name={trend >= 0 ? 'TrendingUp' : 'TrendingDown'} className="w-4 h-4" />
            <span>{trend >= 0 ? '+' : ''}{trend}%</span>
          </div>
        )}
      </div>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      <div className="text-sm text-white/50">{label}</div>
    </div>
  );
};

const QuickActions = () => (
  <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
    <h3 className="text-white font-semibold text-lg mb-4">Quick Actions</h3>
    <div className="grid grid-cols-2 gap-3">
      <button className="p-4 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 hover:border-indigo-500/50 transition-all duration-300 flex flex-col items-center gap-2 group">
        <div className="p-3 rounded-xl bg-indigo-500/20 group-hover:bg-indigo-500/30 transition-colors duration-300">
          <Icon name="Plus" className="w-5 h-5 text-indigo-400" />
        </div>
        <span className="text-sm text-white/80">Create Quiz</span>
      </button>
      <button className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-white/10 hover:border-purple-500/50 transition-all duration-300 flex flex-col items-center gap-2 group">
        <div className="p-3 rounded-xl bg-purple-500/20 group-hover:bg-purple-500/30 transition-colors duration-300">
          <Icon name="Upload" className="w-5 h-5 text-purple-400" />
        </div>
        <span className="text-sm text-white/80">Upload Material</span>
      </button>
      <button className="p-4 rounded-2xl bg-gradient-to-br from-green-500/20 to-cyan-500/20 border border-white/10 hover:border-green-500/50 transition-all duration-300 flex flex-col items-center gap-2 group">
        <div className="p-3 rounded-xl bg-green-500/20 group-hover:bg-green-500/30 transition-colors duration-300">
          <Icon name="Video" className="w-5 h-5 text-green-400" />
        </div>
        <span className="text-sm text-white/80">Start Session</span>
      </button>
      <button className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-white/10 hover:border-amber-500/50 transition-all duration-300 flex flex-col items-center gap-2 group">
        <div className="p-3 rounded-xl bg-amber-500/20 group-hover:bg-amber-500/30 transition-colors duration-300">
          <Icon name="MessageSquare" className="w-5 h-5 text-amber-400" />
        </div>
        <span className="text-sm text-white/80">Announce</span>
      </button>
    </div>
  </div>
);

const RecentActivity = ({ activities }) => (
  <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
    <h3 className="text-white font-semibold text-lg mb-4">Recent Activity</h3>
    <div className="space-y-4">
      {activities.map((activity, idx) => (
        <div key={idx} className="flex items-start gap-3">
          <div className={`p-2 rounded-xl ${activity.type === 'quiz' ? 'bg-indigo-500/20' : activity.type === 'submission' ? 'bg-green-500/20' : 'bg-amber-500/20'}`}>
            <Icon 
              name={activity.type === 'quiz' ? 'FileQuestion' : activity.type === 'submission' ? 'FileCheck' : 'MessageCircle'} 
              className={`w-4 h-4 ${activity.type === 'quiz' ? 'text-indigo-400' : activity.type === 'submission' ? 'text-green-400' : 'text-amber-400'}`} 
            />
          </div>
          <div className="flex-1">
            <p className="text-white/90 text-sm">{activity.message}</p>
            <p className="text-white/40 text-xs mt-1">{activity.time}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const TeacherDashboard = () => {
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // TODO: connect API endpoint /api/teacher/dashboard
        // const response = await fetch('/api/teacher/dashboard');
        // const data = await response.json();
        // setTeacher(data);
        
        setTimeout(() => {
          setTeacher({
            name: 'Anita Desai',
            role: 'Senior Physics Teacher',
            stats: {
              totalStudents: 156,
              activeClasses: 6,
              avgEngagement: 87,
              completionRate: 92
            },
            weeklyData: [
              { label: 'Mon', value: 85 },
              { label: 'Tue', value: 72 },
              { label: 'Wed', value: 90 },
              { label: 'Thu', value: 78 },
              { label: 'Fri', value: 95 },
              { label: 'Sat', value: 60 },
              { label: 'Sun', value: 45 }
            ],
            classes: [
              { name: 'Physics 11A', subject: 'Classical Mechanics', students: 32, avgScore: 78, attendance: 94, activeNow: 28, status: 'active' },
              { name: 'Physics 11B', subject: 'Thermodynamics', students: 30, avgScore: 82, attendance: 96, activeNow: 0, status: 'scheduled' },
              { name: 'Physics 12A', subject: 'Electromagnetism', students: 28, avgScore: 85, attendance: 92, activeNow: 0, status: 'scheduled' }
            ],
            conceptStruggles: [
              { name: "Newton's Second Law", struggle: 68, studentsAffected: 45, recommendation: 'Consider adding more interactive force diagrams and real-world examples.' },
              { name: 'Wave Interference', struggle: 52, studentsAffected: 34, recommendation: 'Visual simulations have shown 40% improvement in comprehension.' },
              { name: 'Vector Calculus', struggle: 45, studentsAffected: 29, recommendation: 'Break down into smaller modules with step-by-step solutions.' },
              { name: 'Energy Conservation', struggle: 32, studentsAffected: 21, recommendation: 'Current understanding is good. Reinforce with practice problems.' }
            ],
            recentActivity: [
              { type: 'quiz', message: '15 students completed the Mechanics Quiz', time: '10 minutes ago' },
              { type: 'submission', message: 'New assignment submitted by Sarah Chen', time: '25 minutes ago' },
              { type: 'question', message: 'Question posted in Wave Functions discussion', time: '1 hour ago' },
              { type: 'quiz', message: 'Quiz results available for Thermodynamics', time: '2 hours ago' }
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
          <p className="text-white/60">Loading dashboard...</p>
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
                  <div className="flex items-center gap-2 px-4 py-2 bg-indigo-500/20 rounded-full">
                    <Icon name="Sparkles" className="w-4 h-4 text-indigo-400" />
                    <span className="text-indigo-400 text-sm font-medium">AI-Powered Insights</span>
                  </div>
                </div>
                
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                    Welcome back,
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    {teacher.name}
                  </span>
                </h1>
                
                <p className="text-lg text-white/60 mb-8 max-w-lg">
                  Your classroom analytics are ready. Track student progress, identify concept struggles, and optimize your teaching strategy.
                </p>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <StatCard icon="Users" value={teacher.stats.totalStudents} label="Total Students" trend={8} color="indigo" />
                  <StatCard icon="BookOpen" value={teacher.stats.activeClasses} label="Active Classes" color="purple" />
                  <StatCard icon="TrendingUp" value={`${teacher.stats.avgEngagement}%`} label="Engagement" trend={5} color="green" />
                  <StatCard icon="CheckCircle" value={`${teacher.stats.completionRate}%`} label="Completion" trend={3} color="amber" />
                </div>
              </div>
              
              <div className="relative hidden lg:block">
                <div className="relative rounded-3xl overflow-hidden border border-white/10">
                  <img 
                    src={heroImage} 
                    alt="Teacher Dashboard Overview" 
                    className="w-full h-auto object-cover"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Analytics Section */}
        <section className="px-6 lg:px-8 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <AnalyticsChart data={teacher.weeklyData} title="Weekly Engagement" />
              </div>
              <QuickActions />
            </div>
          </div>
        </section>

        {/* Classes Overview */}
        <section className="px-6 lg:px-8 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Your Classes</h2>
                <p className="text-white/50">Monitor and manage your active classrooms</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-xl transition-colors duration-300">
                <Icon name="Plus" className="w-4 h-4" />
                <span className="text-sm font-medium">New Class</span>
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teacher.classes.map((classData, idx) => (
                <ClassOverview key={idx} classData={classData} />
              ))}
            </div>
          </div>
        </section>

        {/* Concept Insights & Activity */}
        <section className="px-6 lg:px-8 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <ConceptInsights concepts={teacher.conceptStruggles} />
              </div>
              <RecentActivity activities={teacher.recentActivity} />
            </div>
          </div>
        </section>

        {/* Feature Images Section */}
        <section className="px-6 lg:px-8 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative rounded-3xl overflow-hidden border border-white/10 group">
                <img 
                  src={classroomImage} 
                  alt="Classroom Analytics" 
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-2">Classroom Analytics</h3>
                  <p className="text-white/60 text-sm">Deep insights into student performance patterns</p>
                </div>
              </div>
              <div className="relative rounded-3xl overflow-hidden border border-white/10 group">
                <img 
                  src={conceptImage} 
                  alt="Concept Charts" 
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-2">Concept Mapping</h3>
                  <p className="text-white/60 text-sm">Visualize learning gaps and opportunities</p>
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

export default TeacherDashboard;