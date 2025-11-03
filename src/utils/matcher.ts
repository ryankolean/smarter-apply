import type { Profile, JobPosting, MatchResult, Experience } from '../types/application';

export function calculateMatch(profile: Profile, job: JobPosting): MatchResult {
  const profileText = `
    ${profile.summary}
    ${profile.skills.join(' ')}
    ${profile.experience.map(exp => `${exp.title} ${exp.company} ${exp.responsibilities.join(' ')}`).join(' ')}
  `.toLowerCase();

  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  job.keywords.forEach(keyword => {
    if (profileText.includes(keyword.toLowerCase())) {
      matchedKeywords.push(keyword);
    } else {
      missingKeywords.push(keyword);
    }
  });

  const requirementKeywords = extractRequirementKeywords(job.requirements);
  requirementKeywords.forEach(keyword => {
    const keyLower = keyword.toLowerCase();
    if (profileText.includes(keyLower) && !matchedKeywords.includes(keyword)) {
      matchedKeywords.push(keyword);
    } else if (!profileText.includes(keyLower) && !missingKeywords.includes(keyword)) {
      missingKeywords.push(keyword);
    }
  });

  const totalKeywords = matchedKeywords.length + missingKeywords.length;
  const matchScore = totalKeywords > 0
    ? Math.round((matchedKeywords.length / totalKeywords) * 100)
    : 0;

  const relevantExperience = rankExperienceByRelevance(profile.experience, job);

  const skillsGap = identifySkillsGap(profile.skills, job);

  const recommendations = generateRecommendations(matchScore, missingKeywords, skillsGap);

  return {
    matchScore,
    matchedKeywords: [...new Set(matchedKeywords)],
    missingKeywords: [...new Set(missingKeywords)].slice(0, 20),
    relevantExperience,
    skillsGap,
    recommendations
  };
}

function extractRequirementKeywords(requirements: string[]): string[] {
  const keywords: string[] = [];
  const techPattern = /\b([A-Z][a-z]*(?:\.[A-Z][a-z]*)*|[A-Z]{2,})\b/g;

  requirements.forEach(req => {
    const matches = req.match(techPattern);
    if (matches) {
      keywords.push(...matches);
    }

    const commonSkills = [
      'react', 'angular', 'vue', 'node', 'python', 'java', 'javascript',
      'typescript', 'aws', 'azure', 'gcp', 'docker', 'kubernetes',
      'sql', 'nosql', 'mongodb', 'postgresql', 'redis', 'git',
      'agile', 'scrum', 'ci/cd', 'api', 'rest', 'graphql', 'microservices'
    ];

    commonSkills.forEach(skill => {
      if (req.toLowerCase().includes(skill)) {
        keywords.push(skill);
      }
    });
  });

  return [...new Set(keywords)];
}

function rankExperienceByRelevance(experiences: Experience[], job: JobPosting): Experience[] {
  const jobKeywords = [...job.keywords, ...job.title.toLowerCase().split(' ')];

  const rankedExperiences = experiences.map(exp => {
    const expText = `
      ${exp.title}
      ${exp.company}
      ${exp.responsibilities.join(' ')}
    `.toLowerCase();

    let matches = 0;
    jobKeywords.forEach(keyword => {
      if (expText.includes(keyword.toLowerCase())) {
        matches++;
      }
    });

    const relevanceScore = jobKeywords.length > 0
      ? Math.round((matches / jobKeywords.length) * 100)
      : 0;

    return {
      ...exp,
      relevanceScore
    };
  });

  return rankedExperiences.sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0));
}

function identifySkillsGap(profileSkills: string[], job: JobPosting): string[] {
  const profileSkillsLower = profileSkills.map(s => s.toLowerCase());
  const gap: string[] = [];

  job.requirements.forEach(req => {
    const reqLower = req.toLowerCase();
    const hasSkill = profileSkillsLower.some(skill => reqLower.includes(skill) || skill.includes(reqLower.split(' ')[0]));

    if (!hasSkill) {
      const skillMatch = req.match(/\b([A-Z][a-z]+(?:\s[A-Z][a-z]+){0,2}|[A-Z]{2,})\b/);
      if (skillMatch) {
        gap.push(skillMatch[1]);
      }
    }
  });

  return [...new Set(gap)].slice(0, 10);
}

function generateRecommendations(score: number, missingKeywords: string[], skillsGap: string[]): string[] {
  const recommendations: string[] = [];

  if (score < 40) {
    recommendations.push('Your profile has limited alignment with this role. Consider applying to positions that better match your background.');
    recommendations.push('Focus on roles where you match at least 50% of the requirements.');
  } else if (score < 60) {
    recommendations.push('You meet some requirements but have skill gaps to address.');
    recommendations.push('Consider taking online courses or working on projects to build missing skills.');
  } else if (score < 80) {
    recommendations.push('Good match! Emphasize your relevant experience in your application.');
    recommendations.push('Address skill gaps by highlighting transferable skills and willingness to learn.');
  } else {
    recommendations.push('Excellent match! You meet most requirements for this role.');
    recommendations.push('Highlight your specific achievements that align with the job responsibilities.');
  }

  if (missingKeywords.length > 0) {
    recommendations.push(`Key terms to potentially add to your resume: ${missingKeywords.slice(0, 5).join(', ')}`);
  }

  if (skillsGap.length > 0) {
    recommendations.push(`Consider developing these skills: ${skillsGap.slice(0, 3).join(', ')}`);
  }

  recommendations.push('Tailor your resume to include exact keywords from the job description.');
  recommendations.push('Quantify your achievements with specific metrics and results.');

  return recommendations;
}
