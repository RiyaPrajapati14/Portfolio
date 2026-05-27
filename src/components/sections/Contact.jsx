import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { portfolioConfig } from '../../data/portfolio';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Open email client with mailto
    const subject = encodeURIComponent(`Portfolio Contact from ${formState.name}`);
    const body = encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`);
    window.location.href = `mailto:${portfolioConfig.contact.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1000);
  };

  const handleChange = (e) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactMethods = [
    { icon: <Mail size={24} />, label: "Email", value: portfolioConfig.contact.email, href: `mailto:${portfolioConfig.contact.email}` },
    { icon: <Phone size={24} />, label: "Phone", value: portfolioConfig.contact.phone, href: `tel:${portfolioConfig.contact.phone}` },
    { icon: <MapPin size={24} />, label: "Location", value: portfolioConfig.contact.location, href: null }
  ];

  return (
    <section id="contact" className="py-24 bg-[#13132A] relative">
      <div className="container mx-auto px-6" ref={ref}>
        <SectionTitle>Let's Connect</SectionTitle>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 max-w-6xl mx-auto">
          
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 justify-center"
          >
            <h3 className="text-3xl font-display font-bold text-white mb-2">Get in touch</h3>
            <p className="font-body text-gray-400 mb-6">
              Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="flex flex-col gap-4">
              {contactMethods.map((method, index) => (
                <GlassCard key={method.label} className="p-6 flex items-center gap-6 group hover:border-rose/30 transition-colors">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-primary-light text-lavender group-hover:text-rose group-hover:bg-rose/10 transition-colors">
                    {method.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium mb-1">{method.label}</p>
                    {method.href ? (
                      <a href={method.href} className="text-lg font-body text-white hover:text-rose transition-colors cursor-none">
                        {method.value}
                      </a>
                    ) : (
                      <span className="text-lg font-body text-white">{method.value}</span>
                    )}
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard className="p-8">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-full min-h-[400px] text-center"
                  >
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle size={40} className="text-green-400" />
                    </div>
                    <h4 className="text-2xl font-display font-bold text-white mb-4">Message Sent!</h4>
                    <p className="text-gray-400">Thanks for reaching out. I'll get back to you soon ✨</p>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="flex flex-col gap-6"
                  >
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose transition-colors font-body cursor-none"
                        placeholder="John Doe"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Your Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose transition-colors font-body cursor-none"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Your Message</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        required
                        rows="5"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-rose transition-colors font-body resize-none cursor-none"
                        placeholder="Hello Riya, I'd like to discuss..."
                      ></textarea>
                    </div>

                    <Button 
                      type="submit" 
                      variant="primary" 
                      className="w-full mt-2 py-4 text-lg justify-center group"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : (
                        <>Send Message <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </GlassCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
