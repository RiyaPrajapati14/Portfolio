import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, MeshDistortMaterial, Float } from '@react-three/drei';

// --- ContactButton ---
export const ContactButton = React.memo(({ onClick }: { onClick?: () => void }) => {
  return (
    <button
      onClick={onClick}
      className="rounded-full font-medium uppercase tracking-widest text-white transition-transform active:scale-95 duration-200 select-none px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
      style={{
        background: 'linear-gradient(123deg, #1A011F 7%, #C2185B 37%, #9C27B0 72%, #7C3AED 100%)',
        boxShadow: '0px 4px 4px rgba(194, 24, 91, 0.25), inset 4px 4px 12px #9C27B0',
        outline: '2px solid white',
        outlineOffset: '-3px',
      }}
    >
      Contact Me
    </button>
  );
});

ContactButton.displayName = 'ContactButton';

// --- ViewProjectButton ---
export const ViewProjectButton = React.memo(({ onClick }: { onClick?: () => void }) => {
  return (
    <button
      onClick={onClick}
      className="rounded-full border-2 border-[#EAD8F0] text-[#EAD8F0] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#EAD8F0]/10 transition-colors duration-200 active:scale-95 select-none"
    >
      View Project
    </button>
  );
});

ViewProjectButton.displayName = 'ViewProjectButton';

// --- FadeIn ---
interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  elementType?: any;
  className?: string;
}

export const FadeIn = React.memo(({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  elementType = 'div',
  className
}: FadeInProps) => {
  // Use motion.create for dynamic elements
  const MotionComponent = motion.create(elementType);

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        delay,
        duration,
        ease: [0.25, 0.1, 0.25, 1]
      }}
    >
      {children}
    </MotionComponent>
  );
});

FadeIn.displayName = 'FadeIn';

// --- Magnet ---
interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
}

export const Magnet = React.memo(({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out'
}: MagnetProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('translate3d(0px, 0px, 0px)');
  const [transition, setTransition] = useState(inactiveTransition);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // Check if mouse is within padding of the element bounding box
      const isNear = 
        mouseX >= rect.left - padding &&
        mouseX <= rect.right + padding &&
        mouseY >= rect.top - padding &&
        mouseY <= rect.bottom + padding;

      if (isNear) {
        setTransition(activeTransition);
        const dx = mouseX - centerX;
        const dy = mouseY - centerY;
        setTransform(`translate3d(${dx / strength}px, ${dy / strength}px, 0px)`);
      } else {
        setTransition(inactiveTransition);
        setTransform('translate3d(0px, 0px, 0px)');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [padding, strength, activeTransition, inactiveTransition]);

  return (
    <div
      ref={ref}
      style={{
        transform,
        transition,
        willChange: 'transform'
      }}
      className="inline-block"
    >
      {children}
    </div>
  );
});

Magnet.displayName = 'Magnet';

// --- AnimatedText ---
interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText = React.memo(({ text, className, style }: AnimatedTextProps) => {
  const ref = useRef<HTMLParagraphElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2']
  });

  const chars = text.split('');

  return (
    <p ref={ref} className={className} style={style}>
      {chars.map((char, index) => {
        const start = index / chars.length;
        const end = (index + 1) / chars.length;
        const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);

        return (
          <span key={index} className="relative inline-block whitespace-pre-wrap">
            <span className="opacity-0">{char}</span>
            <motion.span
              style={{ opacity }}
              className="absolute left-0 top-0 w-full h-full"
            >
              {char}
            </motion.span>
          </span>
        );
      })}
    </p>
  );
});

AnimatedText.displayName = 'AnimatedText';

// --- AvatarOrb ---
interface AvatarOrbProps {
  size?: number;
  monogram?: string;
  showRings?: boolean;
}

export const AvatarOrb = React.memo(({
  size,
  monogram = 'RP',
  showRings = true
}: AvatarOrbProps) => {
  return (
    <div 
      className="relative flex items-center justify-center aspect-square w-full h-full select-none"
      style={size ? { width: size, height: size } : undefined}
    >
      {/* Concentric Pulse Rings */}
      {showRings && (
        <>
          <div 
            className="absolute inset-0 rounded-full animate-pulse-ring-1 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, #C2185B 0%, #9C27B0 50%, #3F51B5 100%)',
              opacity: 0.18,
              transform: 'scale(1.15)',
              transformOrigin: 'center'
            }}
          />
          <div 
            className="absolute inset-0 rounded-full animate-pulse-ring-2 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, #C2185B 0%, #9C27B0 50%, #3F51B5 100%)',
              opacity: 0.09,
              transform: 'scale(1.35)',
              transformOrigin: 'center'
            }}
          />
          <div 
            className="absolute inset-0 rounded-full animate-pulse-ring-3 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, #C2185B 0%, #9C27B0 50%, #3F51B5 100%)',
              opacity: 0.04,
              transform: 'scale(1.55)',
              transformOrigin: 'center'
            }}
          />
        </>
      )}

      {/* Inner Circle with 3D Canvas */}
      <div 
        className="relative z-10 w-full h-full rounded-full flex items-center justify-center border border-white/10 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #C2185B 0%, #9C27B0 50%, #3F51B5 100%)'
        }}
      >
        {/* Transparent 3D Canvas */}
        <div className="absolute inset-0 w-full h-full z-10">
          <Canvas camera={{ position: [0, 0, 2.2], fov: 60 }} gl={{ alpha: true }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 5, 5]} intensity={1.5} color="#F2C4E3" />
            <directionalLight position={[-5, -5, -5]} intensity={1.0} color="#C2185B" />
            <pointLight position={[0, 0, 2]} intensity={1} color="#3F51B5" />
            
            <Float speed={3} rotationIntensity={1.5} floatIntensity={1.5}>
              <mesh>
                <sphereGeometry args={[0.72, 64, 64]} />
                <MeshDistortMaterial
                  color="#EAD8F0"
                  roughness={0.15}
                  metalness={0.9}
                  distort={0.4}
                  speed={2.5}
                />
              </mesh>
            </Float>
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} />
          </Canvas>
        </div>

        {/* Monogram Overlay */}
        <span 
          className="text-white font-black leading-none tracking-tighter select-none z-20 pointer-events-none mix-blend-difference"
          style={{ fontSize: size ? `${size * 0.4}px` : 'clamp(80px, 12vw, 140px)' }}
        >
          {monogram}
        </span>
      </div>
    </div>
  );
});

AvatarOrb.displayName = 'AvatarOrb';
