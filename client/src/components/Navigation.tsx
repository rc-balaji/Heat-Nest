import { Flame, Menu as MenuIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <nav 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-card/95 backdrop-blur-md shadow-lg border-b border-primary/20'
          : 'bg-transparent backdrop-blur-sm border-b border-transparent'
      }`}
      data-testid="navigation"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('#hero')} data-testid="nav-logo">
            <Flame className={`transition-all duration-300 ${isScrolled ? 'w-6 h-6 md:w-7 md:h-7' : 'w-7 h-7 md:w-9 md:h-9'} text-primary animate-flicker`} />
            <span className={`font-serif font-bold text-primary transition-all duration-300 ${isScrolled ? 'text-lg md:text-xl' : 'text-xl md:text-2xl'}`}>Heat Nest</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className={`transition-all duration-300 font-medium text-sm hover:text-primary ${
                  isScrolled ? 'text-foreground/80' : 'text-white/90'
                }`}
                data-testid={`nav-link-${item.label.toLowerCase()}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button
              size="sm"
              onClick={handleOrderNow}
              className={`transition-all duration-300 hover-elevate ${
                isScrolled
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-primary/90 text-white hover:bg-primary'
              }`}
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
        <div className="md:hidden bg-card/95 backdrop-blur-md border-b border-primary/20 shadow-lg animate-slide-down" data-testid="nav-mobile-menu">
          <div className="container mx-auto px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="block w-full text-left px-4 py-2 text-foreground/80 hover:text-primary hover:bg-muted transition-all rounded font-medium"
                data-testid={`nav-mobile-link-${item.label.toLowerCase()}`}
              >
                {item.label}
              </button>
            ))}
            <Button
              size="sm"
              onClick={handleOrderNow}
              className="w-full bg-primary text-primary-foreground hover-elevate font-semibold"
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
