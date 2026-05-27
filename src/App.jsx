import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Certificates from './components/sections/Certificates';
import Contact from './components/sections/Contact';
import { useMousePosition } from './hooks/useMousePosition';
import './styles/globals.css';

const CustomCursor = () => {
  const { x, y } = useMousePosition();
  
  if (x === 0 && y === 0) return null; // Prevent initial flash in corner
  
  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-rose rounded-full pointer-events-none z-[9999] mix-blend-screen"
        animate={{ x: x - 6, y: y - 6 }}
        transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-white/20 rounded-full pointer-events-none z-[9998]"
        animate={{ x: x - 16, y: y - 16 }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.3 }}
      />
    </>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose to-lavender origin-left z-[1000]"
      style={{ scaleX }}
    />
  );
};

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="relative bg-navy text-white min-h-screen"
      >
        {/* Global UI Overlays */}
        <CustomCursor />
        <ScrollProgress />
        
        {/* Layout */}
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certificates />
          <Contact />
        </main>
        
        <Footer />

        {/* Back to Top */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={scrollToTop}
              className="fixed bottom-8 right-8 w-12 h-12 bg-rose text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(194,24,91,0.5)] hover:-translate-y-2 hover:bg-lavender transition-all z-50 cursor-none"
            >
              <ChevronUp size={24} />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

export default App;
