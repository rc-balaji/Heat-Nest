import { Flame, Menu as MenuIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#hero' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const handleOrderNow = () => {
    window.open(`https://wa.me/918489992015?text=${encodeURIComponent('Hi! I would like to order from Heat Nest Fast Foods.')}`, '_blank');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-card backdrop-blur-sm border-b border-card-border shadow-md" data-testid="navigation">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-2" data-testid="nav-logo">
            <Flame className="w-6 h-6 md:w-8 md:h-8 text-primary" />
            <span className="font-serif text-xl md:text-2xl font-bold text-card-foreground">Heat Nest</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="text-card-foreground hover:text-primary transition-colors font-medium text-sm"
                data-testid={`nav-link-${item.label.toLowerCase()}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button
              size="sm"
              variant="ghost"
              onClick={handleOrderNow}
              className="hover-elevate"
              data-testid="nav-button-order"
            >
              Order Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            data-testid="nav-toggle-mobile"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-card-foreground" />
            ) : (
              <MenuIcon className="w-6 h-6 text-card-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-card border-b border-card-border" data-testid="nav-mobile-menu">
          <div className="container mx-auto px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="block w-full text-left px-4 py-2 text-card-foreground hover:text-primary hover:bg-muted transition-all rounded"
                data-testid={`nav-mobile-link-${item.label.toLowerCase()}`}
              >
                {item.label}
              </button>
            ))}
            <Button
              size="sm"
              onClick={handleOrderNow}
              className="w-full hover-elevate"
              data-testid="nav-mobile-button-order"
            >
              Order Now
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
