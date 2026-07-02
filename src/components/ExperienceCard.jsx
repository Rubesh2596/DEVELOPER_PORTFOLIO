import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiChevronRight } from 'react-icons/fi';

const ExperienceCard = ({ experience, index }) => {
  const isLeft = index % 2 === 0;

  return (
    <div className={`mb-12 md:mb-24 flex justify-between items-center w-full pl-12 md:pl-0 relative ${isLeft ? 'md:flex-row-reverse' : 'md:flex-row'} flex-col`}>
      
      {/* Timeline Dot */}
      <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-[#0A192F] border-4 border-[#112240] items-center justify-center z-10 shadow-lg">
        <div className="w-3 h-3 rounded-full bg-[#00B4D8]"></div>
      </div>
      
      {/* Mobile Timeline Dot */}
      <div className="md:hidden absolute left-0 w-6 h-6 rounded-full bg-[#0A192F] border-4 border-[#112240] items-center justify-center flex z-10 transform -translate-x-[11px] mt-6">
        <div className="w-2 h-2 rounded-full bg-[#00B4D8]"></div>
      </div>

      {/* Content Card */}
      <motion.div 
        initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="w-full md:w-[45%] bg-[#112240] p-6 md:p-8 rounded-2xl border border-[#233554] shadow-xl relative"
      >
        <div className="mb-4">
          <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
            <h3 className="text-xl font-bold text-[#E6F1FF]">{experience.role}</h3>
            <span className="text-xs font-semibold px-3 py-1 bg-[#0A192F] text-[#00B4D8] rounded-full border border-[#233554]">
              {experience.duration}
            </span>
          </div>
          <div className="flex items-center gap-2 mb-6 text-[#8892B0] text-sm relative z-10 font-medium">
            <FiBriefcase className="text-[#00B4D8]" />
            <span className="font-semibold">{experience.company}</span>
          </div>

          <ul className="space-y-3 mb-6 relative z-10">
            {experience.achievements.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-[#8892B0] text-sm leading-relaxed">
                <FiChevronRight className="text-[#00B4D8] shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 relative z-10">
            {experience.techStack.map((tech, i) => (
              <span key={i} className="px-3 py-1 bg-[#0A192F] text-[#8892B0] text-xs font-semibold rounded-lg border border-[#233554]">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
      
      {/* Spacer for the other side of the timeline on desktop */}
      <div className="hidden md:block w-full md:w-[45%]"></div>

    </div>
  );
};

export default ExperienceCard;
