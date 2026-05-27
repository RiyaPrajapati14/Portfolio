import React, { useRef, useState } from 'react';
import GlassCard from './GlassCard';

const Card3D = ({ children, className = '' }) => {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({});

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const multiplier = 20; // 15deg-ish
    const rotateX = -(y / (rect.height / 2)) * multiplier;
    const rotateY = (x / (rect.width / 2)) * multiplier;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      transition: 'none'
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: `perspective(1000px) rotateX(0deg) rotateY(0deg)`,
      transition: 'transform 0.5s ease-out'
    });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className="transform-3d w-full z-10 hover:z-20 relative"
    >
      <GlassCard className={`relative overflow-hidden ${className}`}>
        {children}
      </GlassCard>
    </div>
  );
};

export default Card3D;
