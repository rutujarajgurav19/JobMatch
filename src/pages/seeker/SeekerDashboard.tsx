import { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { JobCard } from '@/components/jobs/JobCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useJobPortal } from '@/context/JobPortalContext';
import { getRecommendedJobs } from '@/lib/recommendation-engine';
import { Briefcase, FileText, TrendingUp, User, Sparkles, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

export default function SeekerDashboard() {
  const {
    currentUser,
    jobs,
    getProfile,
    getUserApplications,
    applyForJob
  } = useJobPortal();

  const [applications, setApplications] = useState<JobApplication[]>([]);

  useEffect(() => {
    if (currentUser) {
      getUserApplications(currentUser.id).then(setApplications);
    }
  }, [currentUser, getUserApplications]);

  const [profile, setProfile] = useState<JobSeekerProfile | null>(null);

  useEffect(() => {
    if (currentUser) {
      getProfile(currentUser.id).then(setProfile);
    }
  }, [currentUser, getProfile]);

  const hasApplied = (jobId: string) => applications.some((app) => app.jobId === jobId);

  const recommendedJobs = useMemo(() => {
    if (!profile) return [];
    return getRecommendedJobs(profile, jobs, 6);
  }, [profile, jobs]);

  const handleApply = async (jobId: string) => {
    try {
      await applyForJob(jobId);
      toast.success('Application submitted successfully!');
      // Refresh applications after applying
      if (currentUser) {
        getUserApplications(currentUser.id).then(setApplications);
      }
    } catch (error) {
      toast.error('Failed to submit application');
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-16 text-center">
          <p>Please log in to view your dashboard.</p>
          <Button asChild className="mt-4">
            <Link to="/login">Sign In</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {currentUser.name}!
          </h1>
          <p className="text-muted-foreground">
            Here's what's happening with your job search.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card>
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{applications.length}</p>
                <p className="text-sm text-muted-foreground">Applications Sent</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{recommendedJobs.length}</p>
                <p className="text-sm text-muted-foreground">Job Matches</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <User className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">{profile?.skills.length || 0}</p>
                <p className="text-sm text-muted-foreground">Skills Listed</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile Status */}
        {!profile || profile.skills.length === 0 ? (
          <Card className="mb-8 border-warning/50 bg-warning/5">
            <CardContent className="flex items-center justify-between py-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-warning/10 flex items-center justify-center">
                  <User className="h-6 w-6 text-warning" />
                </div>
                <div>
                  <p className="font-medium">Complete Your Profile</p>
                  <p className="text-sm text-muted-foreground">
                    Add your skills to get personalized job recommendations
                  </p>
                </div>
              </div>
              <Button asChild>
                <Link to="/seeker/profile">
                  Update Profile
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : null}

        {/* Recommended Jobs */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-hero-gradient flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Recommended for You</h2>
                <p className="text-sm text-muted-foreground">Based on your skills and preferences</p>
              </div>
            </div>
            <Button variant="outline" asChild>
              <Link to="/jobs">View All Jobs</Link>
            </Button>
          </div>

          {recommendedJobs.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {recommendedJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  showMatchScore
                  onApply={() => handleApply(job.id)}
                  hasApplied={hasApplied(job.id)}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No recommendations yet</h3>
                <p className="text-muted-foreground mb-4">
                  Add skills to your profile to get personalized job matches
                </p>
                <Button asChild>
                  <Link to="/seeker/profile">Complete Profile</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Recent Applications */}
        {applications.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Recent Applications</h2>
            <Card>
              <CardContent className="divide-y divide-border p-0">
                {applications.slice(0, 5).map((app) => {
                  const job = jobs.find(j => j.id === app.jobId);
                  if (!job) return null;
                  return (
                    <div key={app.id} className="flex items-center justify-between p-4">
                      <div>
                        <Link 
                          to={`/jobs/${job.id}`}
                          className="font-medium hover:text-primary transition-colors"
                        >
                          {job.title}
                        </Link>
                        <p className="text-sm text-muted-foreground">{job.employerName}</p>
                      </div>
                      <span className={`match-badge capitalize ${
                        app.status === 'pending' ? 'bg-muted text-muted-foreground' :
                        app.status === 'shortlisted' ? 'match-badge-high' :
                        app.status === 'rejected' ? 'bg-destructive/10 text-destructive' :
                        'match-badge-medium'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}