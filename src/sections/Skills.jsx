import React from 'react';
import { motion } from 'framer-motion';
import { FaDatabase } from 'react-icons/fa';
import { 
  SiReact, 
  SiRedux, 
  SiTailwindcss, 
  SiJavascript, 
  SiTypescript, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiMinio, 
  SiDocker, 
  SiGit, 
  SiGithub, 
  SiPostman
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const Skills = () => {
  const allSkills = [
    { name: 'React', icon: SiReact, color: '#61DAFB' },
    { name: 'Redux Toolkit', icon: SiRedux, color: '#764ABC' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    { name: 'Express.js', icon: SiExpress, color: '#90E0EF' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'Mongoose', icon: FaDatabase, color: '#880000' },
    { name: 'MinIO', icon: SiMinio, color: '#C7202C' },
    { name: 'Docker', icon: SiDocker, color: '#2496ED' },
    { name: 'Git', icon: SiGit, color: '#F05032' },
    { name: 'GitHub', icon: SiGithub, color: '#FFFFFF' },
    { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
    { name: 'VS Code', icon: VscVscode, color: '#007ACC' }
  ];

  // Double array to create seamless loop
  const infiniteSkills = [...allSkills, ...allSkills];

  return (
    <section id="skills" className="py-24 bg-[#0A192F] overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 mb-16">
        <div className="text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight"
          >
            Technical Stack
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#8892B0] text-lg max-w-2xl mx-auto font-medium"
          >
            The technologies I use to craft digital solutions.
          </motion.p>
        </div>
      </div>

      {/* Marquee Tracks */}
      <div className="relative flex flex-col gap-8">
        
        {/* Track 1 (Left to Right) */}
        <div className="w-full relative flex overflow-hidden">
          {/* Gradients for smooth edge fading */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A192F] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A192F] to-transparent z-10 pointer-events-none"></div>
          
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
            className="flex w-max gap-8 pr-8"
          >
            {infiniteSkills.map((skill, index) => (
              <div 
                key={index} 
                className="flex flex-col items-center justify-center w-[120px] md:w-[160px]"
              >
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-[#112240] border border-[#233554] flex items-center justify-center shadow-lg transition-all duration-300 mb-4">
                  <skill.icon 
                    className="text-4xl md:text-5xl" 
                    style={{ color: skill.color }} 
                  />
                </div>
                <span className="text-sm font-semibold text-[#8892B0]">
                  {skill.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Track 2 (Right to Left - Reverse) */}
        <div className="w-full relative flex overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A192F] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A192F] to-transparent z-10 pointer-events-none"></div>
          
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 35 }}
            className="flex w-max gap-8 pr-8"
          >
            {[...infiniteSkills].reverse().map((skill, index) => (
              <div 
                key={`reverse-${index}`} 
                className="flex flex-col items-center justify-center w-[120px] md:w-[160px]"
              >
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-[#112240] border border-[#233554] flex items-center justify-center shadow-lg transition-all duration-300 mb-4">
                  <skill.icon 
                    className="text-4xl md:text-5xl" 
                    style={{ color: skill.color }} 
                  />
                </div>
                <span className="text-sm font-semibold text-[#8892B0]">
                  {skill.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
