import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useJobPortal } from '@/context/JobPortalContext';
import { useState } from 'react';

export default function PostJob() {
  const { currentUser, addJob } = useJobPortal();
  const [jobData, setJobData] = useState({
    title: '',
    description: '',
    skills: '',
    location: '',
    salary: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Add job logic
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-20 max-w-2xl">
        <h1 className="text-4xl font-bold mb-8">Post a Job</h1>
        <Card>
          <CardContent className="pt-8 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input placeholder="Job Title" value={jobData.title} onChange={(e) => setJobData({...jobData, title: e.target.value})} />
              <Input placeholder="Location" value={jobData.location} onChange={(e) => setJobData({...jobData, location: e.target.value})} />
              <Input placeholder="Salary Range" value={jobData.salary} onChange={(e) => setJobData({...jobData, salary: e.target.value})} />
              <Input placeholder="Skills (comma separated)" value={jobData.skills} onChange={(e) => setJobData({...jobData, skills: e.target.value})} />
              <textarea placeholder="Job Description" className="w-full p-4 border rounded-lg" rows={6} value={jobData.description} onChange={(e) => setJobData({...jobData, description: e.target.value})} />
              <Button type="submit" className="w-full">Post Job</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

