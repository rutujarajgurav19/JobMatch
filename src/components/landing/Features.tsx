import { Card, CardContent } from '@/components/ui/card';
import { UserCircle, Target, Zap } from 'lucide-react';

export function Features() {
  return (
    <section className="py-24 bg-surface-gradient">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground">
            Our smart matching system connects talent with opportunity through advanced skill analysis.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: UserCircle,
              title: 'Create Your Profile',
              description: 'Add your skills, experience, and preferences to build a comprehensive profile.',
            },
            {
              icon: Target,
              title: 'Get Matched',
              description: 'Our algorithm analyzes your skills and matches you with relevant opportunities.',
            },
            {
              icon: Zap,
              title: 'Apply Instantly',
              description: 'One-click applications make it easy to pursue your dream career.',
            },
          ].map((feature, index) => (
            <Card 
              key={feature.title} 
              className="card-interactive bg-card-gradient border-border animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-8 pb-6 text-center">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-hero-gradient mb-6">
                  <feature.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
