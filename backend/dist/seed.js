"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('Clearing database...');
    await prisma.auditLog.deleteMany();
    await prisma.report.deleteMany();
    await prisma.review.deleteMany();
    await prisma.like.deleteMany();
    await prisma.bookmark.deleteMany();
    await prisma.resource.deleteMany();
    await prisma.event.deleteMany();
    await prisma.notification.deleteMany();
    await prisma.message.deleteMany();
    await prisma.meeting.deleteMany();
    await prisma.milestone.deleteMany();
    await prisma.startup.deleteMany();
    await prisma.profile.deleteMany();
    await prisma.user.deleteMany();
    console.log('Seeding database...');
    const hashedPassword = await bcrypt.hash('password123', 10);
    // 1. Create Admin
    const admin = await prisma.user.create({
        data: {
            email: 'admin@startx.com',
            password: hashedPassword,
            role: client_1.Role.ADMIN,
            profile: {
                create: {
                    fullName: 'Alexander Wright',
                    bio: 'Platform Administrator & Tech Lead',
                    location: 'San Francisco, CA',
                },
            },
        },
    });
    // 2. Create Founders
    const founder1 = await prisma.user.create({
        data: {
            email: 'founder1@startx.com',
            password: hashedPassword,
            role: client_1.Role.FOUNDER,
            profile: {
                create: {
                    fullName: 'Sarah Chen',
                    bio: 'AI researcher and entrepreneur. Building the future of neural interfaces.',
                    company: 'NeuroFlow',
                    title: 'CEO & Founder',
                    location: 'Boston, MA',
                    website: 'https://neuroflow.ai',
                    linkedin: 'https://linkedin.com/in/sarahchen-neuroflow',
                    skills: ['Python', 'PyTorch', 'Neuroscience', 'React', 'Startup Scaling'],
                },
            },
        },
    });
    const founder2 = await prisma.user.create({
        data: {
            email: 'founder2@startx.com',
            password: hashedPassword,
            role: client_1.Role.FOUNDER,
            profile: {
                create: {
                    fullName: 'Marcus Vance',
                    bio: 'Ex-stripe engineer. Passionate about decentralised fintech infrastructure.',
                    company: 'PayBlock',
                    title: 'Founder & Architect',
                    location: 'New York, NY',
                    website: 'https://payblock.io',
                    linkedin: 'https://linkedin.com/in/marcusvance-payblock',
                    skills: ['Rust', 'Solidity', 'Go', 'Financial Regulation', 'Distributed Systems'],
                },
            },
        },
    });
    const founder3 = await prisma.user.create({
        data: {
            email: 'founder3@startx.com',
            password: hashedPassword,
            role: client_1.Role.FOUNDER,
            profile: {
                create: {
                    fullName: 'Elena Rostova',
                    bio: 'Bioinformatics developer focused on cancer therapeutics research acceleration.',
                    company: 'BioVinci',
                    title: 'CEO',
                    location: 'San Diego, CA',
                    website: 'https://biovinci.com',
                    linkedin: 'https://linkedin.com/in/elenarostova-biovinci',
                    skills: ['Python', 'R', 'Bioinformatics', 'Cancer Research', 'VC Pitching'],
                },
            },
        },
    });
    // 3. Create Investors
    const investor1 = await prisma.user.create({
        data: {
            email: 'investor1@startx.com',
            password: hashedPassword,
            role: client_1.Role.INVESTOR,
            profile: {
                create: {
                    fullName: 'David Drummond',
                    bio: 'General Partner at Sequoia Labs. Focusing on Early Stage SaaS and Fintech.',
                    company: 'Sequoia Labs',
                    title: 'General Partner',
                    location: 'Palo Alto, CA',
                    website: 'https://sequoialabs.vc',
                    linkedin: 'https://linkedin.com/in/daviddrummond-vc',
                    investorStage: 'SEED, SERIES_A',
                    investorMinTicket: 100000,
                    investorMaxTicket: 1500000,
                },
            },
        },
    });
    const investor2 = await prisma.user.create({
        data: {
            email: 'investor2@startx.com',
            password: hashedPassword,
            role: client_1.Role.INVESTOR,
            profile: {
                create: {
                    fullName: 'Sofia Martinez',
                    bio: 'Angel Investor and Advisor. Ex-YCombinator Partner. Loves DeepTech and Healthcare.',
                    company: 'Martinez Capital',
                    title: 'Managing Director',
                    location: 'Austin, TX',
                    website: 'https://martinez.vc',
                    linkedin: 'https://linkedin.com/in/sofiamartinez-angel',
                    investorStage: 'PRE_SEED, SEED',
                    investorMinTicket: 25000,
                    investorMaxTicket: 250000,
                },
            },
        },
    });
    // 4. Create Mentors
    const mentor1 = await prisma.user.create({
        data: {
            email: 'mentor1@startx.com',
            password: hashedPassword,
            role: client_1.Role.MENTOR,
            profile: {
                create: {
                    fullName: 'Dr. Aris Thorne',
                    bio: '3x Founder in biotech, researcher at MIT. Helping deeptech startups align research with market.',
                    company: 'MIT Biotech Lab',
                    title: 'Director of Bioinformatics',
                    location: 'Cambridge, MA',
                    linkedin: 'https://linkedin.com/in/aristhorne-mit',
                    mentorExpertise: 'Biotechnology, IP Licensing, R&D Scaling, Pitching',
                    mentorAvailability: 'Tuesdays and Thursdays, 2 PM - 6 PM EST',
                },
            },
        },
    });
    const mentor2 = await prisma.user.create({
        data: {
            email: 'mentor2@startx.com',
            password: hashedPassword,
            role: client_1.Role.MENTOR,
            profile: {
                create: {
                    fullName: 'Rachel Green',
                    bio: 'Growth lead. Scaled SaaS companies from $0 to $50M ARR. Expert in SaaS sales & SEO.',
                    company: 'ScaleUp Consulting',
                    title: 'Principal Consultant',
                    location: 'Seattle, WA',
                    linkedin: 'https://linkedin.com/in/rachelgreen-growth',
                    mentorExpertise: 'SaaS Sales, B2B Growth, SEO, Product-Market Fit',
                    mentorAvailability: 'Mondays and Fridays, 9 AM - 12 PM PST',
                },
            },
        },
    });
    // 5. Create Startups
    const startup1 = await prisma.startup.create({
        data: {
            name: 'NeuroFlow',
            founderId: founder1.id,
            industry: 'AI',
            stage: 'MVP',
            fundingRequired: 500000,
            fundingRaised: 120000,
            equityOffered: 10,
            location: 'Boston, MA',
            website: 'https://neuroflow.ai',
            linkedin: 'https://linkedin.com/company/neuroflow-ai',
            businessModel: 'B2B SaaS licensing for researchers and neurotech clinics.',
            problemStatement: 'Analyzing EEG data takes weeks of manual processing, slowing down neurotech development and patient treatment.',
            solution: 'An AI-powered neural processing engine that automates EEG analysis with 99.4% accuracy in under 5 minutes.',
            marketSize: '$12 Billion Addressable Market.',
            competitors: 'BrainCo, Neurosky, Kernel (indirect).',
            revenueModel: 'SaaS subscriptions: $299/mo per researcher, custom Enterprise pricing.',
            isVerified: true,
            milestones: {
                create: [
                    {
                        title: 'Patent Filed',
                        description: 'Core machine learning neural extraction patent filed with USPTO.',
                        date: new Date('2026-02-15'),
                        status: 'COMPLETED',
                    },
                    {
                        title: 'Beta Launch',
                        description: 'Launch the browser-based analysis tool for 50 partner research institutions.',
                        date: new Date('2026-08-01'),
                        status: 'IN_PROGRESS',
                    },
                    {
                        title: 'Seed Round Closure',
                        description: 'Close $500K Seed funding to expand clinical validation testing.',
                        date: new Date('2026-11-30'),
                        status: 'PLANNED',
                    },
                ],
            },
        },
    });
    const startup2 = await prisma.startup.create({
        data: {
            name: 'PayBlock',
            founderId: founder2.id,
            industry: 'FinTech',
            stage: 'Early Traction',
            fundingRequired: 1500000,
            fundingRaised: 450000,
            equityOffered: 12.5,
            location: 'New York, NY',
            website: 'https://payblock.io',
            linkedin: 'https://linkedin.com/company/payblock-io',
            businessModel: 'Transactional fee (0.15% per settlement transaction) + infrastructure subscription.',
            problemStatement: 'Cross-border B2B settlement currently takes 3-5 working days with high intermediary bank transaction fees.',
            solution: 'A blockchain-powered layer-2 network for instant B2B fiat settlements with compliance built-in.',
            marketSize: '$140 Trillion annual B2B transaction volume.',
            competitors: 'Ripple, Swift GPI, Stellar.',
            revenueModel: '0.15% per transaction + $999/month for banks and financial institution APIs.',
            isVerified: true,
            milestones: {
                create: [
                    {
                        title: 'Compliance Sandbox Approval',
                        description: 'Approved by New York DFS to run pilot operations.',
                        date: new Date('2026-04-10'),
                        status: 'COMPLETED',
                    },
                    {
                        title: 'First Bank Partnership',
                        description: 'Integrate PayBlock settlement layer with a regional bank.',
                        date: new Date('2026-09-15'),
                        status: 'IN_PROGRESS',
                    },
                ],
            },
        },
    });
    const startup3 = await prisma.startup.create({
        data: {
            name: 'BioVinci',
            founderId: founder3.id,
            industry: 'Healthcare',
            stage: 'Idea',
            fundingRequired: 250000,
            fundingRaised: 0,
            equityOffered: 8,
            location: 'San Diego, CA',
            website: 'https://biovinci.com',
            linkedin: 'https://linkedin.com/company/biovinci',
            businessModel: 'Joint R&D ventures with pharma labs + software subscription.',
            problemStatement: 'Target identification in cancer drug discovery is slow and expensive, costing labs millions before testing.',
            solution: 'Synthesize bioinformatics modeling with generative chemical designs to test target binding affinity in silico.',
            marketSize: '$180 Billion pharmaceutical R&D market.',
            competitors: 'Schrödinger, Insilico Medicine.',
            revenueModel: 'Software access subscription at $1,200/seat/month and milestone-based royalties from partnered labs.',
            isVerified: false,
            milestones: {
                create: [
                    {
                        title: 'Proof of Concept Notebook',
                        description: 'Finished theoretical binding calculations for Leukemia drug targets.',
                        date: new Date('2026-05-01'),
                        status: 'COMPLETED',
                    },
                    {
                        title: 'MVP Construction',
                        description: 'Build web-based interface for molecular visualization and prediction.',
                        date: new Date('2026-10-01'),
                        status: 'PLANNED',
                    },
                ],
            },
        },
    });
    // 6. Create Events
    await prisma.event.createMany({
        data: [
            {
                title: 'Start X Pitch Day Summer 2026',
                description: 'Watch early-stage startups pitch to top-tier VC investors. Networking session to follow.',
                type: 'PITCH_DAY',
                date: new Date('2026-08-15T14:00:00.000Z'),
                location: 'Virtual Zoom Event',
                link: 'https://zoom.us/j/startx-pitch-day',
            },
            {
                title: 'AI Startup Bootcamp Hackathon',
                description: '48-hour build session focusing on LLM agents and neurotech applications. Prizes total $10,000.',
                type: 'HACKATHON',
                date: new Date('2026-09-05T09:00:00.000Z'),
                location: 'T-Hub Accelerator Hall, Austin, TX',
                link: 'https://startx.com/hackathon-2026',
            },
            {
                title: 'B2B Sales and Growth for Early Stage Startups',
                description: 'Webinar with Rachel Green on scaling SaaS pipelines and structuring B2B enterprise sales.',
                type: 'WEBINAR',
                date: new Date('2026-07-22T17:00:00.000Z'),
                location: 'Google Meet Platform',
                link: 'https://meet.google.com/startx-growth-webinar',
            },
        ],
    });
    // 7. Create Resources
    await prisma.resource.createMany({
        data: [
            {
                title: 'Y-Combinator Standard SAFE Template',
                description: 'Standard Simple Agreement for Future Equity document template. Free to download.',
                category: 'LEGAL',
                content: '# SAFE Agreement template\nThis is a standard SAFE agreement used for pre-seed and seed investments. Download the attached PDF for the full legal text.',
                fileUrl: 'https://startx.com/templates/yc-safe-valuation-cap.pdf',
            },
            {
                title: 'How to Build an Investor Pitch Deck',
                description: 'Complete guide detailing the 10 essential slides every startup founder needs in their pitch presentation.',
                category: 'GUIDE',
                content: '# The 10-Slide Pitch Deck Guide\n1. Problem\n2. Solution\n3. Product Demo\n4. Market Size (TAM/SAM)\n5. Business Model\n6. Competitors\n7. Marketing & Growth Plan\n8. Team\n9. Financial Projections\n10. Ask & Use of Funds',
                fileUrl: '',
            },
        ],
    });
    // 8. Create Messages
    await prisma.message.create({
        data: {
            senderId: founder1.id,
            receiverId: investor1.id,
            content: 'Hi David, I saw Sequoia Labs focuses on Seed Stage AI. We just uploaded our Pitch Deck for NeuroFlow and would love your feedback.',
        },
    });
    await prisma.message.create({
        data: {
            senderId: investor1.id,
            receiverId: founder1.id,
            content: 'Hi Sarah, thanks for reaching out. The neurotech EEG automation space is indeed interesting. Let me check the deck and I will get back to you about scheduling a call.',
            isRead: true,
        },
    });
    // 9. Create Meetings
    await prisma.meeting.create({
        data: {
            hostId: mentor1.id,
            guestId: founder3.id,
            title: 'BioVinci R&D Scaling Review',
            description: 'Review Elena\'s bioinformatics modeling proof of concept and discuss research pipeline milestones.',
            startTime: new Date('2026-07-15T15:00:00.000Z'),
            endTime: new Date('2026-07-15T15:45:00.000Z'),
            status: 'ACCEPTED',
            meetingLink: 'https://meet.google.com/biovinci-mentor-session',
        },
    });
    // 10. Create Notification
    await prisma.notification.create({
        data: {
            userId: founder1.id,
            title: 'New Message from David Drummond',
            content: 'You have received a new message from David Drummond (General Partner at Sequoia Labs).',
            type: 'MESSAGE',
        },
    });
    // 11. Create Bookmark
    await prisma.bookmark.create({
        data: {
            userId: investor1.id,
            startupId: startup1.id,
        },
    });
    // 12. Create Like
    await prisma.like.create({
        data: {
            userId: investor2.id,
            startupId: startup1.id,
        },
    });
    console.log('Database successfully seeded!');
}
main()
    .catch((e) => {
    console.error('Error during database seeding:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
