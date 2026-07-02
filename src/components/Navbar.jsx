import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '#home', id: 'home' },
    { name: 'About', path: '#about', id: 'about' },
    { name: 'Experience', path: '#experience', id: 'experience' },
    { name: 'Projects', path: '#projects', id: 'projects' },
    { name: 'Skills', path: '#skills', id: 'skills' },
    { name: 'Contact', path: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      const sections = navLinks.map(link => document.getElementById(link.id)).filter(Boolean);
      let currentSection = 'home';
      const scrollPosition = window.scrollY + 150; 

      for (const section of sections) {
        if (section.offsetTop <= scrollPosition && section.offsetTop + section.offsetHeight > scrollPosition) {
          currentSection = section.id;
          break;
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  const handleNavClick = (e, targetId) => {
    if (location.pathname !== '/') return; 
    
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80, 
        behavior: 'smooth'
      });
      setActiveSection(targetId);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0A192F]/90 backdrop-blur-md shadow-[0_5px_15px_rgba(0,0,0,0.3)] py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-16 flex justify-between items-center">
        
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, 'home')}
          className="text-3xl font-extrabold text-white tracking-tighter flex items-center"
        >
          RS<span className="text-[#00B4D8]">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-2 bg-[#112240]/50 backdrop-blur-md border border-[#233554] rounded-full px-4 py-2">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={link.path}
              onClick={(e) => handleNavClick(e, link.id)}
              className="relative px-4 py-2 group"
            >
              <span className={`text-sm font-semibold transition-colors duration-300 ${
                activeSection === link.id ? 'text-white' : 'text-[#8892B0] group-hover:text-[#00B4D8]'
              }`}>
                {link.name}
              </span>
              
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00B4D8] rounded-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        {/* Right Side Action */}
        <div className="hidden lg:block">
          <a 
            href="/RUBESH.pdf"
            download="RUBESH.PDF"
            className="px-6 py-2.5 bg-[#00B4D8] text-[#0A192F] font-bold rounded-full shadow-sm text-sm"
          >
            Download Resume
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          className="lg:hidden text-[#00B4D8] p-2 hover:bg-[#112240] rounded-lg transition-colors focus:outline-none" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-[#0A192F] border-b border-[#112240] overflow-hidden shadow-xl absolute w-full left-0 top-full"
          >
            <div className="flex flex-col px-6 py-6 space-y-2">
              {navLinks.map((link) => (
                <a 
                  key={link.id} 
                  href={link.path} 
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                    activeSection === link.id 
                      ? 'bg-[#112240] text-[#00B4D8] border-l-4 border-[#00B4D8]' 
                      : 'text-[#8892B0] border-l-4 border-transparent'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              
              <div className="pt-6 mt-2 border-t border-[#112240]">
                <a 
                  href="/RUBESH.pdf"
                  download="RUBESH.PDF"
                  className="w-full flex justify-center items-center px-6 py-3 bg-[#00B4D8] text-[#0A192F] font-bold rounded-xl shadow-sm"
                >
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
