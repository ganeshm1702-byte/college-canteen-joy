import { Plus, Star, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { MenuItem } from '@/types/menu';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

interface MenuCardProps {
  item: MenuItem;
  className?: string;
}

export default function MenuCard({ item, className }: MenuCardProps) {
  const { addToCart } = useCart();

  const discountedPrice = item.discount
    ? item.price * (1 - item.discount / 100)
    : item.price;

  return (
    <Card
      className={cn(
        'group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-card',
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {item.isVeg && (
            <Badge className="bg-secondary text-secondary-foreground gap-1">
              <Leaf className="w-3 h-3" /> Veg
            </Badge>
          )}
          {item.isSpecial && (
            <Badge className="bg-golden text-accent-foreground">
              ⭐ Special
            </Badge>
          )}
        </div>

        {item.discount && (
          <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground">
            {item.discount}% OFF
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-foreground line-clamp-1">{item.name}</h3>
          {item.rating && (
            <div className="flex items-center gap-1 text-sm shrink-0">
              <Star className="w-4 h-4 fill-golden text-golden" />
              <span className="font-medium">{item.rating}</span>
            </div>
          )}
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">₹{discountedPrice.toFixed(0)}</span>
            {item.discount && (
              <span className="text-sm text-muted-foreground line-through">₹{item.price}</span>
            )}
          </div>

          <Button
            size="sm"
            onClick={() => addToCart(item)}
            className="gap-1 bg-primary hover:bg-coral-dark text-primary-foreground"
          >
            <Plus className="w-4 h-4" />
            Add
          </Button>
        </div>
      </div>
    </Card>
  );
}
