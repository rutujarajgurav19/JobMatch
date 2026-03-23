import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CareerResources() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-20">
        <h1 className="text-4xl font-bold mb-12">Career Resources</h1>
        <p className="text-muted-foreground mb-12 max-w-2xl">
          Guides, tips, and tools to accelerate your career.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Resume Builder</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Create ATS-friendly resumes in minutes.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Interview Prep</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Practice questions and behavioral tips.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Salary Guide</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Market rates for your role and location.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

