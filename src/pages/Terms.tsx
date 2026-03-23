import { Header } from '@/components/layout/Header';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, Scale, ShieldCheck, Clock, CreditCard } from 'lucide-react';

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-20 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Terms of Service</h1>
            <p className="text-xl text-muted-foreground">
              Last updated January 1, 2026 | Pune, India
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card>
            <CardContent className="pt-8 p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">User Agreement</h3>
                  <p>Job seekers free. Employers pay per hire/post.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-8 p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Scale className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Fair Usage</h3>
                  <p>No spam posting. No fake profiles. Verified employers.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-6">
            JobMatch Technologies Pvt Ltd, Pune, Maharashtra, India
          </p>
          <div className="flex flex-wrap gap-4 justify-center text-sm">
            <a href="/privacy" className="font-medium hover:text-primary transition-colors">Privacy Policy</a>
            <a href="/contact" className="font-medium hover:text-primary transition-colors">Support</a>
            <a href="/legal" className="font-medium hover:text-primary transition-colors">Legal Entity</a>
          </div>
        </div>
      </div>
    </div>
  );
}

