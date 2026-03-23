import { Header } from '@/components/layout/Header';

export default function Company() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-20">
        <h1 className="text-4xl font-bold text-center mb-8">Company</h1>
<p className="text-muted-foreground text-center max-w-2xl mx-auto">
          JobMatch - Pune based AI job matching platform.
        </p>
      </div>
    </div>
  );
}

