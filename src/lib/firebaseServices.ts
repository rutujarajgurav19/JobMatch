import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  setDoc,
  getDoc
} from 'firebase/firestore';
import { db } from './firebase';
import type { Job, User, JobSeekerProfile } from '../types/job-portal';

// Jobs Collection
export const getJobs = async (): Promise<Job[]> => {
  try {
    const jobsRef = collection(db, 'jobs');
    const q = query(jobsRef, orderBy('postedAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        employerId: data.employerId || '',
        employerName: data.employerName || '',
        title: data.title || '',
        description: data.description || '',
        skills: data.skills || [],
        experienceRequired: data.experienceRequired || 0,
        location: data.location || '',
        salary: data.salary,
        type: data.type || 'full-time',
        postedAt: data.postedAt?.toDate?.() || new Date(data.postedAt || Date.now()),
        isActive: data.isActive ?? true
      } as Job;
    });
  } catch (error) {
    console.error('Error getting jobs:', error);
    return [];
  }
};

export const addJob = async (jobData: Omit<Job, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, 'jobs'), {
      ...jobData,
      createdAt: new Date()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding job:', error);
    throw error;
  }
};

export const updateJob = async (jobId: string, jobData: Partial<Job>) => {
  try {
    const jobRef = doc(db, 'jobs', jobId);
    await updateDoc(jobRef, jobData);
  } catch (error) {
    console.error('Error updating job:', error);
    throw error;
  }
};

export const deleteJob = async (jobId: string) => {
  try {
    await deleteDoc(doc(db, 'jobs', jobId));
  } catch (error) {
    console.error('Error deleting job:', error);
    throw error;
  }
};

// Users Collection
export const getUsers = async () => {
  try {
    const usersRef = collection(db, 'users');
    const snapshot = await getDocs(usersRef);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as User[];
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
};

export const addUser = async (userData: Omit<User, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, 'users'), userData);
    return docRef.id;
  } catch (error) {
    console.error('Error adding user:', error);
    throw error;
  }
};

export const getUserByEmail = async (email: string) => {
  try {
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('email', '==', email));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const doc = snapshot.docs[0];
      return { id: doc.id, ...doc.data() } as User;
    }
    return null;
  } catch (error) {
    console.error('Error getting user by email:', error);
    return null;
  }
};

// Applications Collection
export const applyForJob = async (applicationData: {
  jobId: string;
  userId: string;
  coverLetter?: string;
}) => {
  try {
    const docRef = await addDoc(collection(db, 'applications'), {
      ...applicationData,
      appliedAt: new Date(),
      status: 'pending'
    });
    return docRef.id;
  } catch (error) {
    console.error('Error applying for job:', error);
    throw error;
  }
};

export const getApplicationsForJob = async (jobId: string) => {
  try {
    const applicationsRef = collection(db, 'applications');
    const q = query(applicationsRef, where('jobId', '==', jobId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      appliedAt: doc.data().appliedAt?.toDate?.() || new Date(doc.data().appliedAt)
    }));
  } catch (error) {
    console.error('Error getting applications for job:', error);
    return [];
  }
};

export const getApplicationsByUser = async (userId: string) => {
  try {
    const applicationsRef = collection(db, 'applications');
    const q = query(applicationsRef, where('userId', '==', userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      appliedAt: doc.data().appliedAt?.toDate?.() || new Date(doc.data().appliedAt)
    }));
  } catch (error) {
    console.error('Error getting applications by user:', error);
    return [];
  }
};

// Profiles Collection
export const saveProfile = async (profile: JobSeekerProfile) => {
  try {
    const profileRef = doc(db, 'profiles', profile.userId);
    await setDoc(profileRef, {
      ...profile,
      updatedAt: new Date()
    });
  } catch (error) {
    console.error('Error saving profile:', error);
    throw error;
  }
};

export const getProfile = async (userId: string): Promise<JobSeekerProfile | null> => {
  try {
    const profileRef = doc(db, 'profiles', userId);
    const profileSnap = await getDoc(profileRef);
    if (profileSnap.exists()) {
      return {
        userId: profileSnap.id,
        ...profileSnap.data()
      } as JobSeekerProfile;
    }
    return null;
  } catch (error) {
    console.error('Error getting profile:', error);
    return null;
  }
};

export const getAllProfiles = async (): Promise<JobSeekerProfile[]> => {
  try {
    const profilesRef = collection(db, 'profiles');
    const snapshot = await getDocs(profilesRef);
    return snapshot.docs.map(doc => ({
      userId: doc.id,
      ...doc.data()
    })) as JobSeekerProfile[];
  } catch (error) {
    console.error('Error getting all profiles:', error);
    return [];
  }
};
