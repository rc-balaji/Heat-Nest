import { Phone, MapPin, Instagram, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactSection() {
  const handleCall = () => {
    window.location.href = 'tel:+918489992015';
  };

  const handleInstagram = () => {
    window.open('https://instagram.com/heatnest2311am', '_blank');
  };

  const handleMapClick = () => {
    window.open('https://www.google.com/maps/search/?api=1&query=Girls+School+Opposite+Mangalam+Road+Paliadam+Tamil+Nadu+641664', '_blank');
  };

  const openingHours = [
    { day: 'Monday - Friday', time: '10:00 AM - 11:00 PM' },
    { day: 'Saturday - Sunday', time: '9:00 AM - 12:00 AM' },
  ];

  return (
    <section className="py-16 md:py-24 bg-card" data-testid="section-contact">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-card-foreground mb-4" data-testid="text-section-title">
              Visit Us
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Come experience premium fast food
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <Card className="border-primary/20" data-testid="card-contact-info">
              <CardContent className="p-6 md:p-8 space-y-6">
                <div
                  className="flex items-start gap-4 hover-elevate p-4 rounded-md cursor-pointer transition-all"
                  onClick={handleCall}
                  data-testid="button-call"
                >
                  <Phone className="w-6 h-6 md:w-8 md:h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Call Us</p>
                    <p className="text-2xl md:text-3xl font-bold text-primary" data-testid="text-phone">
                      +91 8489992015
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-start gap-4 hover-elevate p-4 rounded-md cursor-pointer transition-all"
                  onClick={handleMapClick}
                  data-testid="button-map"
                >
                  <MapPin className="w-6 h-6 md:w-8 md:h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Location</p>
                    <p className="text-lg md:text-xl text-card-foreground" data-testid="text-address">
                      Cont, Girls School, Opp. Mangalam Road,<br />
                      Paliadam, Tamil Nadu 641664
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-md" data-testid="section-hours">
                  <Clock className="w-6 h-6 md:w-8 md:h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Hours</p>
                    {openingHours.map((hour, idx) => (
                      <p key={idx} className="text-lg md:text-xl text-card-foreground" data-testid={`text-hours-${idx}`}>
                        {hour.day}: <span className="font-semibold text-primary">{hour.time}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div
                  className="flex items-start gap-4 hover-elevate p-4 rounded-md cursor-pointer transition-all"
                  onClick={handleInstagram}
                  data-testid="button-instagram"
                >
                  <Instagram className="w-6 h-6 md:w-8 md:h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Follow Us</p>
                    <p className="text-lg md:text-xl text-primary font-semibold" data-testid="text-instagram">
                      @heatnest2311am
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div
              className="h-[400px] md:h-auto rounded-md overflow-hidden border border-card-border cursor-pointer hover-elevate transition-all"
              onClick={handleMapClick}
              data-testid="container-map"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.3!2d77.0!3d11.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAwJzAwLjAiTiA3N8KwMDAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Heat Nest Location Map"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
