import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import physicsImage from '../assets/physics_lesson.jpg';
import newtonImage from '../assets/newton\'s_law.jpg';
import aiAvatarImage from '../assets/ai_avatar.jpg';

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
          <button onClick={() => navigate('/microlesson')} className="text-white font-medium text-sm">Lessons</button>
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

const AIAvatar = ({ isTyping, currentMessage }) => (
  <div className="flex items-start gap-4">
    <div className="relative flex-shrink-0">
      <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-indigo-500/50">
        <img 
          src={aiAvatarImage} 
          alt="AI Tutor Avatar" 
          className="w-full h-full object-cover"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>
      <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-[#050506]" />
    </div>
    <div className="flex-1 p-4 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl rounded-tl-none border border-white/10">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-indigo-400 font-semibold text-sm">Newton AI</span>
        <span className="px-2 py-0.5 bg-indigo-500/30 rounded-full text-xs text-indigo-300">Tutor</span>
      </div>
      {isTyping ? (
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      ) : (
        <p className="text-white/80 text-sm leading-relaxed">{currentMessage}</p>
      )}
    </div>
  </div>
);

const LessonContent = ({ content, explanationStyle }) => {
  const styleConfig = {
    simple: { title: 'Simple Explanation', icon: 'Lightbulb', color: 'cyan' },
    technical: { title: 'Technical Deep Dive', icon: 'Code', color: 'purple' },
    analogy: { title: 'Real-World Analogy', icon: 'Globe', color: 'green' },
    visual: { title: 'Visual Learning', icon: 'Eye', color: 'pink' }
  };

  const config = styleConfig[explanationStyle] || styleConfig.simple;
  const colorClasses = {
    cyan: 'from-cyan-500/20 to-cyan-600/20 border-cyan-500/30',
    purple: 'from-purple-500/20 to-purple-600/20 border-purple-500/30',
    green: 'from-green-500/20 to-green-600/20 border-green-500/30',
    pink: 'from-pink-500/20 to-pink-600/20 border-pink-500/30'
  };

  return (
    <div className={`p-6 bg-gradient-to-br ${colorClasses[config.color]} rounded-3xl border backdrop-blur-xl`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-xl bg-${config.color}-500/20`}>
          <Icon name={config.icon} className={`w-5 h-5 text-${config.color}-400`} />
        </div>
        <h3 className="text-white font-semibold">{config.title}</h3>
      </div>
      <div className="prose prose-invert max-w-none">
        <p className="text-white/80 leading-relaxed whitespace-pre-line">{content}</p>
      </div>
    </div>
  );
};

const ExplanationButtons = ({ currentStyle, onStyleChange }) => {
  const styles = [
    { id: 'simple', label: 'Simple', icon: 'Lightbulb', description: 'Easy to understand' },
    { id: 'technical', label: 'Technical', icon: 'Code', description: 'In-depth details' },
    { id: 'analogy', label: 'Analogy', icon: 'Globe', description: 'Real-world examples' },
    { id: 'visual', label: 'Visual', icon: 'Eye', description: 'Diagrams & charts' }
  ];

  return (
    <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
        <Icon name="Sparkles" className="w-5 h-5 text-indigo-400" />
        Learning Style
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {styles.map((style) => (
          <button
            key={style.id}
            onClick={() => onStyleChange(style.id)}
            className={`p-4 rounded-2xl border transition-all duration-300 text-left ${
              currentStyle === style.id
                ? 'bg-indigo-500/20 border-indigo-500/50'
                : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <Icon name={style.icon} className={`w-5 h-5 ${currentStyle === style.id ? 'text-indigo-400' : 'text-white/60'}`} />
              <span className={`font-medium ${currentStyle === style.id ? 'text-white' : 'text-white/80'}`}>{style.label}</span>
            </div>
            <p className="text-xs text-white/50">{style.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

const ChatInterface = ({ messages, onSendMessage, isLoading }) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const suggestedQuestions = [
    "Can you give me another example?",
    "What happens if mass doubles?",
    "How does this relate to momentum?"
  ];

  return (
    <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 flex flex-col h-[400px]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Icon name="MessageCircle" className="w-5 h-5 text-indigo-400" />
          Ask Questions
        </h3>
        <span className="text-xs text-white/40">{messages.length} messages</span>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl ${
              msg.role === 'user'
                ? 'bg-indigo-500 text-white rounded-br-none'
                : 'bg-white/10 text-white/80 rounded-bl-none'
            }`}>
              <p className="text-sm">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/10 p-3 rounded-2xl rounded-bl-none">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {messages.length === 0 && (
        <div className="mb-4">
          <p className="text-xs text-white/40 mb-2">Suggested questions:</p>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => onSendMessage(q)}
                className="px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white/70 transition-colors duration-300"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask about Newton's Second Law..."
          className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-indigo-500/50 transition-colors duration-300"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isLoading}
          className="p-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-white/10 disabled:cursor-not-allowed rounded-xl transition-colors duration-300"
        >
          <Icon name="Send" className="w-5 h-5 text-white" />
        </button>
      </form>
    </div>
  );
};

const ProgressTracker = ({ progress, sections }) => (
  <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-white font-semibold">Lesson Progress</h3>
      <span className="text-indigo-400 font-bold">{progress}%</span>
    </div>
    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-4">
      <div 
        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-700"
        style={{ width: `${progress}%` }}
      />
    </div>
    <div className="space-y-2">
      {sections.map((section, idx) => (
        <div key={idx} className="flex items-center gap-3">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
            section.completed ? 'bg-green-500/20' : 'bg-white/10'
          }`}>
            {section.completed ? (
              <Icon name="Check" className="w-4 h-4 text-green-400" />
            ) : (
              <span className="text-xs text-white/60">{idx + 1}</span>
            )}
          </div>
          <span className={`text-sm ${section.completed ? 'text-white/80' : 'text-white/50'}`}>
            {section.title}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const Lesson = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [lesson, setLesson] = useState(null);
  const [explanationStyle, setExplanationStyle] = useState('simple');
  const [chatMessages, setChatMessages] = useState([]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);

  const explanationContents = {
    simple: `Newton's Second Law tells us that when you push or pull something, it speeds up or slows down depending on how heavy it is.

Think of it this way: If you push an empty shopping cart, it moves easily. But if that cart is full of groceries, you need to push harder to get it moving at the same speed.

The formula F = ma simply means:
• F (Force) = How hard you push
• m (Mass) = How heavy the object is
• a (Acceleration) = How quickly it speeds up

The heavier something is, the more force you need to make it accelerate!`,
    technical: `Newton's Second Law of Motion establishes the quantitative relationship between force, mass, and acceleration in classical mechanics.

Mathematical Formulation:
F⃗ = ma⃗

Where:
• F⃗ is the net force vector (in Newtons, N)
• m is the inertial mass (in kilograms, kg)
• a⃗ is the acceleration vector (in m/s²)

Key Properties:
1. Vector Equation: Force and acceleration are vectors; they have both magnitude and direction
2. Superposition: Net force is the vector sum of all forces acting on the body
3. Inertial Reference Frames: The law holds only in inertial (non-accelerating) reference frames

Differential Form:
F⃗ = dp⃗/dt = d(mv⃗)/dt

This reduces to F = ma when mass is constant.`,
    analogy: `Imagine you're at a hockey rink with pucks of different sizes...

🏒 The Empty Rink Experiment:
You have two pucks - a regular puck and a puck made of solid lead (much heavier). You hit both with your hockey stick using the exact same force.

What happens?
• The regular puck zooms across the ice quickly
• The heavy lead puck barely moves

That's Newton's Second Law in action!

🚗 The Car Analogy:
Think about pushing a car. If it's a small Smart car, you might be able to push it alone. But a massive truck? You'd need a whole team!

Same force + More mass = Less acceleration
Same force + Less mass = More acceleration

🚀 Real-World Application:
Rockets need ENORMOUS force to lift off because they're so heavy. As they burn fuel and get lighter, the same engine force makes them accelerate faster!`,
    visual: `📊 Visual Breakdown of F = ma

┌─────────────────────────────────┐
│     FORCE (F) = mass × accel    │
│         ↓         ↓       ↓     │
│      Newtons    kg      m/s²    │
└─────────────────────────────────┘

🎯 Force-Mass-Acceleration Triangle:

        F
       ╱ ╲
      ╱   ╲
     m ─── a

Cover what you want to find:
• Cover F → F = m × a
• Cover m → m = F ÷ a  
• Cover a → a = F ÷ m

📈 Graphical Relationships:

Force vs Acceleration (constant mass):
│    ╱
│   ╱  ← Linear relationship
│  ╱
│ ╱
└──────── a

The steeper the line, the greater the mass!`
  };

  useEffect(() => {
    // TODO: connect API endpoint /api/student/lesson
    const fetchLesson = async () => {
      try {
        // const response = await fetch('/api/student/lesson');
        // const data = await response.json();
        // setLesson(data);
        
        setTimeout(() => {
          setLesson({
            id: 'newtons-second-law',
            title: "Newton's Second Law",
            subtitle: 'Force, Mass, and Acceleration',
            subject: 'Physics',
            chapter: 'Classical Mechanics',
            duration: '15 min',
            difficulty: 'Intermediate',
            progress: 45,
            sections: [
              { title: 'Introduction', completed: true },
              { title: 'The Formula', completed: true },
              { title: 'Examples', completed: false },
              { title: 'Practice Problems', completed: false },
              { title: 'Quiz', completed: false }
            ]
          });
          setAiMessage("Hello! I'm Newton, your AI tutor. Today we're exploring my Second Law of Motion. This is one of the most important principles in physics - it explains how forces cause objects to accelerate. Feel free to ask me anything!");
          setLoading(false);
        }, 800);
      } catch (err) {
        setLoading(false);
      }
    };
    
    fetchLesson();
  }, []);

  const handleStyleChange = (style) => {
    setExplanationStyle(style);
    setIsAiTyping(true);
    setTimeout(() => {
      const messages = {
        simple: "Great choice! I've simplified the explanation to make it easy to understand. No complex jargon - just the core concepts!",
        technical: "Excellent! Here's the rigorous mathematical treatment. This is how physicists and engineers think about the law.",
        analogy: "Perfect for building intuition! I've prepared some relatable real-world examples that make the concept click.",
        visual: "Visual learning activated! Diagrams and charts can make abstract concepts much more tangible."
      };
      setAiMessage(messages[style]);
      setIsAiTyping(false);
    }, 1500);
  };

  const handleSendMessage = (message) => {
    setChatMessages(prev => [...prev, { role: 'user', content: message }]);
    setIsChatLoading(true);
    
    // TODO: connect API endpoint for chat
    setTimeout(() => {
      const responses = [
        "Great question! When mass doubles while force stays constant, acceleration is halved. This is because a = F/m, so doubling m means dividing by a larger number.",
        "Absolutely! Think of it like this: pushing two shopping carts linked together requires twice the force to achieve the same acceleration as one cart.",
        "Newton's Second Law directly relates to momentum! In fact, the more general form is F = dp/dt, where p is momentum (p = mv). When mass is constant, this simplifies to F = ma.",
        "Here's a practical example: A 1000 kg car accelerating at 2 m/s² requires a force of 2000 N. If we wanted the same car to accelerate at 4 m/s², we'd need 4000 N of force."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setChatMessages(prev => [...prev, { role: 'assistant', content: randomResponse }]);
      setIsChatLoading(false);
    }, 1500);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050506] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Icon name="BookOpen" className="w-8 h-8 text-white" />
          </div>
          <p className="text-white/60">Loading lesson...</p>
        </div>
      </div>
    );
  }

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
          
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <button 
                  onClick={() => navigate('/student/dashboard')}
                  className="flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors duration-300"
                >
                  <Icon name="ArrowLeft" className="w-4 h-4" />
                  <span className="text-sm">Back to Dashboard</span>
                </button>
                
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 rounded-full text-sm">{lesson.subject}</span>
                  <span className="px-3 py-1 bg-white/10 text-white/60 rounded-full text-sm">{lesson.chapter}</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                    {lesson.title}
                  </span>
                </h1>
                
                <p className="text-xl text-white/60 mb-6">{lesson.subtitle}</p>
                
                <div className="flex items-center gap-6 text-sm text-white/50">
                  <div className="flex items-center gap-2">
                    <Icon name="Clock" className="w-4 h-4" />
                    <span>{lesson.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="BarChart" className="w-4 h-4" />
                    <span>{lesson.difficulty}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Target" className="w-4 h-4" />
                    <span>{lesson.progress}% complete</span>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="rounded-3xl overflow-hidden border border-white/10">
                  <img 
                    src={physicsImage} 
                    alt="Physics Lesson" 
                    className="w-full h-64 object-cover"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Avatar Section */}
        <section className="px-6 lg:px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <AIAvatar isTyping={isAiTyping} currentMessage={aiMessage} />
          </div>
        </section>

        {/* Main Content */}
        <section className="px-6 lg:px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Lesson Content - Main Area */}
              <div className="lg:col-span-2 space-y-6">
                <LessonContent 
                  content={explanationContents[explanationStyle]} 
                  explanationStyle={explanationStyle} 
                />
                
                {/* Formula Highlight */}
                <div className="p-8 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-3xl border border-indigo-500/20 text-center">
                  <p className="text-white/60 text-sm mb-4">The Fundamental Equation</p>
                  <div className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    F = ma
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-8 text-sm text-white/50">
                    <span>F = Force (N)</span>
                    <span>m = Mass (kg)</span>
                    <span>a = Acceleration (m/s²)</span>
                  </div>
                </div>

                {/* Newton's Law Image */}
                <div className="rounded-3xl overflow-hidden border border-white/10">
                  <img 
                    src={newtonImage} 
                    alt="Newton's Law Visualization" 
                    className="w-full h-48 object-cover"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>

                {/* Chat Interface */}
                <ChatInterface 
                  messages={chatMessages}
                  onSendMessage={handleSendMessage}
                  isLoading={isChatLoading}
                />
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <ExplanationButtons 
                  currentStyle={explanationStyle} 
                  onStyleChange={handleStyleChange} 
                />
                
                <ProgressTracker 
                  progress={lesson.progress} 
                  sections={lesson.sections} 
                />

                {/* Quick Actions */}
                <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
                  <h3 className="text-white font-semibold mb-4">Actions</h3>
                  <div className="space-y-3">
                    <button 
                      onClick={() => navigate('/student/quiz/newtons-second-law')}
                      className="w-full p-3 bg-indigo-500 hover:bg-indigo-600 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2"
                    >
                      <Icon name="FileQuestion" className="w-5 h-5" />
                      <span className="font-medium">Take Quiz</span>
                    </button>
                    <button className="w-full p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2">
                      <Icon name="Bookmark" className="w-5 h-5 text-white/70" />
                      <span className="text-white/70">Save Lesson</span>
                    </button>
                    <button className="w-full p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2">
                      <Icon name="Share2" className="w-5 h-5 text-white/70" />
                      <span className="text-white/70">Share</span>
                    </button>
                  </div>
                </div>

                {/* Related Topics */}
                <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
                  <h3 className="text-white font-semibold mb-4">Related Topics</h3>
                  <div className="space-y-2">
                    {['Newton\'s First Law', 'Newton\'s Third Law', 'Momentum', 'Friction Forces'].map((topic, idx) => (
                      <button 
                        key={idx}
                        className="w-full p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors duration-300 flex items-center justify-between group"
                      >
                        <span className="text-white/70 text-sm">{topic}</span>
                        <Icon name="ChevronRight" className="w-4 h-4 text-white/40 group-hover:text-white/70 transition-colors duration-300" />
                      </button>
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

export default Lesson;