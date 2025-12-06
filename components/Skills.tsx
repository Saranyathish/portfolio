import React from 'react';
import { SKILLS } from '../constants';
import { Code2, Server, Database, Layout, GitBranch, Terminal } from 'lucide-react';

const Skills: React.FC = () => {
  const categories = [
    { id: 'Frontend', icon: Layout, color: 'text-blue-400' },
    { id: 'Backend', icon: Server, color: 'text-green-400' },
    { id: 'Database', icon: Database, color: 'text-yellow-400' },
    { id: 'Tools', icon: Terminal, color: 'text-gray-400' },
    { id: 'Agile', icon: GitBranch, color: 'text-orange-400' },
    { id: 'Other', icon: Code2, color: 'text-purple-400' }
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-wider uppercase text-sm">What I know</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-2 mb-6">Technical Skills</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive list of the technologies, tools, and methodologies I use to build scalable applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const categorySkills = SKILLS.filter(skill => skill.category === cat.id);
            if (categorySkills.length === 0) return null;

            return (
              <div key={cat.id} className="glass-card p-6 rounded-2xl hover:bg-white/5 transition-all group">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 rounded-xl bg-white/5 ${cat.color} group-hover:scale-110 transition-transform duration-300`}>
                    <cat.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{cat.id} Development</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <div key={skill.name} className="relative group/skill">
                      <div className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-gray-300 text-sm font-medium hover:border-primary hover:text-white hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all cursor-default flex items-center justify-between gap-2">
                        {skill.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;