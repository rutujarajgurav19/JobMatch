import { supabase } from './supabase';
import type { Job, User, JobSeekerProfile, EmployerProfile, JobApplication, ContactData, FeedbackData } from '../types/job-portal';

// Jobs Table
export const getJobs = async (): Promise<Job[]> => {
  try {
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .order('posted_at', { ascending: false });

    if (error) throw error;

    return data.map(job => ({
      id: job.id,
      employerId: job.employer_id || '',
      employerName: job.employer_name || '',
      title: job.title || '',
      description: job.description || '',
      skills: job.skills || [],
      experienceRequired: job.experience_required || 0,
      location: job.location || '',
      salary: job.salary,
      type: job.type || 'full-time',
      postedAt: new Date(job.posted_at),
      isActive: job.is_active ?? true
    })) as Job[];
  } catch (error) {
    console.error('Error getting jobs:', error);
    return [];
  }
};

export const addJob = async (jobData: Omit<Job, 'id'>) => {
  try {
    const { data, error } = await supabase
      .from('jobs')
      .insert({
        employer_id: jobData.employerId,
        employer_name: jobData.employerName,
        title: jobData.title,
        description: jobData.description,
        skills: jobData.skills,
        experience_required: jobData.experienceRequired,
        location: jobData.location,
        salary: jobData.salary,
        type: jobData.type,
        posted_at: jobData.postedAt.toISOString(),
        is_active: jobData.isActive
      })
      .select()
      .single();

    if (error) throw error;
    return data.id;
  } catch (error) {
    console.error('Error adding job:', error);
    throw error;
  }
};

export const updateJob = async (jobId: string, jobData: Partial<Job>) => {
  try {
    const updateData: any = {};
    if (jobData.title) updateData.title = jobData.title;
    if (jobData.description) updateData.description = jobData.description;
    if (jobData.skills) updateData.skills = jobData.skills;
    if (jobData.experienceRequired) updateData.experience_required = jobData.experienceRequired;
    if (jobData.location) updateData.location = jobData.location;
    if (jobData.salary !== undefined) updateData.salary = jobData.salary;
    if (jobData.type) updateData.type = jobData.type;
    if (jobData.isActive !== undefined) updateData.is_active = jobData.isActive;

    const { error } = await supabase
      .from('jobs')
      .update(updateData)
      .eq('id', jobId);

    if (error) throw error;
  } catch (error) {
    console.error('Error updating job:', error);
    throw error;
  }
};

export const deleteJob = async (jobId: string) => {
  try {
    const { error } = await supabase
      .from('jobs')
      .delete()
      .eq('id', jobId);

    if (error) throw error;
  } catch (error) {
    console.error('Error deleting job:', error);
    throw error;
  }
};

// Users Table
export const getUsers = async () => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*');

    if (error) throw error;

    return data.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: new Date(user.created_at)
    })) as User[];
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
};

export const addUser = async (userData: User) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .insert({
        id: userData.id,
        name: userData.name,
        email: userData.email,
        role: userData.role,
        created_at: userData.createdAt.toISOString()
      })
      .select()
      .single();

    if (error) throw error;
    return data.id;
  } catch (error) {
    console.error('Error adding user:', error);
    throw error;
  }
};

export const getUserByEmail = async (email: string) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (error) throw error;

    if (!data) return null;

    return {
      id: data.id,
      name: data.name,
      email: data.email,
      role: data.role,
      createdAt: new Date(data.created_at)
    } as User;
  } catch (error) {
    console.error('Error getting user by email:', error);
    return null;
  }
};

// Applications Table
export const applyForJob = async (applicationData: {
  jobId: string;
  userId: string;
  coverLetter?: string;
}) => {
  try {
    const { data, error } = await supabase
      .from('applications')
      .insert({
        job_id: applicationData.jobId,
        user_id: applicationData.userId,
        cover_letter: applicationData.coverLetter,
        applied_at: new Date().toISOString(),
        status: 'pending'
      })
      .select()
      .single();

    if (error) throw error;
    return data.id;
  } catch (error) {
    console.error('Error applying for job:', error);
    throw error;
  }
};

export const getApplicationsForJob = async (jobId: string) => {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('job_id', jobId);

    if (error) throw error;

    return data.map(app => ({
      id: app.id,
      jobId: app.job_id,
      userId: app.user_id,
      coverLetter: app.cover_letter,
      appliedAt: new Date(app.applied_at),
      status: app.status
    }));
  } catch (error) {
    console.error('Error getting applications for job:', error);
    return [];
  }
};

export const getApplicationsByUser = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;

    return data.map(app => ({
      id: app.id,
      jobId: app.job_id,
      userId: app.user_id,
      coverLetter: app.cover_letter,
      appliedAt: new Date(app.applied_at),
      status: app.status
    }));
  } catch (error) {
    console.error('Error getting applications by user:', error);
    return [];
  }
};

export const getAllApplications = async (): Promise<JobApplication[]> => {
  try {
    const { data, error } = await supabase
      .from('applications')
      .select('*');

    if (error) throw error;

    return data.map(app => ({
      id: app.id,
      jobId: app.job_id,
      userId: app.user_id,
      coverLetter: app.cover_letter,
      appliedAt: new Date(app.applied_at),
      status: app.status
    }));
  } catch (error) {
    console.error('Error getting all applications:', error);
    return [];
  }
};

export const updateApplicationStatus = async (applicationId: string, status: string) => {
  try {
    const { error } = await supabase
      .from('applications')
      .update({ status })
      .eq('id', applicationId);

    if (error) throw error;
  } catch (error) {
    console.error('Error updating application status:', error);
    throw error;
  }
};

// Profiles Table
export const saveProfile = async (profile: JobSeekerProfile) => {
  try {
    const { error } = await supabase
      .from('profiles')
      .upsert({
        user_id: profile.userId,
        skills: profile.skills,
        experience: profile.experience,
        location: profile.location,
        bio: profile.bio,
        desired_role: profile.desiredRole,
        resume_url: profile.resumeUrl,
        education: profile.education,
        certifications: profile.certifications,
        languages: profile.languages,
        updated_at: new Date().toISOString()
      });

    if (error) throw error;
  } catch (error) {
    console.error('Error saving profile:', error);
    throw error;
  }
};

export const getProfile = async (userId: string): Promise<JobSeekerProfile | null> => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) throw error;

    if (!data) return null;

    return {
      userId: data.user_id,
      skills: data.skills || [],
      experience: data.experience || 0,
      location: data.location || '',
      bio: data.bio || '',
      desiredRole: data.desired_role || '',
      resumeUrl: data.resume_url,
      education: data.education,
      certifications: data.certifications,
      languages: data.languages
    } as JobSeekerProfile;
  } catch (error) {
    console.error('Error getting profile:', error);
    return null;
  }
};

export const getAllProfiles = async (): Promise<JobSeekerProfile[]> => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*');

    if (error) throw error;

    return data.map(profile => ({
      userId: profile.user_id,
      skills: profile.skills || [],
      experience: profile.experience || 0,
      location: profile.location || '',
      bio: profile.bio || '',
      desiredRole: profile.desired_role || ''
    })) as JobSeekerProfile[];
  } catch (error) {
    console.error('Error getting all profiles:', error);
    return [];
  }
};

// File Upload
export const uploadResume = async (file: File, userId: string): Promise<string | null> => {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}_${Date.now()}.${fileExt}`;
    const filePath = fileName;

    const { data, error } = await supabase.storage
      .from('resumes')
      .upload(filePath, file);

    if (error) throw error;

    const { data: { publicUrl } } = supabase.storage
      .from('resumes')
      .getPublicUrl(filePath);

    return publicUrl;
  } catch (error) {
    console.error('Error uploading resume:', error);
    return null;
  }
};

// Employer Profile functions
export const saveEmployerProfile = async (profile: EmployerProfile) => {
  try {
    const { error } = await supabase
      .from('employer_profiles')
      .upsert({
        user_id: profile.userId,
        company_name: profile.companyName,
        company_size: profile.companySize,
        industry: profile.industry,
        website: profile.website,
        description: profile.description,
        location: profile.location,
        hiring_contact: profile.hiringContact,
        updated_at: new Date().toISOString()
      });

    if (error) throw error;
  } catch (error) {
    console.error('Error saving employer profile:', error);
    throw error;
  }
};

export const getEmployerProfile = async (userId: string): Promise<EmployerProfile | null> => {
  try {
    const { data, error } = await supabase
      .from('employer_profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) throw error;

    if (!data) return null;

    return {
      userId: data.user_id,
      companyName: data.company_name,
      companySize: data.company_size,
      industry: data.industry,
      website: data.website || '',
      description: data.description || '',
      location: data.location,
      hiringContact: data.hiring_contact || ''
    } as EmployerProfile;
  } catch (error) {
    console.error('Error getting employer profile:', error);
    return null;
  }
};

export const getAllEmployerProfiles = async (): Promise<EmployerProfile[]> => {
  try {
    const { data, error } = await supabase
      .from('employer_profiles')
      .select('*');

    if (error) throw error;

    return data.map(profile => ({
      userId: profile.user_id,
      companyName: profile.company_name,
      companySize: profile.company_size,
      industry: profile.industry,
      website: profile.website || '',
      description: profile.description || '',
      location: profile.location,
      hiringContact: profile.hiring_contact || ''
    })) as EmployerProfile[];
  } catch (error) {
    console.error('Error getting all employer profiles:', error);
    return [];
  }
};

// Contact & Feedback Services
export const insertContact = async (contactData: ContactData) => {
  try {
    const { data, error } = await supabase
      .from('contacts')
      .insert({
        name: contactData.name,
        email: contactData.email,
        subject: contactData.subject,
        message: contactData.message,
        ...(contactData.userId && { user_id: contactData.userId }),
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error inserting contact:', error);
    throw error;
  }
};

export const getContacts = async () => {
  const { data, error } = await supabase
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
};

export const insertFeedback = async (feedbackData: FeedbackData) => {
  try {
    const { data, error } = await supabase
      .from('feedback')
      .insert({
        name: feedbackData.name,
        email: feedbackData.email,
        rating: feedbackData.rating,
        comments: feedbackData.comments,
        page_type: feedbackData.pageType || 'general',
        user_id: feedbackData.userId,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error inserting feedback:', error);
    throw error;
  }
};

export const getFeedback = async () => {
  const { data, error } = await supabase
    .from('feedback')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
};



