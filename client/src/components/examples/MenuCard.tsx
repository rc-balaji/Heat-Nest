import MenuCard from '../MenuCard';
import chickenRiceImage from '@assets/generated_images/chicken_rice_dish.png';

export default function MenuCardExample() {
  return (
    <div className="p-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl">
      <MenuCard
        name="Chicken Rice"
        image={chickenRiceImage}
        fullPrice={90}
        halfPrice={45}
        isSpicy={true}
      />
      <MenuCard
        name="Chicken 65"
        image={chickenRiceImage}
        quantity="100g"
        price={30}
        isSpicy={true}
      />
    </div>
  );
}
