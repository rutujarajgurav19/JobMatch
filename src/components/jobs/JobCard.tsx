import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, Briefcase, DollarSign, TrendingUp } from 'lucide-react';
import type { Job, JobWithMatch } from '@/types/job-portal';
import { getMatchLevel } from '@/lib/recommendation-engine';
import { formatDistanceToNow } from 'date-fns';

interface JobCardProps {
  job: Job | JobWithMatch;
  showMatchScore?: boolean;
  onApply?: () => void;
  hasApplied?: boolean;
}

export function JobCard({ job, showMatchScore = false, onApply, hasApplied = false }: JobCardProps) {
  const isJobWithMatch = 'matchScore' in job;
  const matchScore = isJobWithMatch ? job.matchScore : 0;
  const matchingSkills = isJobWithMatch ? job.matchingSkills : [];
  const matchLevel = getMatchLevel(matchScore);

  const getMatchBadgeClass = () => {
    switch (matchLevel) {
      case 'high': return 'match-badge-high';
      case 'medium': return 'match-badge-medium';
      case 'low': return 'match-badge-low';
    }
  };

  const getTypeVariant = (): 'default' | 'secondary' | 'outline' => {
    switch (job.type) {
      case 'remote': return 'default';
      case 'full-time': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <Card className="card-interactive bg-card-gradient">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Link 
                to={`/jobs/${job.id}`}
                className="font-semibold text-lg hover:text-primary transition-colors line-clamp-1"
              >
                {job.title}
              </Link>
              {showMatchScore && isJobWithMatch && (
                <span className={getMatchBadgeClass()}>
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {matchScore}% Match
                </span>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{job.employerName}</p>
          </div>
          <Badge variant={getTypeVariant()} className="shrink-0 capitalize">
            {job.type}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="pb-3">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {job.description}
        </p>
        
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {job.location}
          </span>
          <span className="flex items-center gap-1">
            <Briefcase className="h-4 w-4" />
            {job.experienceRequired}+ years
          </span>
          {job.salary && (
            <span className="flex items-center gap-1">
              <DollarSign className="h-4 w-4" />
              {job.salary}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {formatDistanceToNow(job.postedAt, { addSuffix: true })}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {job.skills.slice(0, 5).map((skill) => (
            <span
              key={skill}
              className={`skill-tag text-xs ${
                matchingSkills.includes(skill) 
                  ? 'bg-success/15 text-success' 
                  : ''
              }`}
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 5 && (
            <span className="skill-tag text-xs">+{job.skills.length - 5} more</span>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-3 border-t border-border">
        <div className="flex items-center justify-between w-full gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link to={`/jobs/${job.id}`}>View Details</Link>
          </Button>
          {onApply && (
            <Button 
              size="sm" 
              onClick={onApply}
              disabled={hasApplied}
              className={hasApplied ? '' : 'shadow-accent'}
            >
              {hasApplied ? 'Applied' : 'Quick Apply'}
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}