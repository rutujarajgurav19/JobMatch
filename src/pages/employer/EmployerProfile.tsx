import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useJobPortal } from '@/context/JobPortalContext';
import { Building2, Save, Globe, MapPin, Users, Phone, Upload, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { EmployerProfile } from '@/types/job-portal';
import { uploadLogo } from '@/lib/supabaseServices';

export default function EmployerProfile() {
  const { currentUser, getEmployerProfile, updateEmployerProfile } = useJobPortal();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<Partial<EmployerProfile>>({
    companyName: '',
    companySize: '1-10',
    industry: '',
    website: '',
    description: '',
    location: '',
    hiringContact: '',
    logoUrl: '',
  });

  const [logoFile, setLogoFile] = useState<File | null>(null);

  useEffect(() => {
    if (currentUser) {
      getEmployerProfile(currentUser.id).then(setProfile);
    }
  }, [currentUser, getEmployerProfile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    let logoUrl = profile.logoUrl || '';

    if (logoFile) {
      const uploadedUrl = await uploadLogo(logoFile, currentUser.id);
      if (uploadedUrl) {
        logoUrl = uploadedUrl;
        toast.success('Logo uploaded!');
      }
    }

    const updatedProfile: EmployerProfile = {
      userId: currentUser.id,
      companyName: profile.companyName || '',
      companySize: profile.companySize || '1-10',
      industry: profile.industry || '',
      website: profile.website || '',
      description: profile.description || '',
      location: profile.location || '',
      hiringContact: profile.hiringContact || '',
      logoUrl,
    };

    try {
      updateEmployerProfile(updatedProfile);
      toast.success('Company profile saved!');
      navigate('/employer/dashboard');
    } catch (error) {
      toast.error('Failed to save profile');
    }
  };

  if (!currentUser || currentUser.role !== 'employer') {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-16 text-center">
          <p>Please log in as an employer.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container py-8 max-w-2xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">Company Profile</h1>
          </div>
          <p className="text-muted-foreground">
            Complete your company profile to attract top talent.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Company Basics */}
          <Card>
            <CardHeader>
              <CardTitle>Company Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  placeholder="TechCorp Inc."
                  value={profile.companyName}
                  onChange={(e) => setProfile({ ...profile, companyName: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Input
                  id="industry"
                  placeholder="Software Development"
                  value={profile.industry}
                  onChange={(e) => setProfile({ ...profile, industry: e.target.value })}
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="companySize">Company Size</Label>
                  <Select
                    value={profile.companySize}
                    onValueChange={(value) => setProfile({ ...profile, companySize: value as any })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10 employees</SelectItem>
                      <SelectItem value="11-50">11-50 employees</SelectItem>
                      <SelectItem value="51-200">51-200 employees</SelectItem>
                      <SelectItem value="201+">201+ employees</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="San Francisco, CA"
                    value={profile.location}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Company Website & Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  type="url"
                  placeholder="https://techcorp.com"
                  value={profile.website}
                  onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hiringContact">Hiring Contact</Label>
                <Input
                  id="hiringContact"
                  placeholder="hr@techcorp.com"
                  value={profile.hiringContact}
                  onChange={(e) => setProfile({ ...profile, hiringContact: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Company Description */}
          <Card>
            <CardHeader>
              <CardTitle>Company Description</CardTitle>
              <CardDescription>
                Tell job seekers about your company culture and benefits.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="We are a fast-growing tech company..."
                rows={4}
                value={profile.description}
                onChange={(e) => setProfile({ ...profile, description: e.target.value })}
              />
            </CardContent>
          </Card>

          {/* Logo Upload */}
          <Card>
            <CardHeader>
              <CardTitle>Company Logo</CardTitle>
              <CardDescription>
                Upload your company logo (PNG, JPG, SVG).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setLogoFile(file);
                    }
                  }}
                />
                {profile.logoUrl && (
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    <a
                      href={profile.logoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      View Current Logo
                    </a>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Save */}
          <div className="flex justify-end">
            <Button type="submit" size="lg" className="gap-2">
              <Save className="h-4 w-4" />
              Save Company Profile
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

