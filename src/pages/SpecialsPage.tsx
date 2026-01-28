import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MenuCard from '@/components/MenuCard';
import { menuItems } from '@/data/menuData';
import { Sparkles, Percent } from 'lucide-react';

export default function SpecialsPage() {
  const specialItems = menuItems.filter((item) => item.isSpecial);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero */}
        <div className="text-center mb-12 py-8 rounded-2xl bg-gradient-to-r from-golden/20 via-primary/10 to-golden/20">
          <div className="inline-flex items-center gap-2 text-golden mb-4">
            <Sparkles className="w-6 h-6" />
            <span className="text-sm font-medium uppercase tracking-wide">Limited Time Offers</span>
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Today's Specials
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Exclusive deals and discounts available today only. Grab them before they're gone!
          </p>
        </div>

        {/* Discount Banner */}
        <div className="bg-primary text-primary-foreground rounded-2xl p-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary-foreground/20 rounded-full flex items-center justify-center">
              <Percent className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Happy Hours!</h3>
              <p className="text-primary-foreground/80 text-sm">Extra 10% off on all beverages from 4-6 PM</p>
            </div>
          </div>
          <span className="text-3xl font-bold">10% OFF</span>
        </div>

        {/* Special Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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

        {specialItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No specials available today. Check back tomorrow!</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
