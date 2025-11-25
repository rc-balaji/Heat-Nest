import LuxuryCursor from '@/components/LuxuryCursor';
import HeroSection from '@/components/HeroSection';
import SpecialOffer from '@/components/SpecialOffer';
import NonVegSection from '@/components/NonVegSection';
import VegSection from '@/components/VegSection';
import Gallery from '@/components/Gallery';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <LuxuryCursor />
      <HeroSection />
      <SpecialOffer />
      <NonVegSection />
      <VegSection />
      <Gallery />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
