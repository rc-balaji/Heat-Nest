import LuxuryCursor from '@/components/LuxuryCursor';
import HeroSection from '@/components/HeroSection';
import SpecialOffer from '@/components/SpecialOffer';
import NonVegSection from '@/components/NonVegSection';
import VegSection from '@/components/VegSection';
import ContactSection from '@/components/ContactSection';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <LuxuryCursor />
      <HeroSection />
      <SpecialOffer />
      <NonVegSection />
      <VegSection />
      <ContactSection />
      <WhatsAppButton />
      
      <footer className="py-8 bg-card border-t border-card-border" data-testid="footer">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2025 Heat Nest Fast Foods. Premium Fast Food Experience.
          </p>
        </div>
      </footer>
    </div>
  );
}
