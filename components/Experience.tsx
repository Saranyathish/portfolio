import React from 'react';
import { EXPERIENCES, EDUCATION } from '../constants';
import { Briefcase, Calendar, GraduationCap } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold tracking-wider uppercase text-sm">My Journey</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-2 mb-6">Work Experience</h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-transparent md:transform md:-translate-x-1/2"></div>

          <div className="space-y-12">
            {EXPERIENCES.map((exp, index) => (
              <div key={exp.id} className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Dot */}
                <div className="absolute left-[11px] md:left-1/2 top-0 w-5 h-5 rounded-full bg-black border-4 border-primary z-10 md:transform md:-translate-x-1/2 shadow-[0_0_15px_rgba(139,92,246,0.6)]"></div>

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                  <div className="glass-card p-8 rounded-2xl hover:border-primary/50 transition-colors group">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 border border-primary/20">
                      <Calendar className="w-3 h-3" />
                      {exp.duration}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                    <h4 className="text-lg text-gray-400 mb-6 flex items-center gap-2">
                       <Briefcase className="w-4 h-4" />
                       {exp.company}
                    </h4>
                    <ul className="space-y-3">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
                          <span className="mt-2 w-1.5 h-1.5 bg-secondary rounded-full flex-shrink-0 group-hover:scale-125 transition-transform"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Education & Certification</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="glass-card p-6 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300 group border-t-4 border-t-transparent hover:border-t-secondary">
                <div className="w-16 h-16 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                  <GraduationCap className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{edu.degree}</h3>
                <p className="text-gray-400 text-sm">{edu.institution}</p>
                {edu.year && <span className="text-xs text-gray-500 mt-2 block">{edu.year}</span>}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;