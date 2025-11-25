import { ChevronDown, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import heroImage from '@assets/generated_images/hero_background_food_montage.png';

export default function HeroSection() {
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Typewriter animation for tagline
    if (taglineRef.current) {
      const text = 'Where Flavor Meets Fire';
      taglineRef.current.textContent = '';

      gsap.fromTo(
        taglineRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, delay: 0.5 }
      );

      let charIndex = 0;
      const typeInterval = setInterval(() => {
        if (charIndex < text.length) {
          taglineRef.current!.textContent += text[charIndex];
          charIndex++;
        } else {
          clearInterval(typeInterval);
        }
      }, 50);

      return () => clearInterval(typeInterval);
    }
  }, []);

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrolled = window.scrollY;
        bgRef.current.style.backgroundPosition = `center ${scrolled * 0.5}px`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    menuSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden" data-testid="section-hero">
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center transition-all duration-300"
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

        <p ref={taglineRef} className="text-xl md:text-2xl text-white/90 mb-6 max-w-2xl min-h-8 font-serif" data-testid="text-hero-tagline" />

        <p className="text-lg md:text-xl text-white/80 mb-12 max-w-3xl leading-relaxed" data-testid="text-hero-description">
          Experience the finest gourmet fast food crafted with passion, served with royal elegance
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center" data-testid="group-hero-buttons">
          <Button
            size="lg"
            onClick={() => {
              window.open(`https://wa.me/918489992015?text=${encodeURIComponent('Hi! I would like to order from Heat Nest Fast Foods.')}`, '_blank');
            }}
            className="text-lg px-8 py-6 rounded-md hover-elevate active-elevate-2 bg-primary text-primary-foreground font-semibold"
            data-testid="button-order-now"
          >
            Order Now
          </Button>
          <Button
            size="lg"
            onClick={scrollToMenu}
            className="text-lg px-8 py-6 rounded-md hover-elevate active-elevate-2 bg-white/95 text-foreground font-semibold border-2 border-primary hover:bg-white"
            data-testid="button-explore-menu"
          >
            Explore Menu
          </Button>
        </div>

        <div className="absolute bottom-8 animate-float" data-testid="icon-scroll-indicator">
          <ChevronDown className="w-8 h-8 text-primary" />
        </div>
      </div>
    </section>
  );
}
