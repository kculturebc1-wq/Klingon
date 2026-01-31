
import React from 'react';

interface HUDCardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}

export const HUDCard: React.FC<HUDCardProps> = ({ children, title, subtitle, className = '' }) => {
  return (
    <div className={`relative bg-black/60 border border-[#2f4922] rounded-xl overflow-hidden ${className}`}>
      {/* Corner Brackets */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#59f20d]/40" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#59f20d]/40" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#59f20d]/40" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#59f20d]/40" />
      
      <div className="p-4 relative z-10">
        {(title || subtitle) && (
          <div className="mb-4 text-center">
            {subtitle && <p className="text-[#ffbf00] text-[10px] tracking-[0.3em] font-bold uppercase mb-1">{subtitle}</p>}
            {title && <h3 className="text-white text-lg font-bold tracking-widest uppercase">{title}</h3>}
          </div>
        )}
        {children}
      </div>
      <div className="absolute inset-0 scanline opacity-10 pointer-events-none" />
    </div>
  );
};
