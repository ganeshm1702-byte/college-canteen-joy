import { Link } from 'react-router-dom';
import breakfastImg from '@/assets/breakfast.jpg';
import lunchImg from '@/assets/lunch.jpg';
import snacksImg from '@/assets/snacks.jpg';
import beveragesImg from '@/assets/beverages.jpg';

const categories = [
  {
    id: 'breakfast',
    name: 'Breakfast',
    description: 'Start your day right',
    image: breakfastImg,
    items: 12,
  },
  {
    id: 'lunch',
    name: 'Lunch',
    description: 'Hearty meals',
    image: lunchImg,
    items: 18,
  },
  {
    id: 'snacks',
    name: 'Snacks',
    description: 'Quick bites',
    image: snacksImg,
    items: 15,
  },
  {
    id: 'beverages',
    name: 'Beverages',
    description: 'Refresh yourself',
    image: beveragesImg,
    items: 10,
  },
];

export default function CategoriesPreview() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Explore Our Menu
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            From hearty breakfasts to refreshing drinks, we've got something for everyone.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/menu?category=${category.id}`}
              className="group relative aspect-square rounded-2xl overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold text-background mb-1">
                  {category.name}
                </h3>
                <p className="text-background/70 text-sm hidden sm:block">
                  {category.description}
                </p>
                <p className="text-primary text-sm font-medium mt-2">
                  {category.items} items →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
