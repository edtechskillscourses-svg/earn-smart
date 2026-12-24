import digitalSkillsStudio from '../assets/images/digital_skills_studio_1798104650640.jpg';
import guidePlanningDesk from '../assets/images/guide_planning_desk_1798104649681.jpg';
import heroCreatorWorkspace from '../assets/images/hero_creator_workspace_1798104650234.jpg';

export type MethodCategory = 'all' | 'services' | 'content' | 'assets';

export type StrengthKey = 'writing' | 'visual' | 'technical';
export type TimeKey = 'part_time' | 'steady' | 'full_focus';

export interface EarningMethod {
  id: string;
  number: string;
  title: string;
  category: Exclude<MethodCategory, 'all'>;
  categoryLabel: string;
  startupCost: string;
  timeToFirstDollar: string;
  summary: string;
  incomeModel: string;
  skills: string[];
  beginnerSteps: string[];
  freeTools: string[];
  commonMistake: string;
  realisticOutcome: string;
  bestFor: {
    strengths: StrengthKey[];
    time: TimeKey[];
  };
  iconName: 'briefcase' | 'video' | 'link' | 'package' | 'book' | 'cpu';
}

export interface GuideStep {
  id: string;
  stepNumber: string;
  timeframe: string;
  title: string;
  description: string;
  checklist: {
    id: string;
    label: string;
  }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_IMAGE = heroCreatorWorkspace;
export const STUDIO_IMAGE = digitalSkillsStudio;
export const GUIDE_IMAGE = guidePlanningDesk;

export const OVERVIEW_METRICS = [
  { label: 'Legitimate paths covered', value: '6 Methods' },
  { label: 'Required upfront budget', value: '$0 to Start' },
  { label: 'Learning commitment', value: '5–15 hrs/wk' },
  { label: 'Accounts or signups', value: 'None Needed' },
];

export const METHOD_CATEGORIES: { id: MethodCategory; label: string }[] = [
  { id: 'all', label: 'All Methods' },
  { id: 'services', label: 'Client Services' },
  { id: 'content', label: 'Content & Media' },
  { id: 'assets', label: 'Digital Assets' },
];

export const EARNING_METHODS: EarningMethod[] = [
  {
    id: 'freelancing',
    number: '01',
    title: 'Freelancing',
    category: 'services',
    categoryLabel: 'Client Services',
    startupCost: 'Free',
    timeToFirstDollar: '2–8 weeks',
    summary:
      'Offer a specific practical skill directly to businesses and creators on a project or monthly retainer basis. It is the fastest legitimate way to turn ability into predictable income without waiting for an audience.',
    incomeModel: 'Paid per project, per hour, or monthly client retainer.',
    skills: [
      'Writing & editing',
      'Graphic design',
      'Web development',
      'Video editing',
      'Client communication',
    ],
    beginnerSteps: [
      'Choose one clear service that solves a concrete problem, such as short-form video editing or landing page copy.',
      'Build 3 realistic sample projects in a free portfolio using Google Docs, Notion, Canva, or GitHub Pages.',
      'Send tailored outreach emails to 5–10 small businesses weekly or create focused profiles on established freelance platforms.',
    ],
    freeTools: ['Canva Free', 'Google Workspace', 'Notion', 'GitHub Pages', 'Wave Invoicing'],
    commonMistake:
      'Listing ten unrelated services on one profile. Clients hire specialists who clearly understand one problem.',
    realisticOutcome:
      'Beginners typically land small $50–$300 test projects in their first two months before raising rates as testimonials grow.',
    bestFor: {
      strengths: ['writing', 'visual', 'technical'],
      time: ['part_time', 'steady', 'full_focus'],
    },
    iconName: 'briefcase',
  },
  {
    id: 'youtube',
    number: '02',
    title: 'YouTube Content Creation',
    category: 'content',
    categoryLabel: 'Content & Media',
    startupCost: 'Low / Free',
    timeToFirstDollar: '6–12+ months',
    summary:
      'Publish helpful tutorials, reviews, educational explainers, or entertainment on YouTube. Once a channel builds steady viewership, revenue flows from ads, sponsorships, affiliate links, and your own products.',
    incomeModel: 'Partner Program ad revenue, brand sponsorships, and channel memberships.',
    skills: [
      'Clear storytelling',
      'Script outlining',
      'Basic video editing',
      'Thumbnail design',
      'Consistency',
    ],
    beginnerSteps: [
      'Pick a narrow topic you genuinely understand and can teach for at least 50 videos without running out of ideas.',
      'Start with your smartphone microphone and natural window light; focus on clear audio and helpful pacing over fancy gear.',
      'Publish one thoughtfully structured video per week and improve one detail—title, hook, or pacing—after each upload.',
    ],
    freeTools: ['DaVinci Resolve', 'CapCut Desktop', 'OBS Studio', 'Audacity', 'YouTube Studio'],
    commonMistake:
      'Waiting months to buy expensive cameras before recording. Clear explanations and sound matter far more than 4K cinema gear.',
    realisticOutcome:
      'Growth compounds slowly at first. Most channels take 6–18 months of consistent uploads to reach monetization thresholds.',
    bestFor: {
      strengths: ['visual', 'writing'],
      time: ['steady', 'full_focus'],
    },
    iconName: 'video',
  },
  {
    id: 'affiliate-marketing',
    number: '03',
    title: 'Affiliate Marketing',
    category: 'assets',
    categoryLabel: 'Digital Assets',
    startupCost: 'Free',
    timeToFirstDollar: '3–9 months',
    summary:
      'Recommend software, books, gear, or courses you genuinely use and earn a commission whenever someone buys through your unique tracking link. Success depends entirely on reader trust and honest comparisons.',
    incomeModel: 'Commission percentage or flat referral fee paid per verified sale or signup.',
    skills: [
      'Product research',
      'Honest comparison writing',
      'Audience building',
      'Basic SEO',
      'Ethical disclosure',
    ],
    beginnerSteps: [
      'Select one focused niche—such as home office gear, study tools, or beginner coding software—rather than promoting random items.',
      'Create genuinely useful comparison guides, setup walkthroughs, or troubleshooting tutorials based on hands-on experience.',
      'Join reputable partner programs directly from trusted brands and clearly disclose affiliate links on every page or description.',
    ],
    freeTools: ['Google Search Console', 'GitHub Pages', 'Substack', 'Medium', 'Bitly Free'],
    commonMistake:
      'Pasting raw affiliate links in comment sections or social groups. People buy from trustworthy guides, never spam links.',
    realisticOutcome:
      'Requires traffic before sales appear. Once established, evergreen comparison guides can generate steady supplemental commissions.',
    bestFor: {
      strengths: ['writing', 'technical'],
      time: ['part_time', 'steady'],
    },
    iconName: 'link',
  },
  {
    id: 'digital-products',
    number: '04',
    title: 'Digital Products',
    category: 'assets',
    categoryLabel: 'Digital Assets',
    startupCost: 'Free',
    timeToFirstDollar: '1–4 months',
    summary:
      'Create a downloadable asset once—such as a Notion planner, spreadsheet template, design kit, ebook, or practical mini-guide—and sell it repeatedly with zero shipping, manufacturing, or inventory costs.',
    incomeModel: 'One-time direct purchases or small bundle sales with high profit margins.',
    skills: [
      'Problem solving',
      'Template or document design',
      'Clear product writing',
      'Basic marketing',
      'Customer empathy',
    ],
    beginnerSteps: [
      'Document a repeatable system you already use for studying, budgeting, content planning, or freelance client onboarding.',
      'Package it cleanly into a single focused PDF guide, spreadsheet, or template that saves buyers at least two hours of work.',
      'Share free short tips about the topic on social platforms or a blog and link readers to the full ready-made resource.',
    ],
    freeTools: ['Notion', 'Google Sheets', 'Canva Free', 'Figma Free', 'Gumroad'],
    commonMistake:
      'Spending six months building a massive course nobody asked for. Start with a concise $9–$29 template that solves one painful task.',
    realisticOutcome:
      'High margin per sale, though volume depends on building trust and solving a specific, urgent need for a clear audience.',
    bestFor: {
      strengths: ['visual', 'writing', 'technical'],
      time: ['part_time', 'steady'],
    },
    iconName: 'package',
  },
  {
    id: 'blogging',
    number: '05',
    title: 'Blogging',
    category: 'content',
    categoryLabel: 'Content & Media',
    startupCost: 'Free / Low',
    timeToFirstDollar: '6–12+ months',
    summary:
      'Publish clear, search-friendly articles and newsletters that answer real questions people look up every day. Over time, readers build a durable asset you can monetize via ads, sponsors, affiliates, or products.',
    incomeModel: 'Display advertising, newsletter sponsorships, affiliate referrals, and digital guides.',
    skills: [
      'Clear structured writing',
      'Search intent research',
      'Fact checking',
      'Page formatting',
      'Long-term patience',
    ],
    beginnerSteps: [
      'Pick a subject where you can write helpful firsthand tutorials, checklists, or step-by-step explanations for real beginners.',
      'Start for free on GitHub Pages, Hashnode, or Substack—upgrade to a custom domain only after publishing 20 solid posts.',
      'Answer one specific question per article using short paragraphs, clear headings, and original screenshots or examples.',
    ],
    freeTools: ['GitHub Pages', 'Google Search Console', 'Substack', 'Hemingway Editor', 'Keyword Planner'],
    commonMistake:
      'Publishing generic summaries that already exist everywhere. Firsthand notes, clear steps, and honest trade-offs win readers.',
    realisticOutcome:
      'Blogging is a slow, compounding path. Consistent writers typically see meaningful search traffic after 6–12 months.',
    bestFor: {
      strengths: ['writing'],
      time: ['part_time', 'steady', 'full_focus'],
    },
    iconName: 'book',
  },
  {
    id: 'ai-skills',
    number: '06',
    title: 'AI-based Digital Skills',
    category: 'services',
    categoryLabel: 'Client Services',
    startupCost: 'Free',
    timeToFirstDollar: '3–10 weeks',
    summary:
      'Learn how to pair human judgment with modern AI tools to streamline workflows, organize research, draft content systems, build no-code automations, or speed up creative production for real businesses.',
    incomeModel: 'Consulting retainers, workflow setup projects, content repurposing, and training workshops.',
    skills: [
      'Structured prompting',
      'Workflow mapping',
      'Fact verification',
      'No-code automation',
      'Quality control',
    ],
    beginnerSteps: [
      'Focus on practical business workflows—like turning long podcasts into clean newsletters or organizing customer FAQ libraries.',
      'Document 2–3 before-and-after case studies showing how much time and manual repetition your process actually saves.',
      'Pitch local service businesses or independent creators on a small, clearly scoped setup project with human review built in.',
    ],
    freeTools: ['Make Free Tier', 'Notion', 'Google Sheets', 'Zapier Free Tier', 'Docs & Slides'],
    commonMistake:
      'Selling raw, unedited copy-pasted output. Clients pay for reliable judgment, accuracy, privacy awareness, and finished quality.',
    realisticOutcome:
      'Strong near-term demand for practical setups, especially when paired with an existing skill like writing, ops, or design.',
    bestFor: {
      strengths: ['technical', 'writing'],
      time: ['part_time', 'steady', 'full_focus'],
    },
    iconName: 'cpu',
  },
];

export const BEGINNER_GUIDE_STEPS: GuideStep[] = [
  {
    id: 'step-1',
    stepNumber: '01',
    timeframe: 'Week 1',
    title: 'Commit to one path for 90 days',
    description:
      'Jumping between five business models every week guarantees zero progress. Choose the single method that best fits your natural strengths and available hours.',
    checklist: [
      { id: 'c1-1', label: 'Pick one method from the 6 paths above' },
      { id: 'c1-2', label: 'Block 5–10 focused hours on your weekly calendar' },
    ],
  },
  {
    id: 'step-2',
    stepNumber: '02',
    timeframe: 'Weeks 2–3',
    title: 'Learn just enough to build a sample',
    description:
      'Avoid endless tutorial loops. Study the core fundamentals using free documentation and YouTube walkthroughs, then immediately practice on a real exercise.',
    checklist: [
      { id: 'c2-1', label: 'Complete one practical mini-project without paying for courses' },
      { id: 'c2-2', label: 'Save your workflow notes into a repeatable checklist' },
    ],
  },
  {
    id: 'step-3',
    stepNumber: '03',
    timeframe: 'Week 4',
    title: 'Create 3 proof-of-work pieces',
    description:
      'Clients and audiences trust visible results more than resumes. Publish three clean samples, videos, articles, or templates that show what you can actually deliver.',
    checklist: [
      { id: 'c3-1', label: 'Publish 3 portfolio samples or starter pieces publicly' },
      { id: 'c3-2', label: 'Write a short summary explaining the problem each piece solves' },
    ],
  },
  {
    id: 'step-4',
    stepNumber: '04',
    timeframe: 'Month 2',
    title: 'Put your work in front of real people',
    description:
      'Distribution turns skill into income. Whether reaching out to prospective freelance clients or publishing helpful guides for searchers, show up consistently every week.',
    checklist: [
      { id: 'c4-1', label: 'Share your work or send tailored outreach to 10+ relevant people' },
      { id: 'c4-2', label: 'Ask for honest feedback on clarity and usefulness' },
    ],
  },
  {
    id: 'step-5',
    stepNumber: '05',
    timeframe: 'Month 3',
    title: 'Earn your first dollar and refine',
    description:
      'Your first $20 template sale or $100 client project validates demand. Focus on over-delivering, documenting what worked, and cutting habits that stall output.',
    checklist: [
      { id: 'c5-1', label: 'Track hours spent vs. actual outcome on every project' },
      { id: 'c5-2', label: 'Collect a brief testimonial or reader question to guide next work' },
    ],
  },
  {
    id: 'step-6',
    stepNumber: '06',
    timeframe: 'Months 4–6+',
    title: 'Compound trust into durable income',
    description:
      'Once you prove one method works, raise quality, systematize repetitive steps, and optionally layer a second complementary stream—like turning freelance notes into a digital guide.',
    checklist: [
      { id: 'c6-1', label: 'Increase rates or publish higher-value evergreen resources' },
      { id: 'c6-2', label: 'Set aside taxes and keep clean income records from day one' },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Do I need money to start earning online?',
    answer:
      'No. Every method covered on Earn Smart can be started for $0 using free tools like Google Docs, Canva, DaVinci Resolve, Notion, and GitHub Pages. Spend money on domains, microphones, or software upgrades only after your project shows real traction.',
  },
  {
    id: 'faq-2',
    question: 'How long does it realistically take to make my first income?',
    answer:
      'Service-based paths like freelancing and AI workflow setup can produce your first paid project in 2 to 10 weeks because you offer value directly to clients. Audience-based paths like YouTube, blogging, and affiliate marketing typically take 6 to 12+ months of consistent publishing before income becomes meaningful.',
  },
  {
    id: 'faq-3',
    question: 'Which earning method is best for a complete beginner?',
    answer:
      'If you want the fastest feedback and income, start with freelancing using one specific skill—writing, editing, basic web design, or spreadsheets. If you prefer building long-term assets quietly behind the scenes, start with digital templates or a focused blog.',
  },
  {
    id: 'faq-4',
    question: 'How can I spot online earning scams immediately?',
    answer:
      'Be cautious of anyone who guarantees daily passive income, asks you to pay upfront to "unlock" tasks, pressures you with countdown timers, or promises fast riches without real skills, clients, or customers. Legitimate income always traces back to solving a problem or creating value for someone else.',
  },
  {
    id: 'faq-5',
    question: 'Can students or full-time workers do this part-time?',
    answer:
      'Yes. Five to ten focused hours per week is enough to build momentum in one chosen path. Protecting a consistent schedule—such as one hour every evening or two weekend blocks—beats sporadic marathon sessions every time.',
  },
  {
    id: 'faq-6',
    question: 'Do I need a university degree or fancy equipment?',
    answer:
      'Rarely. Online clients and readers care about clear communication, reliability, and visible examples of your work. A dependable internet connection, a basic laptop or smartphone, and genuine curiosity are more than enough to get started.',
  },
  {
    id: 'faq-7',
    question: 'Does Earn Smart charge fees, track data, or guarantee results?',
    answer:
      'No. Earn Smart is a completely free, static educational guide with no login, no backend, no payment links, and no affiliate pressure. Any checklist progress you mark in the beginner guide stays solely in your own browser storage.',
  },
];
