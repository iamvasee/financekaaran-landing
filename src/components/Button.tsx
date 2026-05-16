import React from 'react';
import { motion } from 'motion/react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  target?: string;
  rel?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  href, 
  variant = 'primary', 
  size = 'md', 
  className = "",
  target,
  rel
}) => {
  const baseStyles = "inline-flex justify-center items-center font-black uppercase tracking-widest transition-all cursor-pointer border-4 border-ink relative group overflow-hidden";
  
  const variants = {
    primary: "bg-brand text-white shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5",
    secondary: "bg-ink text-white shadow-[4px_4px_0px_0px_rgba(168,85,247,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5",
    outline: "bg-white text-ink shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs border-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]",
    md: "px-6 py-3 text-sm",
    lg: "px-12 py-6 text-base shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]",
    xl: "px-16 py-8 text-xl shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <motion.a 
        href={href} 
        target={target}
        rel={rel}
        whileTap={{ scale: 0.98 }}
        className={combinedClassName}
      >
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button 
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className={combinedClassName}
    >
      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
      {children}
    </motion.button>
  );
};
