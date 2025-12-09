import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Lever } from './components/Lever';
import { Reel } from './components/Reel';
import { Character } from './components/Character';
import { 
  FRUITS, 
  NUMBERS, 
  FruitType, 
  getRandomItem, 
  constructSentence 
} from './utils/grammar';

export default function App() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentNumber, setCurrentNumber] = useState<number>(1);
  const [currentFruit, setCurrentFruit] = useState<{ type: FruitType; emoji: string }>(FRUITS[0]);
  const [sentence, setSentence] = useState<string | null>(null);
  const [showBubble, setShowBubble] = useState(false);
  
  // Refs for animation intervals
  const numberIntervalRef = useRef<number | null>(null);
  const fruitIntervalRef = useRef<number | null>(null);

  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop any previous speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9; // Slower speed
      utterance.pitch = 1.1; // Cheerful pitch
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  const handleCharacterClick = () => {
    if (sentence && !isSpinning) {
      // Reveal the bubble if it's hidden, or just replay speech if already visible
      if (!showBubble) {
        setShowBubble(true);
      }
      speak(sentence);
    }
  };

  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setShowBubble(false);
    setSentence(null);
    window.speechSynthesis.cancel();

    // Start rapid cycling animation
    numberIntervalRef.current = window.setInterval(() => {
      setCurrentNumber(getRandomItem(NUMBERS));
    }, 80);

    fruitIntervalRef.current = window.setInterval(() => {
      setCurrentFruit(getRandomItem(FRUITS));
    }, 80);

    // Stop animation after delay
    setTimeout(() => {
      stopSpin();
    }, 1500);
  };

  const stopSpin = () => {
    // Clear intervals
    if (numberIntervalRef.current) clearInterval(numberIntervalRef.current);
    if (fruitIntervalRef.current) clearInterval(fruitIntervalRef.current);

    // Determine final results
    const finalNumber = getRandomItem(NUMBERS);
    const finalFruit = getRandomItem(FRUITS);

    setCurrentNumber(finalNumber);
    setCurrentFruit(finalFruit);
    
    setIsSpinning(false);

    // Generate result sentence
    const newSentence = constructSentence(finalNumber, finalFruit.type);
    setSentence(newSentence);
    
    // NOTE: We do NOT set showBubble(true) here. 
    // The user must click Mario to reveal it.
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (numberIntervalRef.current) clearInterval(numberIntervalRef.current);
      if (fruitIntervalRef.current) clearInterval(fruitIntervalRef.current);
      window.speechSynthesis.cancel();
    };
  }, []);

  // Mario is "waiting" if we have a result (sentence) but bubble isn't shown yet
  const isWaitingForClick = !!sentence && !showBubble && !isSpinning;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      
      {/* Title */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-red-500 to-red-700 drop-shadow-sm tracking-tight" style={{ WebkitTextStroke: '1px white' }}>
          M A R I O  S L O T S
        </h1>
        <p className="text-blue-500 font-bold text-lg mt-2">Spin & Learn Numbers!</p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
        
        {/* Slot Machine Container */}
        <div className="relative flex items-end">
          
          {/* Machine Body */}
          <div className="relative z-10 bg-gradient-to-b from-red-500 to-red-600 p-3 rounded-[3rem] shadow-[0_20px_50px_rgba(220,38,38,0.3)] border-b-8 border-r-8 border-red-800">
            {/* Inner Dark Bezel */}
            <div className="bg-slate-900 p-6 md:p-8 rounded-[2.5rem] shadow-inner border-4 border-red-400">
              
              {/* Reels Flex Container */}
              <div className="flex gap-4 md:gap-6 bg-slate-800 p-4 rounded-2xl shadow-[inset_0_5px_15px_rgba(0,0,0,0.5)]">
                <Reel 
                  label="Number" 
                  content={currentNumber} 
                  isSpinning={isSpinning} 
                />
                <Reel 
                  label="Fruit" 
                  content={currentFruit.emoji} 
                  isSpinning={isSpinning} 
                />
              </div>

            </div>

            {/* Decorative Lights */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-4">
              <div className={`w-3 h-3 rounded-full ${isSpinning ? 'bg-yellow-300 animate-ping' : 'bg-yellow-600'}`} />
              <div className={`w-3 h-3 rounded-full ${isSpinning ? 'bg-yellow-300 animate-ping delay-75' : 'bg-yellow-600'}`} />
              <div className={`w-3 h-3 rounded-full ${isSpinning ? 'bg-yellow-300 animate-ping delay-150' : 'bg-yellow-600'}`} />
            </div>
            
            {/* Machine Feet */}
            <div className="absolute -bottom-4 left-8 w-16 h-8 bg-slate-800 rounded-b-xl border-x-4 border-b-4 border-slate-900 -z-10" />
            <div className="absolute -bottom-4 right-8 w-16 h-8 bg-slate-800 rounded-b-xl border-x-4 border-b-4 border-slate-900 -z-10" />

          </div>

          {/* Lever Component */}
          <Lever onClick={handleSpin} disabled={isSpinning} />

        </div>

        {/* Character Section */}
        <Character 
          text={sentence} 
          isVisible={showBubble} 
          isWaiting={isWaitingForClick}
          onClick={handleCharacterClick}
        />
      </div>

      {/* Footer Instructions */}
      <div className="mt-12 text-slate-400 text-sm font-semibold flex flex-col items-center gap-1">
        <p>1. Click the lever to spin.</p>
        <p className="text-slate-500 font-normal">2. Click Mario to reveal the answer!</p>
      </div>
    </div>
  );
}