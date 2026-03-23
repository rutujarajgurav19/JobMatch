import { Header } from '@/components/layout/Header';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function Legal() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-20 max-w-2xl">
        <h1 className="text-4xl font-bold text-center mb-12">Legal</h1>
        <div className="grid gap-4 text-center">
          <Button variant="ghost" asChild>
            <Link to="/privacy">Privacy Policy</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/terms">Terms of Service</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/cookie-policy">Cookie Policy</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

