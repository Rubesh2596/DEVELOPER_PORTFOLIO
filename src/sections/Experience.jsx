import React from 'react';
import { motion } from 'framer-motion';
import ExperienceCard from '../components/ExperienceCard';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: 'Frontend Developer Intern',
      company: 'Techjose',
      duration: 'Current',
      techStack: ['React', 'Redux', 'Tailwind CSS', 'Axios'],
      achievements: [
        'Developing highly responsive and interactive UI components.',
        'Integrating REST APIs to connect frontend with backend services.',
        'Collaborating with design and backend teams to deliver feature-rich modules.'
      ]
    },
    {
      id: 2,
      role: 'Full Stack Intern',
      company: 'Amihive',
      duration: 'Previous',
      techStack: ['Next.js', 'Node.js', 'MongoDB', 'Prisma'],
      achievements: [
        'Built full-stack features for a live SaaS application.',
        'Optimized database queries and improved application performance by 20%.',
        'Implemented secure authentication and role-based access control.'
      ]
    },
    {
      id: 3,
      role: 'Full Stack Intern Extension',
      company: 'Techjose',
      duration: 'Previous',
      techStack: ['MERN Stack', 'JWT', 'Socket.io'],
      achievements: [
        'Extended original internship based on outstanding performance.',
        'Led the development of a real-time notification microservice.',
        'Refactored legacy code to modern React hooks and contexts.'
      ]
    },
    {
      id: 4,
      role: 'Full Stack Intern',
      company: 'Techjose',
      duration: 'Previous',
      techStack: ['React', 'Express.js', 'MongoDB'],
      achievements: [
        'Developed internal tools to streamline operations and reporting.',
        'Participated in daily stand-ups and agile development workflows.',
        'Wrote comprehensive unit tests ensuring high code coverage.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-[#0A192F] relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        
        <div className="text-center mb-16 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight"
          >
            Professional Experience
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#8892B0] text-lg max-w-2xl mx-auto font-medium"
          >
            A timeline of my professional journey, highlighting key roles, responsibilities, and achievements across various organizations.
          </motion.p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Central Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#112240] transform md:-translate-x-1/2 rounded-full overflow-hidden">
            <motion.div 
              className="w-full bg-gradient-to-b from-[#00B4D8] to-transparent"
              style={{ height: '100%' }}
              initial={{ y: '-100%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>
          
          <div className="flex flex-col relative z-10">
            {experiences.map((exp, index) => (
              <ExperienceCard key={exp.id} experience={exp} index={index} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
