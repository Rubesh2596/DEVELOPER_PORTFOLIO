import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col bg-[#112240] rounded-3xl overflow-hidden border border-[#233554] shadow-lg relative"
    >
      {/* Visual Container */}
      <div className="h-64 sm:h-80 overflow-hidden relative bg-[#0A192F]">
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-[#0A192F]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
        
        {/* Future Video Integration Note: 
            Replace the img below with a <video> tag. 
            Example: <video src={project.videoUrl} autoPlay loop muted playsInline className="w-full h-full object-cover" /> 
        */}
        <img 
          src={project.imageUrl || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop'} 
          alt={project.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
        />
      </div>
      
      {/* Content Container */}
      <div className="p-8 md:p-10 flex-grow flex flex-col relative z-20">
        <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
        
        <p className="text-[#8892B0] leading-relaxed mb-8 flex-grow font-medium">
          {project.description}
        </p>
        
        {/* Technology Badges */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies?.map(tech => (
            <span key={tech} className="text-xs font-semibold text-[#8892B0] bg-[#0A192F] px-4 py-1.5 rounded-full border border-[#233554]">
              {tech}
            </span>
          ))}
        </div>
        
        {/* Action Links */}
        <div className="flex items-center gap-6 mt-auto pt-6 border-t border-[#233554]">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[#00B4D8] font-bold transition-colors">
              <span>Live Demo</span>
              <FaExternalLinkAlt size={12} />
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[#8892B0] font-semibold transition-colors">
              <span>Source Code</span>
              <FaGithub size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
