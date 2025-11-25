import chickenRiceImage from '@assets/generated_images/chicken_rice_dish.png';
import chickenNoodlesImage from '@assets/generated_images/chicken_noodles_dish.png';
import eggRiceImage from '@assets/generated_images/egg_rice_dish.png';
import chicken65Image from '@assets/generated_images/chicken_65_appetizer.png';
import chickenLollipopImage from '@assets/generated_images/chicken_lollipop_appetizer.png';
import vegRiceImage from '@assets/generated_images/veg_rice_dish.png';
import vegNoodlesImage from '@assets/generated_images/veg_noodles_dish.png';
import cauliflowerRiceImage from '@assets/generated_images/cauliflower_rice_dish.png';
import cauliflowerChilliImage from '@assets/generated_images/cauliflower_chilli_appetizer.png';
import soya65Image from '@assets/generated_images/soya_65_appetizer.png';

const galleryItems = [
  { image: chickenRiceImage, title: 'Chicken Rice', category: 'non-veg' },
  { image: chickenNoodlesImage, title: 'Chicken Noodles', category: 'non-veg' },
  { image: eggRiceImage, title: 'Egg Rice', category: 'non-veg' },
  { image: chicken65Image, title: 'Chicken 65', category: 'non-veg' },
  { image: chickenLollipopImage, title: 'Chicken Lollipop', category: 'non-veg' },
  { image: vegRiceImage, title: 'Veg Rice', category: 'veg' },
  { image: vegNoodlesImage, title: 'Veg Noodles', category: 'veg' },
  { image: cauliflowerRiceImage, title: 'Cauliflower Rice', category: 'veg' },
  { image: cauliflowerChilliImage, title: 'Cauliflower Chilli', category: 'veg' },
  { image: soya65Image, title: 'Soya 65', category: 'veg' },
];

export default function Gallery() {
  const handleImageClick = (imageSrc: string, title: string) => {
    const newWindow = window.open();
    if (newWindow) {
      newWindow.document.body.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; height: 100vh; background: #000;">
          <div style="text-align: center;">
            <img src="${imageSrc}" alt="${title}" style="max-width: 90vw; max-height: 90vh; border-radius: 8px;" />
            <p style="color: #fff; margin-top: 16px; font-size: 18px;">${title}</p>
          </div>
        </div>
      `;
    }
  };

  return (
    <section className="py-16 md:py-24 bg-background" data-testid="section-gallery">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4" data-testid="text-gallery-title">
              Food Gallery
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Explore our delicious culinary creations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 auto-rows-[250px]">
            {galleryItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleImageClick(item.image, item.title)}
                className="relative group overflow-hidden rounded-md hover-elevate transition-all cursor-pointer text-left"
                data-testid={`gallery-item-${index}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                  data-testid={`img-gallery-${index}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white font-semibold text-lg">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
