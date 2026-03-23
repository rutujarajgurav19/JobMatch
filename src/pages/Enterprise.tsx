import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Enterprise() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Header />
      <div className="container py-32 text-center">
        <h1 className="text-6xl font-bold mb-8">Enterprise Hiring Solutions</h1>
        <p className="text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Scale your talent acquisition with AI-powered solutions.
        </p>
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto mb-20">
          <Card className="p-12">
            <CardContent>
              <h3 className="text-3xl font-bold mb-6">Custom Integrations</h3>
              <p className="text-lg text-muted-foreground">
                ATS, HRIS, and custom API integrations.
              </p>
            </CardContent>
          </Card>
          <Card className="p-12">
            <CardContent>
              <h3 className="text-3xl font-bold mb-6">Dedicated Support</h3>
              <p className="text-lg text-muted-foreground">
                24/7 technical support and account manager.
              </p>
            </CardContent>
          </Card>
        </div>
        <Button size="lg" className="text-xl px-12 py-8">
          Talk to Sales
        </Button>
      </div>
    </div>
  );
}

