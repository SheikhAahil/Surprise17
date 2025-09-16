import { useState } from 'react';
import BirthdayMessage from '../BirthdayMessage';
import { Button } from '@/components/ui/button';

export default function BirthdayMessageExample() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="bg-background">
      <div className="fixed top-4 left-4 z-50">
        <Button 
          onClick={() => setShowMessage(!showMessage)}
          data-testid="button-toggle-message"
        >
          {showMessage ? 'Hide Message' : 'Show Message'}
        </Button>
      </div>
      <BirthdayMessage show={showMessage} />
      {!showMessage && (
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-2xl text-center">Click the button to see the birthday message!</p>
        </div>
      )}
    </div>
  );
}