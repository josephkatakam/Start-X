import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthenticatedRequest } from '../middleware/auth';

const prisma = new PrismaClient();

export async function getResources(req: AuthenticatedRequest, res: Response) {
  try {
    const { category } = req.query;

    const where: any = {};
    if (category) {
      where.category = category as string;
    }

    const resources = await prisma.resource.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return res.json(resources);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function getEvents(req: AuthenticatedRequest, res: Response) {
  try {
    const { type } = req.query;

    const where: any = {};
    if (type) {
      where.type = type as string;
    }

    const events = await prisma.event.findMany({
      where,
      orderBy: { date: 'asc' },
    });

    return res.json(events);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function rsvpEvent(req: AuthenticatedRequest, res: Response) {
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
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function getNotifications(req: AuthenticatedRequest, res: Response) {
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
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function markNotificationRead(req: AuthenticatedRequest, res: Response) {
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
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function clearAllNotifications(req: AuthenticatedRequest, res: Response) {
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
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}
