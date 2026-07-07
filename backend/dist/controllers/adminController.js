"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUsers = getUsers;
exports.verifyStartup = verifyStartup;
exports.getPlatformStats = getPlatformStats;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function getUsers(req, res) {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                role: true,
                createdAt: true,
                profile: true,
            },
            orderBy: { createdAt: 'desc' },
        });
        return res.json(users);
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function verifyStartup(req, res) {
    try {
        const { id } = req.params;
        const { isVerified } = req.body; // boolean
        const startup = await prisma.startup.findUnique({ where: { id } });
        if (!startup) {
            return res.status(404).json({ error: 'Startup not found' });
        }
        const updated = await prisma.startup.update({
            where: { id },
            data: { isVerified },
        });
        // Notify founder
        await prisma.notification.create({
            data: {
                userId: startup.founderId,
                title: isVerified ? 'Startup Verified' : 'Startup Verification Suspended',
                content: isVerified
                    ? `Your startup "${startup.name}" has been verified by the Admin.`
                    : `Your startup "${startup.name}" verification status was modified.`,
                type: 'ALERT',
            },
        });
        return res.json({
            message: `Startup verification set to ${isVerified}`,
            startup: updated,
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function getPlatformStats(req, res) {
    try {
        const userCount = await prisma.user.count();
        const startupCount = await prisma.startup.count();
        const verifiedStartupCount = await prisma.startup.count({ where: { isVerified: true } });
        const meetingCount = await prisma.meeting.count();
        const startups = await prisma.startup.findMany({
            select: { fundingRaised: true, fundingRequired: true, industry: true },
        });
        const totalFundingRaised = startups.reduce((sum, s) => sum + s.fundingRaised, 0);
        const totalFundingRequired = startups.reduce((sum, s) => sum + s.fundingRequired, 0);
        // Group startups by industry
        const industryCounts = {};
        startups.forEach((s) => {
            industryCounts[s.industry] = (industryCounts[s.industry] || 0) + 1;
        });
        const auditLogs = await prisma.auditLog.findMany({
            take: 20,
            orderBy: { createdAt: 'desc' },
            include: {
                user: {
                    select: {
                        email: true,
                        profile: { select: { fullName: true } },
                    },
                },
            },
        });
        return res.json({
            summary: {
                users: userCount,
                startups: startupCount,
                verifiedStartups: verifiedStartupCount,
                meetings: meetingCount,
                totalFundingRaised,
                totalFundingRequired,
            },
            industryBreakdown: industryCounts,
            recentAuditLogs: auditLogs,
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
