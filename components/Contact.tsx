
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-zinc-950 text-white rounded-t-[4rem] scroll-mt-32">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center py-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-black mb-12 tracking-tighter"
          >
            LET'S <span className="text-indigo-500">CONNECT.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-zinc-400 font-light mb-16 max-w-2xl"
          >
            I'm currently looking for new opportunities and collaborations. Feel free to reach out via email or connect with me on social media.
          </motion.p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
            <ContactLink 
              icon={<Mail size={24} />} 
              label="Email Me" 
              value="mercadoblaise@gmail.com" 
              href="mailto:mercadoblaise@gmail.com" 
            />
            <ContactLink 
              icon={<Linkedin size={24} />} 
              label="LinkedIn" 
              value="Blaise Pascal Mercado" 
              href="https://www.linkedin.com/in/blaise-mercado-495763387/" 
            />
            <ContactLink 
              icon={<Github size={24} />} 
              label="GitHub" 
              value="@Haoyuux" 
              href="https://github.com/Haoyuux" 
            />
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8 text-zinc-500">
          <div className="flex flex-col gap-2 items-center md:items-start">
             <p className="text-sm italic font-serif opacity-60">"Connecting ideas, one line of code at a time."</p>
             <p className="text-xs font-medium uppercase tracking-widest opacity-40">Based in Philippines</p>
          </div>
          <div className="flex items-center gap-8 text-sm">
            <p>© 2024 Blaise Pascal Mercado.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactLink: React.FC<{ icon: React.ReactNode; label: string; value: string; href: string }> = ({ icon, label, value, href }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ y: -10 }}
    className="group p-10 bg-[#121212] rounded-[3rem] border border-zinc-900 hover:border-indigo-500/30 transition-all flex flex-col items-center justify-center gap-6 text-center w-full overflow-hidden"
  >
    <div className="w-16 h-16 bg-zinc-800/50 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-xl group-hover:shadow-indigo-500/20">
      {icon}
    </div>
    <div className="space-y-3 w-full">
      <p className="text-[10px] text-zinc-500 uppercase font-black tracking-[0.4em]">{label}</p>
      <div className="flex items-center justify-center gap-2">
        <p className="text-base md:text-lg font-bold group-hover:text-indigo-400 transition-colors break-words text-center px-1">
          {value}
        </p>
        <ArrowUpRight size={18} className="shrink-0 opacity-0 -translate-y-2 translate-x-2 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1)" />
      </div>
    </div>
  </motion.a>
);

export default Contact;
