import { useState } from 'react';
import ShayariSection from '../ShayariSection';
import { Button } from '@/components/ui/button';

export default function ShayariSectionExample() {
  const [showShayari, setShowShayari] = useState(false);

  return (
    <div className="bg-background">
      <div className="fixed top-4 left-4 z-50">
        <Button 
          onClick={() => setShowShayari(!showShayari)}
          data-testid="button-toggle-shayari"
        >
          {showShayari ? 'Hide Shayari' : 'Show Shayari'}
        </Button>
      </div>
      <ShayariSection show={showShayari} />
      {!showShayari && (
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-2xl text-center">Click the button to see the beautiful shayari!</p>
        </div>
      )}
    </div>
  );
}