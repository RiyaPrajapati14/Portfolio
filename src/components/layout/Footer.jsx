import React from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioConfig } from '../../data/portfolio';

const Footer = () => {
  return (
    <footer className="bg-[#13132A] relative mt-20 pt-16 pb-8 overflow-hidden">
      {/* Top Border Glow */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose via-lavender to-rose bg-[length:200%_100%] animate-gradient"></div>

      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 5s ease infinite;
        }
      `}</style>
      
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Left */}
        <div>
          <h3 className="text-3xl font-display font-bold text-white mb-2">{portfolioConfig.name}</h3>
          <p className="text-lavender-light/80 text-sm">{portfolioConfig.tagline}</p>
        </div>

        {/* Center */}
        <div className="flex flex-col gap-2">
          <h4 className="text-white font-semibold mb-2">Quick Links</h4>
          <a href="#about" className="text-gray-400 hover:text-rose transition-colors w-fit">About Me</a>
          <a href="#projects" className="text-gray-400 hover:text-rose transition-colors w-fit">Work</a>
          <a href="#skills" className="text-gray-400 hover:text-rose transition-colors w-fit">Skills</a>
        </div>

        {/* Right */}
        <div>
          <h4 className="text-white font-semibold mb-4">Let's Connect</h4>
          <div className="flex gap-4 cursor-none">
            <a href={portfolioConfig.contact.github} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-gold hover:text-gold transition-all cursor-none">
              <Github size={20} />
            </a>
            <a href={portfolioConfig.contact.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-lavender hover:text-lavender transition-all cursor-none">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${portfolioConfig.contact.email}`} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-rose hover:text-rose transition-all cursor-none">
              <Mail size={20} />
            </a>
            <a href={`tel:${portfolioConfig.contact.phone}`} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-mint hover:text-mint transition-all cursor-none">
              <Phone size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 mt-8 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} {portfolioConfig.name} · Built with React + Vite · Designed with <span className="text-rose">♥</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
