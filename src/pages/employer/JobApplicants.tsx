import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useJobPortal } from '@/context/JobPortalContext';
import { ArrowLeft, Users, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'sonner';
import type { JobApplication } from '@/types/job-portal';

export default function JobApplicants() {
  const { jobId } = useParams<{ jobId: string }>();
  const { jobs, getApplicationsForJob, updateApplicationStatus, profiles } = useJobPortal();
  const [applications, setApplications] = useState<JobApplication[]>([]);

  const job = jobs.find(j => j.id === jobId);

  useEffect(() => {
    const fetchApplications = async () => {
      if (jobId) {
        try {
          const apps = await getApplicationsForJob(jobId);
          setApplications(apps);
        } catch (error) {
          console.error('Error fetching applications:', error);
          setApplications([]);
        }
      }
    };

    fetchApplications();
  }, [jobId, getApplicationsForJob]);

  const handleStatusChange = async (appId: string, status: JobApplication['status']) => {
    try {
      await updateApplicationStatus(appId, status);
      toast.success(`Application ${status}`);
      // Refresh applications after status change
      if (jobId) {
        const apps = await getApplicationsForJob(jobId);
        setApplications(apps);
      }
    } catch (error) {
      toast.error('Failed to update application status');
    }
  };

  const getStatusIcon = (status: JobApplication['status']) => {
    switch (status) {
      case 'shortlisted':
      case 'hired':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-destructive" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-16 text-center">
          <p>Job not found</p>
          <Button asChild className="mt-4">
            <Link to="/employer/dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container py-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/employer/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
          <p className="text-muted-foreground">
            {applications.length} applicant{applications.length !== 1 ? 's' : ''}
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Applicants
            </CardTitle>
          </CardHeader>
          <CardContent>
            {applications.length > 0 ? (
              <div className="space-y-4">
                {applications.map((app) => {
                  const profile = profiles.find(p => p.userId === app.userId);
                  return (
                    <div 
                      key={app.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getStatusIcon(app.status)}
                          <span className="font-medium">
                            Applicant #{app.id.slice(-4)}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            Applied {formatDistanceToNow(app.appliedAt, { addSuffix: true })}
                          </span>
                        </div>
                        {profile && (
                          <div className="flex flex-wrap gap-1.5">
                            {profile.skills.slice(0, 5).map((skill) => (
                              <span
                                key={skill}
                                className={`skill-tag text-xs ${
                                  job.skills.includes(skill) 
                                    ? 'bg-success/15 text-success' 
                                    : ''
                                }`}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Select 
                          value={app.status} 
                          onValueChange={(value: JobApplication['status']) => handleStatusChange(app.id, value)}
                        >
                          <SelectTrigger className="w-36">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="reviewed">Reviewed</SelectItem>
                            <SelectItem value="shortlisted">Shortlisted</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                            <SelectItem value="hired">Hired</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No applicants yet</h3>
                <p className="text-muted-foreground">
                  Applicants will appear here when they apply for this position
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}