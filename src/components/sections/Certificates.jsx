import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import { portfolioConfig } from '../../data/portfolio';
import { Award } from 'lucide-react';

const Certificates = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certificates" className="py-24 bg-navy relative">
      <div className="container mx-auto px-6" ref={ref}>
        <SectionTitle>Credentials & Learning</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 max-w-5xl mx-auto">
          {portfolioConfig.certificates.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <GlassCard className="relative overflow-hidden p-6 flex items-center gap-6 group hover:border-lavender/40 transition-colors">
                
                {/* CSS Shimmer Animation */}
                <style>{`
                  @keyframes cardShimmer {
                    0% { transform: translateX(-100%) rotate(45deg); opacity: 0; }
                    50% { opacity: 0.2; }
                    100% { transform: translateX(200%) rotate(45deg); opacity: 0; }
                  }
                  .shimmer-effect {
                    animation: cardShimmer 4s infinite;
                  }
                `}</style>
                <div className="absolute top-0 -inset-full w-[200%] h-full bg-gradient-to-r from-transparent via-white to-transparent shimmer-effect pointer-events-none"></div>
                
                {/* Corner Gradient Ribbon */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-rose to-lavender rotate-45 opacity-50 pointer-events-none group-hover:opacity-100 transition-opacity"></div>

                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:scale-110 transition-transform">
                  <Award size={28} />
                </div>
                
                <div className="z-10 text-left">
                  <h4 className="font-display font-bold text-lg text-white mb-1 leading-tight group-hover:text-rose transition-colors">
                    {cert.title}
                  </h4>
                  <p className="font-body text-sm text-gray-400">
                    {cert.issuer}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
