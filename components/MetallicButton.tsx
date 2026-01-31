
import React from 'react';

interface MetallicButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'danger' | 'ghost';
  className?: string;
}

export const MetallicButton: React.FC<MetallicButtonProps> = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseStyles = "relative px-6 py-3 font-bold uppercase tracking-[0.15em] transition-all active:scale-95 blade-clip overflow-hidden group";
  
  const variants = {
    primary: "bg-[#59f20d] text-[#0a0c08] shadow-[0_0_20px_rgba(89,242,13,0.3)]",
    danger: "bg-[#8b0000] text-white border border-[#f20d0d]/30 shadow-[0_0_20px_rgba(242,13,13,0.2)]",
    ghost: "bg-transparent text-[#59f20d] border border-[#2f4922] hover:bg-[#59f20d]/10"
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-50 group-hover:opacity-70 transition-opacity" />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};
