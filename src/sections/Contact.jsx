import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin } from 'react-icons/fi';
import Toast from '../components/Toast';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastConfig, setToastConfig] = useState({ isVisible: false, message: '', type: 'success' });

  const closeToast = () => setToastConfig({ ...toastConfig, isVisible: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // In a real scenario, adjust this URL based on env (e.g., process.env.VITE_API_URL)
      const response = await axios.post('http://localhost:5000/api/messages', formData);
      
      if (response.data.success) {
        setToastConfig({
          isVisible: true,
          message: 'Your message has been sent successfully. I will get back to you soon!',
          type: 'success'
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setToastConfig({
        isVisible: true,
        message: error.response?.data?.message || 'Something went wrong. Please try again later.',
        type: 'error'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: <FiMail />, label: 'Email', value: 'rubeshsankar2006@gmail.com', href: 'mailto:rubeshsankar2006@gmail.com' },
    { icon: <FiPhone />, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919360202873' },
    { icon: <FiLinkedin />, label: 'LinkedIn', value: 'linkedin.com/in/rubesh-s', href: '#' },
    { icon: <FiGithub />, label: 'GitHub', value: 'github.com/rubesh-s', href: '#' },
  ];

  return (
    <section id="contact" className="py-24 bg-[#0A192F] relative overflow-hidden">
      <Toast 
        isVisible={toastConfig.isVisible} 
        message={toastConfig.message} 
        type={toastConfig.type} 
        onClose={closeToast} 
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight"
            >
              Get In Touch
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[#8892B0] text-lg max-w-2xl mx-auto font-medium"
            >
              Have a project in mind or want to discuss a potential opportunity? Feel free to reach out.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: FiMail, title: 'Email', value: 'rubeshsankar2006@gmil.com', href: 'mailto:rubeshsankar2006@gmil.com' },
                  { icon: FiPhone, title: 'Phone', value: '+91 9360202873', href: 'tel:+919360202873' },
                  { icon: FiMapPin, title: 'Location', value: 'Mylapore, Chennai', href: '#' },
                ].map((item, index) => (
                  <a 
                    key={index}
                    href={item.href}
                    className="bg-[#112240] p-6 rounded-2xl border border-[#233554] shadow-lg transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#0A192F] border border-[#233554] flex items-center justify-center text-[#00B4D8] mb-4">
                      <item.icon size={20} />
                    </div>
                    <h4 className="text-white font-bold mb-1">{item.title}</h4>
                    <p className="text-[#8892B0] text-sm break-all">{item.value}</p>
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <form onSubmit={handleSubmit} className="bg-[#112240] p-8 md:p-10 rounded-3xl border border-[#233554] shadow-xl relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#00B4D8]/10 rounded-full blur-3xl pointer-events-none"></div>

                <div className="space-y-6 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-[#8892B0] mb-2">Full Name</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-5 py-3 rounded-xl bg-[#0A192F] border border-[#233554] text-white placeholder-[#8892B0]/50 focus:outline-none focus:border-[#00B4D8] focus:ring-1 focus:ring-[#00B4D8] transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-[#8892B0] mb-2">Email Address</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-5 py-3 rounded-xl bg-[#0A192F] border border-[#233554] text-white placeholder-[#8892B0]/50 focus:outline-none focus:border-[#00B4D8] focus:ring-1 focus:ring-[#00B4D8] transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-[#8892B0] mb-2">Subject</label>
                    <input 
                      type="text" 
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="w-full px-5 py-3 rounded-xl bg-[#0A192F] border border-[#233554] text-white placeholder-[#8892B0]/50 focus:outline-none focus:border-[#00B4D8] focus:ring-1 focus:ring-[#00B4D8] transition-colors"
                      placeholder="Project Inquiry"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-[#8892B0] mb-2">Message</label>
                    <textarea 
                      id="message"
                      name="message"
                      required
                      rows="6"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full px-5 py-3 rounded-xl bg-[#0A192F] border border-[#233554] text-white placeholder-[#8892B0]/50 focus:outline-none focus:border-[#00B4D8] focus:ring-1 focus:ring-[#00B4D8] transition-colors resize-none"
                      placeholder="How can I help you?"
                    ></textarea>
                  </div>
                </div>
                
                <div className="pt-2">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white font-bold rounded-xl shadow-[0_5px_15px_rgba(0,180,216,0.3)] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </div>
              </form>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
