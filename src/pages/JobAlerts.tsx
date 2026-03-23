import { Header } from '@/components/layout/Header';
import { Card, CardContent } from '@/components/ui/card';
import { Bell, Search } from 'lucide-react';

export default function JobAlerts() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-20">
        <h1 className="text-4xl font-bold mb-12">Job Alerts</h1>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Get notified about new jobs matching your skills and preferences.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-8 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Bell className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">React Developer - Remote</h3>
                  <p className="text-sm text-muted-foreground">TechCorp • 2 hours ago</p>
                </div>
              </div>
            </CardContent>
          </Card>
          {/* More alerts */}
        </div>
      </div>
    </div>
  );
}

