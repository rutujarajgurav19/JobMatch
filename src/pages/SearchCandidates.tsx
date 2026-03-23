import { Header } from '@/components/layout/Header';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

export default function SearchCandidates() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-20">
        <h1 className="text-4xl font-bold mb-8">Search Candidates</h1>
        <Input placeholder="Search skills, experience, location..." className="max-w-md mb-8" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-2">React Developer</h3>
              <p className="text-muted-foreground mb-2">John Doe • 3 yrs exp • Remote</p>
              <div className="flex gap-2 text-xs text-primary bg-primary/10 px-2 py-1 rounded">
                React TypeScript
              </div>
            </CardContent>
          </Card>
          {/* More candidates */}
        </div>
      </div>
    </div>
  );
}

