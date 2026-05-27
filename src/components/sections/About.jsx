import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import { portfolioConfig } from '../../data/portfolio';
import { MapPin, GraduationCap, Code2, Paintbrush, Mail } from 'lucide-react';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="about" className="py-24 bg-[#13132A] relative">
      <div className="container mx-auto px-6">
        <SectionTitle>About Me</SectionTitle>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Avatar Column */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <GlassCard className="w-full max-w-sm p-8 flex flex-col items-center relative overflow-hidden">
              
              {/* Animated Avatar Ring */}
              <div className="relative mb-6">
                <style>{`
                  @keyframes rotateHue {
                    0% { transform: rotate(0deg); filter: hue-rotate(0deg); }
                    100% { transform: rotate(360deg); filter: hue-rotate(360deg); }
                  }
                  .avatar-ring-anim {
                    animation: rotateHue 10s linear infinite;
                  }
                `}</style>
                <div className="absolute inset-0 rounded-full border-4 border-dashed border-rose/50 avatar-ring-anim scale-110"></div>
                
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-rose to-lavender flex items-center justify-center text-5xl font-display font-bold text-white shadow-[0_0_40px_rgba(194,24,91,0.3)] z-10 relative relative">
                  RP
                </div>
              </div>

              <h3 className="text-2xl font-display font-bold text-white mb-1">{portfolioConfig.name}</h3>
              <p className="text-lavender mb-4 text-center">{portfolioConfig.tagline}</p>
              
              <div className="flex items-center gap-2 text-sm text-gray-300 bg-white/5 py-1.5 px-4 rounded-full border border-white/10 mb-8">
                <MapPin size={16} className="text-rose" /> {portfolioConfig.contact.location}
              </div>

              {/* Stats Chips */}
              <div className="flex flex-col gap-3 w-full" ref={ref}>
                {portfolioConfig.stats.map((stat, i) => (
                  <motion.div 
                    key={stat.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    className="flex justify-between items-center bg-white/5 border border-white/10 rounded-lg p-3 hover:bg-white/10 transition-colors"
                  >
                    <span className="font-body text-gray-300">{stat.label}</span>
                    <span className="font-display font-bold text-xl text-rose.light">{stat.value}</span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Bio Column */}
          <div className="lg:col-span-7">
            <GlassCard className="p-8 md:p-10">
              <h3 className="text-2xl font-display font-semibold mb-6 text-white border-b border-white/10 pb-4">
                My Background
              </h3>
              
              <div className="font-body text-gray-300 leading-relaxed mb-8 space-y-4">
                <p>
                  As an MSc IT postgraduate with a strong academic foundation in Mathematics, I specialize in blending logical problem-solving with creative visual storytelling.
                </p>
                <p>
                  I have practical experience building robust web-based systems using PHP, MySQL, and Python. Currently, I am expanding my architecture expertise by diving deeply into the MEAN Stack. Whether I'm managing databases or crafting compelling digital media, my goal is to deliver excellence.
                </p>
              </div>

              <h4 className="text-lg font-semibold text-lavender mb-4">Quick Facts</h4>
              
              <ul className="space-y-4">
                {[
                  { icon: <GraduationCap size={20} className="text-gold" />, text: portfolioConfig.education[0].text },
                  { icon: <GraduationCap size={20} className="text-mint" />, text: portfolioConfig.education[1].text },
                  { icon: <Code2 size={20} className="text-rose" />, text: "PHP · Python · MEAN Stack" },
                  { icon: <Paintbrush size={20} className="text-lavender" />, text: "Video Editing · Poster Design · Content Creation" },
                  { icon: <Mail size={20} className="text-white" />, text: portfolioConfig.contact.email },
                ].map((item, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="flex items-start gap-4 text-gray-300"
                  >
                    <div className="mt-1 bg-white/5 p-2 rounded border border-white/10">
                      {item.icon}
                    </div>
                    <span className="mt-1.5">{item.text}</span>
                  </motion.li>
                ))}
              </ul>
            </GlassCard>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
