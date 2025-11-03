import type { Database } from '../lib/database.types';

type Profile = Database['public']['Tables']['profiles']['Row'];
type JobListing = Database['public']['Tables']['job_listings']['Row'];

export interface ColdEmailTemplate {
  subject: string;
  body: string;
  purpose: string;
  followUpDays: number;
}

export function generateReferralRequestEmail(
  profile: Profile,
  jobListing: JobListing,
  contactName: string,
  connectionType: 'alumni' | 'colleague' | 'linkedin' | 'cold'
): string {
  const sharedConnection = connectionType === 'alumni' ? 'fellow alumni' :
                          connectionType === 'colleague' ? 'former colleague' :
                          connectionType === 'linkedin' ? 'LinkedIn connection' :
                          'professional in the industry';

  return `Subject: ${jobListing.job_title} at ${jobListing.company_name} - ${connectionType === 'alumni' ? 'Fellow Alumni' : 'Seeking Your Insight'}

Hi ${contactName},

${connectionType === 'alumni'
  ? `I hope this email finds you well! I'm a fellow [University Name] alum and noticed you're currently with ${jobListing.company_name}.`
  : connectionType === 'colleague'
  ? `I hope you're doing well! It's been great staying connected since our time at [Previous Company].`
  : connectionType === 'linkedin'
  ? `I hope this message finds you well. I've been following your work at ${jobListing.company_name} on LinkedIn and am impressed by [specific recent achievement/post].`
  : `I hope this email finds you well. I came across your profile while researching ${jobListing.company_name} and was impressed by your work in [their role/department].`
}

I'm currently exploring opportunities as a ${jobListing.job_title}, and I recently came across an opening at ${jobListing.company_name} that aligns perfectly with my background in ${profile.skills.slice(0, 3).join(', ')}.

${profile.experiences.length > 0
  ? `In my current role as ${(profile.experiences[0] as any).title} at ${(profile.experiences[0] as any).company}, I've ${(profile.experiences[0] as any).description.substring(0, 150)}...`
  : 'My professional background has equipped me with relevant experience in this area.'
}

I would greatly appreciate the opportunity to learn more about your experience at ${jobListing.company_name} and the ${jobListing.job_title} role. Would you be open to a brief 15-20 minute conversation? I'm happy to work around your schedule.

${connectionType === 'cold'
  ? `I understand you're busy, so even a brief email exchange about the team culture and role expectations would be incredibly valuable.`
  : `I'd love to hear your perspective on the team and what it's like working at ${jobListing.company_name}.`
}

Thank you for considering my request. I look forward to potentially connecting with you.

Best regards,
${profile.full_name}
${profile.email}
${profile.phone}
${profile.linkedin_url}

---
IMPORTANT: Research shows referred candidates are 4x more likely to get hired and experience 55% faster hiring pipelines!`;
}

export function generateColdEmailForReferral(
  profile: Profile,
  jobListing: JobListing,
  recipientName: string,
  recipientRole: string,
  researchNotes: string
): ColdEmailTemplate {
  return {
    subject: `${jobListing.job_title} Role - ${profile.full_name}`,
    purpose: 'Initial cold outreach to request informational interview or referral',
    followUpDays: 7,
    body: `Hi ${recipientName},

I hope this email finds you well. ${researchNotes ? `I recently ${researchNotes} and was particularly impressed by [specific detail].` : `I came across your profile while researching ${jobListing.company_name} and was impressed by your work as ${recipientRole}.`}

My name is ${profile.full_name}, and I'm a ${profile.headline || 'professional'} with expertise in ${profile.skills.slice(0, 3).join(', ')}. I'm reaching out because I noticed the ${jobListing.job_title} position at ${jobListing.company_name}, and I believe my background aligns well with what you're looking for.

${profile.experiences.length > 0
  ? `Most recently, I ${(profile.experiences[0] as any).description.split('\n')[0] || 'have been focused on delivering results in my current role'}.`
  : 'I have relevant experience that would make me a strong fit for this position.'
}

I'd love to learn more about the team's challenges and how someone with my skillset could contribute. Would you be open to a brief 15-minute conversation? I'm happy to work around your schedule, and I promise to be respectful of your time.

Even if you don't have time for a call, any insights you could share about the role or team would be incredibly helpful.

Thank you for considering my request!

Best regards,
${profile.full_name}
${profile.email || ''}
${profile.linkedin_url || ''}

P.S. I've attached my resume for your reference. I'm genuinely excited about the possibility of contributing to ${jobListing.company_name}'s mission.`
  };
}

export function generateFollowUpEmail(
  profile: Profile,
  recipientName: string,
  daysSinceLastContact: number
): string {
  return `Subject: Following Up - ${profile.full_name}

Hi ${recipientName},

I hope this email finds you well. I wanted to follow up on my message from ${daysSinceLastContact} days ago about connecting to discuss opportunities at your company.

I completely understand you're busy, and I don't want to be a bother. However, I'm genuinely interested in learning more about your team and how I might be able to contribute.

If this isn't a good time or if you're not the right person to speak with, I'd appreciate any direction you could provide on who might be best to contact.

Thank you again for your time and consideration.

Best regards,
${profile.full_name}
${profile.email || ''}

---
TIP: Following up is crucial. Most people don't respond to the first email, so don't be discouraged!`;
}

export function generateAlumniNetworkEmail(
  profile: Profile,
  jobListing: JobListing,
  alumniName: string,
  universityName: string
): string {
  return `Subject: Fellow ${universityName} Alum - ${jobListing.job_title} at ${jobListing.company_name}

Hi ${alumniName},

I hope this email finds you well! My name is ${profile.full_name}, and I'm a fellow ${universityName} ${profile.education.length > 0 ? `'${(profile.education[0] as any).endDate?.substring(0, 4)} graduate` : 'alum'}.

I came across your profile and saw that you're currently with ${jobListing.company_name}. I'm reaching out because I'm very interested in the ${jobListing.job_title} position and would love to learn more about your experience at the company.

As a fellow [Mascot/School Name] alum, I was hoping you might be willing to share some insights about:
- The team culture and working environment
- What you enjoy most about working at ${jobListing.company_name}
- Any advice for someone applying for the ${jobListing.job_title} role

I completely understand if you're busy, but even a brief 15-minute conversation would be incredibly valuable. I'm happy to work around your schedule.

Go [Mascot]!

Best regards,
${profile.full_name}
${profile.email}
${profile.linkedin_url || ''}

---
Alumni connections are powerful! People are more likely to help fellow alums.`;
}

export function generateHiddenJobMarketGuide(profile: Profile, jobListing: JobListing): string {
  return `# Hidden Job Market Strategy Guide
## Accessing Unadvertised Opportunities at ${jobListing.company_name}

### Why the Hidden Job Market Matters

**Critical Statistics**:
- 70-80% of jobs are NEVER publicly advertised
- Referred candidates are **4x more likely** to get hired
- Employee referrals lead to **55% faster** hiring pipelines
- Cold applications are often ignored in favor of referred candidates
- Hidden opportunities are especially common for senior and executive roles

### The Problem with Online Applications

When you apply online without a referral:
- Your application competes with hundreds (sometimes thousands) of others
- Recruiters often bypass cold applications
- Your resume may never reach a human due to ATS filtering
- You're treated as just another number in the system

### Solution: Multi-Channel Approach

## Strategy 1: Leverage Your Existing Network

### Step 1: Identify Your Connections
Search for people who work at ${jobListing.company_name}:

**LinkedIn Advanced Search**:
- Filter by: Company = "${jobListing.company_name}"
- Filter by: Connection type (1st, 2nd, 3rd degree)
- Look for: Former colleagues, alumni, mutual connections

**Alumni Networks**:
- Check your university alumni directory
- Search for "${jobListing.company_name}" in alumni database
- Look for industry-specific alumni groups

**Former Colleagues**:
- Review your work history
- Check who moved to ${jobListing.company_name}
- Reach out to previous managers and teammates

### Step 2: Prioritize Your Contacts
**Tier 1 - Highest Priority**:
- Former direct colleagues
- Close alumni connections
- People you've worked with on projects
- Mutual friends who can introduce you

**Tier 2 - Medium Priority**:
- Alumni from your school (even if you don't know them)
- 2nd degree LinkedIn connections
- Industry contacts from events/conferences

**Tier 3 - Cold Outreach**:
- Employees in the relevant department
- Hiring managers
- Recruiters at ${jobListing.company_name}

## Strategy 2: Master Cold Email Outreach

### The 5-Step Cold Email Framework

**1. Research Thoroughly (15-30 minutes per contact)**
Before writing, learn about:
- Their role and responsibilities
- Recent company news or achievements
- Their background and career path
- Shared interests or connections
- Recent LinkedIn posts or articles

**2. Craft a Personalized Subject Line**
Examples:
- "${jobListing.job_title} Role - Fellow [University] Alum"
- "Question About ${jobListing.company_name}'s [Team/Project]"
- "${jobListing.job_title} Opportunity - ${profile.full_name}"

**3. Write a Compelling Opening**
✓ DO: Reference specific research
✗ DON'T: Use generic templates

Good: "I noticed your recent post about ${jobListing.company_name}'s new [project/initiative] and was impressed by [specific detail]."

Bad: "I hope this email finds you well. I am writing to inquire about opportunities at your company."

**4. Build the Connection**
- Explain why you're reaching out to THEM specifically
- Mention shared background (alumni, former company, mutual connection)
- Show genuine interest in their work
- Be specific about what impressed you

**5. Make a Clear, Low-Pressure Ask**
✓ DO: Ask for information or a brief conversation
✗ DON'T: Ask for a job upfront

Good: "Would you be open to a brief 15-minute conversation about your experience at ${jobListing.company_name}?"

Bad: "Can you refer me for the ${jobListing.job_title} position?"

### Cold Email Templates

#### Template 1: Alumni Connection
[See generateAlumniNetworkEmail function]

#### Template 2: LinkedIn Research-Based
[See generateColdEmailForReferral function]

#### Template 3: Former Colleague
[See generateReferralRequestEmail with colleague type]

### The Follow-Up Strategy

**Timeline**:
- Day 0: Send initial email
- Day 7: First follow-up (if no response)
- Day 14: Second follow-up (if no response)
- Day 21: Final follow-up or move on

**Follow-Up Best Practices**:
- Keep it brief and friendly
- Acknowledge they're busy
- Add new value or information
- Offer an easy out
- **Important**: 90% of people will ignore you - that's normal!

## Strategy 3: The Informational Interview Approach

### Why Informational Interviews Work
- Builds genuine relationships (not transactional)
- Provides insider information about company and role
- Often leads to referrals naturally
- Less pressure than asking for job directly
- Demonstrates your interest and initiative

### How to Request One

**Email Structure**:
1. Personalized greeting
2. Brief self-introduction (1-2 sentences)
3. Specific reason you're reaching out to them
4. Clear ask for 15-20 minute conversation
5. Offer flexibility with scheduling

**Questions to Ask During the Interview**:
1. What's a typical day like in your role?
2. What do you enjoy most about working at ${jobListing.company_name}?
3. What are the biggest challenges your team faces?
4. What skills are most valuable for success in roles like ${jobListing.job_title}?
5. How did you end up at ${jobListing.company_name}?
6. What advice would you give someone applying for the ${jobListing.job_title} role?
7. Is there anyone else you'd recommend I speak with?

### After the Informational Interview
- Send thank you email within 24 hours
- Reference specific insights they shared
- Connect on LinkedIn if you haven't already
- Share relevant articles or resources
- Stay in touch periodically (monthly updates)

## Strategy 4: Target the Right People

### Who to Contact at ${jobListing.company_name}

**Best Contacts (in order)**:
1. **Hiring Manager**: The person who will manage the role
   - Search: "[Department] Manager at ${jobListing.company_name}"
   - Most direct route to decision maker

2. **Recruiter**: Company's talent acquisition team
   - Search: "Recruiter at ${jobListing.company_name}"
   - For larger companies: "University Recruiter" or "Campus Recruiter"
   - They're paid to fill positions!

3. **Team Members**: People in similar roles
   - Search: "${jobListing.job_title} at ${jobListing.company_name}"
   - Can provide insider perspective
   - May be willing to refer

4. **Alumni**: Fellow graduates at the company
   - Use university alumni directory
   - Shared connection makes warm intro easier

## Strategy 5: The Relationship Building Approach

### Don't Rush the Ask
**Common Mistake**: Asking for referral in first contact
**Better Approach**: Build relationship gradually

**Timeline**:
- **First Contact**: Ask for informational interview or advice
- **First Conversation**: Learn about company and role
- **Follow-Up**: Thank them and share your application
- **Later**: Ask if they'd be comfortable providing referral

### Stay Top of Mind
- Comment on their LinkedIn posts
- Share relevant articles
- Congratulate on promotions/achievements
- Provide value when possible (introductions, insights)

## Execution: Your 30-Day Action Plan

### Week 1: Research and Preparation
- [ ] Identify 20-30 contacts at ${jobListing.company_name}
- [ ] Prioritize contacts (Tier 1, 2, 3)
- [ ] Research each contact (10-15 min each)
- [ ] Prepare personalized email templates
- [ ] Set up tracking spreadsheet

### Week 2: Initial Outreach
- [ ] Send 5 emails per day to Tier 1 contacts
- [ ] Send 3 emails per day to Tier 2 contacts
- [ ] Track all outreach in spreadsheet
- [ ] Schedule any responses immediately

### Week 3: Follow-Ups and Conversations
- [ ] Follow up with non-responders (Day 7)
- [ ] Conduct informational interviews
- [ ] Send thank you emails within 24 hours
- [ ] Continue new outreach to remaining contacts

### Week 4: Referral Requests
- [ ] Request referrals from connections made
- [ ] Second follow-ups (Day 14)
- [ ] Apply officially with referral mentions
- [ ] Continue building relationships

## Tracking Your Efforts

### Create a Spreadsheet with:
- Contact name and role
- How you found them (alumni, LinkedIn, etc.)
- Contact tier (1, 2, or 3)
- Date of initial outreach
- Date of follow-ups
- Response status
- Notes from conversations
- Referral status

### Key Metrics to Track:
- Emails sent
- Response rate
- Conversations scheduled
- Referrals obtained
- Applications submitted with referrals

**Expected Success Rates**:
- Response rate: 10-20% (don't be discouraged!)
- If you contact 30 people, expect 3-6 responses
- Even ONE referral dramatically increases your chances

## What NOT to Do

❌ **Don't**: Use generic, copy-paste emails
✓ **Do**: Personalize every single message

❌ **Don't**: Ask for job in first contact
✓ **Do**: Build relationship first, ask for referral later

❌ **Don't**: Give up after one email
✓ **Do**: Follow up 2-3 times

❌ **Don't**: Be pushy or aggressive
✓ **Do**: Be respectful and professional

❌ **Don't**: Lie or exaggerate
✓ **Do**: Be authentic and genuine

❌ **Don't**: Contact everyone at once
✓ **Do**: Pace your outreach strategically

## Success Mindset

### Remember:
- **Rejection is normal**: 90% of people won't respond - move on!
- **Quality over quantity**: 10 personalized emails > 100 generic ones
- **It's a numbers game**: More outreach = more opportunities
- **Relationships matter**: One good connection can open many doors
- **Be patient**: Building relationships takes time
- **Provide value**: Always think about how you can help them too

### Red Flags to Avoid:
- Spelling recipient's name wrong
- Obvious copy-paste templates
- Asking for too much too soon
- Not doing research beforehand
- Being overly formal or stiff
- Sending at weird hours (send during business hours)

## The Bottom Line

**Online Applications Alone Won't Cut It**

To maximize your chances at ${jobListing.company_name}:
1. Apply online (for formality)
2. Simultaneously reach out to 20-30 employees
3. Build genuine relationships
4. Secure referrals
5. Follow up strategically

This combined approach increases your visibility and demonstrates initiative that hiring managers value.

**Remember**: One referral can be worth more than 100 cold applications. Invest your time wisely!

Good luck with your outreach to ${jobListing.company_name}!
`;
}
