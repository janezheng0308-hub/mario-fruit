import React from 'react';

interface CharacterProps {
  text: string | null;
  isVisible: boolean;
  isWaiting: boolean;
  onClick: () => void;
}

export const Character: React.FC<CharacterProps> = ({ text, isVisible, isWaiting, onClick }) => {
  return (
    <div 
      onClick={isWaiting || isVisible ? onClick : undefined}
      className={`flex flex-col items-center justify-end relative mt-8 md:mt-0 md:ml-12 w-full md:w-auto h-64 transition-all duration-200 ${
        (isWaiting || isVisible) ? 'cursor-pointer' : 'cursor-default'
      } ${isWaiting ? 'hover:scale-105 active:scale-95' : ''}`}
    >
      {/* Speech Bubble */}
      <div 
        className={`absolute -top-10 md:-top-24 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 w-64 p-6 bg-white rounded-[2rem] shadow-xl border-4 border-slate-100 transition-all duration-500 ease-out transform ${
          isVisible && text ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-90 pointer-events-none'
        }`}
      >
        <p className="text-xl md:text-2xl text-center font-bold text-slate-700 leading-tight select-none">
          {text}
        </p>
        {/* Bubble Tail */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 md:left-12 w-8 h-8 bg-white border-b-4 border-r-4 border-slate-100 transform rotate-45" />
      </div>

      {/* Character Graphic (CSS Constructed Mario-esque figure) */}
      <div className={`relative group transition-transform duration-300 ${isWaiting ? 'animate-bounce' : ''}`}>
        
        {/* Interaction Hint (Only when waiting) */}
        {isWaiting && (
             <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse whitespace-nowrap z-30">
                 Click Me!
                 <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-yellow-400 rotate-45" />
             </div>
        )}

        {/* Cap */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-24 h-12 bg-red-600 rounded-t-full z-20 shadow-sm">
            <div className="absolute bottom-0 right-[-10px] w-28 h-4 bg-red-600 rounded-full" />
            <div className="absolute top-2 left-8 w-8 h-8 rounded-full bg-white flex items-center justify-center text-red-600 font-black text-xs select-none">M</div>
        </div>

        {/* Head */}
        <div className="w-24 h-24 bg-[#ffcc99] rounded-2xl mx-auto relative z-10 shadow-md flex flex-col items-center pt-10">
            {/* Eyes */}
            <div className="flex gap-4 mb-1">
                <div className="w-3 h-5 bg-black rounded-full" />
                <div className="w-3 h-5 bg-black rounded-full" />
            </div>
            {/* Nose */}
            <div className="w-6 h-5 bg-[#ffaa77] rounded-full mb-1" />
            {/* Mustache */}
            <div className="w-16 h-4 bg-black rounded-full transform -translate-y-1" />
        </div>

        {/* Body */}
        <div className="w-28 h-20 bg-blue-600 rounded-t-3xl mx-auto -mt-4 relative z-0 flex justify-center">
             {/* Suspenders/Shirt */}
             <div className="absolute top-0 w-20 h-full bg-red-600 rounded-t-lg" />
             <div className="absolute top-4 w-20 h-16 bg-blue-600 rounded-b-xl rounded-t-lg z-10 flex justify-between px-2 pt-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-sm" />
                <div className="w-3 h-3 bg-yellow-400 rounded-full shadow-sm" />
             </div>
        </div>
      </div>
    </div>
  );
};