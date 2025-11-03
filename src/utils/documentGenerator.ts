import type { Profile, JobPosting, MatchResult, GeneratedDocuments } from '../types/application';

export function generateDocuments(
  profile: Profile,
  job: JobPosting,
  match: MatchResult
): GeneratedDocuments {
  return {
    resume: generateResume(profile, job, match),
    coverLetter: generateCoverLetter(profile, job, match),
    linkedinOptimization: generateLinkedInOptimization(profile, job, match),
    gapAnalysis: generateGapAnalysis(profile, job, match)
  };
}

function generateResume(profile: Profile, job: JobPosting, match: MatchResult): string {
  const relevantExp = match.relevantExperience.slice(0, 3);

  return `${profile.name}
${profile.email} | ${profile.phone} | ${profile.location}

PROFESSIONAL SUMMARY
${profile.summary}

Seeking ${job.title} position at ${job.company}. ${match.matchScore}% match with job requirements.

KEY SKILLS
${profile.skills.filter(skill =>
    match.matchedKeywords.some(kw => skill.toLowerCase().includes(kw.toLowerCase()))
  ).slice(0, 15).join(' • ')}

${profile.skills.length > 15 ? profile.skills.slice(15).join(' • ') : ''}

PROFESSIONAL EXPERIENCE

${relevantExp.map(exp => `${exp.title} | ${exp.company} | ${exp.dates}
${exp.relevanceScore ? `Relevance Score: ${exp.relevanceScore}%\n` : ''}${exp.responsibilities.map(r => `• ${r}`).join('\n')}
`).join('\n')}

${profile.experience.length > 3 ? profile.experience.slice(3).map(exp => `${exp.title} | ${exp.company} | ${exp.dates}
${exp.responsibilities.slice(0, 3).map(r => `• ${r}`).join('\n')}
`).join('\n') : ''}

EDUCATION
${profile.education.map(edu => `${edu.degree}, ${edu.school}${edu.year ? `, ${edu.year}` : ''}`).join('\n')}

---
ATS Optimization Score: ${match.matchScore}%
Matched Keywords: ${match.matchedKeywords.length}
This resume has been optimized for "${job.title}" at ${job.company}`;
}

function generateCoverLetter(profile: Profile, job: JobPosting, match: MatchResult): string {
  const topExp = match.relevantExperience[0];
  const keyAchievement = topExp?.responsibilities[0] || 'delivered results in previous roles';

  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return `${profile.name}
${profile.email}
${profile.phone}
${profile.location}

${currentDate}

Hiring Manager
${job.company}
${job.location || ''}

Dear Hiring Manager,

I am writing to express my strong interest in the ${job.title} position at ${job.company}. With my background in ${profile.skills.slice(0, 3).join(', ')}, I am confident that I would be a valuable addition to your team.

${topExp ? `In my current role as ${topExp.title} at ${topExp.company}, I have ${keyAchievement.toLowerCase()}` : 'My professional experience has equipped me with the skills necessary to excel in this position.'} This experience directly aligns with your requirement for ${job.requirements[0]?.toLowerCase() || 'the responsibilities outlined in your job posting'}.

What particularly excites me about this opportunity at ${job.company} is the chance to ${job.responsibilities[0]?.toLowerCase() || 'contribute to your team\'s success'}. My expertise in ${match.matchedKeywords.slice(0, 5).join(', ')} positions me well to make immediate contributions to your team.

Based on my analysis, my profile demonstrates a ${match.matchScore}% match with your requirements, particularly in areas of ${match.matchedKeywords.slice(0, 3).join(', ')}. I am eager to bring this relevant experience to ${job.company} and contribute to your continued success.

I would welcome the opportunity to discuss how my background and skills align with your needs. Thank you for considering my application. I look forward to speaking with you soon about this exciting opportunity.

Sincerely,
${profile.name}

---
Note: This cover letter has been tailored specifically for the ${job.title} role at ${job.company}.
Match Score: ${match.matchScore}%
Key Skills Highlighted: ${match.matchedKeywords.slice(0, 5).join(', ')}`;
}

function generateLinkedInOptimization(profile: Profile, job: JobPosting, match: MatchResult): string {
  return `LINKEDIN PROFILE OPTIMIZATION GUIDE
Target Role: ${job.title} at ${job.company}

CURRENT HEADLINE:
${profile.name}

OPTIMIZED HEADLINE:
${job.title} | ${profile.skills.slice(0, 3).join(' | ')} | ${match.matchedKeywords[0] || 'Professional'}

WHY: Include target job title for 10.6x better visibility in recruiter searches.

---

CURRENT ABOUT SECTION:
${profile.summary}

OPTIMIZED ABOUT SECTION:
${profile.summary}

Currently seeking ${job.title} opportunities where I can leverage my expertise in ${match.matchedKeywords.slice(0, 5).join(', ')} to drive results.

Core Competencies:
${match.matchedKeywords.slice(0, 10).map(kw => `• ${kw}`).join('\n')}

${match.matchScore >= 70 ? '✓ Strong match for roles in ' + job.title : 'Developing expertise in ' + match.missingKeywords.slice(0, 3).join(', ')}

WHY: Includes relevant keywords (${match.matchedKeywords.slice(0, 3).join(', ')}) that recruiters search for.

---

SKILLS SECTION OPTIMIZATION:
Add these high-priority skills if applicable:
${match.missingKeywords.slice(0, 10).map(kw => `• ${kw}`).join('\n')}

Current Skills to Highlight:
${match.matchedKeywords.slice(0, 15).map(kw => `✓ ${kw}`).join('\n')}

WHY: Profiles with 5+ relevant skills get 17x more views.

---

EXPERIENCE SECTION TIPS:
Reorder your experience to highlight most relevant roles first:

1. ${match.relevantExperience[0]?.title || 'Most Recent Role'} (${match.relevantExperience[0]?.relevanceScore || 0}% relevance)
   - Add keywords: ${match.missingKeywords.slice(0, 3).join(', ')}
   - Quantify achievements with metrics

2. ${match.relevantExperience[1]?.title || 'Second Role'} (${match.relevantExperience[1]?.relevanceScore || 0}% relevance)
   - Emphasize responsibilities matching: ${job.responsibilities[0] || 'job requirements'}

---

ENGAGEMENT STRATEGY:
1. Enable #OpenToWork badge for ${job.title} roles (+20% visibility)
2. Follow ${job.company} on LinkedIn
3. Engage with ${job.company}'s posts (comment, share)
4. Connect with ${job.company} employees in similar roles
5. Join LinkedIn groups related to ${match.matchedKeywords[0]}

---

QUICK WINS:
✓ Update profile photo (professional headshot = 14x more views)
✓ Add ${match.missingKeywords.slice(0, 3).join(', ')} to skills if applicable
✓ Request recommendations from colleagues
✓ Post about projects related to ${match.matchedKeywords.slice(0, 2).join(', ')}
✓ Engage on LinkedIn 5-10 min daily (3x more profile views)

Your optimized profile will better match "${job.title}" searches by ${job.company} recruiters.`;
}

function generateGapAnalysis(profile: Profile, job: JobPosting, match: MatchResult): string {
  return `GAP ANALYSIS & RECOMMENDATIONS
Position: ${job.title} at ${job.company}
Current Match Score: ${match.matchScore}%

OVERALL ASSESSMENT:
${match.matchScore >= 80
    ? '✓ Excellent Match - You meet most requirements'
    : match.matchScore >= 60
    ? '⚠ Good Match with Some Gaps - Address missing skills'
    : match.matchScore >= 40
    ? '⚠ Moderate Match - Significant skill development needed'
    : '✗ Limited Match - Consider roles better aligned with your background'
  }

---

MATCHED STRENGTHS (${match.matchedKeywords.length} keywords):
${match.matchedKeywords.slice(0, 15).map(kw => `✓ ${kw}`).join('\n')}

These are your competitive advantages. Emphasize these throughout your application.

---

MISSING KEYWORDS (${match.missingKeywords.length} keywords):
${match.missingKeywords.slice(0, 15).map(kw => `✗ ${kw}`).join('\n')}

IMPACT: These gaps may reduce your application's visibility in ATS systems.

---

SKILLS GAP ANALYSIS:
${match.skillsGap.length > 0 ? match.skillsGap.map((skill, i) => `${i + 1}. ${skill}
   Priority: ${i < 3 ? 'HIGH' : 'MEDIUM'}
   Action: ${i < 3 ? 'Complete online course or build project demonstrating this skill' : 'Consider learning if time permits'}
`).join('\n') : 'No significant skills gaps identified based on available data.'}

---

EXPERIENCE RELEVANCE:
${match.relevantExperience.map((exp, i) => `${i + 1}. ${exp.title} at ${exp.company}
   Relevance: ${exp.relevanceScore}%
   ${exp.relevanceScore && exp.relevanceScore >= 70
      ? 'Action: Feature this prominently in resume'
      : exp.relevanceScore && exp.relevanceScore >= 40
      ? 'Action: Highlight transferable skills from this role'
      : 'Action: Minimize detail or move to later in resume'
    }
`).join('\n')}

---

ACTIONABLE RECOMMENDATIONS:

Immediate Actions (Do Today):
${match.recommendations.slice(0, 3).map((rec, i) => `${i + 1}. ${rec}`).join('\n')}

Short-term Actions (This Week):
${match.recommendations.slice(3, 6).map((rec, i) => `${i + 4}. ${rec}`).join('\n')}

Long-term Development:
${match.skillsGap.slice(0, 3).map((skill, i) => `${i + 1}. Learn ${skill} through online courses, projects, or certifications`).join('\n')}

---

APPLICATION STRATEGY:

1. RESUME OPTIMIZATION
   • Include exact keywords: ${match.missingKeywords.slice(0, 5).join(', ')}
   • Quantify achievements with metrics
   • Feature most relevant experience first
   • Target ATS score of 80%+ (current: ${match.matchScore}%)

2. COVER LETTER
   • Address top 3 requirements directly
   • Show enthusiasm for ${job.company}
   • Highlight: ${match.matchedKeywords.slice(0, 3).join(', ')}
   • Include direct interview request (2x more likely to get interview)

3. LINKEDIN PROFILE
   • Update headline with "${job.title}"
   • Add missing keywords to About section
   • Enable #OpenToWork badge
   • Connect with ${job.company} employees

4. NETWORKING
   • Identify 10-15 ${job.company} employees on LinkedIn
   • Send personalized connection requests
   • Request informational interviews
   • Seek internal referral (4x more likely to get hired)

5. INTERVIEW PREPARATION
   • Prepare examples demonstrating: ${match.matchedKeywords.slice(0, 5).join(', ')}
   • Research ${job.company}'s recent news and projects
   • Prepare questions about ${job.responsibilities[0] || 'the role'}
   • Practice addressing skill gaps positively

---

SUCCESS METRICS:
Current State:
• Match Score: ${match.matchScore}%
• Matched Keywords: ${match.matchedKeywords.length}
• Missing Keywords: ${match.missingKeywords.length}

Target State (After Optimization):
• Match Score: ${Math.min(match.matchScore + 20, 95)}%+
• Add ${Math.min(match.missingKeywords.length, 5)} relevant keywords
• Reduce skills gap by addressing top 3 priorities

Timeline: 1-2 weeks for resume optimization, ongoing for skill development.

---

Remember: Even with gaps, you can still be competitive! Focus on highlighting your strengths, showing enthusiasm, and demonstrating willingness to learn.`;
}
