import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

const About = () => {
  const technologies = [
    'React', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 
    'Express.js', 'MongoDB', 'MinIO', 'JWT Authentication', 'REST APIs'
  ];

  const stats = [
    { label: 'Internships', value: 4, suffix: '+' },
    { label: 'Live Projects', value: 4, suffix: '+' },
    { label: 'Technologies', value: 10, suffix: '+' },
  ];

  return (
    <section id="about" className="py-24 bg-[#0A192F] relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Content (Text) */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-8 tracking-tight">
                About Me
              </h2>
              
              <div className="space-y-6 text-[#8892B0] text-lg leading-relaxed font-medium">
                <p>
                  I am a passionate <strong className="text-[#00B4D8] font-bold">Computer Science Engineering Student</strong> and a <strong className="text-[#00B4D8] font-bold">Current Frontend Developer Intern</strong>. My journey in tech is driven by an obsession with creating seamless, high-performance web applications.
                </p>
                <p>
                  Having successfully <strong className="text-[#00B4D8] font-bold">completed 3 Full Stack internships</strong> prior to my current role, I have gained extensive hands-on experience in the complete software development lifecycle. Currently, I am focused on architecting and <strong className="text-[#00B4D8] font-bold">working on live SaaS products</strong>, turning complex business requirements into intuitive digital solutions.
                </p>
              </div>

              {/* Technologies List */}
              <div className="mt-12">
                <h3 className="text-xl font-bold text-white mb-6">Experience With</h3>
                <div className="flex flex-wrap gap-3">
                  {technologies.map((tech, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="px-4 py-2 bg-[#112240] border border-[#233554] rounded-lg text-sm font-semibold text-[#8892B0] cursor-default shadow-sm"
                    >
                      {tech}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Content (Stats & Visual) */}
            <div className="lg:col-span-5 flex flex-col justify-center gap-6">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-[#112240] p-8 rounded-2xl border border-[#233554] shadow-lg flex items-center justify-between"
                >
                  <span className="text-[#8892B0] text-lg font-semibold">{stat.label}</span>
                  <div className="text-4xl md:text-5xl font-extrabold text-[#00B4D8]">
                    {stat.value}
                    {stat.suffix}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
