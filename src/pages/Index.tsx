import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import SpecialsSection from '@/components/SpecialsSection';
import CategoriesPreview from '@/components/CategoriesPreview';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Star, Users, Leaf, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description: 'We use only the freshest ingredients sourced locally every day.',
  },
  {
    icon: Users,
    title: 'Student Friendly',
    description: 'Affordable prices designed to fit every student budget.',
  },
  {
    icon: Star,
    title: 'Quality Food',
    description: 'Hygienic kitchen with trained chefs preparing every meal.',
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        <CategoriesPreview />
        <SpecialsSection />
        
        {/* Features Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Why Choose Campus Bites?
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                We're committed to serving our students the best food experience on campus.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="text-center p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
              Ready to Order?
            </h2>
            <p className="text-primary-foreground/80 max-w-md mx-auto mb-8">
              Skip the queue and order your favorite meals online. Pick up at your convenience!
            </p>
            <Link to="/menu">
              <Button size="lg" variant="secondary" className="gap-2 bg-background text-foreground hover:bg-background/90">
                Browse Menu
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
