import { Flame, Leaf } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

interface MenuCardProps {
  name: string;
  image: string;
  fullPrice?: number;
  halfPrice?: number;
  quantity?: string;
  price?: number;
  isSpicy?: boolean;
  isVeg?: boolean;
}

export default function MenuCard({
  name,
  image,
  fullPrice,
  halfPrice,
  quantity,
  price,
  isSpicy = false,
  isVeg = false,
}: MenuCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Card className="menu-card overflow-hidden hover-elevate transition-all duration-300 group" data-testid={`card-menu-${name.toLowerCase().replace(/\s/g, '-')}`}>
      <div className="relative h-48 md:h-56 overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          data-testid={`img-${name.toLowerCase().replace(/\s/g, '-')}`}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-muted" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {isSpicy && (
          <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground" data-testid="badge-spicy">
            <Flame className="w-3 h-3 mr-1" />
            Spicy
          </Badge>
        )}
        {isVeg && (
          <Badge className="absolute top-3 right-3 bg-green-600 text-white" data-testid="badge-veg">
            <Leaf className="w-3 h-3 mr-1" />
            Veg
          </Badge>
        )}
      </div>

      <CardContent className="p-4 md:p-6">
        <h3 className="font-serif text-xl md:text-2xl font-semibold text-card-foreground mb-4" data-testid={`text-name-${name.toLowerCase().replace(/\s/g, '-')}`}>
          {name}
        </h3>

        <div className="flex items-center justify-between">
          {fullPrice !== undefined && halfPrice !== undefined ? (
            <div className="flex gap-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase mb-1">Full</p>
                <p className="text-2xl md:text-3xl font-bold text-primary" data-testid={`text-price-full-${name.toLowerCase().replace(/\s/g, '-')}`}>
                  ₹{fullPrice}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase mb-1">Half</p>
                <p className="text-2xl md:text-3xl font-bold text-primary" data-testid={`text-price-half-${name.toLowerCase().replace(/\s/g, '-')}`}>
                  ₹{halfPrice}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-baseline gap-3">
              {quantity && (
                <Badge variant="secondary" className="text-sm" data-testid={`badge-quantity-${name.toLowerCase().replace(/\s/g, '-')}`}>
                  {quantity}
                </Badge>
              )}
              <p className="text-2xl md:text-3xl font-bold text-primary" data-testid={`text-price-${name.toLowerCase().replace(/\s/g, '-')}`}>
                ₹{price}
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
