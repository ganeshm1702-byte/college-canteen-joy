import { Clock } from 'lucide-react';
import { timeSlots } from '@/data/menuData';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

export default function TimeSlotPicker() {
  const { selectedTimeSlot, setSelectedTimeSlot } = useCart();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-foreground">
        <Clock className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">Select Pickup Time</h3>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {timeSlots.map((slot) => (
          <button
            key={slot.id}
            disabled={!slot.available}
            onClick={() => setSelectedTimeSlot(slot.id)}
            className={cn(
              'p-3 rounded-lg text-sm font-medium transition-all border',
              slot.available
                ? selectedTimeSlot === slot.id
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card text-foreground border-border hover:border-primary'
                : 'bg-muted text-muted-foreground border-border cursor-not-allowed opacity-50'
            )}
          >
            {slot.time}
          </button>
        ))}
      </div>
    </div>
  );
}
