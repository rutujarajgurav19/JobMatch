export function TrustedBy() {
  const companies = [
    'Google',
    'Microsoft',
    'Amazon',
    'Apple',
    'Meta',
    'Netflix',
    'Tesla',
    'Airbnb',
    'Uber',
    'Spotify'
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted animate-fade-in-up">
      <div className="container px-4">
        <div className="text-center mb-16">
          <p className="text-lg md:text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent uppercase tracking-widest animate-fade-in">
            Trusted by 10,000+ Leading Companies
          </p>
        </div>
        {/* Mobile: Grid */}
        <div className="md:hidden grid grid-cols-2 gap-6 justify-items-center mb-8">
          {companies.slice(0, 4).map((company, index) => (
            <div
              key={company}
              className="group flex flex-col items-center gap-2 p-4 rounded-xl bg-card hover:bg-accent/10 shadow-md hover:shadow-accent hover:-translate-y-1 transition-all duration-500 opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <span className="text-sm font-semibold text-foreground/80 group-hover:text-primary px-2 text-center leading-tight">
                {company}
              </span>
            </div>
          ))}
        </div>
        {/* Desktop: Marquee */}
        <div className="hidden md:block overflow-hidden">
          <div className="flex animate-marquee items-center gap-12 hover:[animation-play-state:paused]">
            {[...companies, ...companies].map((company, index) => (
              <div
                key={`${company}-${index}`}
                className="group flex items-center min-w-[200px] p-4 rounded-2xl bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-accent hover:-translate-y-2 hover:scale-[1.05] transition-all duration-500 flex-shrink-0"
              >
                <span className="text-xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent group-hover:scale-105 transition-transform">
                  {company}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
