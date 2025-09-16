interface ShayariSectionProps {
  show: boolean;
}

export default function ShayariSection({ show }: ShayariSectionProps) {
  if (!show) return null;

  const shayariVerses = [
    {
      text: "Mera dost hai ek\nJo kabhi chhoti, to kabhi badi behen ban jaati hai,\nKabhi best-friend to kabhi Bhai ban jaati hai,\nAise to khoob samajhti hai ye hamko,\nLekin jab kuch pucho to kehti hai- \"Abhi theek se jaanti hu main tumko\".",
      delay: "0.5s"
    },
    {
      text: "Nahi hai pasand ise jyada bolna,\nYa ye sirf mere saath hi aisi hai, kyunki\nPuri kahani bhi suna do to kehti- \"Sahi hai\".",
      delay: "1.0s"
    },
    {
      text: "Hai mera ek dost\nJise yaad dilana padta hai ki main bhi karta hu exist,\nJise chahiye galat kaamo mein mujhse assist,\nLekin jab kar du main resist, koi farak nahi padta ise, aur\nKartii hai ye phir bhi persist.",
      delay: "1.5s"
    },
    {
      text: "Hai mera ek dost\nThodi Moti hai,\nThodi na samajh hai,\nBut, \"Sahi hai\",\nDusron ki zindagi dekh kar sochti hai,\n\"Main in jaisa kyun nahi?\"\nKyunki thodi apni zindagi se pareshan hai,\nThodi nadaan hai.",
      delay: "2.0s"
    },
    {
      text: "Par mere dost, ek baat samjh lena tum,\nTakleef ke toofan se jo guzra hai,\nUss hi ke haathon meetha phal nazar aaya hai.",
      delay: "2.5s"
    }
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-8 py-16 bg-gradient-to-b from-accent/5 to-primary/10">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <h2 
          className="text-3xl md:text-4xl font-mono font-bold text-primary animate-fade-in mb-16"
          style={{ animationDelay: '0.2s', animationFillMode: 'forwards', opacity: 0 }}
          data-testid="text-shayari-title"
        >
          شعر برائے دوست
        </h2>
        
        <div className="space-y-8" data-testid="container-shayari-verses">
          {shayariVerses.map((verse, index) => (
            <div
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm rounded-lg border border-card-border animate-fade-in"
              style={{ 
                animationDelay: verse.delay, 
                animationFillMode: 'forwards', 
                opacity: 0 
              }}
            >
              <p 
                className="text-lg md:text-xl font-mono leading-relaxed text-card-foreground whitespace-pre-line"
                data-testid={`text-verse-${index}`}
              >
                {verse.text}
              </p>
            </div>
          ))}
        </div>
        
        <div 
          className="mt-12 animate-fade-in"
          style={{ animationDelay: '3.0s', animationFillMode: 'forwards', opacity: 0 }}
        >
          <p className="text-sm text-muted-foreground italic" data-testid="text-apology">
            Please forgive the spelling mistakes 🙏
          </p>
        </div>
      </div>
    </section>
  );
}