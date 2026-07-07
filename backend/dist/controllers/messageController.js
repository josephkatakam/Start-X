"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getConversations = getConversations;
exports.getMessages = getMessages;
exports.sendMessage = sendMessage;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function getConversations(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        // Retrieve unique list of users who have messaged or been messaged by this user
        const sentMessages = await prisma.message.findMany({
            where: { senderId: userId },
            select: { receiverId: true },
            distinct: ['receiverId'],
        });
        const receivedMessages = await prisma.message.findMany({
            where: { receiverId: userId },
            select: { senderId: true },
            distinct: ['senderId'],
        });
        const userIds = Array.from(new Set([
            ...sentMessages.map((m) => m.receiverId),
            ...receivedMessages.map((m) => m.senderId),
        ]));
        const conversations = await prisma.user.findMany({
            where: { id: { in: userIds } },
            select: {
                id: true,
                email: true,
                role: true,
                profile: {
                    select: {
                        fullName: true,
                        avatarUrl: true,
                        company: true,
                        title: true,
                    },
                },
            },
        });
        // Append last message info to each conversation
        const conversationsWithLastMessage = await Promise.all(conversations.map(async (contact) => {
            const lastMsg = await prisma.message.findFirst({
                where: {
                    OR: [
                        { senderId: userId, receiverId: contact.id },
                        { senderId: contact.id, receiverId: userId },
                    ],
                },
                orderBy: { createdAt: 'desc' },
            });
            const unreadCount = await prisma.message.count({
                where: {
                    senderId: contact.id,
                    receiverId: userId,
                    isRead: false,
                },
            });
            return {
                contact,
                lastMessage: lastMsg,
                unreadCount,
            };
        }));
        // Sort by last message date
        conversationsWithLastMessage.sort((a, b) => {
            const dateA = a.lastMessage?.createdAt.getTime() || 0;
            const dateB = b.lastMessage?.createdAt.getTime() || 0;
            return dateB - dateA;
        });
        return res.json(conversationsWithLastMessage);
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function getMessages(req, res) {
    try {
        const { contactId } = req.params;
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const messages = await prisma.message.findMany({
            where: {
                OR: [
                    { senderId: userId, receiverId: contactId },
                    { senderId: contactId, receiverId: userId },
                ],
            },
            orderBy: { createdAt: 'asc' },
        });
        // Mark messages as read
        await prisma.message.updateMany({
            where: {
                senderId: contactId,
                receiverId: userId,
                isRead: false,
            },
            data: { isRead: true },
        });
        return res.json(messages);
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function sendMessage(req, res) {
    try {
        const userId = req.user?.id;
        const { receiverId, content, attachmentUrl, attachmentName } = req.body;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        if (!receiverId || !content) {
            return res.status(400).json({ error: 'Receiver and content are required' });
        }
        const newMessage = await prisma.message.create({
            data: {
                senderId: userId,
                receiverId,
                content,
                attachmentUrl,
                attachmentName,
            },
        });
        // Create Notification
        const sender = await prisma.user.findUnique({
            where: { id: userId },
            include: { profile: true },
        });
        await prisma.notification.create({
            data: {
                userId: receiverId,
                title: `Message from ${sender?.profile?.fullName || 'User'}`,
                content: content.length > 60 ? `${content.substring(0, 60)}...` : content,
                type: 'MESSAGE',
            },
        });
        return res.status(201).json(newMessage);
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
