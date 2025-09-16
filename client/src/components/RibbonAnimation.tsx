interface RibbonAnimationProps {
  show: boolean;
}

export default function RibbonAnimation({ show }: RibbonAnimationProps) {
  if (!show) return null;

  const ribbons = [
    { color: 'bg-gradient-to-r from-pink-400 to-pink-600', delay: '0ms', height: '8px', top: '10%' },
    { color: 'bg-gradient-to-r from-yellow-400 to-yellow-600', delay: '200ms', height: '6px', top: '25%' },
    { color: 'bg-gradient-to-r from-primary to-primary/80', delay: '400ms', height: '10px', top: '40%' },
    { color: 'bg-gradient-to-r from-purple-400 to-purple-600', delay: '600ms', height: '7px', top: '55%' },
    { color: 'bg-gradient-to-r from-blue-400 to-blue-600', delay: '800ms', height: '9px', top: '70%' },
    { color: 'bg-gradient-to-r from-green-400 to-green-600', delay: '1000ms', height: '8px', top: '85%' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {ribbons.map((ribbon, index) => (
        <div
          key={index}
          className={`absolute w-32 ${ribbon.color} rounded-full animate-ribbon-fly opacity-0 shadow-lg`}
          style={{
            height: ribbon.height,
            top: ribbon.top,
            animationDelay: ribbon.delay,
            animationFillMode: 'forwards'
          }}
        />
      ))}
    </div>
  );
}