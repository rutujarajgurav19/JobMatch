// Mock data for the job portal MVP

import type { User, JobSeekerProfile, Job, JobApplication } from '@/types/job-portal';

export const mockUsers: User[] = [
  {
    id: 'seeker-1',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    role: 'job_seeker',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'employer-1',
    name: 'TechCorp Inc.',
    email: 'hr@techcorp.com',
    role: 'employer',
    createdAt: new Date('2024-01-10'),
  },
  {
    id: 'employer-2',
    name: 'StartupXYZ',
    email: 'jobs@startupxyz.com',
    role: 'employer',
    createdAt: new Date('2024-01-12'),
  },
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@jobmatch.com',
    role: 'admin',
    createdAt: new Date('2024-01-01'),
  },
];

export const mockProfiles: JobSeekerProfile[] = [
  {
    userId: 'seeker-1',
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL'],
    experience: 3,
    location: 'San Francisco, CA',
    bio: 'Full-stack developer passionate about building great user experiences.',
    desiredRole: 'Senior Software Engineer',
  },
];

export const mockJobs: Job[] = [
  {
    id: 'job-1',
    employerId: 'employer-1',
    employerName: 'TechCorp Inc.',
    title: 'Senior Full-Stack Developer',
    description: 'We are looking for an experienced full-stack developer to join our growing team. You will work on building scalable web applications using modern technologies.',
    skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS'],
    experienceRequired: 4,
    location: 'San Francisco, CA',
    salary: '$140,000 - $180,000',
    type: 'full-time',
    postedAt: new Date('2024-01-20'),
    isActive: true,
  },
  {
    id: 'job-2',
    employerId: 'employer-2',
    employerName: 'StartupXYZ',
    title: 'Frontend React Developer',
    description: 'Join our fast-paced startup as a frontend developer. You will be responsible for building beautiful and responsive user interfaces.',
    skills: ['React', 'TypeScript', 'CSS', 'Tailwind'],
    experienceRequired: 2,
    location: 'Remote',
    salary: '$100,000 - $130,000',
    type: 'remote',
    postedAt: new Date('2024-01-22'),
    isActive: true,
  },
  {
    id: 'job-3',
    employerId: 'employer-1',
    employerName: 'TechCorp Inc.',
    title: 'Python Backend Engineer',
    description: 'We need a skilled Python developer to work on our data processing pipelines and API services.',
    skills: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Docker'],
    experienceRequired: 3,
    location: 'New York, NY',
    salary: '$130,000 - $160,000',
    type: 'full-time',
    postedAt: new Date('2024-01-18'),
    isActive: true,
  },
  {
    id: 'job-4',
    employerId: 'employer-2',
    employerName: 'StartupXYZ',
    title: 'DevOps Engineer',
    description: 'Looking for a DevOps engineer to help us scale our infrastructure and improve our deployment processes.',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Linux'],
    experienceRequired: 4,
    location: 'Remote',
    salary: '$120,000 - $150,000',
    type: 'remote',
    postedAt: new Date('2024-01-19'),
    isActive: true,
  },
  {
    id: 'job-5',
    employerId: 'employer-1',
    employerName: 'TechCorp Inc.',
    title: 'Junior Web Developer',
    description: 'Great opportunity for early-career developers to learn and grow with our mentorship program.',
    skills: ['JavaScript', 'HTML', 'CSS', 'React'],
    experienceRequired: 0,
    location: 'Austin, TX',
    salary: '$70,000 - $90,000',
    type: 'full-time',
    postedAt: new Date('2024-01-21'),
    isActive: true,
  },
  {
    id: 'job-6',
    employerId: 'employer-2',
    employerName: 'StartupXYZ',
    title: 'Mobile App Developer',
    description: 'Build our next-generation mobile application using React Native.',
    skills: ['React Native', 'TypeScript', 'iOS', 'Android', 'Firebase'],
    experienceRequired: 2,
    location: 'Los Angeles, CA',
    salary: '$110,000 - $140,000',
    type: 'full-time',
    postedAt: new Date('2024-01-23'),
    isActive: true,
  },
];

export const mockApplications: JobApplication[] = [
  {
    id: 'app-1',
    jobId: 'job-2',
    userId: 'seeker-1',
    appliedAt: new Date('2024-01-24'),
    status: 'pending',
  },
];

// Available skills for autocomplete/selection
export const availableSkills = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'Ruby', 'PHP',
  'React', 'Vue.js', 'Angular', 'Svelte', 'Next.js', 'Node.js', 'Express', 'Django', 'Flask', 'Spring',
  'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch',
  'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform',
  'HTML', 'CSS', 'Tailwind', 'SASS', 'Bootstrap',
  'Git', 'Linux', 'REST API', 'GraphQL', 'Microservices',
  'React Native', 'Flutter', 'iOS', 'Android', 'Swift', 'Kotlin',
  'Machine Learning', 'TensorFlow', 'PyTorch', 'Data Science', 'AI',
  'Agile', 'Scrum', 'CI/CD', 'DevOps', 'Testing', 'Firebase',
];