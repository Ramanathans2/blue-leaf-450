import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import heroImage from '../assets/role_selection_cards.jpg';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Logo = () => (
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 bg-[#111111] flex items-center justify-center">
      <Icon name="BookOpen" className="w-5 h-5 text-[#FFFFFF]" />
    </div>
    <span className="font-serif text-2xl text-[#111111] tracking-tight">EduPortal</span>
  </div>
);

const Header = () => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-[#F9F8F6]/95 backdrop-blur-sm border-b border-[#111111]/10">
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
      <Logo />
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#111111]/70">
        <a href="#" className="hover:text-[#111111] transition-colors duration-300">About</a>
        <a href="#" className="hover:text-[#111111] transition-colors duration-300">Features</a>
        <a href="#" className="hover:text-[#111111] transition-colors duration-300">Contact</a>
      </nav>
      <button className="md:hidden p-2">
        <Icon name="Menu" className="w-6 h-6 text-[#111111]" />
      </button>
    </div>
  </header>
);

const RoleCard = ({ role, icon, description, features, onSelect, isSelected }) => {
  const [hovered, setHovered] = useState(false);
  
  return (
    <button
      onClick={() => onSelect(role)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative w-full p-8 md:p-10 bg-[#FFFFFF] border-2 text-left overflow-hidden transition-all duration-500 ease-out ${
        isSelected 
          ? 'border-[#111111] shadow-[8px_8px_0px_0px_#111111]' 
          : hovered 
            ? 'border-[#111111]/60 shadow-[4px_4px_0px_0px_#111111]/40' 
            : 'border-[#111111]/10 shadow-none'
      } active:scale-[0.98] active:shadow-none`}
    >
      <div className="relative z-10">
        <div className={`inline-flex p-4 border-2 transition-all duration-500 ${
          hovered || isSelected 
            ? 'bg-[#111111] border-[#111111] text-[#FFFFFF]' 
            : 'bg-transparent border-[#111111]/20 text-[#111111]'
        }`}>
          <Icon name={icon} className="w-8 h-8 md:w-10 md:h-10" />
        </div>
        
        <h3 className="mt-6 font-serif text-3xl md:text-4xl text-[#111111] tracking-tight">
          {role}
        </h3>
        
        <p className="mt-3 font-sans text-base md:text-lg text-[#111111]/70 leading-relaxed">
          {description}
        </p>
        
        <ul className="mt-6 space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3 text-sm text-[#111111]/60">
              <Icon name="Check" className="w-4 h-4 text-[#111111]" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        
        <div className={`mt-8 flex items-center gap-3 text-sm font-medium transition-all duration-300 ${
          hovered || isSelected ? 'text-[#111111]' : 'text-[#111111]/60'
        }`}>
          <span>Continue as {role}</span>
          <Icon 
            name="ArrowRight" 
            className={`w-5 h-5 transition-transform duration-300 ${
              hovered || isSelected ? 'translate-x-2' : 'translate-x-0'
            }`} 
          />
        </div>
      </div>
      
      <div className={`absolute inset-0 bg-gradient-to-br from-[#111111]/[0.02] to-transparent transition-opacity duration-500 ${
        hovered ? 'opacity-100' : 'opacity-0'
      }`} />
    </button>
  );
};

const HeroSection = () => (
  <section className="relative w-full pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 overflow-hidden">
    <div className="mx-auto max-w-7xl">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#111111]/5 text-sm text-[#111111]/70 mb-6">
            <Icon name="Sparkles" className="w-4 h-4" />
            <span>Welcome to EduPortal</span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-[#111111] leading-[0.95] tracking-tight">
            Choose Your
            <span className="block mt-2 italic">Learning Path</span>
          </h1>
          
          <p className="mt-8 font-sans text-lg md:text-xl text-[#111111]/70 max-w-lg leading-relaxed">
            Select your role to unlock a personalized experience designed to help you achieve your educational goals.
          </p>
          
          <div className="mt-10 flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#111111] flex items-center justify-center">
                <Icon name="Users" className="w-6 h-6 text-[#FFFFFF]" />
              </div>
              <div>
                <div className="font-serif text-2xl text-[#111111]">10K+</div>
                <div className="text-sm text-[#111111]/60">Active Users</div>
              </div>
            </div>
            <div className="w-px h-12 bg-[#111111]/10" />
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#111111] flex items-center justify-center">
                <Icon name="Award" className="w-6 h-6 text-[#FFFFFF]" />
              </div>
              <div>
                <div className="font-serif text-2xl text-[#111111]">500+</div>
                <div className="text-sm text-[#111111]/60">Courses</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="order-1 lg:order-2 relative">
          <div className="relative aspect-[4/3] overflow-hidden border-2 border-[#111111]/10">
            <img
              src={heroImage}
              alt="Students and teachers collaborating"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-[1500ms]"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-[#111111] bg-[#F9F8F6]" />
          <div className="absolute -top-4 -left-4 w-16 h-16 border-2 border-[#111111]/30" />
        </div>
      </div>
    </div>
  </section>
);

const RoleSelectionSection = ({ onSelectRole, selectedRole }) => {
  const roles = [
    {
      role: 'Student',
      icon: 'GraduationCap',
      description: 'Access curated courses, track your learning progress, and collaborate with peers worldwide.',
      features: [
        'Personalized learning paths',
        'Interactive quizzes & assessments',
        'Progress tracking dashboard',
        'Peer collaboration tools'
      ]
    },
    {
      role: 'Teacher',
      icon: 'UserCheck',
      description: 'Create engaging lessons, manage your classrooms, and inspire the next generation of learners.',
      features: [
        'Course creation toolkit',
        'Student analytics & insights',
        'Classroom management',
        'Assessment builder'
      ]
    }
  ];

  return (
    <section className="py-16 md:py-24 px-6 md:px-12 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-[#111111] tracking-tight">
            Select Your Role
          </h2>
          <p className="mt-4 text-lg text-[#111111]/60 max-w-xl mx-auto">
            Each path offers tailored features and experiences designed for your unique needs.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          {roles.map((roleData) => (
            <RoleCard
              key={roleData.role}
              {...roleData}
              onSelect={onSelectRole}
              isSelected={selectedRole === roleData.role}
            />
          ))}        </div>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: 'Zap',
      title: 'Micro-Lessons',
      description: 'Bite-sized learning modules designed for busy schedules.'
    },
    {
      icon: 'BarChart3',
      title: 'Progress Analytics',
      description: 'Track your growth with detailed performance insights.'
    },
    {
      icon: 'MessageCircle',
      title: 'Live Collaboration',
      description: 'Connect with peers and mentors in real-time.'
    },
    {
      icon: 'Shield',
      title: 'Secure Platform',
      description: 'Your data is protected with enterprise-grade security.'
    }
  ];

  return (
    <section className="py-16 md:py-24 px-6 md:px-12 bg-[#F9F8F6]">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group p-6 border-l-2 border-[#111111]/10 hover:border-[#111111] transition-all duration-300"
            >
              <div className="w-12 h-12 flex items-center justify-center border border-[#111111]/10 group-hover:bg-[#111111] group-hover:border-[#111111] transition-all duration-300">
                <Icon 
                  name={feature.icon} 
                  className="w-6 h-6 text-[#111111] group-hover:text-[#FFFFFF] transition-colors duration-300" 
                />
              </div>
              <h3 className="mt-4 font-serif text-xl text-[#111111]">{feature.title}</h3>
              <p className="mt-2 text-sm text-[#111111]/60 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="border-t border-[#111111]/10 bg-[#F9F8F6]">
    <div className="mx-auto max-w-7xl px-6 md:px-12 py-12 md:py-16">
      <div className="grid md:grid-cols-4 gap-8 md:gap-12">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 text-sm text-[#111111]/60 max-w-sm leading-relaxed">
            Empowering learners and educators worldwide with innovative tools and personalized experiences.
          </p>
        </div>
        
        <div>
          <h4 className="font-medium text-[#111111] mb-4">Platform</h4>
          <ul className="space-y-3 text-sm text-[#111111]/60">
            <li><a href="#" className="hover:text-[#111111] transition-colors duration-300">Features</a></li>
            <li><a href="#" className="hover:text-[#111111] transition-colors duration-300">Pricing</a></li>
            <li><a href="#" className="hover:text-[#111111] transition-colors duration-300">Resources</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-medium text-[#111111] mb-4">Company</h4>
          <ul className="space-y-3 text-sm text-[#111111]/60">
            <li><a href="#" className="hover:text-[#111111] transition-colors duration-300">About</a></li>
            <li><a href="#" className="hover:text-[#111111] transition-colors duration-300">Careers</a></li>
            <li><a href="#" className="hover:text-[#111111] transition-colors duration-300">Contact</a></li>
          </ul>
        </div>
      </div>
      
      <div className="mt-12 pt-8 border-t border-[#111111]/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-[#111111]/60">
          © 2025 EduPortal. All rights reserved.
        </div>
        <div className="flex items-center gap-6 text-sm text-[#111111]/60">
          <a href="#" className="hover:text-[#111111] transition-colors duration-300">Privacy Policy</a>
          <a href="#" className="hover:text-[#111111] transition-colors duration-300">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

const RoleSelection = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);
  const [isNavigating, setIsNavigating] = useState(false);

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    setIsNavigating(true);
    
    // TODO: connect API endpoint /api/role-selection with role payload
    // const response = await fetch('/api/role-selection', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ role })
    // });
    
    setTimeout(() => {
      navigate(role === 'Student' ? '/student/dashboard' : '/teacher/dashboard');
    }, 400);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@400;500;600&display=swap');
        
        html {
          scroll-behavior: smooth;
        }
        
        .font-serif {
          font-family: 'Playfair Display', serif;
        }
        
        .font-sans {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
      
      <div className={`min-h-screen bg-[#F9F8F6] font-sans transition-opacity duration-300 ${isNavigating ? 'opacity-50' : 'opacity-100'}`}>
        <Header />
        
        <main>
          <HeroSection />
          <RoleSelectionSection 
            onSelectRole={handleSelectRole} 
            selectedRole={selectedRole} 
          />
          <FeaturesSection />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default RoleSelection;