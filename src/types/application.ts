export interface Experience {
  title: string;
  company: string;
  dates: string;
  responsibilities: string[];
  relevanceScore?: number;
}

export interface Education {
  degree: string;
  school: string;
  year: string;
}

export interface Profile {
  name: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  experience: Experience[];
  skills: string[];
  education: Education[];
}

export interface JobPosting {
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  keywords: string[];
}

export interface MatchResult {
  matchScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  relevantExperience: Experience[];
  skillsGap: string[];
  recommendations: string[];
}

export interface GeneratedDocuments {
  resume: string;
  coverLetter: string;
  linkedinOptimization: string;
  gapAnalysis: string;
}

export interface ApplicationTracking {
  id: string;
  company: string;
  position: string;
  dateApplied: string;
  status: 'applied' | 'interviewing' | 'offered' | 'rejected' | 'accepted';
  notes: string;
}

export interface SavedProfile {
  id: string;
  name: string;
  profile: Profile;
  savedAt: string;
}
