import CakeAnimation from '../CakeAnimation';

export default function CakeAnimationExample() {
  return (
    <div className="h-screen">
      <CakeAnimation onAnimationComplete={() => console.log('Animation completed')} />
    </div>
  );
}