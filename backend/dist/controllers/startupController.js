"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStartups = getStartups;
exports.getStartupById = getStartupById;
exports.createStartup = createStartup;
exports.updateStartup = updateStartup;
exports.toggleLike = toggleLike;
exports.toggleBookmark = toggleBookmark;
exports.getBookmarkedStartups = getBookmarkedStartups;
exports.addMilestone = addMilestone;
exports.deleteMilestone = deleteMilestone;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function getStartups(req, res) {
    try {
        const { search, industry, stage, location, minFunding, maxFunding, sortBy, page = '1', limit = '10' } = req.query;
        const pageNum = parseInt(page, 10);
        const limitNum = parseInt(limit, 10);
        const skip = (pageNum - 1) * limitNum;
        // Filters structure
        const where = {};
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { problemStatement: { contains: search, mode: 'insensitive' } },
                { solution: { contains: search, mode: 'insensitive' } },
            ];
        }
        if (industry) {
            where.industry = industry;
        }
        if (stage) {
            where.stage = stage;
        }
        if (location) {
            where.location = { contains: location, mode: 'insensitive' };
        }
        if (minFunding || maxFunding) {
            where.fundingRequired = {};
            if (minFunding) {
                where.fundingRequired.gte = parseFloat(minFunding);
            }
            if (maxFunding) {
                where.fundingRequired.lte = parseFloat(maxFunding);
            }
        }
        // Sorting structure
        let orderBy = { createdAt: 'desc' };
        if (sortBy === 'trending') {
            orderBy = { likes: { _count: 'desc' } };
        }
        else if (sortBy === 'fundingRaised') {
            orderBy = { fundingRaised: 'desc' };
        }
        else if (sortBy === 'fundingRequired') {
            orderBy = { fundingRequired: 'desc' };
        }
        else if (sortBy === 'name') {
            orderBy = { name: 'asc' };
        }
        const [startups, total] = await prisma.$transaction([
            prisma.startup.findMany({
                where,
                orderBy,
                skip,
                take: limitNum,
                include: {
                    founder: {
                        select: {
                            id: true,
                            email: true,
                            profile: {
                                select: {
                                    fullName: true,
                                    avatarUrl: true,
                                },
                            },
                        },
                    },
                    milestones: true,
                    _count: {
                        select: { likes: true, bookmarks: true },
                    },
                },
            }),
            prisma.startup.count({ where }),
        ]);
        // Check likes & bookmarks status for logged-in user
        const userId = req.user?.id;
        let userLikes = [];
        let userBookmarks = [];
        if (userId) {
            const likes = await prisma.like.findMany({
                where: { userId },
                select: { startupId: true },
            });
            userLikes = likes.map((l) => l.startupId);
            const bookmarks = await prisma.bookmark.findMany({
                where: { userId },
                select: { startupId: true },
            });
            userBookmarks = bookmarks.map((b) => b.startupId);
        }
        const startupsWithStatus = startups.map((s) => ({
            ...s,
            isLiked: userLikes.includes(s.id),
            isBookmarked: userBookmarks.includes(s.id),
        }));
        return res.json({
            startups: startupsWithStatus,
            total,
            page: pageNum,
            limit: limitNum,
            totalPages: Math.ceil(total / limitNum),
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function getStartupById(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user?.id;
        const startup = await prisma.startup.findUnique({
            where: { id },
            include: {
                founder: {
                    select: {
                        id: true,
                        email: true,
                        profile: true,
                    },
                },
                milestones: {
                    orderBy: { date: 'asc' },
                },
                _count: {
                    select: { likes: true, bookmarks: true },
                },
            },
        });
        if (!startup) {
            return res.status(404).json({ error: 'Startup not found' });
        }
        let isLiked = false;
        let isBookmarked = false;
        if (userId) {
            const like = await prisma.like.findUnique({
                where: { userId_startupId: { userId, startupId: id } },
            });
            isLiked = !!like;
            const bookmark = await prisma.bookmark.findUnique({
                where: { userId_startupId: { userId, startupId: id } },
            });
            isBookmarked = !!bookmark;
        }
        return res.json({
            ...startup,
            isLiked,
            isBookmarked,
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function createStartup(req, res) {
    try {
        const founderId = req.user?.id;
        if (!founderId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const { name, logoUrl, industry, stage, fundingRequired, fundingRaised = 0, equityOffered, location, website, linkedin, pitchDeckUrl, businessModel, problemStatement, solution, marketSize, competitors, revenueModel, } = req.body;
        if (!name || !industry || !stage || fundingRequired === undefined || equityOffered === undefined || !location) {
            return res.status(400).json({ error: 'Missing required startup fields' });
        }
        const newStartup = await prisma.startup.create({
            data: {
                name,
                logoUrl,
                founderId,
                industry,
                stage,
                fundingRequired: parseFloat(fundingRequired),
                fundingRaised: parseFloat(fundingRaised),
                equityOffered: parseFloat(equityOffered),
                location,
                website,
                linkedin,
                pitchDeckUrl,
                businessModel,
                problemStatement,
                solution,
                marketSize,
                competitors,
                revenueModel,
            },
        });
        // Create Audit Log
        await prisma.auditLog.create({
            data: {
                userId: founderId,
                action: `Created startup: ${name}`,
            },
        });
        return res.status(201).json({
            message: 'Startup profile created successfully',
            startup: newStartup,
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function updateStartup(req, res) {
    try {
        const { id } = req.params;
        const founderId = req.user?.id;
        if (!founderId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const startup = await prisma.startup.findUnique({ where: { id } });
        if (!startup) {
            return res.status(404).json({ error: 'Startup not found' });
        }
        // Allow Admin to edit, or the owner founder
        if (startup.founderId !== founderId && req.user?.role !== 'ADMIN') {
            return res.status(403).json({ error: 'Forbidden: You do not own this startup profile' });
        }
        const { name, logoUrl, industry, stage, fundingRequired, fundingRaised, equityOffered, location, website, linkedin, pitchDeckUrl, businessModel, problemStatement, solution, marketSize, competitors, revenueModel, } = req.body;
        const updatedStartup = await prisma.startup.update({
            where: { id },
            data: {
                name,
                logoUrl,
                industry,
                stage,
                fundingRequired: fundingRequired !== undefined ? parseFloat(fundingRequired) : undefined,
                fundingRaised: fundingRaised !== undefined ? parseFloat(fundingRaised) : undefined,
                equityOffered: equityOffered !== undefined ? parseFloat(equityOffered) : undefined,
                location,
                website,
                linkedin,
                pitchDeckUrl,
                businessModel,
                problemStatement,
                solution,
                marketSize,
                competitors,
                revenueModel,
            },
        });
        return res.json({
            message: 'Startup profile updated successfully',
            startup: updatedStartup,
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function toggleLike(req, res) {
    try {
        const { id } = req.params; // Startup ID
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const existingLike = await prisma.like.findUnique({
            where: { userId_startupId: { userId, startupId: id } },
        });
        if (existingLike) {
            await prisma.like.delete({
                where: { userId_startupId: { userId, startupId: id } },
            });
            return res.json({ isLiked: false });
        }
        else {
            await prisma.like.create({
                data: { userId, startupId: id },
            });
            return res.json({ isLiked: true });
        }
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function toggleBookmark(req, res) {
    try {
        const { id } = req.params; // Startup ID
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const existingBookmark = await prisma.bookmark.findUnique({
            where: { userId_startupId: { userId, startupId: id } },
        });
        if (existingBookmark) {
            await prisma.bookmark.delete({
                where: { userId_startupId: { userId, startupId: id } },
            });
            return res.json({ isBookmarked: false });
        }
        else {
            await prisma.bookmark.create({
                data: { userId, startupId: id },
            });
            return res.json({ isBookmarked: true });
        }
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function getBookmarkedStartups(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const bookmarks = await prisma.bookmark.findMany({
            where: { userId },
            include: {
                startup: {
                    include: {
                        founder: {
                            select: {
                                profile: {
                                    select: { fullName: true },
                                },
                            },
                        },
                    },
                },
            },
        });
        return res.json(bookmarks.map((b) => b.startup));
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function addMilestone(req, res) {
    try {
        const { id } = req.params; // Startup ID
        const founderId = req.user?.id;
        const startup = await prisma.startup.findUnique({ where: { id } });
        if (!startup) {
            return res.status(404).json({ error: 'Startup not found' });
        }
        if (startup.founderId !== founderId && req.user?.role !== 'ADMIN') {
            return res.status(403).json({ error: 'Forbidden: You do not own this startup' });
        }
        const { title, description, date, status } = req.body;
        if (!title || !date) {
            return res.status(400).json({ error: 'Title and Date are required' });
        }
        const milestone = await prisma.milestone.create({
            data: {
                startupId: id,
                title,
                description,
                date: new Date(date),
                status: status || 'PLANNED',
            },
        });
        return res.status(201).json({
            message: 'Milestone added successfully',
            milestone,
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function deleteMilestone(req, res) {
    try {
        const { milestoneId } = req.params;
        const founderId = req.user?.id;
        const milestone = await prisma.milestone.findUnique({
            where: { id: milestoneId },
            include: { startup: true },
        });
        if (!milestone) {
            return res.status(404).json({ error: 'Milestone not found' });
        }
        if (milestone.startup.founderId !== founderId && req.user?.role !== 'ADMIN') {
            return res.status(403).json({ error: 'Forbidden: You do not own this startup' });
        }
        await prisma.milestone.delete({ where: { id: milestoneId } });
        return res.json({ message: 'Milestone deleted successfully' });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
