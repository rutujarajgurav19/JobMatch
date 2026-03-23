import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Cookie, Shield, Settings, EyeOff } from 'lucide-react';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-card">
      <Header />
      <div className="container py-24 max-w-4xl">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-purple to-indigo bg-clip-text text-transparent mb-6">
            Cookie Policy
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Simple, transparent cookie usage. Your privacy first.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <Card className="overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="relative pb-8">
              <div className="absolute -top-6 left-6 h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Cookie className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-3xl relative z-10 ml-20">What Are Cookies?</CardTitle>
            </CardHeader>
            <CardContent className="relative pt-0">
              <p className="text-lg leading-relaxed">
                Small text files stored in your browser. Help us remember preferences, keep you logged in, 
                and analyze usage patterns to improve JobMatch.
              </p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-muted/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="relative pb-8">
              <div className="absolute -top-6 right-6 h-16 w-16 bg-secondary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Settings className="h-8 w-8 text-secondary" />
              </div>
              <CardTitle className="text-3xl relative z-10">Manage Your Preferences</CardTitle>
            </CardHeader>
            <CardContent className="relative pt-0">
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span>Essential: Login, security</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
                  <div className="w-3 h-3 bg-blue-500 rounded-full" />
                  <span>Preferences: Dark mode, language</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <span>Analytics: Usage patterns (anonymized)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <Card className="group hover:shadow-xl transition-all duration-500">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Shield className="h-6 w-6 text-emerald-600" />
                </div>
                <CardTitle className="text-xl">Secure</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Cookies encrypted. Never shared with third parties. Regular security audits.
              </p>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-500">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 bg-blue-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <EyeOff className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Opt-Out</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Browser settings or our <a href="#" className="text-primary hover:underline">preferences center</a>.
              </p>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-xl transition-all duration-500">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 bg-orange-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle className="text-xl">Duration</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Session cookies deleted on browser close. Persistent max 1 year.
              </p>
            </CardContent>
          </Card>
        </div>



        <div className="text-center mt-20">
          <h3 className="text-2xl font-bold mb-6">Changes to this Policy</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            We'll notify you of material changes. Continued use = acceptance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl font-semibold transition-all">
              Questions?
            </a>
            <a href="/privacy" className="px-8 py-4 border hover:bg-muted rounded-xl font-semibold transition-all">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

