
import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6 scroll-mt-32">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-4 block">Portfolio</span>
            <h2 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white tracking-tighter">
              FEATURED <br/><span className="text-zinc-400">PROJECTS.</span>
            </h2>
          </div>
          <p className="max-w-md text-zinc-600 dark:text-zinc-400 font-light text-lg">
            A selection of my best work, spanning web applications and creative UI experiments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i % 2 * 0.1 }}
              className="group relative bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-xl"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-zinc-900 hover:bg-indigo-600 hover:text-white transition-all transform -translate-y-4 group-hover:translate-y-0 duration-300"
                  >
                    <Github size={24} />
                  </a>
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-zinc-900 hover:bg-indigo-600 hover:text-white transition-all transform -translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
                  >
                    <ExternalLink size={24} />
                  </a>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-[10px] font-bold uppercase tracking-wider text-zinc-500 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">{project.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-6 font-light leading-relaxed">
                  {project.description}
                </p>
                <div className="flex items-center gap-4 text-sm font-bold">
                   <a href={project.demo} target="_blank" className="text-indigo-600 hover:underline inline-flex items-center gap-2">
                     Case Study <ExternalLink size={14} />
                   </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
