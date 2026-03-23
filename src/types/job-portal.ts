// Job Portal Type Definitions (Logo removed from EmployerProfile)

export type UserRole = 'job_seeker' | 'employer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
}

export interface Education {
  degree: string;
  university: string;
  year: number;
}

export interface JobSeekerProfile {
  userId: string;
  skills: string[];
  experience: number; // years
  location: string;
  bio?: string;
  desiredRole?: string;
  resumeUrl?: string;
  education?: Education[];
  certifications?: string[];
  languages?: string[];
}

export interface EmployerProfile {
  userId: string;
  companyName: string;
  companySize: '1-10' | '11-50' | '51-200' | '201+';
  industry: string;
  website?: string;
  description?: string;
  location: string;
  hiringContact?: string;
}

export interface Job {
  id: string;
  employerId: string;
  employerName: string;
  title: string;
  description: string;
  skills: string[];
  experienceRequired: number; // years
  location: string;
  salary?: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  postedAt: Date;
  isActive: boolean;
}

export interface JobApplication {
  id: string;
  jobId: string;
  userId: string;
  appliedAt: Date;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected' | 'hired';
  coverLetter?: string;
}

export interface JobWithMatch extends Job {
  matchScore: number;
  matchingSkills: string[];
}

export interface ContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
  userId?: string;
}

export interface FeedbackData {
  name?: string;
  email: string;
  rating: number;
  comments: string;
  pageType?: string;
  userId?: string;
}
