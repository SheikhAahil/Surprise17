import { useState } from 'react';
import RibbonAnimation from '../RibbonAnimation';
import { Button } from '@/components/ui/button';

export default function RibbonAnimationExample() {
  const [showRibbons, setShowRibbons] = useState(false);

  return (
    <div className="h-screen bg-background relative">
      <div className="absolute top-4 left-4 z-50">
        <Button 
          onClick={() => setShowRibbons(!showRibbons)}
          data-testid="button-toggle-ribbons"
        >
          {showRibbons ? 'Hide Ribbons' : 'Show Ribbons'}
        </Button>
      </div>
      <RibbonAnimation show={showRibbons} />
      <div className="flex items-center justify-center h-full">
        <p className="text-2xl text-center">Click the button to see ribbons fly!</p>
      </div>
    </div>
  );
}