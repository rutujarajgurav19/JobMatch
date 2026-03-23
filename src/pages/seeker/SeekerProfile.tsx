import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { SkillInput } from '@/components/jobs/SkillInput';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useJobPortal } from '@/context/JobPortalContext';
import { User, Save, ArrowRight, UserCheck, Award, GraduationCap, Menu, X, Upload, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { JobSeekerProfile, Education } from '@/types/job-portal';
import { uploadResume } from '@/lib/supabaseServices';

export default function SeekerProfile() {
  const { currentUser, getProfile, updateProfile } = useJobPortal();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<Partial<JobSeekerProfile>>({
    skills: [],
    experience: 0,
    location: '',
    bio: '',
    desiredRole: '',
    education: [],
    certifications: [],
    languages: [],
  });

  const [resumeFile, setResumeFile] = useState<File | null>(null);

  useEffect(() => {
    if (currentUser) {
      getProfile(currentUser.id).then((existingProfile) => {
        if (existingProfile) {
          setProfile(existingProfile);
        }
      });
    }
  }, [currentUser, getProfile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    let resumeUrl = profile.resumeUrl || '';

    if (resumeFile) {
      const uploadedUrl = await uploadResume(resumeFile, currentUser.id);
      if (uploadedUrl) {
        resumeUrl = uploadedUrl;
        toast.success('Resume uploaded!');
      } else {
        toast.error('Resume upload failed - check storage policy');
      }
    }

    const updatedProfile: JobSeekerProfile = {
      userId: currentUser.id,
      skills: profile.skills || [],
      experience: profile.experience || 0,
      location: profile.location || '',
      bio: profile.bio,
      desiredRole: profile.desiredRole,
      resumeUrl,
      education: profile.education,
      certifications: profile.certifications,
      languages: profile.languages,
    };


    updateProfile(updatedProfile);
    toast.success('Profile updated successfully! Resume optional.');
    navigate('/seeker/dashboard');
  };


  if (!currentUser) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-16 text-center">
          <p>Please log in to manage your profile.</p>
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
            <div className="h-10 w-10 rounded-lg bg-hero-gradient flex items-center justify-center">
              <User className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold">Your Profile</h1>
          </div>
          <p className="text-muted-foreground">
            Complete your profile to get personalized job recommendations
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Skills Section */}
            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
                <CardDescription>
                  Add your technical and professional skills. These are used to match you with relevant jobs.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SkillInput
                  skills={profile.skills || []}
                  onChange={(skills) => setProfile({ ...profile, skills })}
                  placeholder="Type a skill and press Enter..."
                />
              </CardContent>
            </Card>

            {/* Experience & Location */}
            <Card>
              <CardHeader>
                <CardTitle>Experience & Location</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input
                      id="experience"
                      type="number"
                      min="0"
                      max="50"
                      value={profile.experience || 0}
                      onChange={(e) => setProfile({ ...profile, experience: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      placeholder="San Francisco, CA"
                      value={profile.location || ''}
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="desiredRole">Desired Role</Label>
                  <Input
                    id="desiredRole"
                    placeholder="Senior Software Engineer"
                    value={profile.desiredRole || ''}
                    onChange={(e) => setProfile({ ...profile, desiredRole: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Bio */}
            <Card>
              <CardHeader>
                <CardTitle>About You</CardTitle>
                <CardDescription>
                  Write a brief summary about yourself and your career goals.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="I'm a passionate developer with experience in..."
                  rows={4}
                  value={profile.bio || ''}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                />
              </CardContent>
            </Card>

            {/* Education */}
            <Card>
              <CardHeader>
                <CardTitle>Education</CardTitle>
                <CardDescription>
                  Add your educational background.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {(profile.education || []).map((edu, index) => (
                  <div key={index} className="flex gap-2 items-end">
                    <div className="flex-1 space-y-2">
                      <Label>Degree</Label>
                      <Input
                        placeholder="Bachelor of Science in Computer Science"
                        value={edu.degree}
                        onChange={(e) => {
                          const newEducation = [...(profile.education || [])];
                          newEducation[index] = { ...edu, degree: e.target.value };
                          setProfile({ ...profile, education: newEducation });
                        }}
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <Label>University</Label>
                      <Input
                        placeholder="Stanford University"
                        value={edu.university}
                        onChange={(e) => {
                          const newEducation = [...(profile.education || [])];
                          newEducation[index] = { ...edu, university: e.target.value };
                          setProfile({ ...profile, education: newEducation });
                        }}
                      />
                    </div>
                    <div className="w-24 space-y-2">
                      <Label>Year</Label>
                      <Input
                        type="number"
                        placeholder="2020"
                        value={edu.year}
                        onChange={(e) => {
                          const newEducation = [...(profile.education || [])];
                          newEducation[index] = { ...edu, year: parseInt(e.target.value) || 0 };
                          setProfile({ ...profile, education: newEducation });
                        }}
                      />
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newEducation = (profile.education || []).filter((_, i) => i !== index);
                        setProfile({ ...profile, education: newEducation });
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    const newEducation = [...(profile.education || []), { degree: '', university: '', year: new Date().getFullYear() }];
                    setProfile({ ...profile, education: newEducation });
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Education
                </Button>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card>
              <CardHeader>
                <CardTitle>Certifications</CardTitle>
                <CardDescription>
                  Add your professional certifications.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {(profile.certifications || []).map((cert, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <Input
                      placeholder="AWS Certified Solutions Architect"
                      value={cert}
                      onChange={(e) => {
                        const newCertifications = [...(profile.certifications || [])];
                        newCertifications[index] = e.target.value;
                        setProfile({ ...profile, certifications: newCertifications });
                      }}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newCertifications = (profile.certifications || []).filter((_, i) => i !== index);
                        setProfile({ ...profile, certifications: newCertifications });
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    const newCertifications = [...(profile.certifications || []), ''];
                    setProfile({ ...profile, certifications: newCertifications });
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Certification
                </Button>
              </CardContent>
            </Card>

            {/* Languages */}
            <Card>
              <CardHeader>
                <CardTitle>Languages</CardTitle>
                <CardDescription>
                  Add languages you speak.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {(profile.languages || []).map((lang, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <Input
                      placeholder="English"
                      value={lang}
                      onChange={(e) => {
                        const newLanguages = [...(profile.languages || [])];
                        newLanguages[index] = e.target.value;
                        setProfile({ ...profile, languages: newLanguages });
                      }}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newLanguages = (profile.languages || []).filter((_, i) => i !== index);
                        setProfile({ ...profile, languages: newLanguages });
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    const newLanguages = [...(profile.languages || []), ''];
                    setProfile({ ...profile, languages: newLanguages });
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Language
                </Button>
              </CardContent>
            </Card>

            {/* Resume Upload */}
            <Card>
              <CardHeader>
                <CardTitle>Resume</CardTitle>
                <CardDescription>
                  Upload your resume (PDF, DOC, DOCX).
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setResumeFile(file);
                      }
                    }}
                  />
                  {profile.resumeUrl && (
                    <div className="flex items-center gap-2">
                      <Upload className="h-4 w-4" />
                      <a
                        href={profile.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        View Current Resume
                      </a>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Submit */}
            <div className="flex items-center justify-end gap-4">
              <Button type="submit" size="lg">
                <Save className="mr-2 h-4 w-4" />
                Save Profile
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}