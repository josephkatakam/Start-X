import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

// Load Environment variables
dotenv.config();

// Middlewares
import { authenticateJWT, authorizeRoles } from './middleware/auth';

// Controllers
import * as authController from './controllers/authController';
import * as startupController from './controllers/startupController';
import * as messageController from './controllers/messageController';
import * as meetingController from './controllers/meetingController';
import * as aiController from './controllers/aiController';
import * as resourceController from './controllers/resourceController';
import * as adminController from './controllers/adminController';
import * as contactController from './controllers/contactController';

const app = express();
const PORT = process.env.PORT || 5000;

// Security and Parsers
app.use(helmet({
  crossOriginResourcePolicy: false // Allow loading resource links easily on client side
}));
app.use(cors({
  origin: '*', // In production, restrict this to NextJS client domain
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Public Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date(), service: 'Start X API' });
});

// --- AUTHENTICATION ROUTES ---
app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);
app.post('/api/auth/refresh', authController.refreshToken);
app.get('/api/auth/profile', authenticateJWT as any, authController.getProfile as any);
app.put('/api/auth/profile', authenticateJWT as any, authController.updateProfile as any);

// --- STARTUP LOGICS ---
app.get('/api/startups', authenticateJWT as any, startupController.getStartups as any);
app.get('/api/startups/bookmarks', authenticateJWT as any, startupController.getBookmarkedStartups as any);
app.get('/api/startups/:id', authenticateJWT as any, startupController.getStartupById as any);
app.post('/api/startups', authenticateJWT as any, startupController.createStartup as any);
app.put('/api/startups/:id', authenticateJWT as any, startupController.updateStartup as any);
app.post('/api/startups/:id/like', authenticateJWT as any, startupController.toggleLike as any);
app.post('/api/startups/:id/bookmark', authenticateJWT as any, startupController.toggleBookmark as any);
app.post('/api/startups/:id/milestones', authenticateJWT as any, startupController.addMilestone as any);
app.delete('/api/startups/milestones/:milestoneId', authenticateJWT as any, startupController.deleteMilestone as any);

// --- CHAT SYSTEM ---
app.get('/api/messages/conversations', authenticateJWT as any, messageController.getConversations as any);
app.get('/api/messages/thread/:contactId', authenticateJWT as any, messageController.getMessages as any);
app.post('/api/messages', authenticateJWT as any, messageController.sendMessage as any);

// --- MEETING SCHEDULER ---
app.get('/api/meetings', authenticateJWT as any, meetingController.getMeetings as any);
app.post('/api/meetings', authenticateJWT as any, meetingController.createMeeting as any);
app.put('/api/meetings/:id/status', authenticateJWT as any, meetingController.updateMeetingStatus as any);

// --- AI ANALYTICS MODULES ---
app.post('/api/ai/analyze', authenticateJWT as any, aiController.analyzeStartup as any);
app.post('/api/ai/validate-idea', authenticateJWT as any, aiController.validateIdea as any);

// --- RESOURCES, EVENTS & NOTIFICATIONS ---
app.get('/api/resources', authenticateJWT as any, resourceController.getResources as any);
app.get('/api/events', authenticateJWT as any, resourceController.getEvents as any);
app.post('/api/events/:id/rsvp', authenticateJWT as any, resourceController.rsvpEvent as any);
app.get('/api/notifications', authenticateJWT as any, resourceController.getNotifications as any);
app.put('/api/notifications/:id/read', authenticateJWT as any, resourceController.markNotificationRead as any);
app.post('/api/notifications/clear', authenticateJWT as any, resourceController.clearAllNotifications as any);

// --- ADMIN SYSTEM PANEL ---
app.get('/api/admin/users', authenticateJWT as any, authorizeRoles('ADMIN') as any, adminController.getUsers as any);
app.put('/api/admin/startups/:id/verify', authenticateJWT as any, authorizeRoles('ADMIN') as any, adminController.verifyStartup as any);
app.get('/api/admin/stats', authenticateJWT as any, authorizeRoles('ADMIN') as any, adminController.getPlatformStats as any);

// --- PUBLIC FEEDBACK & Bug Submission ---
app.post('/api/contact', contactController.submitContactForm);

// Global Error Catching Middleware
const errorHandler: express.ErrorRequestHandler = (err, req, res, next) => {
  console.error('[Error Handler]', err);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
};
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`[Start X API Server] Running on port http://localhost:${PORT}`);
});
