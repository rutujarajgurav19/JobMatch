import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users, Briefcase, Award, Globe } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-20">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            About JobMatch
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Connecting talent with opportunity through intelligent matching and seamless workflows.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <Card>
            <CardHeader className="flex flex-col items-center">
              <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">10K+</CardTitle>
              <CardDescription>Active Users</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="flex flex-col items-center">
              <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">5K+</CardTitle>
              <CardDescription>Live Jobs</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="flex flex-col items-center">
              <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">98%</CardTitle>
              <CardDescription>Match Success</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="flex flex-col items-center">
              <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">Global</CardTitle>
              <CardDescription>Companies</CardDescription>
            </CardHeader>
          </Card>
        </div>

        <section className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Pune-based team revolutionizing recruitment with AI matching. 10K+ users, 5K+ jobs posted.
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Transparent hiring process</li>
              <li>• Skill-based matching (94% accuracy)</li>
              <li>• Zero cost for job seekers</li>
              <li>• Real-time notifications</li>
              <li>• 24h avg response time</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-primary mb-2">24h</div>
                <p className="text-sm text-muted-foreground">Avg response time</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-primary mb-2">2x</div>
                <p className="text-sm text-muted-foreground">Faster hires</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-primary mb-2">94%</div>
                <p className="text-sm text-muted-foreground">Satisfaction</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-primary mb-2">$0</div>
                <p className="text-sm text-muted-foreground">Job seeker cost</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to get started?</h2>
          <a href="/register" className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-xl text-lg font-semibold transition-all">
            Join Now
          </a>
        </section>
      </div>
    </div>
  );
}

