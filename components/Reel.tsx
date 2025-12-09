import React from 'react';

interface ReelProps {
  content: string | number;
  isSpinning: boolean;
  label: string;
}

export const Reel: React.FC<ReelProps> = ({ content, isSpinning, label }) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="text-blue-900 font-bold uppercase tracking-wider text-sm">{label}</div>
      <div className="relative w-32 h-40 sm:w-40 sm:h-48 bg-white rounded-2xl border-4 border-slate-200 shadow-inner flex items-center justify-center overflow-hidden">
        {/* Shine effect */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/60 to-transparent pointer-events-none" />
        
        <div 
          className={`text-6xl sm:text-7xl transition-transform duration-100 ${
            isSpinning ? 'animate-pulse blur-sm scale-110' : 'scale-100'
          }`}
        >
          {content}
        </div>

        {/* Shadow overlay for depth */}
        <div className="absolute inset-0 rounded-xl shadow-[inset_0_4px_10px_rgba(0,0,0,0.1)] pointer-events-none" />
      </div>
    </div>
  );
};