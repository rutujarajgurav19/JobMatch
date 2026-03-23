import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      quote: "JobMatch helped me find my dream job within just two weeks. The skill matching is incredibly accurate!",
      name: "Sarah Chen",
      role: "Software Engineer at TechCorp",
      initials: "SC",
    },
    {
      quote: "As an employer, we've hired 5 amazing candidates through JobMatch. The quality of matches is outstanding.",
      name: "Michael Roberts",
      role: "HR Director at StartupXYZ",
      initials: "MR",
    },
    {
      quote: "The resume builder and skill assessment tools gave me confidence in my job search. Highly recommended!",
      name: "Emily Johnson",
      role: "Product Manager at InnovateLabs",
      initials: "EJ",
    },
  ];

  return (
    <section className="py-24 bg-surface-gradient">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Users Say</h2>
          <p className="text-muted-foreground">
            Join thousands of satisfied job seekers and employers who found their perfect match.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.name}
              className="card-interactive bg-card-gradient border-border animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-8">
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                <p className="text-muted-foreground mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-hero-gradient text-primary-foreground">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
