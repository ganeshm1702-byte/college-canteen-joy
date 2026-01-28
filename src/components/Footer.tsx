import { Link } from 'react-router-dom';
import { UtensilsCrossed, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <UtensilsCrossed className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-xl">Campus Bites</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Serving delicious, affordable meals to students since 2010. Your home away from home!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-primary transition-colors">Menu</Link></li>
              <li><Link to="/specials" className="hover:text-primary transition-colors">Today's Specials</Link></li>
              <li><Link to="/orders" className="hover:text-primary transition-colors">Order History</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                Main Campus, Building A
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                canteen@college.edu
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>Mon - Sat</span>
              </li>
              <li className="pl-6">Breakfast: 7:30 AM - 10:00 AM</li>
              <li className="pl-6">Lunch: 11:30 AM - 2:30 PM</li>
              <li className="pl-6">Snacks: 4:00 PM - 6:00 PM</li>
              <li className="mt-2 pl-6 text-xs">Closed on Sundays & Holidays</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-muted-foreground/20 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 Campus Bites. Made with ❤️ for students.</p>
        </div>
      </div>
    </footer>
  );
}
