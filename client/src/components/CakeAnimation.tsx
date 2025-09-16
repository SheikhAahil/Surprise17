import { useState, useEffect } from 'react';
import cakeImage from '@assets/generated_images/Birthday_cake_with_candles_67cf2391.png';

interface CakeAnimationProps {
  onAnimationComplete: () => void;
}

export default function CakeAnimation({ onAnimationComplete }: CakeAnimationProps) {
  const [candlesLit, setCandlesLit] = useState<number[]>([]);
  const [showMainTitle, setShowMainTitle] = useState(false);
  
  const candlePositions = [
    { left: '25%', top: '25%' },
    { left: '40%', top: '20%' },
    { left: '55%', top: '18%' },
    { left: '70%', top: '22%' },
    { left: '85%', top: '28%' }
  ];

  useEffect(() => {
    const lightCandles = async () => {
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          setCandlesLit(prev => [...prev, i]);
        }, i * 400);
      }
      
      setTimeout(() => {
        setShowMainTitle(true);
      }, 2200);
      
      setTimeout(() => {
        onAnimationComplete();
      }, 4000);
    };

    lightCandles();
  }, [onAnimationComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-background via-accent/10 to-primary/5 flex items-center justify-center z-50">
      <div className="relative">
        <img 
          src={cakeImage} 
          alt="Birthday Cake" 
          className="w-96 h-60 object-contain mx-auto"
        />
        
        {/* Candle Flames */}
        {candlePositions.map((pos, index) => (
          <div
            key={index}
            className={`absolute w-3 h-4 ${
              candlesLit.includes(index) ? 'animate-candle-light' : 'opacity-0'
            }`}
            style={{ left: pos.left, top: pos.top }}
          >
            <div className="w-full h-full bg-gradient-to-t from-yellow-400 via-orange-400 to-red-400 rounded-full animate-flame-flicker shadow-lg shadow-yellow-300/50"></div>
          </div>
        ))}
      </div>
      
      {/* Main Title */}
      {showMainTitle && (
        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2">
          <h1 
            className="text-5xl md:text-6xl font-serif font-bold text-center text-primary animate-text-reveal"
            data-testid="text-main-title"
          >
            HAPPY BIRTHDAY
            <br />
            DEAR MOTKI
          </h1>
        </div>
      )}
    </div>
  );
}