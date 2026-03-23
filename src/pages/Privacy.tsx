import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, FileText, Lock, UserCheck } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-20 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your data is secure with us. Last updated January 1, 2026
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <Card>
            <CardHeader className="flex items-center gap-4">
              <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">Data Security</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p>End-to-end encryption. GDPR & CCPA compliant.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex items-center gap-4">
              <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">No Selling Data</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p>Never sell your data. Used only for job matching.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex items-center gap-4">
              <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Lock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">Your Control</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p>Download, delete, or pause your data anytime.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex items-center gap-4">
              <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <UserCheck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">Transparent</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p>Clear terms. Regular security audits.</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <p className="text-lg mb-4">Questions? Contact us:</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <a href="mailto:privacy@jobmatch.com" className="font-medium hover:text-primary transition-colors">
              privacy@jobmatch.com
            </a>
            <span>•</span>
            <a href="/contact" className="font-medium hover:text-primary transition-colors">
              Contact Form
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

