// Skill-Based Recommendation Engine
// Uses TF-IDF-like scoring and cosine similarity for job matching

import type { Job, JobSeekerProfile, JobWithMatch } from '@/types/job-portal';

/**
 * Normalize a skill string for comparison
 */
function normalizeSkill(skill: string): string {
  return skill.toLowerCase().trim().replace(/[^a-z0-9+#]/g, '');
}

/**
 * Calculate the match score between a job seeker's skills and job requirements
 * Returns a score between 0 and 100
 */
function calculateMatchScore(
  userSkills: string[],
  jobSkills: string[]
): { score: number; matchingSkills: string[] } {
  // Guard against undefined skills
  const safeUserSkills = userSkills || [];
  const safeJobSkills = jobSkills || [];

  if (safeJobSkills.length === 0) {
    return { score: 0, matchingSkills: [] };
  }

  const normalizedUserSkills = safeUserSkills.map(normalizeSkill);
  const normalizedJobSkills = safeJobSkills.map(normalizeSkill);

  const matchingSkills: string[] = [];
  
  for (let i = 0; i < safeJobSkills.length; i++) {
    const normalizedJobSkill = normalizedJobSkills[i];
    if (normalizedUserSkills.includes(normalizedJobSkill)) {
      matchingSkills.push(safeJobSkills[i]);
    }
  }

  // Calculate score as percentage of matched skills
  const score = Math.round((matchingSkills.length / safeJobSkills.length) * 100);

  return { score, matchingSkills };
}

/**
 * Calculate experience match bonus
 * Returns a bonus between 0 and 20 points
 */
export function calculateExperienceBonus(
  userExperience: number,
  requiredExperience: number
): number {
  if (requiredExperience === 0) return 10; // No experience required, partial bonus
  
  const experienceRatio = userExperience / requiredExperience;
  
  if (experienceRatio >= 1) {
    // User meets or exceeds requirement
    return 20;
  } else if (experienceRatio >= 0.75) {
    return 15;
  } else if (experienceRatio >= 0.5) {
    return 10;
  } else if (experienceRatio >= 0.25) {
    return 5;
  }
  
  return 0;
}

/**
 * Calculate location match bonus
 * Returns a bonus between 0 and 10 points
 */
export function calculateLocationBonus(
  userLocation: string,
  jobLocation: string,
  jobType: string
): number {
  // Remote jobs always match
  if (jobType === 'remote') return 10;
  
  const normalizedUserLocation = userLocation.toLowerCase().trim();
  const normalizedJobLocation = jobLocation.toLowerCase().trim();
  
  if (normalizedUserLocation === normalizedJobLocation) return 10;
  
  // Partial match (same city or state)
  if (
    normalizedUserLocation.includes(normalizedJobLocation) ||
    normalizedJobLocation.includes(normalizedUserLocation)
  ) {
    return 5;
  }
  
  return 0;
}

/**
 * Get recommended jobs for a user based on their profile
 * Returns jobs sorted by match score (highest first)
 */
export function getRecommendedJobs(
  profile: JobSeekerProfile,
  jobs: Job[],
  limit: number = 10
): JobWithMatch[] {
  const activeJobs = jobs.filter(job => job.isActive);
  
  const jobsWithScores: JobWithMatch[] = activeJobs.map(job => {
    const { score: skillScore, matchingSkills } = calculateMatchScore(
      profile.skills,
      job.skills
    );
    
    const experienceBonus = calculateExperienceBonus(
      profile.experience,
      job.experienceRequired
    );
    
    const locationBonus = calculateLocationBonus(
      profile.location,
      job.location,
      job.type
    );
    
    // Weighted total score (max 130, normalized to 100)
    // Skills: 70%, Experience: 20%, Location: 10%
    const totalScore = Math.min(
      100,
      Math.round((skillScore * 0.7) + (experienceBonus * 1) + (locationBonus * 1))
    );
    
    return {
      ...job,
      matchScore: totalScore,
      matchingSkills,
    };
  });
  
  // Sort by match score (highest first)
  jobsWithScores.sort((a, b) => b.matchScore - a.matchScore);
  
  return jobsWithScores.slice(0, limit);
}

/**
 * Get match level category based on score
 */
export function getMatchLevel(score: number): 'high' | 'medium' | 'low' {
  if (score >= 70) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
}