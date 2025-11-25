import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function WhatsAppButton() {
  const handleWhatsApp = () => {
    const phoneNumber = '918489992015';
    const message = encodeURIComponent('Hi! I would like to order from Heat Nest Fast Foods.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        size="icon"
        onClick={handleWhatsApp}
        className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-green-600 hover:bg-green-700 text-white shadow-lg animate-float"
        data-testid="button-whatsapp"
      >
        <MessageCircle className="w-7 h-7 md:w-8 md:h-8" />
      </Button>
    </div>
  );
}
