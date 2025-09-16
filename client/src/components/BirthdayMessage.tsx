import { useState, useEffect } from 'react';

interface BirthdayMessageProps {
  show: boolean;
}

export default function BirthdayMessage({ show }: BirthdayMessageProps) {
  const [currentFont, setCurrentFont] = useState(0);
  const fonts = ['font-sans', 'font-serif', 'font-mono'];
  
  useEffect(() => {
    if (!show) return;
    
    const fontInterval = setInterval(() => {
      setCurrentFont(prev => (prev + 1) % fonts.length);
    }, 2000);
    
    return () => clearInterval(fontInterval);
  }, [show]);

  if (!show) return null;

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-8 py-16 bg-gradient-to-b from-background to-accent/5">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 
          className={`text-4xl md:text-5xl font-bold transition-all duration-1000 ${fonts[currentFont]} text-primary animate-fade-in`}
          style={{ animationDelay: '0.2s', animationFillMode: 'forwards', opacity: 0 }}
          data-testid="text-animated-heading"
        >
          HAPPY BIRTHDAY MOTKI
        </h2>
        
        <div 
          className="prose prose-lg max-w-none text-foreground leading-relaxed space-y-6 animate-fade-in"
          style={{ animationDelay: '0.8s', animationFillMode: 'forwards', opacity: 0 }}
          data-testid="text-birthday-message"
        >
          <p className="text-xl">Happy Birthday!</p>
          
          <p>
            May the upcoming year be filled with happiness and may you get rid of your problems. 
            May the Almighty accept your silent prayers and fill your life with blossoms. 
            May the upcoming years make you even fatter (so I can call you 'Motki' 😊).
          </p>
          
          <p>
            May you forgive me for all my mischiefs and get a fresh new start. 
            [Nahi bhi karoge to bhi mujhe ghanta farak nahi padta (Jokes)]
          </p>
          
          <p>
            I might not have created a beautiful site for you, but whatever it is, 
            it's from the best part of my heart. [Jyada nahi ho gaya, itna hi deserve karti hai ye].
          </p>
          
          <p>
            Let's not stretch this much [because my schedule is super busy 🥲].
          </p>
          
          <p className="text-lg font-medium text-primary">
            Now, as promised, here's a shayari for you:
          </p>
        </div>
      </div>
    </section>
  );
}