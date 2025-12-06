import React from 'react';
import { RESUME_DATA } from '../constants';
import { User, CheckCircle2, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-16 items-center">
          {/* Text Content */}
          <div className="flex-1">
            <span className="text-secondary font-semibold tracking-wider uppercase text-sm">About Me</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-2 mb-6">
              Professional & Dedicated
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 text-justify">
              {RESUME_DATA.summary}
            </p>

            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Key Attributes
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {RESUME_DATA.personalAttributes.map((attr, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-xl glass-card border border-white/5 hover:border-primary/30 transition-colors">
                    <div className="mt-1">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                    </div>
                    <p className="text-gray-300 font-medium">{attr}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Visual/Stats (Optional decoration) */}
          <div className="flex-1 w-full flex justify-center">
             <div className="relative w-full max-w-md aspect-square">
                {/* Abstract shape composition */}
                <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-gradient-to-bl from-primary/20 to-transparent rounded-[2rem] -z-10"></div>
                <div className="absolute bottom-0 left-0 w-3/4 h-3/4 bg-gradient-to-tr from-secondary/20 to-transparent rounded-[2rem] -z-10"></div>
                
                <div className="w-full h-full glass-card rounded-3xl p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group">
                   <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
                   
                   <div className="p-4 bg-white/5 rounded-full mb-6 group-hover:bg-white/10 transition-colors">
                     <User className="w-12 h-12 text-primary" />
                   </div>
                   
                   <h3 className="text-2xl font-bold text-white mb-2">{RESUME_DATA.name}</h3>
                   <p className="text-primary font-medium mb-6">Team Lead & React Developer</p>
                   
                   <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-6"></div>
                   
                   <div className="grid grid-cols-2 w-full gap-4">
                      <div>
                        <div className="text-3xl font-bold text-white">3+</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wide mt-1">Years Exp.</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-white">5+</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wide mt-1">Projects</div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;