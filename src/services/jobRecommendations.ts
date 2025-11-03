import type { Database } from '../lib/database.types';

type Profile = Database['public']['Tables']['profiles']['Row'];

export interface JobCategory {
  title: string;
  description: string;
  salaryRange: string;
  remote: boolean;
  skills: string[];
  platforms: string[];
  demandLevel: 'High' | 'Medium' | 'Growing';
  aiImpact: string;
}

export interface JobRecommendation {
  category: JobCategory;
  matchScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  reason: string;
}

export const JOB_CATEGORIES: JobCategory[] = [
  {
    title: 'Software Developer',
    description: 'Build applications and systems with high demand and excellent remote opportunities',
    salaryRange: '$70k - $180k',
    remote: true,
    skills: ['JavaScript', 'Python', 'React', 'Node.js', 'TypeScript', 'Git', 'APIs', 'Database'],
    platforms: ['LinkedIn', 'Indeed', 'Remote.co', 'We Work Remotely', 'Hubstaff Talent'],
    demandLevel: 'High',
    aiImpact: 'AI tools enhance productivity, but coding skills remain essential'
  },
  {
    title: 'UX/UI Designer',
    description: 'Design user experiences and interfaces with cloud-based tools making remote work seamless',
    salaryRange: '$60k - $140k',
    remote: true,
    skills: ['Figma', 'Adobe XD', 'User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    platforms: ['Dribbble', 'Behance', 'Remote.co', 'FlexJobs', 'We Work Remotely'],
    demandLevel: 'High',
    aiImpact: 'AI assists with design suggestions, but human creativity is irreplaceable'
  },
  {
    title: 'Content Writer / Copywriter',
    description: 'Create compelling content for websites, blogs, and marketing materials',
    salaryRange: '$40k - $100k',
    remote: true,
    skills: ['Writing', 'SEO', 'Content Strategy', 'Research', 'Editing', 'Marketing'],
    platforms: ['Upwork', 'Contently', 'ProBlogger', 'FlexJobs', 'Remote Rocketship'],
    demandLevel: 'High',
    aiImpact: 'AI tools help with research and editing, but authentic voice is key'
  },
  {
    title: 'Digital Marketing Specialist',
    description: 'Drive online growth through SEO, social media, and digital advertising',
    salaryRange: '$50k - $120k',
    remote: true,
    skills: ['SEO', 'Google Analytics', 'Social Media', 'PPC', 'Content Marketing', 'Email Marketing'],
    platforms: ['LinkedIn', 'Indeed', 'Remote.co', 'FlexJobs', 'We Work Remotely'],
    demandLevel: 'High',
    aiImpact: 'AI enhances data analysis and automation, strategic thinking required'
  },
  {
    title: 'Virtual Assistant',
    description: 'Provide administrative support remotely with flexible hours',
    salaryRange: '$15 - $30/hr',
    remote: true,
    skills: ['Organization', 'Communication', 'Scheduling', 'Email Management', 'Data Entry'],
    platforms: ['Upwork', 'Fiverr', 'Belay', 'Time Etc', 'Hubstaff Talent'],
    demandLevel: 'Growing',
    aiImpact: 'AI automates routine tasks, focus shifting to strategic support'
  },
  {
    title: 'SEO Specialist',
    description: 'Optimize digital content to improve search engine rankings',
    salaryRange: '$50 - $150/hr',
    remote: true,
    skills: ['SEO', 'Google Analytics', 'Keyword Research', 'Link Building', 'Technical SEO'],
    platforms: ['Upwork', 'Freelancer', 'SEO Jobs', 'Remote.co', 'FlexJobs'],
    demandLevel: 'High',
    aiImpact: 'AI tools enhance analysis, but strategy and creativity remain human-driven'
  },
  {
    title: 'Graphic Designer',
    description: 'Create visual content for brands and marketing campaigns',
    salaryRange: '$45k - $110k',
    remote: true,
    skills: ['Adobe Creative Suite', 'Illustrator', 'Photoshop', 'Branding', 'Typography'],
    platforms: ['99designs', 'Dribbble', 'Behance', 'Upwork', 'FlexJobs'],
    demandLevel: 'High',
    aiImpact: 'AI assists with generation, but human creativity and brand understanding crucial'
  },
  {
    title: 'Social Media Manager',
    description: 'Build and engage audiences across social platforms',
    salaryRange: '$45k - $95k',
    remote: true,
    skills: ['Social Media', 'Content Creation', 'Analytics', 'Community Management', 'Strategy'],
    platforms: ['LinkedIn', 'Indeed', 'Remote.co', 'FlexJobs', 'We Work Remotely'],
    demandLevel: 'High',
    aiImpact: 'AI helps with scheduling and analytics, but authentic engagement is human'
  },
  {
    title: 'Online Teacher / Tutor',
    description: 'Teach students remotely across various subjects and age groups',
    salaryRange: '$14 - $50+/hr',
    remote: true,
    skills: ['Teaching', 'Subject Expertise', 'Communication', 'Patience', 'Technology'],
    platforms: ['VIPKid', 'Chegg', 'Tutor.com', 'Wyzant', 'Working Nomads'],
    demandLevel: 'Growing',
    aiImpact: 'AI provides learning tools, but personalized instruction remains essential'
  },
  {
    title: 'Data Analyst',
    description: 'Analyze data to provide insights and drive business decisions',
    salaryRange: '$65k - $130k',
    remote: true,
    skills: ['SQL', 'Python', 'Excel', 'Data Visualization', 'Statistics', 'Tableau'],
    platforms: ['LinkedIn', 'Indeed', 'Remote.co', 'FlexJobs', 'We Work Remotely'],
    demandLevel: 'High',
    aiImpact: 'AI enhances analysis capabilities, but interpretation requires human insight'
  },
  {
    title: 'Customer Success Manager',
    description: 'Ensure customer satisfaction and drive product adoption',
    salaryRange: '$60k - $120k',
    remote: true,
    skills: ['Communication', 'Problem Solving', 'CRM Software', 'Customer Service', 'Analytics'],
    platforms: ['LinkedIn', 'Indeed', 'Remote.co', 'FlexJobs', 'We Work Remotely'],
    demandLevel: 'High',
    aiImpact: 'AI helps with data and automation, but relationship building is human'
  },
  {
    title: 'AI Prompt Engineer',
    description: 'Design and optimize prompts for AI systems and applications',
    salaryRange: '$80k - $200k',
    remote: true,
    skills: ['AI', 'Machine Learning', 'Prompt Design', 'Natural Language', 'Testing'],
    platforms: ['LinkedIn', 'AngelList', 'Remote.co', 'AI Jobs Board', 'We Work Remotely'],
    demandLevel: 'Growing',
    aiImpact: 'Emerging role created by AI advancement, high growth potential'
  },
  {
    title: 'Project Manager',
    description: 'Lead projects and coordinate teams to deliver results on time',
    salaryRange: '$70k - $140k',
    remote: true,
    skills: ['Project Management', 'Agile', 'Communication', 'Leadership', 'Tools (Asana, Jira)'],
    platforms: ['LinkedIn', 'Indeed', 'Remote.co', 'FlexJobs', 'We Work Remotely'],
    demandLevel: 'High',
    aiImpact: 'AI assists with task management, but leadership remains human-centric'
  },
  {
    title: 'Video Editor',
    description: 'Edit and produce video content for various platforms and purposes',
    salaryRange: '$40k - $90k',
    remote: true,
    skills: ['Premiere Pro', 'Final Cut Pro', 'After Effects', 'Storytelling', 'Color Grading'],
    platforms: ['Upwork', 'Fiverr', 'ProductionHUB', 'FlexJobs', 'Remote.co'],
    demandLevel: 'Growing',
    aiImpact: 'AI assists with basic edits, but creative storytelling is human'
  },
  {
    title: 'Accountant / Bookkeeper',
    description: 'Manage financial records and ensure compliance',
    salaryRange: '$45k - $85k',
    remote: true,
    skills: ['Accounting', 'QuickBooks', 'Excel', 'Tax Preparation', 'Financial Analysis'],
    platforms: ['LinkedIn', 'Indeed', 'Robert Half', 'FlexJobs', 'Working Nomads'],
    demandLevel: 'Medium',
    aiImpact: 'AI automates data entry, but strategic financial advice requires expertise'
  }
];

export function getJobRecommendations(profile: Profile, limit: number = 5): JobRecommendation[] {
  const userSkills = profile.skills.map(s => s.toLowerCase());
  const recommendations: JobRecommendation[] = [];

  for (const category of JOB_CATEGORIES) {
    const categorySkills = category.skills.map(s => s.toLowerCase());

    const matchingSkills = userSkills.filter(skill =>
      categorySkills.some(catSkill =>
        catSkill.includes(skill) || skill.includes(catSkill)
      )
    );

    const missingSkills = categorySkills.filter(catSkill =>
      !userSkills.some(skill =>
        catSkill.includes(skill) || skill.includes(catSkill)
      )
    );

    const matchScore = Math.round((matchingSkills.length / categorySkills.length) * 100);

    let reason = '';
    if (matchScore >= 70) {
      reason = `Strong match! You have ${matchingSkills.length} of ${categorySkills.length} key skills for this role.`;
    } else if (matchScore >= 40) {
      reason = `Good potential! You have ${matchingSkills.length} relevant skills. Consider learning: ${missingSkills.slice(0, 2).join(', ')}.`;
    } else if (matchScore > 0) {
      reason = `Emerging opportunity! You have ${matchingSkills.length} transferable skills. Build on: ${missingSkills.slice(0, 3).join(', ')}.`;
    } else {
      reason = `New path available! This ${category.demandLevel.toLowerCase()} demand role could be learned with skills like: ${missingSkills.slice(0, 3).join(', ')}.`;
    }

    recommendations.push({
      category,
      matchScore,
      matchingSkills,
      missingSkills: missingSkills.slice(0, 5),
      reason
    });
  }

  return recommendations
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, limit);
}

export function generateJobSearchStrategy(profile: Profile): string {
  const recommendations = getJobRecommendations(profile, 3);
  const topRec = recommendations[0];

  return `# Personalized Job Search Strategy for ${profile.full_name}

## Your Top Opportunities

Based on your skills in ${profile.skills.slice(0, 5).join(', ')}, here are your best job matches:

${recommendations.map((rec, i) => `
### ${i + 1}. ${rec.category.title} - ${rec.matchScore}% Match
**Salary Range**: ${rec.category.salaryRange}
**Remote Friendly**: Yes (${rec.category.demandLevel} Demand)

${rec.reason}

**Your Matching Skills**: ${rec.matchingSkills.join(', ') || 'Transferable skills'}

**Skills to Develop**: ${rec.missingSkills.slice(0, 3).join(', ')}

**Best Platforms to Apply**:
${rec.category.platforms.map(p => `- ${p}`).join('\n')}

**AI Impact**: ${rec.category.aiImpact}
`).join('\n')}

## Remote Work Statistics for 2025

- 16% of American companies are fully remote
- 22% of US workforce works remotely
- 75% of workers want work-from-anywhere policies
- 50% would accept pay cut for remote flexibility
- Remote tech jobs expected to grow 40% by 2025

## Recommended Job Boards

### Specialized Remote Platforms:
1. **Remote.co** - Curated remote opportunities across industries
2. **We Work Remotely** - One of the largest remote job boards
3. **FlexJobs** - Vetted remote and flexible jobs (#1 resource)
4. **Remote Rocketship** - Nearly 30,000 work-from-home roles
5. **Hubstaff Talent** - Free marketplace for global opportunities

### General Job Boards with Remote Filters:
- LinkedIn (use remote filter)
- Indeed (search "remote" + your role)
- Glassdoor (filter for remote positions)

### Freelance & Gig Platforms:
- Upwork - Largest freelance marketplace
- Fiverr - Service-based freelancing
- Freelancer - Project-based work
- Toptal - High-end freelance talent network

## Your Action Plan

### Week 1: Profile Optimization
- [ ] Update LinkedIn with #OpenToWork badge (20% visibility boost)
- [ ] Optimize headline with target job title: "${topRec.category.title}"
- [ ] Add all ${profile.skills.length} skills to LinkedIn (5+ skills = 17x more views)
- [ ] Write compelling About section with keywords
- [ ] Request recommendations from colleagues

### Week 2-3: Active Application Phase
- [ ] Apply to 10-15 positions per week on recommended platforms
- [ ] Tailor each resume and cover letter (50% more interviews)
- [ ] Include exact job title in application (10.6x more interviews)
- [ ] Ask for interview directly in cover letter (2x more likely)
- [ ] Follow up 7-14 days after application

### Week 4+: Networking & Skill Building
- [ ] Connect with 15-20 professionals in target companies
- [ ] Join 3-5 relevant LinkedIn groups
- [ ] Engage on LinkedIn 5-10 min daily (3x more profile views)
- [ ] Take online course in top missing skill: ${recommendations[0].missingSkills[0]}
- [ ] Request 2-3 informational interviews

## Salary Negotiation Tips

For ${topRec.category.title} roles:
- Research market rates on Glassdoor and Payscale
- Expected range: ${topRec.category.salaryRange}
- Remote roles may offer geographic flexibility
- Consider total compensation (benefits, equity, flexibility)
- Don't mention salary expectations until asked
- Always negotiate - most initial offers have 10-20% flexibility

## Standing Out in ${topRec.category.title} Roles

1. **Showcase Projects**: Build portfolio demonstrating your skills
2. **Quantify Achievements**: Use numbers and metrics in resume
3. **Stay Current**: Follow industry trends and tools
4. **Build Online Presence**: Contribute to GitHub, write blog posts, engage professionally
5. **Leverage AI Tools**: Show how you use AI to enhance productivity

## Market Trends to Know

- **AI Integration**: ${topRec.category.aiImpact}
- **Skills Over Degrees**: Experience and portfolio matter more than traditional credentials
- **Continuous Learning**: Technology changes rapidly, commit to ongoing education
- **Remote Competition**: You're competing globally, differentiation is key
- **Gig Economy Growth**: 64 million Americans in gig economy, consider freelance path

Good luck with your job search! Focus on quality applications over quantity, and remember that networking often leads to the best opportunities.
`;
}
