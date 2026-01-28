
import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS, BIO } from '../constants';

const About: React.FC = () => {
  const groupedSkills = {
    languages: SKILLS.filter(s => s.category === 'languages'),
    frameworks: SKILLS.filter(s => s.category === 'frameworks'),
    tools: SKILLS.filter(s => s.category === 'tools')
  };

  return (
    <section id="about" className="py-24 px-6 bg-zinc-50 dark:bg-zinc-950 scroll-mt-32">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          <div className="lg:col-span-5">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-8 text-zinc-900 dark:text-white"
            >
              ABOUT <br/><span className="text-indigo-600 italic">ME.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-7">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed"
            >
              {BIO}
            </motion.p>
          </div>
        </div>

        <div className="space-y-16">
          {/* Languages */}
          <div>
            <h3 className="text-sm font-black text-zinc-400 dark:text-zinc-600 uppercase tracking-[0.2em] mb-8">Languages</h3>
            <div className="flex flex-wrap gap-4">
              {groupedSkills.languages.map((skill, i) => (
                <SkillBadge key={skill.name} name={skill.name} index={i} />
              ))}
            </div>
          </div>

          {/* Frameworks & Technologies */}
          <div>
            <h3 className="text-sm font-black text-zinc-400 dark:text-zinc-600 uppercase tracking-[0.2em] mb-8">Frameworks & Technologies</h3>
            <div className="flex flex-wrap gap-4">
              {groupedSkills.frameworks.map((skill, i) => (
                <SkillBadge key={skill.name} name={skill.name} index={i} />
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-sm font-black text-zinc-400 dark:text-zinc-600 uppercase tracking-[0.2em] mb-8">Tools</h3>
            <div className="flex flex-wrap gap-4">
              {groupedSkills.tools.map((skill, i) => (
                <SkillBadge key={skill.name} name={skill.name} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillBadge: React.FC<{ name: string; index: number }> = ({ name, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{ y: -5, borderColor: '#4f46e5', color: '#4f46e5' }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05 }}
    className="px-6 py-3 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm text-sm font-bold text-zinc-700 dark:text-zinc-300 transition-all cursor-default"
  >
    {name}
  </motion.div>
);

export default About;
