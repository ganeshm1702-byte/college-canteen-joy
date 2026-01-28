export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'breakfast' | 'lunch' | 'snacks' | 'beverages';
  image: string;
  isVeg: boolean;
  isSpecial?: boolean;
  discount?: number;
  rating?: number;
  reviews?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}
