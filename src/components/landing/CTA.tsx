import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-24 bg-hero-gradient relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }} />
      </div>
      <div className="container relative text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Ready to Find Your Perfect Match?
        </h2>
        <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
          Join thousands of professionals who have found their dream careers through our intelligent matching system.
        </p>
        <Link to="/register">
          <Button 
            size="lg" 
            variant="secondary"
            className="rounded-md px-8"
          >
            Create Free Account
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
