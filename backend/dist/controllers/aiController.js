"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeStartup = analyzeStartup;
exports.validateIdea = validateIdea;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function analyzeStartup(req, res) {
    try {
        const { startupId } = req.body;
        if (!startupId) {
            return res.status(400).json({ error: 'Startup ID is required' });
        }
        const startup = await prisma.startup.findUnique({
            where: { id: startupId },
        });
        if (!startup) {
            return res.status(404).json({ error: 'Startup not found' });
        }
        // Dynamic Mock calculation based on startup fields content length and values
        const textLength = (startup.problemStatement?.length || 0) +
            (startup.solution?.length || 0) +
            (startup.businessModel?.length || 0);
        const fundingStatus = startup.fundingRaised / (startup.fundingRequired || 1);
        // Compute scores
        const startupScore = Math.min(98, Math.max(55, Math.round(65 + (textLength / 40) + (fundingStatus * 15))));
        const fundingReadiness = Math.min(96, Math.max(48, Math.round(50 + (startup.fundingRaised > 0 ? 20 : 0) + (textLength / 50))));
        // Competitor mock feedback
        const competitorList = startup.competitors
            ? startup.competitors.split(',').map(c => c.trim())
            : ['Generic Inc.', 'Industry Giant Co.'];
        // Recommendations and feedback suggestions based on industry
        const recommendations = [];
        const improvements = [];
        const risks = [];
        if (startup.industry.toLowerCase() === 'ai') {
            recommendations.push('David Drummond (General Partner, Sequoia Labs) - Interested in DeepTech & AI.', 'Sofia Martinez (Angel Investor) - Focuses on Healthcare & Tech.');
            improvements.push('Elaborate on your proprietary dataset or unique training pipeline.', 'Add a clear slide showing your GPU infrastructure costs or compute efficiency.');
            risks.push('High model customization costs scaling limits.', 'Data privacy concerns or compliance restrictions in enterprise markets.');
        }
        else if (startup.industry.toLowerCase() === 'fintech') {
            recommendations.push('David Drummond (General Partner, Sequoia Labs) - Focuses on SaaS & Fintech.', 'Marcus Vance (Advisor) - Fintech infrastructure specialist.');
            improvements.push('Show a detailed compliance path (regulatory sandbox, licensing requirements).', 'Add transaction processing times and micro-fee breakdown.');
            risks.push('Heavy dependence on banking APIs or changes in central bank regulations.', 'Long lead times to sign up pilot financial institutions.');
        }
        else {
            recommendations.push('Sofia Martinez (Angel Investor) - Broad interest in SaaS & DeepTech.', 'Rachel Green (Mentor) - B2B sales and SaaS growth advisor.');
            improvements.push('Clearly define the Customer Acquisition Cost (CAC) vs. Customer Lifetime Value (LTV).', 'Highlight customer feedback quotes or pilot participant reviews.');
            risks.push('Low barrier to entry or fast-follower clones.', 'Direct distribution channel dependency.');
        }
        return res.json({
            startupId,
            name: startup.name,
            industry: startup.industry,
            scores: {
                startupScore,
                fundingReadiness,
            },
            analysis: {
                pitchImprovements: [
                    ...improvements,
                    'Present team expertise and research publications early in the slide deck.',
                    'Format financial tables to show clear month-over-month traction projections.'
                ],
                competitors: competitorList.map(comp => ({
                    name: comp,
                    threatLevel: Math.random() > 0.5 ? 'Medium' : 'High',
                    marketShareEstimate: `${Math.round(Math.random() * 20 + 5)}%`,
                })),
                investorRecommendations: recommendations,
                risks: [
                    ...risks,
                    'Founder-depended execution dependencies.',
                    'Long B2B enterprise buying cycles.'
                ],
                marketInsights: `The global ${startup.industry} sector is expanding at a CAGR of ${Math.round(Math.random() * 12 + 6)}%. Early movers leveraging automated platform solutions are seeing enhanced operating margins.`
            }
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function validateIdea(req, res) {
    try {
        const { title, description, industry } = req.body;
        if (!title || !description || !industry) {
            return res.status(400).json({ error: 'Title, description, and industry are required' });
        }
        // Dynamic mock validator
        const descriptionScore = Math.min(10, Math.max(3, Math.round(description.length / 50)));
        const marketFitChance = Math.round(60 + (descriptionScore * 3) + (Math.random() * 10));
        return res.json({
            title,
            industry,
            marketFitProbability: `${marketFitChance}%`,
            verdict: marketFitChance > 80 ? 'Highly Viable' : marketFitChance > 70 ? 'Viable' : 'Needs Iteration',
            feedback: {
                strengths: [
                    'Addresses a clear pain point in the market.',
                    `Leverages modern trends in the ${industry} ecosystem.`
                ],
                weaknesses: [
                    'High customer education required to scale.',
                    'Initial onboarding friction for non-technical users.'
                ],
                suggestions: [
                    'Run a smoke-test landing page to pre-sell the service before writing code.',
                    'Interview at least 15 prospective customers to refine the feature priority checklist.'
                ],
                businessNameIdeas: [
                    `${title}ly`,
                    `Apex${title}`,
                    `Flow${title}`,
                    `${title}Hub`,
                    `Nexus${title}`
                ]
            }
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
