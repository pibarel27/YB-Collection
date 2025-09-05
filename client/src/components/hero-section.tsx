import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onShopNowClick: () => void;
}

export function HeroSection({ onShopNowClick }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-muted to-accent">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=800')"
        }}
      />
      
      <div className="relative container mx-auto px-4 py-24 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 fade-in">
          New Collection
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto fade-in" style={{ animationDelay: '0.2s' }}>
          Discover our latest curated selection of premium fashion pieces designed for the modern lifestyle.
        </p>
        <Button
          onClick={onShopNowClick}
          className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors fade-in"
          style={{ animationDelay: '0.4s' }}
          data-testid="button-shop-now"
        >
          Shop Now
        </Button>
      </div>
    </section>
  );
}
