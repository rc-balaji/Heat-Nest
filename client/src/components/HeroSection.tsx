import { ChevronDown, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/hero_background_food_montage.png';

export default function HeroSection() {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    menuSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden" data-testid="section-hero">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-12 h-12 rounded-full bg-white/5"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: '-50px',
              animation: `smoke-rise ${4 + Math.random() * 2}s ease-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
        <div className="mb-8 animate-flicker" data-testid="logo-flame">
          <Flame className="w-32 h-32 md:w-44 md:h-44 text-primary" strokeWidth={1.5} />
        </div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4" data-testid="text-hero-title">
          HEAT NEST
        </h1>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6" data-testid="text-hero-subtitle">
          FAST FOODS
        </h2>

        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl" data-testid="text-hero-tagline">
          Premium Fast Food, Delivered Fresh
        </p>

        <Button
          size="lg"
          onClick={scrollToMenu}
          className="text-lg px-8 py-6 rounded-md hover-elevate active-elevate-2"
          data-testid="button-explore-menu"
        >
          Explore Menu
        </Button>

        <div className="absolute bottom-8 animate-float" data-testid="icon-scroll-indicator">
          <ChevronDown className="w-8 h-8 text-primary" />
        </div>
      </div>
    </section>
  );
}
