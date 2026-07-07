// Client-side API wrapper for Start X
// Supports communicating with Express backend if running, with a clean local mock fallback.

const API_BASE_URL = 'http://localhost:5000/api';

// Realistic local seed data for instant standalone operation
export const MOCK_STARTUPS = [
  {
    id: 's1',
    name: 'NeuroFlow',
    industry: 'AI',
    stage: 'MVP',
    fundingRequired: 500000,
    fundingRaised: 120000,
    equityOffered: 10,
    location: 'Boston, MA',
    website: 'https://neuroflow.ai',
    logoUrl: null,
    linkedin: 'https://linkedin.com/company/neuroflow-ai',
    businessModel: 'B2B SaaS licensing for researchers and neurotech clinics.',
    problemStatement: 'Analyzing EEG data takes weeks of manual processing, slowing down neurotech development and patient treatment.',
    solution: 'An AI-powered neural processing engine that automates EEG analysis with 99.4% accuracy in under 5 minutes.',
    marketSize: '$12 Billion Addressable Market.',
    competitors: 'BrainCo, Neurosky, Kernel (indirect).',
    revenueModel: 'SaaS subscriptions: $299/mo per researcher, custom Enterprise pricing.',
    isVerified: true,
    likesCount: 24,
    bookmarksCount: 8,
    isLiked: false,
    isBookmarked: false,
    founder: {
      profile: {
        fullName: 'Sarah Chen',
        bio: 'AI researcher and entrepreneur.',
        avatarUrl: null
      }
    },
    milestones: [
      { id: 'm1', title: 'Patent Filed', description: 'Core neural extraction patent filed.', date: '2026-02-15', status: 'COMPLETED' },
      { id: 'm2', title: 'Beta Launch', description: 'Launch tool for 50 research labs.', date: '2026-08-01', status: 'IN_PROGRESS' }
    ]
  },
  {
    id: 's2',
    name: 'PayBlock',
    industry: 'FinTech',
    stage: 'Early Traction',
    fundingRequired: 1500000,
    fundingRaised: 450000,
    equityOffered: 12.5,
    location: 'New York, NY',
    website: 'https://payblock.io',
    logoUrl: null,
    linkedin: 'https://linkedin.com/company/payblock-io',
    businessModel: 'Transactional fee (0.15% per settlement transaction) + infrastructure subscription.',
    problemStatement: 'Cross-border B2B settlement currently takes 3-5 working days with high intermediary bank transaction fees.',
    solution: 'A blockchain-powered layer-2 network for instant B2B fiat settlements with compliance built-in.',
    marketSize: '$140 Trillion annual B2B transaction volume.',
    competitors: 'Ripple, Swift GPI, Stellar.',
    revenueModel: '0.15% per transaction + $999/month for financial APIs.',
    isVerified: true,
    likesCount: 42,
    bookmarksCount: 15,
    isLiked: true,
    isBookmarked: true,
    founder: {
      profile: {
        fullName: 'Marcus Vance',
        bio: 'Ex-stripe engineer.',
        avatarUrl: null
      }
    },
    milestones: [
      { id: 'm3', title: 'Sandbox Approval', description: 'NY DFS sandbox pilot approved.', date: '2026-04-10', status: 'COMPLETED' }
    ]
  },
  {
    id: 's3',
    name: 'BioVinci',
    industry: 'Healthcare',
    stage: 'Idea',
    fundingRequired: 250000,
    fundingRaised: 0,
    equityOffered: 8,
    location: 'San Diego, CA',
    website: 'https://biovinci.com',
    logoUrl: null,
    linkedin: 'https://linkedin.com/company/biovinci',
    businessModel: 'Joint R&D ventures with pharma labs + software subscription.',
    problemStatement: 'Target identification in cancer drug discovery is slow and expensive, costing labs millions before testing.',
    solution: 'Synthesize bioinformatics modeling with generative chemical designs to test target binding affinity in silico.',
    marketSize: '$180 Billion pharmaceutical R&D market.',
    competitors: 'Schrödinger, Insilico Medicine.',
    revenueModel: 'Software access subscription at $1,200/seat/month.',
    isVerified: false,
    likesCount: 12,
    bookmarksCount: 3,
    isLiked: false,
    isBookmarked: false,
    founder: {
      profile: {
        fullName: 'Elena Rostova',
        bio: 'Bioinformatics developer.',
        avatarUrl: null
      }
    },
    milestones: [
      { id: 'm4', title: 'Proof of Concept Notebook', description: 'Finished theoretical binding calculations.', date: '2026-05-01', status: 'COMPLETED' }
    ]
  }
];

export const MOCK_EVENTS = [
  { id: 'e1', title: 'Start X Pitch Day Summer 2026', description: 'Watch early-stage startups pitch to top-tier VC investors. Networking session to follow.', type: 'PITCH_DAY', date: '2026-08-15T14:00:00.000Z', location: 'Virtual Zoom Event', link: 'https://zoom.us/j/startx-pitch-day' },
  { id: 'e2', title: 'AI Startup Bootcamp Hackathon', description: '48-hour build session focusing on LLM agents and neurotech applications. Prizes total $10,000.', type: 'HACKATHON', date: '2026-09-05T09:00:00.000Z', location: 'T-Hub Accelerator Hall, Austin, TX', link: 'https://startx.com/hackathon-2026' },
  { id: 'e3', title: 'B2B Sales and Growth for Early Stage Startups', description: 'Webinar with Rachel Green on scaling SaaS pipelines and structuring B2B enterprise sales.', type: 'WEBINAR', date: '2026-07-22T17:00:00.000Z', location: 'Google Meet Platform', link: 'https://meet.google.com/startx-growth-webinar' }
];

export const MOCK_RESOURCES = [
  { id: 'r1', title: 'Y-Combinator Standard SAFE Template', description: 'Standard Simple Agreement for Future Equity document template. Free to download.', category: 'LEGAL', fileUrl: 'https://startx.com/templates/yc-safe-valuation-cap.pdf' },
  { id: 'r2', title: 'How to Build an Investor Pitch Deck', description: 'Complete guide detailing the 10 essential slides every startup founder needs in their pitch presentation.', category: 'GUIDE', fileUrl: '' }
];

export const MOCK_MEETINGS = [
  { id: 'mt1', title: 'BioVinci R&D Scaling Review', description: 'Review Elena\'s bioinformatics modeling proof of concept.', startTime: '2026-07-15T15:00:00.000Z', endTime: '2026-07-15T15:45:00.000Z', status: 'ACCEPTED', meetingLink: 'https://meet.google.com/biovinci-mentor-session', host: { profile: { fullName: 'Dr. Aris Thorne' } }, guest: { profile: { fullName: 'Elena Rostova' } } }
];

export const MOCK_INVESTORS = [
  { id: 'i1', fullName: 'Sofia Martinez', company: 'Apex Ventures', title: 'Managing Partner', location: 'San Francisco, CA', stage: 'SEED', minTicket: 100000, maxTicket: 500000, industries: ['AI', 'FinTech', 'SaaS'], bio: 'Focusing on early-stage seed tickets with strong technical founders.', linkedin: 'https://linkedin.com/in/sofiamartinez' },
  { id: 'i2', fullName: 'David Drummond', company: 'Sequoia Labs', title: 'General Partner', location: 'New York, NY', stage: 'SERIES_A', minTicket: 500000, maxTicket: 2000000, industries: ['Healthcare', 'Cybersecurity', 'Robotics'], bio: 'Deep tech investor helping build generational computing companies.', linkedin: 'https://linkedin.com/in/daviddrummond' },
  { id: 'i3', fullName: 'Emily Chen', company: 'Blue Sky Syndicate', title: 'Lead Angel', location: 'Austin, TX', stage: 'PRE_SEED', minTicket: 250000, maxTicket: 100000, industries: ['EdTech', 'E-commerce', 'SaaS'], bio: 'Active angel wrapper assisting early MVP validation stages.', linkedin: 'https://linkedin.com/in/emilychen' }
];

export const MOCK_MENTORS = [
  { id: 'm1', fullName: 'Dr. Aris Thorne', company: 'MIT Biotech', title: 'Principal Investigator', location: 'Boston, MA', expertise: 'Healthcare & Biotech R&D', availability: 'Tuesdays & Thursdays, 2-5 PM EST', bio: 'Helping founders validate bio-affinity target calculations and regulatory pipelines.', linkedin: 'https://linkedin.com/in/aristhorne' },
  { id: 'm2', fullName: 'Rachel Green', company: 'SaaS Growth Lab', title: 'VP Growth & Sales', location: 'Seattle, WA', expertise: 'SaaS Go-To-Market & Enterprise Sales', availability: 'Mondays 9-11 AM PST', bio: 'Ex-Salesforce lead focused on building reliable B2B commercial scaling models.', linkedin: 'https://linkedin.com/in/rachelgreen' },
  { id: 'm3', fullName: 'Devon Patel', company: 'Decentralized Tech', title: 'Lead Blockchain Architect', location: 'Denver, CO', expertise: 'FinTech, Web3, & Rust Dev', availability: 'Fridays 3-6 PM MST', bio: 'Advising on fintech APIs compliance and distributed ledger scalability.', linkedin: 'https://linkedin.com/in/devonpatel' }
];

export const MOCK_COMMUNITY_POSTS = [
  {
    id: 'p1',
    author: 'Sarah Chen',
    role: 'FOUNDER',
    avatar: 'SC',
    title: 'How are people handling compliance for AI-generated medical reports?',
    content: 'We are mapping our regulatory pipeline for NeuroFlow EEG summaries. If anyone has experience navigating FDA pre-approvals or HIPAA safeguards for LLMs in clinical contexts, would love to compare notes!',
    category: 'Founders',
    likes: 18,
    replies: [
      { author: 'Dr. Aris Thorne', role: 'MENTOR', avatar: 'AT', content: 'You will want to look into FDA software as a medical device (SaMD) classifications. Ensure your data processing runs in a fully sandboxed AWS health silo.', time: '2 hours ago' }
    ],
    time: '4 hours ago'
  },
  {
    id: 'p2',
    author: 'Sofia Martinez',
    role: 'INVESTOR',
    avatar: 'SM',
    title: 'What ticket sizes are early-stage AI founders looking for in Q3?',
    content: 'Observing a lot of pre-revenue seed valuations shifting. VCs are prioritizing capital efficiency over raw speed. Founders, what are your current targets and expected runway?',
    category: 'Investors',
    likes: 31,
    replies: [
      { author: 'Elena Rostova', role: 'FOUNDER', avatar: 'ER', content: 'Targeting $250k on a standard SAFE template for 12 months runway. Mainly to finance initial computational research databases.', time: '1 hour ago' }
    ],
    time: 'Yesterday'
  }
];

export const MOCK_COMMUNITY_POLLS = [
  {
    id: 'pl1',
    question: 'Which legal template do you prefer for initial pre-seed funding rounds?',
    options: [
      { text: 'YC SAFE (Valuation Cap only)', votes: 42 },
      { text: 'YC SAFE (Discount only)', votes: 12 },
      { text: 'Convertible Note with Interest', votes: 8 },
      { text: 'Priced Equity Round', votes: 5 }
    ]
  }
];

export const MOCK_NOTIFICATIONS = [
  { id: 'n1', title: 'Meeting Confirmed', content: 'Your advisory slot with Dr. Aris Thorne is confirmed for July 15th.', type: 'MEETING', isRead: false, createdAt: '2026-07-07T18:00:00.000Z' },
  { id: 'n2', title: 'New Message Recieved', content: 'David Drummond sent you a message: "What is the target customer acquisition pipeline status?"', type: 'MESSAGE', isRead: false, createdAt: '2026-07-07T16:30:00.000Z' },
  { id: 'n3', title: 'AI Evaluation Ready', content: 'AI Pitch Report completed for NeuroFlow. Score: 82%. View improvements.', type: 'ALERT', isRead: true, createdAt: '2026-07-06T12:00:00.000Z' }
];


// Helper to check token
function getHeaders() {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : '';
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
}

export async function request(path: string, options: RequestInit = {}) {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        ...getHeaders(),
        ...options.headers,
      },
    });

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.error || `HTTP error ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.warn(`API call failed for ${path}, utilizing client fallback:`, error);
    throw error; // Let caller catch and handle fallback
  }
}
