import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Header } from '@/components/layout/Header';
import { useJobPortal } from '@/context/JobPortalContext';
import { Briefcase, Search, Building2 } from 'lucide-react';
import type { UserRole } from '@/types/job-portal';

export default function Register() {
  const [searchParams] = useSearchParams();
  const initialRole = (searchParams.get('role') as UserRole) || 'job_seeker';
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<string>(initialRole);
  const [loading, setLoading] = useState(false);
  const { register } = useJobPortal();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted');

    if (loading) return;

    if (!name.trim()) {
      alert('Name is required.');
      console.log('Name validation failed');
      return;
    }
    if (!email.trim()) {
      alert('Email is required.');
      console.log('Email validation failed');
      return;
    }
    if (!password.trim()) {
      alert('Password is required.');
      console.log('Password validation failed');
      return;
    }
    if (password.length < 6) {
      alert('Password must be at least 6 characters long.');
      console.log('Password length validation failed');
      return;
    }

    console.log('Validation passed, starting registration');
    setLoading(true);
    try {
      const result = await register(name, email, password, activeTab as UserRole);
      console.log('Registration result:', result);

      if (result.success) {
        console.log('Registration successful, navigating');
        switch (activeTab) {
          case 'job_seeker':
            navigate('/seeker/profile');
            break;
          case 'employer':
            navigate('/employer/dashboard');
            break;
        }
      } else {
        console.log('Registration failed');
        alert(result.error || 'Registration failed. Please try again.');
      }
    } catch (err) {
      console.error('Registration error:', err);
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert('An error occurred during registration. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container py-16">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-hero-gradient mb-4">
              <Briefcase className="h-7 w-7 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold">Create Your Account</h1>
            <p className="text-muted-foreground mt-2">Get started with JobMatch today</p>
          </div>

          <Card>
            <CardContent className="pt-6">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="job_seeker" className="flex items-center gap-2">
                    <Search className="h-4 w-4" />
                    Job Seeker
                  </TabsTrigger>
                  <TabsTrigger value="employer" className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    Employer
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    {activeTab === 'employer' ? 'Company Name' : 'Full Name'}
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder={activeTab === 'employer' ? 'Acme Inc.' : 'John Doe'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Creating Account...' : (activeTab === 'employer' ? 'Create Employer Account' : 'Create Account')}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm">
                <span className="text-muted-foreground">Already have an account? </span>
                <Link to="/login" className="text-primary hover:underline font-medium">
                  Sign in
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}