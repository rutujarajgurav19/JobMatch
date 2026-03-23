import { useState, useEffect, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SkillInput } from '@/components/jobs/SkillInput';
import { useJobPortal } from '@/context/JobPortalContext';
import { Briefcase, Users, Eye, Plus, MapPin, Clock, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'sonner';
import type { Job } from '@/types/job-portal';

export default function EmployerDashboard() {
  const { currentUser, jobs, addJob, deleteJob, getApplicationsForJob } = useJobPortal();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [totalApplications, setTotalApplications] = useState(0);
  const [jobApplications, setJobApplications] = useState<Record<string, any[]>>({});
  const [newJob, setNewJob] = useState({
    title: '',
    description: '',
    skills: [] as string[],
    experienceRequired: 0,
    location: '',
    salary: '',
    type: 'full-time' as Job['type'],
  });

  const employerJobs = useMemo(() =>
    jobs.filter(job => job.employerId === currentUser?.id),
    [jobs, currentUser?.id]
  );

  useEffect(() => {
    const fetchApplications = async () => {
      if (!employerJobs.length) {
        setTotalApplications(0);
        setJobApplications({});
        return;
      }

      try {
        const applicationsPromises = employerJobs.map(async (job) => {
          const apps = await getApplicationsForJob(job.id);
          return { jobId: job.id, applications: apps };
        });
        const results = await Promise.all(applicationsPromises);

        const newJobApplications: Record<string, any[]> = {};
        let total = 0;

        results.forEach(({ jobId, applications }) => {
          newJobApplications[jobId] = applications;
          total += applications.length;
        });

        setJobApplications(newJobApplications);
        setTotalApplications(total);
      } catch (error) {
        console.error('Error fetching applications:', error);
        setTotalApplications(0);
        setJobApplications({});
      }
    };

    fetchApplications();
  }, [employerJobs, getApplicationsForJob]);

  const handleCreateJob = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    try {
      await addJob({
        ...newJob,
        employerId: currentUser.id,
        employerName: currentUser.name,
        postedAt: new Date(),
        isActive: true,
      });

      setNewJob({
        title: '',
        description: '',
        skills: [],
        experienceRequired: 0,
        location: '',
        salary: '',
        type: 'full-time',
      });
      setIsDialogOpen(false);
      toast.success('Job posted successfully!');
    } catch (error) {
      console.error('Error creating job:', error);
      toast.error('Failed to post job. Please try again.');
    }
  }, [currentUser, addJob, newJob, setNewJob, setIsDialogOpen, toast]);

  const handleDeleteJob = useCallback(async (jobId: string) => {
    try {
      await deleteJob(jobId);
      toast.success('Job deleted');
    } catch (error) {
      console.error('Error deleting job:', error);
      toast.error('Failed to delete job. Please try again.');
    }
  }, [deleteJob, toast]);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-16 text-center">
          <p>Please log in to view your dashboard.</p>
          <Button asChild className="mt-4">
            <Link to="/login?role=employer">Sign In</Link>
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Employer Dashboard</h1>
            <p className="text-muted-foreground">
              Manage your job postings and view applicants
            </p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Post New Job
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Post a New Job</DialogTitle>
                <DialogDescription>
                  Fill out the form below to create a new job posting for your company.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateJob} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Job Title</Label>
                  <Input
                    id="title"
                    placeholder="Senior Software Engineer"
                    value={newJob.title}
                    onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the role and responsibilities..."
                    rows={4}
                    value={newJob.description}
                    onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Required Skills</Label>
                  <SkillInput
                    skills={newJob.skills}
                    onChange={(skills) => setNewJob({ ...newJob, skills })}
                    placeholder="Add required skills..."
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="experience">Experience Required (years)</Label>
                    <Input
                      id="experience"
                      type="number"
                      min="0"
                      value={newJob.experienceRequired}
                      onChange={(e) => setNewJob({ ...newJob, experienceRequired: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="salary">Salary Range</Label>
                    <Input
                      id="salary"
                      placeholder="$100,000 - $130,000"
                      value={newJob.salary}
                      onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      placeholder="San Francisco, CA"
                      value={newJob.location}
                      onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Job Type</Label>
                    <Select 
                      value={newJob.type} 
                      onValueChange={(value: Job['type']) => setNewJob({ ...newJob, type: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-time">Full-time</SelectItem>
                        <SelectItem value="part-time">Part-time</SelectItem>
                        <SelectItem value="contract">Contract</SelectItem>
                        <SelectItem value="remote">Remote</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Post Job</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card>
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{employerJobs.length}</p>
                <p className="text-sm text-muted-foreground">Active Jobs</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalApplications}</p>
                <p className="text-sm text-muted-foreground">Total Applications</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Eye className="h-6 w-6 text-accent" />
              </div>
              <div>
                <Link to="/employer/profile" className="hover:underline">
                  <p className="text-2xl font-bold">Setup</p>
                  <p className="text-sm text-muted-foreground">Company Profile</p>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Job Listings */}
        <Card>
          <CardHeader>
            <CardTitle>Your Job Postings</CardTitle>
          </CardHeader>
          <CardContent>
            {employerJobs.length > 0 ? (
              <div className="space-y-4">
                {employerJobs.map((job) => {
                  const applications = jobApplications[job.id] || [];
                  return (
                    <div
                      key={job.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Link
                            to={`/jobs/${job.id}`}
                            className="font-semibold hover:text-primary transition-colors"
                          >
                            {job.title}
                          </Link>
                          <Badge variant={job.type === 'remote' ? 'default' : 'secondary'} className="capitalize">
                            {job.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3.5 w-3.5" />
                            {applications.length} applicant{applications.length !== 1 ? 's' : ''}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {formatDistanceToNow(job.postedAt, { addSuffix: true })}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link to={`/employer/jobs/${job.id}/applicants`}>
                            View Applicants
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteJob(job.id)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No jobs posted yet</h3>
                <p className="text-muted-foreground mb-4">
                  Create your first job posting to start receiving applications
                </p>
                <Button onClick={() => setIsDialogOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Post Your First Job
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}