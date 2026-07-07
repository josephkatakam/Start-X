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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
// Load Environment variables
dotenv_1.default.config();
// Middlewares
const auth_1 = require("./middleware/auth");
// Controllers
const authController = __importStar(require("./controllers/authController"));
const startupController = __importStar(require("./controllers/startupController"));
const messageController = __importStar(require("./controllers/messageController"));
const meetingController = __importStar(require("./controllers/meetingController"));
const aiController = __importStar(require("./controllers/aiController"));
const resourceController = __importStar(require("./controllers/resourceController"));
const adminController = __importStar(require("./controllers/adminController"));
const contactController = __importStar(require("./controllers/contactController"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// Security and Parsers
app.use((0, helmet_1.default)({
    crossOriginResourcePolicy: false // Allow loading resource links easily on client side
}));
app.use((0, cors_1.default)({
    origin: '*', // In production, restrict this to NextJS client domain
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express_1.default.json());
// Public Health Check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date(), service: 'Start X API' });
});
// --- AUTHENTICATION ROUTES ---
app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);
app.post('/api/auth/refresh', authController.refreshToken);
app.get('/api/auth/profile', auth_1.authenticateJWT, authController.getProfile);
app.put('/api/auth/profile', auth_1.authenticateJWT, authController.updateProfile);
// --- STARTUP LOGICS ---
app.get('/api/startups', auth_1.authenticateJWT, startupController.getStartups);
app.get('/api/startups/bookmarks', auth_1.authenticateJWT, startupController.getBookmarkedStartups);
app.get('/api/startups/:id', auth_1.authenticateJWT, startupController.getStartupById);
app.post('/api/startups', auth_1.authenticateJWT, startupController.createStartup);
app.put('/api/startups/:id', auth_1.authenticateJWT, startupController.updateStartup);
app.post('/api/startups/:id/like', auth_1.authenticateJWT, startupController.toggleLike);
app.post('/api/startups/:id/bookmark', auth_1.authenticateJWT, startupController.toggleBookmark);
app.post('/api/startups/:id/milestones', auth_1.authenticateJWT, startupController.addMilestone);
app.delete('/api/startups/milestones/:milestoneId', auth_1.authenticateJWT, startupController.deleteMilestone);
// --- CHAT SYSTEM ---
app.get('/api/messages/conversations', auth_1.authenticateJWT, messageController.getConversations);
app.get('/api/messages/thread/:contactId', auth_1.authenticateJWT, messageController.getMessages);
app.post('/api/messages', auth_1.authenticateJWT, messageController.sendMessage);
// --- MEETING SCHEDULER ---
app.get('/api/meetings', auth_1.authenticateJWT, meetingController.getMeetings);
app.post('/api/meetings', auth_1.authenticateJWT, meetingController.createMeeting);
app.put('/api/meetings/:id/status', auth_1.authenticateJWT, meetingController.updateMeetingStatus);
// --- AI ANALYTICS MODULES ---
app.post('/api/ai/analyze', auth_1.authenticateJWT, aiController.analyzeStartup);
app.post('/api/ai/validate-idea', auth_1.authenticateJWT, aiController.validateIdea);
// --- RESOURCES, EVENTS & NOTIFICATIONS ---
app.get('/api/resources', auth_1.authenticateJWT, resourceController.getResources);
app.get('/api/events', auth_1.authenticateJWT, resourceController.getEvents);
app.post('/api/events/:id/rsvp', auth_1.authenticateJWT, resourceController.rsvpEvent);
app.get('/api/notifications', auth_1.authenticateJWT, resourceController.getNotifications);
app.put('/api/notifications/:id/read', auth_1.authenticateJWT, resourceController.markNotificationRead);
app.post('/api/notifications/clear', auth_1.authenticateJWT, resourceController.clearAllNotifications);
// --- ADMIN SYSTEM PANEL ---
app.get('/api/admin/users', auth_1.authenticateJWT, (0, auth_1.authorizeRoles)('ADMIN'), adminController.getUsers);
app.put('/api/admin/startups/:id/verify', auth_1.authenticateJWT, (0, auth_1.authorizeRoles)('ADMIN'), adminController.verifyStartup);
app.get('/api/admin/stats', auth_1.authenticateJWT, (0, auth_1.authorizeRoles)('ADMIN'), adminController.getPlatformStats);
// --- PUBLIC FEEDBACK & Bug Submission ---
app.post('/api/contact', contactController.submitContactForm);
// Global Error Catching Middleware
const errorHandler = (err, req, res, next) => {
    console.error('[Error Handler]', err);
    res.status(500).json({ error: err.message || 'Internal Server Error' });
};
app.use(errorHandler);
app.listen(PORT, () => {
    console.log(`[Start X API Server] Running on port http://localhost:${PORT}`);
});
