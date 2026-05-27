import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionTitle from '../ui/SectionTitle';
import Card3D from '../ui/Card3D';
import Button from '../ui/Button';
import { portfolioConfig } from '../../data/portfolio';
import { Database, Server, PenTool, ExternalLink } from 'lucide-react';

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const getIcon = (stack) => {
    if (stack.includes('PHP')) return <Database size={40} className="text-white relative z-10" />;
    if (stack.includes('MEAN')) return <Server size={40} className="text-white relative z-10" />;
    return <PenTool size={40} className="text-white relative z-10" />;
  };

  const getColorClasses = (color) => {
    const map = {
      rose: { bg: 'bg-rose', text: 'text-rose', border: 'hover:border-rose/50', drop: 'drop-shadow-[0_0_15px_rgba(194,24,91,0.5)]' },
      lavender: { bg: 'bg-lavender', text: 'text-lavender', border: 'hover:border-lavender/50', drop: 'drop-shadow-[0_0_15px_rgba(156,111,222,0.5)]' },
      gold: { bg: 'bg-gold', text: 'text-gold', border: 'hover:border-gold/50', drop: 'drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]' }
    };
    return map[color] || map.rose;
  };

  return (
    <section id="projects" className="py-24 bg-[#13132A] relative">
      <div className="container mx-auto px-6" ref={ref}>
        <SectionTitle subtitle="A selection of my recent technical and creative work.">
          Things I've Built
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {portfolioConfig.projects.map((project, i) => {
            const colors = getColorClasses(project.accentColor);
            
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="h-full"
              >
                <Card3D className={`h-full flex flex-col p-8 transition-colors duration-500 ${colors.border}`}>
                  {/* Top Header / Icon */}
                  <div className="flex justify-between items-start mb-6 transform-z-20">
                    <div className="relative">
                      {/* Dynamic accent background blob behind icon */}
                      <div className={`absolute -inset-2 ${colors.bg} rounded-full opacity-20 blur-md`}></div>
                      {getIcon(project.stack)}
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 ${colors.text}`}>
                      {project.accentColor.toUpperCase()}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="flex-grow transform-z-30">
                    <h3 className="text-2xl font-display font-bold text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 font-body text-sm mb-6 leading-relaxed">
                      {project.desc}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8 transform-z-20">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs font-medium text-gray-300 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer Action */}
                  <div className="mt-auto pt-4 border-t border-white/10 transform-z-30">
                    <Button variant="ghost" className={`!p-0 w-full flex justify-between group ${colors.text}`}>
                      <span>View Details</span>
                      <ExternalLink size={18} className="transform group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Card3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
