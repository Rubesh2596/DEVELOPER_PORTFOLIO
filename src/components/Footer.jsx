import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#061121] py-12 border-t border-[#112240]">
      <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-center md:text-left">
          <a href="#home" className="text-xl font-bold text-white tracking-tight block mb-2">
            RS<span className="text-[#00B4D8]">.</span>
          </a>
          <p className="text-[#8892B0] text-sm max-w-sm">
            MERN Stack Developer & React Specialist.
          </p>
        </div>
        
        <div className="flex space-x-6">
          <a href="#" className="text-[#8892B0] transition-colors bg-[#0A192F] p-3 rounded-full border border-[#233554] shadow-sm">
            <FaGithub size={18} />
          </a>
          <a href="#" className="text-[#8892B0] transition-colors bg-[#0A192F] p-3 rounded-full border border-[#233554] shadow-sm">
            <FaLinkedin size={18} />
          </a>
          <a href="#" className="text-[#8892B0] transition-colors bg-[#0A192F] p-3 rounded-full border border-[#233554] shadow-sm">
            <FaTwitter size={18} />
          </a>
        </div>
        
      </div>
      
      <div className="text-center mt-12 text-[#8892B0] text-sm font-semibold">
        &copy; {new Date().getFullYear()} Rubesh S. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
