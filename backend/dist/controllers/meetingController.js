"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMeetings = getMeetings;
exports.createMeeting = createMeeting;
exports.updateMeetingStatus = updateMeetingStatus;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function getMeetings(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const meetings = await prisma.meeting.findMany({
            where: {
                OR: [
                    { hostId: userId },
                    { guestId: userId },
                ],
            },
            include: {
                host: {
                    select: {
                        id: true,
                        email: true,
                        role: true,
                        profile: {
                            select: { fullName: true, avatarUrl: true },
                        },
                    },
                },
                guest: {
                    select: {
                        id: true,
                        email: true,
                        role: true,
                        profile: {
                            select: { fullName: true, avatarUrl: true },
                        },
                    },
                },
            },
            orderBy: { startTime: 'asc' },
        });
        return res.json(meetings);
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function createMeeting(req, res) {
    try {
        const hostId = req.user?.id;
        const { guestId, title, description, startTime, endTime } = req.body;
        if (!hostId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        if (!guestId || !title || !startTime || !endTime) {
            return res.status(400).json({ error: 'Missing required scheduling fields' });
        }
        // Generate a mock meeting link (e.g. daily.co/zoom simulated URL)
        const randomSessionId = Math.random().toString(36).substring(2, 10);
        const meetingLink = `https://meet.startx.com/${randomSessionId}`;
        const newMeeting = await prisma.meeting.create({
            data: {
                hostId,
                guestId,
                title,
                description,
                startTime: new Date(startTime),
                endTime: new Date(endTime),
                status: 'PENDING',
                meetingLink,
            },
        });
        // Notify guest
        const host = await prisma.user.findUnique({
            where: { id: hostId },
            include: { profile: true },
        });
        await prisma.notification.create({
            data: {
                userId: guestId,
                title: 'New Meeting Invitation',
                content: `You have been invited to "${title}" by ${host?.profile?.fullName || 'User'}.`,
                type: 'MEETING',
            },
        });
        return res.status(201).json({
            message: 'Meeting scheduled successfully',
            meeting: newMeeting,
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function updateMeetingStatus(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user?.id;
        const { status } = req.body; // ACCEPTED, DECLINED, COMPLETED
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const meeting = await prisma.meeting.findUnique({ where: { id } });
        if (!meeting) {
            return res.status(404).json({ error: 'Meeting not found' });
        }
        // Only host or guest can edit status
        if (meeting.hostId !== userId && meeting.guestId !== userId && req.user?.role !== 'ADMIN') {
            return res.status(403).json({ error: 'Forbidden: Unauthorized to edit this meeting' });
        }
        const updatedMeeting = await prisma.meeting.update({
            where: { id },
            data: { status },
        });
        // Notify the other party
        const notifierId = meeting.hostId === userId ? meeting.guestId : meeting.hostId;
        const modifier = await prisma.user.findUnique({
            where: { id: userId },
            include: { profile: true },
        });
        await prisma.notification.create({
            data: {
                userId: notifierId,
                title: `Meeting Request ${status.toLowerCase()}`,
                content: `The meeting "${meeting.title}" was ${status.toLowerCase()} by ${modifier?.profile?.fullName || 'User'}.`,
                type: 'MEETING',
            },
        });
        return res.json({
            message: `Meeting status updated to ${status}`,
            meeting: updatedMeeting,
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
