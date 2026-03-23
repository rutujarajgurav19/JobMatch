import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Job, User, UserRole, JobSeekerProfile, JobApplication, EmployerProfile } from '@/types/job-portal';
import { supabase } from '@/lib/supabase';
import { getJobs, addJob as addJobService, updateJob, deleteJob as deleteJobService, getUsers, addUser, applyForJob as applyForJobService, getApplicationsForJob as getApplicationsForJobService, getApplicationsByUser, saveProfile, getProfile as getProfileService, getAllProfiles, getUserByEmail, getAllApplications, updateApplicationStatus as updateAppStatus, saveEmployerProfile, getEmployerProfile } from '@/lib/supabaseServices';


interface JobPortalContextType {
  // State
  jobs: Job[];
  users: User[];
  profiles: JobSeekerProfile[];
  applications: JobApplication[];
  currentUser: User | null;
  isAuthenticated: boolean;
  loading: boolean;

  // Auth actions
  login: (email: string, password: string, role: UserRole) => Promise<{success: boolean, error?: string}>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<{success: boolean, error?: string}>;
  logout: () => void;

  // Job actions
  addJob: (job: Omit<Job, 'id'>) => Promise<string>;
  updateJob: (jobId: string, job: Partial<Job>) => Promise<void>;
  deleteJob: (jobId: string) => Promise<void>;

  // Application actions
  applyForJob: (jobId: string, coverLetter?: string) => Promise<string>;
  getApplicationsForJob: (jobId: string) => Promise<JobApplication[]>;
  updateApplicationStatus: (applicationId: string, status: JobApplication['status']) => Promise<void>;

  // Profile actions
  updateProfile: (profile: JobSeekerProfile) => Promise<void>;
  getProfile: (userId: string) => Promise<JobSeekerProfile | null>;

  // Employer profile actions
  getEmployerProfile: (userId: string) => Promise<EmployerProfile | null>;
  updateEmployerProfile: (profile: EmployerProfile) => Promise<void>;


  // Application actions
  getUserApplications: (userId: string) => Promise<any[]>;
  hasApplied: (jobId: string) => boolean;
}

const JobPortalContext = createContext<JobPortalContextType | undefined>(undefined);

export function JobPortalProvider({ children }: { children: React.ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [profiles, setProfiles] = useState<JobSeekerProfile[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = currentUser !== null;

  // Load data from Firebase on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const [jobsData, usersData, profilesData, applicationsData] = await Promise.all([
          getJobs(),
          getUsers(),
          getAllProfiles(),
          getAllApplications()
        ]);
        setJobs(jobsData);
        setUsers(usersData);
        setProfiles(profilesData);
        setApplications(applicationsData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Auth functions
  const login = useCallback(async (email: string, password: string, role: UserRole): Promise<{success: boolean, error?: string}> => {
    try {
      // Dev bypass FIRST - always try seeded
      const user = await getUserByEmail(email);
      if (user && user.role === role && password === 'pass123') {
        console.log('Dev bypass login for:', email);
        setCurrentUser(user);
        return { success: true };
      }

      // Skip real auth if seeded user exists
      if (user) {
        return { success: false, error: 'Invalid password. Check your email and password.' };
      }

      // Real Supabase auth
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });


      if (error) {
        console.error('Login error:', error);
        return { success: false, error: 'Invalid credentials. Please try again.' };
      }


      if (data.user) {
        // Get user from our users table
        const user = await getUserByEmail(email);
        if (user) {
          if (user.role === role) {
            setCurrentUser(user);
            return { success: true };
          } else {
            const roleNames = {
              job_seeker: 'Job Seeker',
              employer: 'Employer',
              admin: 'Admin'
            };
            return { success: false, error: `You are registered as a ${roleNames[user.role]}. Please login as ${roleNames[user.role]}.` };
          }
        } else {
          return { success: false, error: 'User not found. Please register first.' };
        }
      }

      return { success: false, error: 'Invalid credentials. Please try again.' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'An error occurred. Please try again.' };
    }
  }, []);

  const register = useCallback(async (name: string, email: string, password: string, role: UserRole): Promise<{success: boolean, error?: string}> => {
    console.log('Starting registration for:', email, role);
    try {
      // First check if user already exists in our users table
      console.log('Checking existing user...');
      const existingUser = await getUserByEmail(email);
      if (existingUser) {
        console.log('User already exists');
        return { success: false, error: 'User already registered' };
      }

      // Create auth user in Supabase
      console.log('Creating auth user...');
      const { data, error } = await supabase.auth.signUp({
        email,
        password
      });

      console.log('Auth response:', { data, error });

      if (error) {
        console.error('Registration error:', error);
        if (error.message.includes('rate limit')) {
          return { success: false, error: 'Too many registration attempts. Please wait a few minutes before trying again, or use a different email address.' };
        }
        return { success: false, error: error.message };
      }

      if (data.user) {
        console.log('Auth user created, adding to users table...');
        console.log('Auth user ID:', data.user.id);
        console.log('Full user object:', data.user);
        // Add user to our users table
        const newUserId = await addUser({
          id: data.user.id,
          name,
          email,
          role,
          createdAt: new Date()
        });

        const user = { id: newUserId, name, email, role, createdAt: new Date() };
        setUsers(prev => [...prev, user]);
        setCurrentUser(user);
        console.log('Registration successful');
        return { success: true };
      }

      console.log('No user data from auth');
      return { success: false, error: 'Registration failed. Please try again.' };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'An error occurred during registration. Please try again.' };
    }
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  // Job functions
  const addJob = useCallback(async (jobData: Omit<Job, 'id'>): Promise<string> => {
    try {
      const jobId = await addJobService(jobData);
      const newJob = { ...jobData, id: jobId };
      setJobs(prev => [...prev, newJob]);
      return jobId;
    } catch (error) {
      console.error('Error adding job:', error);
      throw error;
    }
  }, []);

  const updateJob = useCallback(async (jobId: string, jobData: Partial<Job>): Promise<void> => {
    try {
      await updateJob(jobId, jobData);
      setJobs(prev => prev.map(job =>
        job.id === jobId ? { ...job, ...jobData } : job
      ));
    } catch (error) {
      console.error('Error updating job:', error);
      throw error;
    }
  }, []);

  const deleteJob = useCallback(async (jobId: string): Promise<void> => {
    try {
      await deleteJobService(jobId);
      setJobs(prev => prev.filter(job => job.id !== jobId));
    } catch (error) {
      console.error('Error deleting job:', error);
      throw error;
    }
  }, []);

  // Application functions
  const applyForJob = useCallback(async (jobId: string, coverLetter?: string): Promise<string> => {
    try {
      if (!currentUser) throw new Error('User not authenticated');

      const applicationId = await applyForJobService({
        jobId,
        userId: currentUser.id,
        coverLetter
      });

      return applicationId;
    } catch (error) {
      console.error('Error applying for job:', error);
      throw error;
    }
  }, [currentUser]);

  const getApplicationsForJob = useCallback(async (jobId: string): Promise<JobApplication[]> => {
    return await getApplicationsForJobService(jobId);
  }, []);

  // Profile functions
  const updateProfile = useCallback(async (profile: JobSeekerProfile): Promise<void> => {
    try {
      await saveProfile(profile);
      setProfiles(prev => {
        const existingIndex = prev.findIndex(p => p.userId === profile.userId);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = profile;
          return updated;
        } else {
          return [...prev, profile];
        }
      });
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  }, []);

  const getProfile = useCallback(async (userId: string): Promise<JobSeekerProfile | null> => {
    return await getProfileService(userId);
  }, []);

  const getUserApplications = useCallback(async (userId: string) => {
    return await getApplicationsByUser(userId);
  }, []);

  // Employer profile actions
  const getEmployerProfile = useCallback(async (userId: string) => {
    return await getEmployerProfile(userId);
  }, []); 

  const updateEmployerProfile = useCallback(async (profile: EmployerProfile) => {
    await saveEmployerProfile(profile);
  }, []);



  const hasApplied = useCallback((jobId: string): boolean => {
    if (!currentUser) return false;
    return applications.some(
      app => app.jobId === jobId && app.userId === currentUser.id
    );
  }, [currentUser, applications]);

  const updateApplicationStatus = useCallback(async (applicationId: string, status: JobApplication['status']) => {
    try {
      await updateAppStatus(applicationId, status);
    } catch (error) {
      console.error('Error updating application status:', error);
      throw error;
    }
  }, []);

  const value: JobPortalContextType = {
    jobs,
    users,
    profiles,
    applications,
    currentUser,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    addJob,
    updateJob,
    deleteJob,
    applyForJob,
    getApplicationsForJob,
    updateApplicationStatus,
    updateProfile,
    getProfile,
    getUserApplications,
    hasApplied,
    getEmployerProfile,
    updateEmployerProfile
  };


  return (
    <JobPortalContext.Provider value={value}>
      {children}
    </JobPortalContext.Provider>
  );
}

export function useJobPortal() {
  const context = useContext(JobPortalContext);
  if (context === undefined) {
    throw new Error('useJobPortal must be used within a JobPortalProvider');
  }
  return context;
}
