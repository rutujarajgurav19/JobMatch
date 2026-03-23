import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useJobPortal } from '@/context/JobPortalContext';
import { getRecommendedJobs, getMatchLevel } from '@/lib/recommendation-engine';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Briefcase, 
  DollarSign, 
  Building2,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'sonner';

export default function JobDetails() {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { 
    jobs, 
    currentUser, 
    getProfile, 
    applyToJob, 
    hasApplied, 
    isAuthenticated 
  } = useJobPortal();

  const job = jobs.find(j => j.id === jobId);
  const [profile, setProfile] = useState<JobSeekerProfile | null>(null);
  useEffect(() => {
    if (currentUser) {
      getProfile(currentUser.id).then(setProfile);
    }
  }, [currentUser, getProfile]);
  const applied = jobId ? hasApplied(jobId) : false;

  // Get match score if user has a profile
  const matchData = profile && job 
    ? getRecommendedJobs(profile, [job], 1)[0] || null 
    : null;

  const handleApply = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to apply for jobs');
      navigate('/login?role=job_seeker');
      return;
    }
    if (jobId) {
    applyForJob(jobId);
      toast.success('Application submitted successfully!');
    }
  };

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-16 text-center">
          <p>Job not found</p>
          <Button asChild className="mt-4">
            <Link to="/jobs">Browse Jobs</Link>
          </Button>
        </div>
      </div>
    );
  }

  const matchLevel = matchData ? getMatchLevel(matchData.matchScore) : null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container py-8 max-w-4xl">
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/jobs">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Jobs
          </Link>
        </Button>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h1 className="text-2xl font-bold mb-2">{job.title}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building2 className="h-4 w-4" />
                      <span>{job.employerName}</span>
                    </div>
                  </div>
                  <Badge 
                    variant={job.type === 'remote' ? 'default' : 'secondary'} 
                    className="capitalize shrink-0"
                  >
                    {job.type}
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-4 w-4" />
                    {job.experienceRequired}+ years experience
                  </span>
                  {job.salary && (
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4" />
                      {job.salary}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    Posted {formatDistanceToNow(job.postedAt, { addSuffix: true })}
                  </span>
                </div>

                <div className="prose prose-sm max-w-none">
                  <h3 className="text-lg font-semibold mb-3">About the Role</h3>
                  <p className="text-muted-foreground">{job.description}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-4">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`skill-tag ${
                        matchData?.matchingSkills.includes(skill)
                          ? 'bg-success/15 text-success'
                          : ''
                      }`}
                    >
                      {matchData?.matchingSkills.includes(skill) && (
                        <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                      )}
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardContent className="pt-6 space-y-4">
                {matchData && (
                  <div className="text-center pb-4 border-b border-border">
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                      matchLevel === 'high' ? 'bg-success/10 text-success' :
                      matchLevel === 'medium' ? 'bg-warning/10 text-warning' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      <TrendingUp className="h-4 w-4" />
                      <span className="font-semibold">{matchData.matchScore}% Match</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Based on your profile skills
                    </p>
                  </div>
                )}

                {applied ? (
                  <div className="text-center py-4">
                    <div className="inline-flex items-center gap-2 text-success">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="font-medium">Application Submitted</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      You've already applied for this position
                    </p>
                  </div>
                ) : (
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={handleApply}
                  >
                    Apply Now
                  </Button>
                )}

                <div className="pt-4 border-t border-border">
                  <h4 className="font-medium mb-3">About {job.employerName}</h4>
                  <p className="text-sm text-muted-foreground">
                    Leading technology company focused on innovation and growth.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}