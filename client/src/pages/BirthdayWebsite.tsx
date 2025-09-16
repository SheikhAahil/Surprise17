import { useState, useEffect } from 'react';
import CakeAnimation from '@/components/CakeAnimation';
import RibbonAnimation from '@/components/RibbonAnimation';
import BirthdayMessage from '@/components/BirthdayMessage';
import ShayariSection from '@/components/ShayariSection';

export default function BirthdayWebsite() {
  const [showCakeAnimation, setShowCakeAnimation] = useState(true);
  const [showRibbons, setShowRibbons] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showShayari, setShowShayari] = useState(false);

  const handleCakeAnimationComplete = () => {
    setShowCakeAnimation(false);
    setShowRibbons(true);
    
    setTimeout(() => {
      setShowMessage(true);
    }, 1000);
    
    setTimeout(() => {
      setShowShayari(true);
    }, 2000);
  };

  // Auto-start sequence after initial load
  useEffect(() => {
    const timer = setTimeout(() => {
      if (showCakeAnimation) {
        console.log('Birthday animation sequence started');
      }
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative overflow-x-hidden" data-testid="container-birthday-website">
      {/* Opening Cake Animation */}
      {showCakeAnimation && (
        <CakeAnimation onAnimationComplete={handleCakeAnimationComplete} />
      )}
      
      {/* Flying Ribbons */}
      <RibbonAnimation show={showRibbons} />
      
      {/* Main Content */}
      <div className="relative z-10">
        <BirthdayMessage show={showMessage} />
        <ShayariSection show={showShayari} />
      </div>
      
      {/* Reset Button for Testing */}
      {!showCakeAnimation && (
        <button
          onClick={() => {
            setShowCakeAnimation(true);
            setShowRibbons(false);
            setShowMessage(false);
            setShowShayari(false);
          }}
          className="fixed bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-md shadow-lg hover-elevate z-50 text-sm"
          data-testid="button-reset-animation"
        >
          Replay Animation
        </button>
      )}
    </div>
  );
}