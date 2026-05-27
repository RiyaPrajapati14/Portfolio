import React from 'react';

const GlassCard = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
