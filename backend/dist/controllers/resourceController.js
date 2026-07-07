"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getResources = getResources;
exports.getEvents = getEvents;
exports.rsvpEvent = rsvpEvent;
exports.getNotifications = getNotifications;
exports.markNotificationRead = markNotificationRead;
exports.clearAllNotifications = clearAllNotifications;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function getResources(req, res) {
    try {
        const { category } = req.query;
        const where = {};
        if (category) {
            where.category = category;
        }
        const resources = await prisma.resource.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        });
        return res.json(resources);
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function getEvents(req, res) {
    try {
        const { type } = req.query;
        const where = {};
        if (type) {
            where.type = type;
        }
        const events = await prisma.event.findMany({
            where,
            orderBy: { date: 'asc' },
        });
        return res.json(events);
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function rsvpEvent(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const event = await prisma.event.findUnique({ where: { id } });
        if (!event) {
            return res.status(404).json({ error: 'Event not found' });
        }
        // Mock RSVP
        await prisma.auditLog.create({
            data: {
                userId,
                action: `RSVPed to event: ${event.title}`,
            },
        });
        await prisma.notification.create({
            data: {
                userId,
                title: 'RSVP Confirmed',
                content: `You have successfully RSVPed to the event "${event.title}". Check your calendar.`,
                type: 'INFO',
            },
        });
        return res.json({ message: 'RSVP successful' });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function getNotifications(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const notifications = await prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
        return res.json(notifications);
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function markNotificationRead(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const notification = await prisma.notification.findUnique({ where: { id } });
        if (!notification) {
            return res.status(404).json({ error: 'Notification not found' });
        }
        if (notification.userId !== userId) {
            return res.status(403).json({ error: 'Forbidden' });
        }
        await prisma.notification.update({
            where: { id },
            data: { isRead: true },
        });
        return res.json({ message: 'Notification marked as read' });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function clearAllNotifications(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        await prisma.notification.updateMany({
            where: { userId, isRead: false },
            data: { isRead: true },
        });
        return res.json({ message: 'All notifications cleared' });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
