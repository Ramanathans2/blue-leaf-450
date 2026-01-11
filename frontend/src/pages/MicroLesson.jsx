import React, { useEffect, useState } from 'react';
import * as Icons from 'lucide-react';
import physicsImage from '../assets/physics_lesson.jpg';
import whiteboardImage from '../assets/interactive_whiteboard.jpg';
import aiImage from '../assets/ai_avatar.jpg';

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

const VisualDiagram = ({ label, formula }) => (
  <div className="relative w-full h-64 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 gap-px opacity-10">
      {Array.from({ length: 64 }).map((_, i) => (
        <div key={i} className="bg-white" />
      ))}
    </div>
    <div className="relative z-10 text-center">
      <div className="text-4xl md:text-6xl font-mono text-white">{formula}</div>
      <div className="mt-2 text-sm text-white/60">{label}</div>
    </div>
  </div>
);

const ExplanationButtons = ({ options, onSelect }) => (
  <div className="grid md:grid-cols-3 gap-4">
    {options.map((opt, idx) => (
      <button
        key={idx}
        onClick={() => onSelect(opt)}
        className="group p-4 bg-white/5 backdrop-blur rounded-2xl border border-white/10 hover:border-indigo-400 hover:bg-white/10 transition-all duration-300 active:scale-95"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className={`p-2 rounded-lg ${opt.color} bg-opacity-10 border border-white/10`}>
            <Icon name={opt.icon} className="w-5 h-5 text-indigo-300" />
          </div>
          <span className="text-white font-medium">{opt.label}</span>
        </div>
        <p className="text-xs text-white/60">{opt.desc}</p>
      </button>
    ))}
  </div>
);

const LessonContent = ({ title, content, example }) => (
  <div className="p-6 bg-white/5 backdrop-blur rounded-2xl border border-white/10">
    <h2 className="text-2xl font-bold text-white mb-4">{title}</h2>
    <p className="text-white/80 leading-relaxed mb-4">{content}</p>
    <div className="p-4 bg-indigo-900/20 rounded-xl border border-white/10">
      <div className="flex items-center gap-2 mb-2">
        <Icon name="Lightbulb" className="w-5 h-5 text-yellow-300" />
        <span className="text-sm font-medium text-white">Example</span>
      </div>
      <p className="text-sm text-white/80">{example}</p>
    </div>
  </div>
);

const ChatInput = ({ onSend }) => {
  const [text, setText] = useState('');
  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText('');
  };
  return (
    <div className="flex items-center gap-3 p-3 bg-white/5 backdrop-blur rounded-2xl border border-white/10">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        placeholder="Ask a question..."
        className="flex-1 bg-transparent text-white placeholder-white/50 focus:outline-none"
      />
      <button
        onClick={handleSend}
        className="p-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 transition-colors active:scale-95"
      >
        <Icon name="Send" className="w-5 h-5 text-white" />
      </button>
    </div>
  );
};

const MicroLesson = () => {
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeStyle, setActiveStyle] = useState('Visual');
  const [chat, setChat] = useState([]);

  useEffect(() => {
    // TODO: connect API endpoint /api/student/lesson
    setTimeout(() => {
      setLesson({
        title: "Newton's Second Law",
        formula: 'F = ma',
        content: 'The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass.',
        example: 'A 2 kg skateboard pushed with a 10 N force accelerates at 5 m/s².',
        styles: [
          { label: 'Visual', icon: 'Eye', desc: 'Watch vectors animate', color: 'bg-cyan-500' },
          { label: 'Algebraic', icon: 'Sigma', desc: 'Step-by-step derivation', color: 'bg-pink-500' },
          { label: 'Real Life', icon: 'Rocket', desc: 'Everyday applications', color: 'bg-yellow-500' }
        ],
        aiTip: 'Tap the diagram to see force vectors in action—visual learners love this!'
      });
      setLoading(false);
    }, 600);
  }, []);

  const handleSend = (msg) => {
    setChat((c) => [...c, { sender: 'user', text: msg }]);
    setTimeout(() => {
      setChat((c) => [...c, { sender: 'ai', text: 'Great question! Force equals mass times acceleration.' }]);
    }, 500);
  };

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
              <Icon name="BookOpen" className="w-6 h-6 text-indigo-400" />
              <span className="text-lg font-semibold">MicroLesson</span>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
              <a href="#" className="hover:text-white">Dashboard</a>
              <a href="#" className="hover:text-white">Notes</a>
            </nav>
          </div>
        </header>

        <main className="pt-[10vh]">
          <section className="py-[10vh] px-[5vw]">
            <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-2 space-y-8 animate-slideUp">
                <div>
                  <h1 className="text-5xl md:text-8xl font-bold bg-gradient-to-br from-white to-indigo-300 bg-clip-text text-transparent">
                    {lesson.title}
                  </h1>
                  <p className="mt-4 text-white/60">Master the core concept in under 5 minutes</p>
                </div>

                <VisualDiagram label="Force-Mass-Acceleration Triangle" formula={lesson.formula} />

                <LessonContent
                  title={activeStyle + ' Explanation'}
                  content={lesson.content}
                  example={lesson.example}
                />

                <div>
                  <h3 className="text-white font-semibold mb-4">Choose your style</h3>
                  <ExplanationButtons
                    options={lesson.styles}
                    onSelect={(opt) => setActiveStyle(opt.label)}
                  />
                </div>
              </div>

              <div className="space-y-6 animate-slideUp [animation-delay:0.2s]">
                <AIAvatar message={lesson.aiTip} />

                <div className="p-4 bg-white/5 backdrop-blur rounded-2xl border border-white/10">
                  <h3 className="text-white font-semibold mb-3">Live Chat</h3>
                  <div className="h-48 overflow-y-auto space-y-3 mb-3 pr-2">
                    {chat.map((c, idx) => (
                      <div key={idx} className={`flex ${c.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs px-3 py-2 rounded-lg text-sm ${c.sender === 'user' ? 'bg-indigo-500 text-white' : 'bg-white/10 text-white/90'}`}>
                          {c.text}
                        </div>
                      </div>
                    ))}
                  </div>
                  <ChatInput onSend={handleSend} />
                </div>

                <div className="p-4 bg-white/5 backdrop-blur rounded-2xl border border-white/10">
                  <h3 className="text-white font-semibold mb-3">Quick Actions</h3>
                  <div className="flex gap-3">
                    <button className="flex-1 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors active:scale-95">
                      <Icon name="Bookmark" className="w-5 h-5 mx-auto text-white" />
                    </button>
                    <button className="flex-1 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors active:scale-95">
                      <Icon name="Share2" className="w-5 h-5 mx-auto text-white" />
                    </button>
                    <button className="flex-1 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors active:scale-95">
                      <Icon name="Download" className="w-5 h-5 mx-auto text-white" />
                    </button>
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

export default MicroLesson;