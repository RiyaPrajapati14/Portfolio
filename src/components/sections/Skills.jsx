import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import { portfolioConfig } from '../../data/portfolio';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('technical');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="py-24 bg-navy relative">
      <div className="container mx-auto px-6" ref={ref}>
        <SectionTitle>What I Work With</SectionTitle>

        {/* Custom Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="glass rounded-full p-1 flex relative">
            {['technical', 'creative'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-8 py-3 rounded-full font-body font-medium transition-colors z-10 capitalize ${
                  activeTab === tab ? 'text-white' : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="tabBackground"
                    className="absolute inset-0 bg-gradient-to-r from-rose to-lavender rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-5xl mx-auto min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === 'technical' ? (
              <motion.div
                key="tech"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
              >
                {portfolioConfig.skills.technical.map((skill, index) => (
                  <div key={skill.name} className="flex flex-col gap-2">
                    <div className="flex justify-between items-end">
                      <span className="font-body text-white font-medium flex items-center gap-3">
                        {/* Dynamic category dot marker */}
                        <span className={`w-2 h-2 rounded-full ${skill.color}`}></span>
                        {skill.name}
                      </span>
                      <span className="text-sm text-gray-400">{skill.value}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.value}%` } : {}}
                        transition={{ duration: 1, delay: 0.1 * index, ease: "easeOut" }}
                        className={`h-full rounded-full ${skill.color}`}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{skill.category}</span>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="creative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 md:grid-cols-3 gap-6"
              >
                {portfolioConfig.skills.creative.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: i * 0.1 }}
                  >
                    <GlassCard className="flex flex-col items-center justify-center p-8 text-center aspect-square hover:border-rose/50 hover:shadow-[0_0_30px_rgba(194,24,91,0.15)] group transition-all cursor-none">
                      <span className="text-5xl mb-4 group-hover:scale-110 transition-transform">{skill.icon}</span>
                      <h4 className="font-body font-medium text-white">{skill.name}</h4>
                    </GlassCard>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Skills;
