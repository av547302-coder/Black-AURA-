import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '',
  ...props 
}) => {
  const baseStyle = "inline-flex items-center justify-center font-medium transition-all duration-300 font-sans tracking-wide disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gold-400 text-white hover:bg-gold-500 shadow-lg shadow-gold-400/20 border border-transparent",
    secondary: "bg-dark-900 text-white hover:bg-dark-800 shadow-lg border border-transparent",
    outline: "bg-transparent border border-gold-400 text-gold-600 hover:bg-gold-50",
    ghost: "bg-transparent text-dark-900 hover:text-gold-600",
  };

  const sizes = {
    sm: "text-xs px-4 py-2 uppercase tracking-wider",
    md: "text-sm px-6 py-3",
    lg: "text-base px-8 py-4",
  };

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 }
  } as any;

  return (
    <motion.button
      {...motionProps}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;