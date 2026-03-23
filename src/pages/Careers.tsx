import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, MapPin, Briefcase, Calendar, Users, Award, TrendingUp, Code, Brain, BarChart3, Shield, Zap, Coffee, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Careers() {
  const benefits = [
    { icon: TrendingUp, title: 'Competitive Salary', desc: 'Market-leading compensation with equity options' },
    { icon: Users, title: 'Flexible Work', desc: 'Remote & hybrid options, async communication' },
    { icon: Award, title: 'Health Insurance', desc: 'Comprehensive medical, dental, vision coverage' },
    { icon: Calendar, title: 'Unlimited PTO', desc: 'Take time when you need it, no approval needed' },
    { icon: Briefcase, title: 'Latest Tech Stack', desc: 'React 19, Next.js, Node.js, Supabase, AI/ML' },
    { icon: MapPin, title: 'Modern Office', desc: 'Pune HQ with wellness space & great amenities' },
    { icon: Code, title: 'Code Ownership', desc: 'Own projects end-to-end, deploy to production' },
    { icon: Brain, title: 'AI Innovation', desc: 'Work on cutting-edge matching algorithms' }
  ];

  const teamStats = [
    { number: '50+', label: 'Team Members' },
    { number: '10+', label: 'Countries' },
    { number: '5+', label: 'Years Experience' },
    { number: '1M+', label: 'Jobs Matched' }
  ];

  return (
    <div className="min-h-screen bg-background/50">
      <Header />
      <div className="container py-20">
        {/* Hero */}
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-purple-500 to-secondary bg-clip-text text-transparent mb-6">
            Careers at JobMatch
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
            Join a team revolutionizing how millions find dream jobs with AI. Work with cutting-edge tech, own impactful projects, 
            and help build the future of work.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
            <Link to="/jobs">
              <Button size="lg" className="text-lg px-10 shadow-lg hover:shadow-xl">
                <Briefcase className="h-5 w-5 mr-2" />
                View Openings 
              </Button>
            </Link>
            <Button variant="outline" size="lg" asChild className="text-lg px-10 hover:bg-card hover:shadow-md">
              <Link to="/">
                Life at JobMatch
              </Link>
            </Button>
          </div>
          <p className="text-lg text-muted-foreground">
            Pune, India | Remote OK | Full-time roles
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 mb-24 text-center">
          {teamStats.map((stat, index) => (
            <div key={index} className="group">
              <div className="text-4xl md:text-5xl font-black text-primary mb-2 group-hover:scale-105 transition-transform">
                {stat.number}
              </div>
              <p className="text-muted-foreground font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Values Section */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              What drives us every day.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Impact First', desc: 'Build products that change lives', icon: Zap },
              { title: 'Ownership', desc: 'Own outcomes, not just tasks', icon: Shield },
              { title: 'Radical Candor', desc: 'Direct feedback with care', icon: Users },
              { title: 'Move Fast', desc: 'Ship early, iterate always', icon: TrendingUp }
            ].map((value, index) => (
              <div key={index} className="group p-8 rounded-2xl border border-border hover:border-primary/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg group-hover:scale-110 transition-all">
                  <value.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Benefits & Perks</h2>
            <p className="text-xl text-muted-foreground max-w-md mx-auto">
              Competitive compensation with great benefits.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all border-primary/20 hover:border-primary/40 overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="w-20 h-20 bg-primary/10 group-hover:bg-primary/20 rounded-2xl flex items-center justify-center mb-4 transition-colors">
                    <benefit.icon className="h-10 w-10 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-2xl font-bold mb-3 group-hover:text-primary">{benefit.title}</CardTitle>
                  <CardDescription className="text-lg leading-relaxed">{benefit.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center bg-gradient-to-r from-primary to-secondary/80 rounded-3xl p-16 text-primary-foreground">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to make an impact?</h2>
            <p className="text-xl md:text-2xl mb-12 opacity-90 leading-relaxed">
              We're growing fast and looking for talented people who share our mission.
            </p>
            <div className="flex flex-col lg:flex-row gap-6 justify-center items-center">
              <Link to="/jobs">
                <Button size="lg" variant="secondary" className="text-xl px-12 shadow-2xl hover:shadow-3xl h-14">
                  <Briefcase className="h-6 w-6 mr-3" />
                  Browse All Jobs
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" className="text-xl px-12 shadow-2xl hover:shadow-3xl h-14">
                  <Mail className="h-6 w-6 mr-3" />
                  Apply Now
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

