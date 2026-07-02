import React from 'react';
import { motion } from 'framer-motion';
import { FiPlayCircle, FiArrowRight } from 'react-icons/fi';
import { SiReact, SiNodedotjs, SiTailwindcss } from 'react-icons/si';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen bg-[#0A192F] overflow-hidden flex items-center w-full pt-16">
      
      {/* Background Particles / Stars */}
      <div className="absolute inset-0 z-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-[#00f0ff] rounded-full blur-[1px]"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Right Side Vertical Waves */}
      <div className="absolute right-0 top-0 bottom-0 w-[60%] md:w-[50%] h-full z-0 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full absolute right-0">
          {/* Deep Wave */}
          <path d="M40 0 C20 30, 60 70, 30 100 L100 100 L100 0 Z" fill="#0E294B" />
          {/* Mid Wave */}
          <path d="M50 0 C30 40, 70 60, 40 100 L100 100 L100 0 Z" fill="#15406B" />
          {/* Light Wave */}
          <path d="M65 0 C45 50, 85 50, 55 100 L100 100 L100 0 Z" fill="#00B4D8" opacity="0.8" />
          {/* Highlight Wave */}
          <path d="M75 0 C55 45, 95 65, 70 100 L100 100 L100 0 Z" fill="#90E0EF" opacity="0.4" />
        </svg>
      </div>

      {/* Main Content Container */}
      <div className="container mx-auto px-6 lg:px-16 relative z-10 flex flex-col lg:flex-row items-center justify-between w-full pt-10 lg:pt-0">
        
        {/* Left Side: Typography and Info */}
        <div className="w-full lg:w-1/2 mt-8 lg:mt-0 text-center lg:text-left flex flex-col items-center lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center lg:items-start"
          >
            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-2 tracking-tight">
              Rubesh S
            </h1>
            <p className="text-xs md:text-sm lg:text-base font-semibold tracking-[0.2em] text-[#90E0EF] uppercase mb-6 lg:mb-8 ml-1">
              Frontend Developer Intern
            </p>

            <p className="text-[#8892B0] text-sm md:text-base leading-relaxed max-w-lg mb-10 lg:mb-12 font-medium">
              Crafting premium digital experiences. I specialize in building scalable web applications, turning complex business requirements into seamless, dynamic interfaces using React and Node.js.
            </p>

            {/* Tech Stack Columns (Mimicking the Bonits / Cceiololis layout) */}
            <div className="flex justify-center lg:justify-start gap-8 md:gap-16 mb-10 lg:mb-12 w-full">
              <div className="flex flex-col items-center lg:items-start">
                <h3 className="text-[#00B4D8] font-bold text-base md:text-lg mb-4 flex items-center gap-2">
                  Frontend <span className="text-xs">▶</span>
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#112240] border border-[#233554] flex items-center justify-center text-[#64FFDA]">R</div>
                    <span className="text-white text-sm font-medium">React.js</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#112240] border border-[#233554] flex items-center justify-center text-[#38BDF8]">T</div>
                    <span className="text-white text-sm font-medium">Tailwind CSS</span>
                  </li>
                </ul>
              </div>
              
              <div className="flex flex-col items-center lg:items-start">
                <h3 className="text-[#00B4D8] font-bold text-base md:text-lg mb-4 flex items-center gap-2">
                  Backend <span className="text-xs">▶</span>
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#112240] border border-[#233554] flex items-center justify-center text-[#4ADE80]">N</div>
                    <span className="text-white text-sm font-medium">Node.js</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#112240] border border-[#233554] flex items-center justify-center text-[#FBBF24]">M</div>
                    <span className="text-white text-sm font-medium">MongoDB</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Pill Button */}
            <a href="#projects" className="inline-block">
              <div className="px-8 py-3 bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white font-bold rounded-full shadow-[0_0_20px_rgba(0,180,216,0.5)] transition-all flex items-center gap-2">
                View My Work <FiArrowRight />
              </div>
            </a>
          </motion.div>
        </div>

        {/* Right Side: Floating Object */}
        <div className="w-full lg:w-1/2 flex justify-center relative h-[350px] md:h-[400px] lg:h-[600px] mt-10 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* The main floating image */}
            <motion.img
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
              // Using a transparent PNG of a laptop/setup to mimic the coffee cup cutout feel
              src="https://i.pinimg.com/736x/a7/3d/ee/a73dee840c5ad9b208b8f007da1298fe.jpg"
              alt="Developer"
              className="w-[80%] max-w-[450px] object-cover rounded-3xl shadow-2xl relative z-20 border-2 border-[#00B4D8]/30"
              style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
            />
            
            {/* Decorative Floating Elements (mimicking the coffee beans) */}
            <motion.div 
              animate={{ y: [-10, 10, -10], rotate: [0, 15, 0] }}
              transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, delay: 1 }}
              className="absolute right-[5%] bottom-[25%] w-14 h-14 bg-[#112240] rounded-xl border border-[#233554] shadow-[0_10px_30px_rgba(0,0,0,0.5)] z-30 flex items-center justify-center text-[#61DAFB]"
            >
              <SiReact size={28} />
            </motion.div>

            <motion.div 
              animate={{ y: [10, -10, 10], rotate: [0, -10, 0] }}
              transition={{ duration: 5, ease: "easeInOut", repeat: Infinity, delay: 0.5 }}
              className="absolute left-[15%] top-[20%] w-12 h-12 bg-[#112240] rounded-full border border-[#00B4D8]/50 shadow-[0_0_15px_rgba(0,180,216,0.3)] z-30 flex items-center justify-center text-[#00B4D8]"
            >
              <FiPlayCircle size={24} />
            </motion.div>

            <motion.div 
              animate={{ y: [-15, 10, -15], rotate: [-10, 5, -10] }}
              transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, delay: 2 }}
              className="absolute left-[5%] bottom-[15%] w-12 h-12 bg-[#112240] rounded-lg border border-[#233554] shadow-xl z-30 flex items-center justify-center text-[#339933]"
            >
              <SiNodedotjs size={22} />
            </motion.div>

            <motion.div 
              animate={{ y: [15, -5, 15], rotate: [10, -10, 10] }}
              transition={{ duration: 4.5, ease: "easeInOut", repeat: Infinity, delay: 1.5 }}
              className="absolute right-[15%] top-[10%] w-10 h-10 bg-[#112240] rounded-full border border-[#233554] shadow-xl z-30 flex items-center justify-center text-[#06B6D4]"
            >
              <SiTailwindcss size={18} />
            </motion.div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
