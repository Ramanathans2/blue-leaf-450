import React, { useEffect, useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const AIAvatar = ({ message }) => (
  <div className="flex items-start gap-3 p-4 bg-white/10 backdrop-blur rounded-2xl border border-white/20">
    <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center">
      <Icon name="Bot" className="w-5 h-5 text-white" />
    </div>
    <div className="flex-1">
      <p className="text-sm text-white/90">{message}</p>
    </div>
  </div>
);

const LearningStyleIndicator = ({ styles }) => (
  <div className="p-6 bg-white/5 backdrop-blur rounded-2xl border border-white/10">
    <h3 className="text-white font-semibold mb-4">Learning DNA</h3>
    <div className="space-y-4">
      {styles.map((s, idx) => (
        <div key={idx}>
          <div className="flex justify-between text-sm text-white/80 mb-1">
            <span>{s.label}</span>
            <span>{s.score}%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-400 rounded-full transition-all duration-500"
              style={{ width: `${s.score}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProfileCard = ({ student }) => (
  <div className="p-8 bg-white/5 backdrop-blur rounded-2xl border border-white/10">
    <div className="flex items-center gap-6">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
        <span className="text-3xl font-bold text-white">{student.initials}</span>
      </div>
      <div>
        <h2 className="text-3xl font-bold text-white">{student.name}</h2>
        <p className="text-white/60">{student.grade} · {student.school}</p>
        <div className="mt-2 flex items-center gap-2 text-sm text-white/80">
          <Icon name="MapPin" className="w-4 h-4" />
          <span>{student.location}</span>
        </div>
      </div>
    </div>
    <div className="mt-6 grid grid-cols-3 gap-4 text-center">
      <div>
        <div className="text-2xl font-bold text-white">{student.streak}</div>
        <div className="text-xs text-white/60">Day Streak</div>
      </div>
      <div>
        <div className="text-2xl font-bold text-white">{student.points}</div>
        <div className="text-xs text-white/60">Points</div>
      </div>
      <div>
        <div className="text-2xl font-bold text-white">{student.rank}</div>
        <div className="text-xs text-white/60">Global Rank</div>
      </div>
    </div>
  </div>
);

const StudentProfile = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: connect API endpoint /api/student/profile
    setTimeout(() => {
      setStudent({
        name: 'Ram Sharma',
        initials: 'RS',
        grade: 'Grade 11',
        school: 'Delhi Public School',
        location: 'New Delhi, IN',
        streak: 24,
        points: 8420,
        rank: 127,
        learningStyles: [
          { label: 'Visual', score: 92 },
          { label: 'Kinesthetic', score: 78 },
          { label: 'Auditory', score: 65 },
          { label: 'Reading', score: 70 }
        ],
        aiCoach: {
          message: 'Ram, your visual learning score is off the charts—try watching the new animated series on quantum mechanics to lock in complex concepts faster.'
        },
        preferences: {
          studyTime: '7 PM - 9 PM',
          breaks: 'Pomodoro 25/5',
          difficulty: 'Advanced',
          language: 'English + Hindi'
        },
        badges: [
          { name: 'Quantum Quest', icon: 'Atom' },
          { name: 'Streak Master', icon: 'Flame' },
          { name: 'Night Owl', icon: 'Moon' }
        ]
      });
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050506] flex items-center justify-center">
        <Icon name="Loader" className="w-8 h-8 text-indigo-400 animate-spin" />
      </div>
    );
  }

  return (
    <>
      <style jsx global>{`
        @keyframes slideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-slideUp {
          animation: slideUp 0.8s ease-out forwards;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      <div className="min-h-screen bg-[#050506] text-white font-sans">
        <header className="fixed top-0 left-0 right-0 z-20 bg-[#050506]/80 backdrop-blur border-b border-white/10">
          <div className="max-w-7xl mx-auto px-[5vw] py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Icon name="User" className="w-6 h-6 text-indigo-400" />
              <span className="text-lg font-semibold">Profile</span>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
              <a href="#" className="hover:text-white">Dashboard</a>
              <a href="#" className="hover:text-white">Settings</a>
            </nav>
          </div>
        </header>

        <main className="pt-[10vh]">
          <section className="py-[10vh] px-[5vw]">
            <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-2 space-y-8 animate-slideUp">
                <ProfileCard student={student} />
                <div className="p-6 bg-white/5 backdrop-blur rounded-2xl border border-white/10">
                  <h3 className="text-white font-semibold mb-4">Preferences</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-3">
                      <Icon name="Clock" className="w-5 h-5 text-indigo-400" />
                      <div>
                        <div className="text-white/60">Study Time</div>
                        <div className="text-white">{student.preferences.studyTime}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Icon name="Coffee" className="w-5 h-5 text-indigo-400" />
                      <div>
                        <div className="text-white/60">Breaks</div>
                        <div className="text-white">{student.preferences.breaks}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Icon name="BarChart" className="w-5 h-5 text-indigo-400" />
                      <div>
                        <div className="text-white/60">Difficulty</div>
                        <div className="text-white">{student.preferences.difficulty}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Icon name="Globe" className="w-5 h-5 text-indigo-400" />
                      <div>
                        <div className="text-white/60">Language</div>
                        <div className="text-white">{student.preferences.language}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6 animate-slideUp [animation-delay:0.2s]">
                <LearningStyleIndicator styles={student.learningStyles} />
                <AIAvatar message={student.aiCoach.message} />
                <div className="p-6 bg-white/5 backdrop-blur rounded-2xl border border-white/10">
                  <h3 className="text-white font-semibold mb-4">Badges</h3>
                  <div className="flex gap-4">
                    {student.badges.map((b, idx) => (
                      <div key={idx} className="group relative flex flex-col items-center gap-2">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-white/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                          <Icon name={b.icon} className="w-6 h-6 text-indigo-300" />
                        </div>
                        <span className="text-xs text-white/60">{b.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 py-8 px-[5vw]">
          <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <div>© 2025 EduPortal. All rights reserved.</div>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default StudentProfile;