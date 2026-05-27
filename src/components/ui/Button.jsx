import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "px-6 py-3 rounded-full font-body font-medium transition-all duration-300 relative overflow-hidden flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-gradient-to-r from-rose to-lavender text-white hover:scale-105 hover:shadow-[0_0_20px_rgba(194,24,91,0.5)]",
    outline: "bg-transparent border border-white text-white hover:bg-white/10 hover:border-lavender hover:text-lavender",
    ghost: "bg-transparent text-white hover:text-rose"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
