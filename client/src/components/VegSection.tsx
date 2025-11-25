import MenuCard from './MenuCard';
import vegRiceImage from '@assets/generated_images/veg_rice_dish.png';
import vegNoodlesImage from '@assets/generated_images/veg_noodles_dish.png';
import cauliflowerRiceImage from '@assets/generated_images/cauliflower_rice_dish.png';
import cauliflowerChilliImage from '@assets/generated_images/cauliflower_chilli_appetizer.png';
import soya65Image from '@assets/generated_images/soya_65_appetizer.png';

export default function VegSection() {
  const riceNoodleItems = [
    { name: 'Veg Rice', image: vegRiceImage, fullPrice: 70, halfPrice: 35, isVeg: true },
    { name: 'Veg Noodles', image: vegNoodlesImage, fullPrice: 70, halfPrice: 35, isVeg: true },
    { name: 'Cauliflower Rice', image: cauliflowerRiceImage, fullPrice: 90, halfPrice: 45, isVeg: true },
  ];

  const greenBites = [
    { name: 'Cauliflower Chilli', image: cauliflowerChilliImage, quantity: '100g', price: 40, isVeg: true, isSpicy: true },
    { name: 'Soyabean 65', image: soya65Image, quantity: '100g', price: 25, isVeg: true, isSpicy: true },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/30" data-testid="section-veg">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4" data-testid="text-section-title">
              Veg Wonders
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Fresh, flavorful vegetarian creations
            </p>
          </div>

          <div className="mb-16">
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-8 flex items-center" data-testid="text-subsection-veg-creations">
              <span className="text-green-600 mr-2">🌱</span>
              Veg Rice & Noodle Creations
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {riceNoodleItems.map((item) => (
                <MenuCard key={item.name} {...item} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-8 flex items-center" data-testid="text-subsection-green-bites">
              <span className="text-green-600 mr-2">🥦</span>
              Green Goodness Bites
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {greenBites.map((item) => (
                <MenuCard key={item.name} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
