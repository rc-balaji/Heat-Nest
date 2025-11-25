import { Flame, Phone, MapPin, Instagram, Mail } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-card-border" data-testid="footer">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-8">
            {/* Brand */}
            <div className="flex flex-col items-center md:items-start" data-testid="footer-brand">
              <div className="flex items-center gap-2 mb-4">
                <Flame className="w-6 h-6 text-primary" />
                <h3 className="font-serif text-2xl font-bold text-card-foreground">Heat Nest</h3>
              </div>
              <p className="text-muted-foreground text-center md:text-left">
                Premium fast food experience with authentic flavors and superior quality.
              </p>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col items-center" data-testid="footer-links">
              <h4 className="font-semibold text-card-foreground mb-4 text-lg">Quick Links</h4>
              <ul className="space-y-2 text-center">
                <li>
                  <a href="#menu" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-menu">
                    Menu
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-contact">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#offer" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-offer">
                    Special Offer
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="flex flex-col items-center md:items-end" data-testid="footer-contact">
              <h4 className="font-semibold text-card-foreground mb-4 text-lg">Get In Touch</h4>
              <ul className="space-y-3 text-center md:text-right">
                <li className="flex items-center gap-2 justify-center md:justify-end hover-elevate p-2 rounded cursor-pointer">
                  <Phone className="w-4 h-4 text-primary" />
                  <a href="tel:+918489992015" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-phone">
                    +91 8489992015
                  </a>
                </li>
                <li className="flex items-center gap-2 justify-center md:justify-end">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground text-sm">Paliadam, TN 641664</span>
                </li>
                <li className="flex items-center gap-2 justify-center md:justify-end hover-elevate p-2 rounded cursor-pointer">
                  <Instagram className="w-4 h-4 text-primary" />
                  <a 
                    href="https://instagram.com/heatnest2311am" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors" 
                    data-testid="link-instagram"
                  >
                    @heatnest2311am
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="text-center" data-testid="footer-copyright">
            <p className="text-muted-foreground mb-2">
              © {currentYear} Heat Nest Fast Foods. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Crafted with premium ingredients and passion for exceptional taste.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
