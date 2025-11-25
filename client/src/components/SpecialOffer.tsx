import { Gift, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function SpecialOffer() {
  const buyItems = ['Chicken Rice', 'Chicken Noodles', 'Veg Rice', 'Veg Noodles'];
  const freeItems = ['Chicken 65 - 100gm', 'Soya 65 - 100gm'];

  return (
    <section className="relative py-16 md:py-24 overflow-hidden" data-testid="section-special-offer">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/30 to-primary/20 animate-ribbon-pulse" />
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/60 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `sparkle ${2 + Math.random()}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center mb-8">
            <Gift className="w-12 h-12 md:w-16 md:h-16 text-primary mr-4 animate-pulse-glow" />
            <div>
              <Badge className="mb-2 text-sm md:text-base px-4 py-1" data-testid="badge-lifetime-offer">
                LIFETIME SPECIAL OFFER
              </Badge>
              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-foreground" data-testid="text-offer-title">
                Buy ANY 2 & Get 1 FREE
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div className="bg-card/80 backdrop-blur-sm rounded-md p-6 md:p-8 border border-card-border" data-testid="card-buy-items">
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-card-foreground mb-6 flex items-center">
                <span className="text-primary mr-2">Buy 2</span>
                <span className="text-muted-foreground">(Choose Any)</span>
              </h3>
              <ul className="space-y-3">
                {buyItems.map((item, index) => (
                  <li key={index} className="flex items-center text-lg md:text-xl text-card-foreground" data-testid={`text-buy-item-${index}`}>
                    <Check className="w-5 h-5 md:w-6 md:h-6 text-primary mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary/10 backdrop-blur-sm rounded-md p-6 md:p-8 border-2 border-primary" data-testid="card-free-items">
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-card-foreground mb-6 flex items-center">
                <span className="text-primary mr-2">Get 1 FREE</span>
                <span className="text-muted-foreground">(Choose 1)</span>
              </h3>
              <ul className="space-y-3">
                {freeItems.map((item, index) => (
                  <li key={index} className="flex items-center text-lg md:text-xl text-card-foreground font-semibold" data-testid={`text-free-item-${index}`}>
                    <Gift className="w-5 h-5 md:w-6 md:h-6 text-primary mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
