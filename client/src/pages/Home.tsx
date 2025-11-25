import LuxuryCursor from '@/components/LuxuryCursor';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import SpecialOffer from '@/components/SpecialOffer';
import NonVegSection from '@/components/NonVegSection';
import VegSection from '@/components/VegSection';
import Gallery from '@/components/Gallery';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <LuxuryCursor />
      <Navigation />
      <div id="hero">
        <HeroSection />
      </div>
      <SpecialOffer />
      <div id="menu">
        <NonVegSection />
        <VegSection />
      </div>
      <div id="gallery">
        <Gallery />
      </div>
      <AboutSection />
      <div id="contact">
        <ContactSection />
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
