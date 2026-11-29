/**
 * Referral Program Campaign Configuration
 * 
 * Centralized configuration for the APGrowth Academy "Refer & Grow" program.
 * Update thresholds, launch status, hosted registration URL, and copy in one place.
 */

export const referralCampaignConfig = {
  // Campaign Status & Registration Config
  status: 'coming_soon', // 'coming_soon' | 'active' | 'concluded'
  statusLabel: 'Launching soon',
  registrationStripStatus: 'Referral registrations opening soon',
  
  // Future hosted registration form URL (e.g. Google Form, Tally, Typeform, or custom app)
  // When null or empty, buttons retain safe frontend navigation/scroll behavior.
  registrationUrl: null,

  // Campaign Thresholds & Rules
  rules: {
    groupQaThreshold: 5,
    personalSessionThreshold: 10,
    personalSessionLimit: 10, // First 10 qualifying participants
    sessionDurationMinutes: 20,
    mentorName: 'Abhishek',
  },

  // Hero Section
  hero: {
    eyebrow: 'APGROWTH REFERRAL PROGRAM',
    headlineTop: 'REFER FRIENDS &',
    headlineAccent: 'UNLOCK GUIDANCE.',
    supportingText: 'Share what you\'re learning. Earn a personal Growth Roadmap Session with Abhishek.',
    primaryCtaLabel: 'Explore Rewards',
    primaryCtaTarget: '#rewards',
    // User can drop their hero illustration into /public/refer/hero-visual.png (or .jpg)
    image: '/refer/hero-visual.png',
    imageAlt: 'Tiered achievement awards and connected mentorship illustration',
  },

  // Reward Cards
  rewards: [
    {
      id: 'group-qa',
      tierLabel: '5 QUALIFIED REFERRALS',
      headingTop: 'LEARN TOGETHER.',
      headingAccent: 'GROW TOGETHER.',
      body: 'Unlock an invitation to a group Q&A with Abhishek. Bring your questions and learn alongside other ambitious learners.',
      descriptor: 'Group Q&A access',
      badge: null,
      // User can drop their reward graphic into /public/refer/reward-group-qa.png
      image: '/refer/reward-group-qa.png',
      imageAlt: 'Group Q&A mentorship reward emblem',
    },
    {
      id: 'roadmap-session',
      tierLabel: '10 QUALIFIED REFERRALS',
      headingTop: 'YOUR GOAL.',
      headingAccent: 'A PERSONAL ROADMAP.',
      body: 'Unlock a 20-minute 1:1 session with Abhishek to clarify your next goal and build a practical 30-day action plan.',
      badge: 'Limited to the first 10 qualifying participants',
      descriptor: 'Personal Growth Roadmap Session',
      // User can drop their reward graphic into /public/refer/reward-roadmap.png
      image: '/refer/reward-roadmap.png',
      imageAlt: 'Personal Growth Roadmap Session reward graphic',
    },
  ],

  // Footnote below reward cards
  rewardsFootnote:
    'Rewards are subject to referral verification. The 1:1 reward is limited to the first 10 participants with 10 verified qualified referrals. Campaign dates and the introductory-session schedule will be announced at launch.',

  // Full-Width Campaign Strip
  campaignStrip: {
    heading: 'YOUR NEXT STEP STARTS WITH YOUR CIRCLE.',
    supportingText: 'Invite people who are ready to learn, take action, and grow.',
    status: 'Referral registrations opening soon',
  },

  // Three-Step "How It Works" Section
  howItWorks: [
    {
      stepNumber: '01',
      heading: 'INVITE YOUR FRIENDS',
      body: 'Once the program opens, register to receive your referral identifier and share it with friends who want to learn.',
      type: 'invite',
      image: '/refer/step-1-invite.png',
      imageAlt: 'Invite friends to learn',
    },
    {
      stepNumber: '02',
      heading: 'HELP THEM GET STARTED',
      body: 'Your friends register using your referral identifier and attend the designated introductory session.',
      type: 'attend',
      image: '/refer/step-2-start.png',
      imageAlt: 'Friends attend introductory session',
    },
    {
      stepNumber: '03',
      heading: 'UNLOCK YOUR REWARD',
      body: 'After verification, receive your group Q&A invitation or, if eligible and within the campaign limit, your personal session booking invitation.',
      type: 'reward',
      image: '/refer/step-3-reward.png',
      imageAlt: 'Unlock group guidance or 1:1 session reward',
    },
  ],

  // Bottom Feature Panel
  bottomPanel: {
    headingLine1: 'MAKE YOUR NEXT',
    headingLine2: 'MOVE CLEARER.',
    body: 'A focused conversation. One meaningful goal. A practical plan for your next 30 days.',
    points: [
      'Clarify your priority',
      'Identify what is holding you back',
      'Leave with actionable next steps',
    ],
    ctaLabel: 'View How It Works',
    ctaTarget: '#how-it-works',
  },

  // Frequently Asked Questions
  faqs: [
    {
      id: 'faq-qualified',
      question: 'What counts as a qualified referral?',
      answer:
        'A unique new learner must register using your referral identifier and attend the designated introductory session. Clicks, duplicate accounts, and self-referrals do not qualify.',
    },
    {
      id: 'faq-5-referrals',
      question: 'What do I unlock with 5 referrals?',
      answer:
        'After 5 qualified referrals are verified, you receive an invitation to a group Q&A with Abhishek.',
    },
    {
      id: 'faq-personal-session',
      question: 'How do I qualify for the personal session?',
      answer:
        'You must be among the first 10 participants whose 10 qualified referrals are verified. The reward is a 20-minute Growth Roadmap Session with Abhishek.',
    },
    {
      id: 'faq-session-scope',
      question: 'What will the personal session cover?',
      answer:
        'You will focus on one goal related to skills, career, business, or personal growth, discuss obstacles, and outline practical actions for the next 30 days.',
    },
    {
      id: 'faq-start-date',
      question: 'When can I start referring?',
      answer:
        'Registration details, campaign dates, and the introductory-session schedule will be announced when the program launches.',
    },
  ],
}
