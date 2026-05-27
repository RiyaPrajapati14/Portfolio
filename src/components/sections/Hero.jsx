import React from 'react';
import { motion } from 'framer-motion';
import { ReactTyped } from 'react-typed';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import ParticleBackground from '../ui/ParticleBackground';
import FloatingOrb from '../ui/FloatingOrb';
import Button from '../ui/Button';
import { portfolioConfig } from '../../data/portfolio';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <ParticleBackground />
      
      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        <motion.div 
          className="flex flex-col items-start"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="glass px-4 py-1.5 rounded-full mb-6 border-lavender/30">
            <span className="text-sm font-medium text-lavender-light flex items-center gap-2">
              👩‍💻 MSc IT · CHARUSAT
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-display font-bold text-white mb-4 leading-tight group">
            <span className="relative inline-block transition-all duration-500 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-rose hover:via-gold hover:to-lavender">
              {portfolioConfig.name}
            </span>
          </motion.h1>
          
          <motion.div variants={itemVariants} className="text-xl md:text-2xl font-body text-lavender mb-6 h-8">
            <ReactTyped
              strings={[
                "Python Developer",
                "PHP Developer",
                "Digital Content Creator",
                "MEAN Stack Learner"
              ]}
              typeSpeed={50}
              backSpeed={30}
              loop
            />
          </motion.div>
          
          <motion.p variants={itemVariants} className="text-lg text-gray-300 max-w-lg mb-8 leading-relaxed">
            {portfolioConfig.bio}
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-10">
            <Button variant="primary" onClick={() => document.getElementById('projects').scrollIntoView()}>
              View My Work <ArrowRight size={18} />
            </Button>
            <Button variant="outline">
              Download Resume <Download size={18} />
            </Button>
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex gap-5">
            <a href={portfolioConfig.contact.github} className="text-gray-400 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">
              <Github size={24} />
            </a>
            <a href={portfolioConfig.contact.linkedin} className="text-gray-400 hover:text-lavender hover:drop-shadow-[0_0_8px_rgba(156,111,222,0.5)] transition-all">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${portfolioConfig.contact.email}`} className="text-gray-400 hover:text-rose hover:drop-shadow-[0_0_8px_rgba(194,24,91,0.5)] transition-all">
              <Mail size={24} />
            </a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="order-first md:order-last"
        >
          <FloatingOrb />
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs text-gray-400 tracking-widest mb-2 uppercase">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-1.5 bg-rose rounded-full" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
