import type { JobPosting } from '../types/application';

export function parseJobDescription(text: string): JobPosting {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line);

  const job: JobPosting = {
    title: '',
    company: '',
    location: '',
    description: '',
    requirements: [],
    responsibilities: [],
    keywords: []
  };

  let currentSection = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const upperLine = line.toUpperCase();

    if (i === 0 && !line.includes(':')) {
      job.title = line;
      continue;
    }

    if (line.toLowerCase().startsWith('company:')) {
      job.company = line.split(':')[1].trim();
      continue;
    }

    if (line.toLowerCase().startsWith('location:')) {
      job.location = line.split(':')[1].trim();
      continue;
    }

    if (upperLine.includes('RESPONSIBILITIES') || upperLine.includes('WHAT YOU')) {
      currentSection = 'responsibilities';
      continue;
    }

    if (upperLine.includes('REQUIREMENTS') || upperLine.includes('QUALIFICATIONS') ||
        upperLine.includes('YOU HAVE') || upperLine.includes('MUST HAVE')) {
      currentSection = 'requirements';
      continue;
    }

    if (upperLine.includes('PREFERRED') || upperLine.includes('NICE TO HAVE') ||
        upperLine.includes('BONUS')) {
      currentSection = 'preferred';
      continue;
    }

    if (currentSection === 'responsibilities' && (line.startsWith('-') || line.startsWith('•'))) {
      job.responsibilities.push(line.replace(/^[-•]\s*/, ''));
    }

    if ((currentSection === 'requirements' || currentSection === 'preferred') &&
        (line.startsWith('-') || line.startsWith('•'))) {
      job.requirements.push(line.replace(/^[-•]\s*/, ''));
    }

    if (!currentSection && !job.company && line.includes('Company:')) {
      job.company = line.split('Company:')[1].trim();
    }
  }

  if (!job.title) {
    const titleMatch = text.match(/^([A-Z][^:\n]{5,80})/m);
    if (titleMatch) {
      job.title = titleMatch[1].trim();
    }
  }

  if (!job.company) {
    const companyMatch = text.match(/(?:Company|Organization|Employer)[:\s]+([A-Z][^\n]{2,50})/i);
    if (companyMatch) {
      job.company = companyMatch[1].trim();
    }
  }

  job.description = text;
  job.keywords = extractKeywords(text);

  return job;
}

export function extractKeywords(text: string): string[] {
  const commonWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
    'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been',
    'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
    'should', 'could', 'can', 'may', 'might', 'must', 'shall', 'this',
    'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they',
    'our', 'your', 'their', 'its', 'who', 'what', 'when', 'where', 'why',
    'how', 'all', 'each', 'every', 'both', 'few', 'more', 'most', 'other',
    'some', 'such', 'than', 'too', 'very', 'work', 'working', 'experience',
    'years', 'ability', 'skills', 'knowledge', 'team', 'company'
  ]);

  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s+#.-]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 2 && !commonWords.has(word));

  const wordFreq = new Map<string, number>();
  words.forEach(word => {
    wordFreq.set(word, (wordFreq.get(word) || 0) + 1);
  });

  const keywords = Array.from(wordFreq.entries())
    .filter(([_, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 30)
    .map(([word]) => word);

  const techTerms = text.match(/\b[A-Z][a-z]*(?:\.[A-Z][a-z]*)*\b/g) || [];
  const uniqueTech = [...new Set(techTerms.filter(term => term.length > 2))];

  return [...new Set([...keywords, ...uniqueTech.map(t => t.toLowerCase())])].slice(0, 50);
}

export function validateJobPosting(job: JobPosting): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!job.title || job.title.length < 3) {
    errors.push('Job title is required');
  }

  if (!job.company || job.company.length < 2) {
    errors.push('Company name is required');
  }

  if (job.requirements.length === 0 && job.responsibilities.length === 0) {
    errors.push('Job description seems incomplete');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}
