import MenuCard from './MenuCard';
import chickenRiceImage from '@assets/generated_images/chicken_rice_dish.png';
import chickenNoodlesImage from '@assets/generated_images/chicken_noodles_dish.png';
import eggRiceImage from '@assets/generated_images/egg_rice_dish.png';
import chicken65Image from '@assets/generated_images/chicken_65_appetizer.png';
import chickenLollipopImage from '@assets/generated_images/chicken_lollipop_appetizer.png';

export default function NonVegSection() {
  const riceNoodleItems = [
    { name: 'Chicken Rice', image: chickenRiceImage, fullPrice: 90, halfPrice: 45, isSpicy: true },
    { name: 'Chicken Noodles', image: chickenNoodlesImage, fullPrice: 90, halfPrice: 45, isSpicy: true },
    { name: 'Egg Rice', image: eggRiceImage, fullPrice: 80, halfPrice: 40 },
    { name: 'Egg Noodles', image: chickenNoodlesImage, fullPrice: 80, halfPrice: 40 },
  ];

  const heartyBites = [
    { name: 'Chicken 65', image: chicken65Image, quantity: '100g', price: 30, isSpicy: true },
    { name: 'Chicken Boneless', image: chicken65Image, quantity: '100g', price: 30, isSpicy: true },
    { name: 'Chicken Leg', image: chickenLollipopImage, quantity: '1 piece', price: 40, isSpicy: true },
    { name: 'Chicken Lollipop', image: chickenLollipopImage, quantity: '2 pcs', price: 30, isSpicy: true },
  ];

  return (
    <section className="py-16 md:py-24 bg-background" id="menu" data-testid="section-nonveg">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4" data-testid="text-section-title">
              Non-Veg Delights
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Premium protein-packed dishes crafted with care
            </p>
          </div>

          <div className="mb-16">
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-8 flex items-center" data-testid="text-subsection-rice-noodles">
              <span className="text-primary mr-2">⭐</span>
              Chef's Rice & Noodle Specials
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {riceNoodleItems.map((item) => (
                <MenuCard key={item.name} {...item} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-8 flex items-center" data-testid="text-subsection-hearty-bites">
              <span className="text-primary mr-2">❤️</span>
              Hearty Bites
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {heartyBites.map((item) => (
                <MenuCard key={item.name} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
