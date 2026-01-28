import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-canteen.jpg';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Campus Canteen"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 bg-golden/20 backdrop-blur-sm text-golden px-4 py-2 rounded-full text-sm font-medium animate-fade-in">
            <span className="animate-bounce-subtle">🍽️</span>
            Fresh food, made with love!
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-background leading-tight animate-slide-up">
            Delicious Meals at
            <span className="text-primary block">Campus Bites</span>
          </h1>

          <p className="text-lg text-background/80 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Order your favorite dishes online and skip the queue. Fresh, affordable, and tasty meals prepared daily for our students.
          </p>

          <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/menu">
              <Button size="lg" className="gap-2 bg-primary hover:bg-coral-dark text-primary-foreground shadow-lg">
                Order Now
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/specials">
              <Button size="lg" variant="outline" className="bg-background/10 border-background/30 text-background hover:bg-background/20">
                Today's Specials
              </Button>
            </Link>
          </div>

          {/* Quick Info */}
          <div className="flex flex-wrap gap-6 pt-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-2 text-background/80 text-sm">
              <Clock className="w-4 h-4 text-golden" />
              <span>7:30 AM - 6:00 PM</span>
            </div>
            <div className="flex items-center gap-2 text-background/80 text-sm">
              <MapPin className="w-4 h-4 text-golden" />
              <span>Main Campus, Building A</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
