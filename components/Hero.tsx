import React, { useState, useEffect } from 'react';
import { Download, Mail, Github, Linkedin, Smartphone, ChevronDown } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  // This effect handles the typing animation loop
  useEffect(() => {
    const currentRole = RESUME_DATA.roles[roleIndex % RESUME_DATA.roles.length];
    
    // Determine speed: Typing is normal (150ms), Deleting is fast (50ms)
    const typeSpeed = isDeleting ? 50 : 150;

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentRole) {
        // Finished typing the word. Wait 2 seconds, then start deleting.
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        // Finished deleting. Move to the next word.
        setIsDeleting(false);
        setRoleIndex((prev) => prev + 1);
      } else {
        // Continue typing or deleting characters
        setText(prev => 
          isDeleting 
            ? currentRole.substring(0, prev.length - 1) 
            : currentRole.substring(0, prev.length + 1)
        );
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  const handleScrollDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        const navHeight = 80;
        const offsetPosition = aboutSection.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-[20%] right-[10%] w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-[20%] left-[10%] w-72 h-72 bg-secondary/20 rounded-full blur-[80px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md">
              <span className="text-primary text-sm font-semibold tracking-wide uppercase">Available for Hire</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-blob">
                {RESUME_DATA.name}
              </span>
            </h1>
            
            <h2 className="text-xl md:text-2xl text-gray-400 mb-8 font-light h-8 flex items-center justify-center lg:justify-start gap-2">
              <span>I am a</span>
              {/* Typewriter text with blinking cursor */}
              <span className="font-medium text-white border-r-2 border-primary pr-1 animate-pulse">
                {text}
              </span>
            </h2>
            
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {RESUME_DATA.summary}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <button 
                onClick={() => window.print()}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:opacity-90 transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-primary/25"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </button>
              
              <div className="flex items-center justify-center gap-4 px-6">
                <a href={RESUME_DATA.contact.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href={RESUME_DATA.contact.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300">
                  <Github className="w-5 h-5" />
                </a>
                <a href={`mailto:${RESUME_DATA.contact.email}`} className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </a>
                <a href={`tel:${RESUME_DATA.contact.phone}`} className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300">
                  <Smartphone className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="flex-1 flex justify-center lg:justify-end relative group">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full blur-[60px] opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
                {/* Profile Circle / Avatar Placeholder */}
                <div className="relative w-full h-full rounded-full p-2 border-2 border-dashed border-white/20 animate-[spin_30s_linear_infinite]"></div>
                <div className="absolute inset-4 rounded-full bg-card border border-white/10 flex items-center justify-center overflow-hidden z-10 shadow-2xl">
                    <div className="text-center">
                        <span className="text-8xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-br from-gray-100 to-gray-500">
                            {RESUME_DATA.initials}
                        </span>
                    </div>
                </div>
                
                {/* Floating Badge 1 */}
                <div className="absolute top-10 -right-4 z-20 glass-card px-4 py-3 rounded-xl border-l-4 border-primary animate-bounce" style={{ animationDuration: '3s' }}>
                   <div className="flex items-center gap-3">
                     <div className="text-2xl font-bold text-white">3+</div>
                     <div className="text-xs text-gray-400 leading-tight">Years of<br/>Experience</div>
                   </div>
                </div>
                
                {/* Floating Badge 2 */}
                <div className="absolute bottom-10 -left-4 z-20 glass-card px-4 py-3 rounded-xl border-l-4 border-secondary animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                   <div className="text-xs text-gray-400 mb-1">Expert in</div>
                   <div className="text-white font-bold">React & Agile</div>
                </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
           <a href="#about" onClick={handleScrollDown} className="text-gray-500 hover:text-primary transition-colors">
             <ChevronDown className="w-6 h-6" />
           </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;