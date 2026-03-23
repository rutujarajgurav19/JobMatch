import { Link } from 'react-router-dom';
import { JobCard } from '@/components/jobs/JobCard';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useJobPortal } from '@/context/JobPortalContext';

export function FeaturedJobs() {
  const { jobs } = useJobPortal();
  const featuredJobs = jobs.slice(0, 3);

  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Jobs</h2>
            <p className="text-muted-foreground max-w-xl">
              Explore our handpicked opportunities from top companies actively hiring.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/jobs">
              View All Jobs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {featuredJobs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No featured jobs available yet.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
