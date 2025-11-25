import { Flame, ChefHat, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutSection() {
  const features = [
    {
      icon: ChefHat,
      title: 'Culinary Excellence',
      description: 'Expert chefs crafting authentic dishes with the finest ingredients',
    },
    {
      icon: Flame,
      title: 'Premium Quality',
      description: 'Fresh, never frozen ingredients prepared with meticulous care',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Quick service without compromising on taste or presentation',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/50" id="about" data-testid="section-about">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4" data-testid="text-about-title">
              About Heat Nest
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Where flavor meets fire - Experience the finest gourmet fast food crafted with passion, served with royal elegance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-primary/20 hover-elevate transition-all" data-testid={`card-feature-${index}`}>
                  <CardContent className="p-6 md:p-8 text-center">
                    <Icon className="w-12 h-12 md:w-16 md:h-16 text-primary mx-auto mb-4" />
                    <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-3" data-testid={`text-feature-title-${index}`}>
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground" data-testid={`text-feature-desc-${index}`}>
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 md:mt-16 bg-gradient-to-r from-primary/10 to-primary/5 rounded-md p-8 md:p-12 border border-primary/20" data-testid="card-mission">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4" data-testid="text-mission-title">
              Our Mission
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-mission-desc">
              At Heat Nest, we believe that fast food doesn't have to be ordinary. We're committed to delivering exceptional dining experiences by combining traditional culinary techniques with innovative flavors. Every dish is prepared fresh, with premium ingredients, and served with the attention to detail you'd expect from a fine dining establishment - because you deserve nothing less.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
