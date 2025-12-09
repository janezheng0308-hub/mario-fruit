import React, { useState } from 'react';

interface LeverProps {
  onClick: () => void;
  disabled: boolean;
}

export const Lever: React.FC<LeverProps> = ({ onClick, disabled }) => {
  const [isPulled, setIsPulled] = useState(false);

  const handleClick = () => {
    if (disabled || isPulled) return;
    
    setIsPulled(true);
    onClick();
    
    // Reset lever animation after a short delay
    setTimeout(() => {
      setIsPulled(false);
    }, 500);
  };

  return (
    <div className="relative h-64 w-16 -ml-2 z-0 flex flex-col justify-end perspective-container">
      {/* Base of the lever attached to machine */}
      <div className="absolute bottom-12 -left-4 w-12 h-24 bg-slate-700 rounded-r-xl border-y-4 border-r-4 border-slate-900 shadow-xl" />

      {/* The Stick and Knob */}
      <div 
        onClick={handleClick}
        className={`relative w-4 bg-gradient-to-r from-slate-300 to-slate-400 border-x border-slate-500 origin-bottom transition-transform duration-500 ease-in-out cursor-pointer hover:brightness-110 ${
          disabled ? 'cursor-not-allowed opacity-80' : ''
        }`}
        style={{
          height: '180px',
          left: '10px',
          bottom: '80px',
          transform: isPulled ? 'rotateX(50deg) scaleY(0.8)' : 'rotateX(0deg)',
          transformOrigin: 'bottom center',
        }}
      >
        {/* The Ball Knob */}
        <div className="absolute -top-12 -left-6 w-16 h-16 rounded-full bg-red-600 shadow-[inset_-4px_-4px_10px_rgba(0,0,0,0.4),2px_2px_5px_rgba(0,0,0,0.3)] border-b-4 border-red-800 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full bg-white/30 absolute top-3 left-3 blur-[2px]" />
        </div>
      </div>
      
      {/* Pivot Point Cover */}
      <div className="absolute bottom-16 left-0 w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-600 shadow-lg z-10" />
    </div>
  );
};