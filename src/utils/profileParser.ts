import type { Profile, Experience, Education } from '../types/application';

export function parseProfile(text: string): Profile {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line);

  const profile: Profile = {
    name: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    experience: [],
    skills: [],
    education: []
  };

  let currentSection = '';
  let currentExperience: Partial<Experience> | null = null;
  let summaryLines: string[] = [];
  let currentEducation: Partial<Education> | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const upperLine = line.toUpperCase();

    if (!profile.name && line.length > 0 && !line.includes('@') && !line.includes('(')) {
      profile.name = line;
      continue;
    }

    if (line.includes('@') && !profile.email) {
      profile.email = line;
      continue;
    }

    if (line.match(/\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/)) {
      profile.phone = line;
      continue;
    }

    if (upperLine === 'SUMMARY' || upperLine === 'SUMMARY:' || upperLine === 'ABOUT' || upperLine === 'ABOUT:') {
      currentSection = 'summary';
      continue;
    }

    if (upperLine === 'EXPERIENCE' || upperLine === 'EXPERIENCE:' || upperLine === 'WORK EXPERIENCE' || upperLine === 'WORK EXPERIENCE:') {
      currentSection = 'experience';
      if (summaryLines.length > 0) {
        profile.summary = summaryLines.join(' ');
        summaryLines = [];
      }
      continue;
    }

    if (upperLine === 'SKILLS' || upperLine === 'SKILLS:' || upperLine === 'TECHNICAL SKILLS' || upperLine === 'TECHNICAL SKILLS:') {
      currentSection = 'skills';
      if (currentExperience) {
        profile.experience.push(currentExperience as Experience);
        currentExperience = null;
      }
      continue;
    }

    if (upperLine === 'EDUCATION' || upperLine === 'EDUCATION:') {
      currentSection = 'education';
      if (currentExperience) {
        profile.experience.push(currentExperience as Experience);
        currentExperience = null;
      }
      continue;
    }

    if (currentSection === 'summary') {
      if (!line.toUpperCase().includes('EXPERIENCE') && !line.toUpperCase().includes('SKILLS')) {
        summaryLines.push(line);
      }
    }

    if (currentSection === 'experience') {
      if (line.includes('|')) {
        if (currentExperience && currentExperience.title) {
          profile.experience.push(currentExperience as Experience);
        }

        const parts = line.split('|').map(p => p.trim());
        currentExperience = {
          title: parts[0] || '',
          company: parts[1] || '',
          dates: parts[2] || '',
          responsibilities: []
        };
      } else if (line.startsWith('-') || line.startsWith('•')) {
        if (currentExperience) {
          const responsibility = line.replace(/^[-•]\s*/, '');
          if (!currentExperience.responsibilities) {
            currentExperience.responsibilities = [];
          }
          currentExperience.responsibilities.push(responsibility);
        }
      } else if (currentExperience && line.length > 20 && !line.includes('|')) {
        if (!currentExperience.responsibilities) {
          currentExperience.responsibilities = [];
        }
        currentExperience.responsibilities.push(line);
      }
    }

    if (currentSection === 'skills') {
      const skillsList = line.split(/[,;]/).map(s => s.trim()).filter(s => s && s.length > 1);
      profile.skills.push(...skillsList);
    }

    if (currentSection === 'education') {
      if (line.includes(',') && (line.toLowerCase().includes('bachelor') || line.toLowerCase().includes('master') || line.toLowerCase().includes('university') || line.toLowerCase().includes('college'))) {
        const parts = line.split(',').map(p => p.trim());
        const edu: Education = {
          degree: parts[0] || '',
          school: parts[1] || '',
          year: parts[2] || ''
        };
        profile.education.push(edu);
      }
    }
  }

  if (currentExperience && currentExperience.title) {
    profile.experience.push(currentExperience as Experience);
  }

  if (summaryLines.length > 0 && !profile.summary) {
    profile.summary = summaryLines.join(' ');
  }

  if (!profile.location) {
    const locationPattern = /([A-Z][a-z]+(?:\s[A-Z][a-z]+)*,?\s*[A-Z]{2})/;
    const locationMatch = text.match(locationPattern);
    if (locationMatch) {
      profile.location = locationMatch[1];
    }
  }

  return profile;
}

export function validateProfile(profile: Profile): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!profile.name || profile.name.length < 2) {
    errors.push('Name is required');
  }

  if (!profile.email || !profile.email.includes('@')) {
    errors.push('Valid email is required');
  }

  if (!profile.summary || profile.summary.length < 50) {
    errors.push('Summary should be at least 50 characters');
  }

  if (profile.experience.length === 0) {
    errors.push('At least one work experience is required');
  }

  if (profile.skills.length < 3) {
    errors.push('At least 3 skills are required');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}
