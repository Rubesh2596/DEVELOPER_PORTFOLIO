import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import ProjectCard from '../components/ProjectCard';

// Swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fallback data reflecting the specific requested projects
  const defaultProjects = [
    {
      _id: '1',
      title: 'Staff OS',
      description: 'A comprehensive internal management system engineered to streamline employee operations, track productivity metrics, and manage internal ticketing. Designed with a scalable microservices backend.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Tailwind', 'Redux'],
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
      demoUrl: '#',
      repoUrl: '#'
    },
    {
      _id: '2',
      title: 'Billing System',
      description: 'A robust invoicing and billing solution designed to automate recurring payments, generate tax-compliant invoices, and provide real-time revenue analytics for SaaS businesses.',
      technologies: ['React', 'Express', 'PostgreSQL', 'Stripe API', 'Tailwind'],
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop',
      demoUrl: '#',
      repoUrl: '#'
    },
    {
      _id: '3',
      title: 'Interview Management System',
      description: 'An end-to-end platform for recruiters to schedule, conduct, and evaluate technical interviews. Features include real-time code execution, video conferencing integration, and automated candidate scoring.',
      technologies: ['Next.js', 'Express', 'PostgreSQL', 'Socket.io', 'WebRTC'],
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt6X1xiP-HL1sjndvkxWsu9haIJq4vd4eRTG9MupX-TDP58gFn0csK59k&s=10',
      demoUrl: '#',
      repoUrl: '#'
    },
    {
      _id: '4',
      title: 'AR Menu',
      description: 'An innovative augmented reality application for restaurants allowing customers to view 3D models of dishes on their table before ordering, leading to higher engagement and sales.',
      technologies: ['React Native', 'Three.js', 'Node.js', 'AWS S3'],
      imageUrl: 'https://cdn.dribbble.com/userupload/6145427/file/original-d62f8a946c3653079d9873685f2eba88.png?resize=400x0',
      demoUrl: '#',
      repoUrl: '#'
    }
  ];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/projects');
        
        // Use API data if available and not empty, otherwise fallback
        if (data && data.length > 0) {
          // If the user wants Billing System 2nd, we inject it if not present, but for now we fallback
          setProjects(data);
        } else {
          setProjects(defaultProjects);
        }
        setLoading(false);
      } catch (error) {
        console.error("API failed or unavailable, using fallback project data", error);
        setProjects(defaultProjects);
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-24 bg-[#0A192F] overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-extrabold text-white mb-6 tracking-tight"
          >
            Featured Projects
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#8892B0] text-lg font-medium"
          >
            A curated selection of my most impactful applications. Swipe through to explore.
          </motion.p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-[#233554] border-t-[#00B4D8] rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto cursor-grab active:cursor-grabbing">
            <Swiper
              effect={'coverflow'}
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={'auto'}
              initialSlide={1} // Start with the 2nd item (Billing System) in the center
              coverflowEffect={{
                rotate: 30, // Angle of side slides
                stretch: 0, // Space between slides
                depth: 250, // Depth offset
                modifier: 1, // Effect multiplier
                slideShadows: false, // Shadows on side slides
              }}
              pagination={{ clickable: true }}
              navigation={true}
              modules={[EffectCoverflow, Pagination, Navigation]}
              className="w-full py-12"
            >
              {projects.map((project, index) => (
                <SwiperSlide key={project._id || index} className="max-w-md w-full">
                  <ProjectCard project={project} index={index} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>

      <style>{`
        /* Custom Swiper Styles for Dark Theme */
        .swiper-pagination-bullet {
          background-color: #8892B0 !important;
          opacity: 0.5;
        }
        .swiper-pagination-bullet-active {
          background-color: #00B4D8 !important;
          opacity: 1;
        }
        .swiper-button-next, .swiper-button-prev {
          color: #00B4D8 !important;
          text-shadow: 0 0 10px rgba(0, 180, 216, 0.5);
        }
        .swiper-button-next:after, .swiper-button-prev:after {
          font-size: 1.5rem !important;
          font-weight: bold;
        }
      `}</style>
    </section>
  );
};

export default Projects;
