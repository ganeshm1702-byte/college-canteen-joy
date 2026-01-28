import { Sparkles } from 'lucide-react';
import MenuCard from './MenuCard';
import { menuItems } from '@/data/menuData';

export default function SpecialsSection() {
  const specialItems = menuItems.filter((item) => item.isSpecial);

  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-golden mb-4">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Limited Time</span>
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Today's Specials
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Don't miss out on our chef's special picks! Available for a limited time only.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialItems.map((item, index) => (
            <div
              key={item.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <MenuCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
