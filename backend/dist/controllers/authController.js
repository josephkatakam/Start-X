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
exports.register = register;
exports.login = login;
exports.refreshToken = refreshToken;
exports.getProfile = getProfile;
exports.updateProfile = updateProfile;
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcryptjs"));
const jwt = __importStar(require("jsonwebtoken"));
const prisma = new client_1.PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'startx_jwt_secret_key_987654321';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'startx_jwt_refresh_secret_key_123456789';
const generateTokens = (user) => {
    const tokenPayload = { id: user.id, email: user.email, role: user.role };
    const accessToken = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '1d' });
    const refreshToken = jwt.sign(tokenPayload, JWT_REFRESH_SECRET, { expiresIn: '7d' });
    return { accessToken, refreshToken };
};
async function register(req, res) {
    try {
        const { email, password, role, fullName } = req.body;
        if (!email || !password || !role || !fullName) {
            return res.status(400).json({ error: 'Missing required registration parameters' });
        }
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(409).json({ error: 'Email already registered' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const userRole = role.toUpperCase();
        if (!Object.values(client_1.Role).includes(userRole)) {
            return res.status(400).json({ error: 'Invalid user role' });
        }
        const newUser = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                role: userRole,
                profile: {
                    create: {
                        fullName,
                        bio: `Early stage ${userRole.toLowerCase()} on Start X`,
                    },
                },
            },
            include: {
                profile: true,
            },
        });
        const tokens = generateTokens(newUser);
        return res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: newUser.id,
                email: newUser.email,
                role: newUser.role,
                fullName: newUser.profile?.fullName,
            },
            ...tokens,
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function login(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Missing email or password' });
        }
        const user = await prisma.user.findUnique({
            where: { email },
            include: { profile: true },
        });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const tokens = generateTokens(user);
        return res.json({
            message: 'Login successful',
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                fullName: user.profile?.fullName,
            },
            ...tokens,
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function refreshToken(req, res) {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) {
            return res.status(400).json({ error: 'Refresh token is required' });
        }
        jwt.verify(refreshToken, JWT_REFRESH_SECRET, (err, user) => {
            if (err) {
                return res.status(403).json({ error: 'Forbidden: Invalid or expired refresh token' });
            }
            const tokens = generateTokens({ id: user.id, email: user.email, role: user.role });
            return res.json(tokens);
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function getProfile(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: { profile: true },
        });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        // Omit password hash
        const { password, ...userWithoutPassword } = user;
        return res.json(userWithoutPassword);
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
async function updateProfile(req, res) {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
        const { fullName, bio, company, title, industry, location, website, linkedin, skills, investorStage, investorMinTicket, investorMaxTicket, mentorExpertise, mentorAvailability, } = req.body;
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        const updatedProfile = await prisma.profile.upsert({
            where: { userId },
            update: {
                fullName,
                bio,
                company,
                title,
                industry,
                location,
                website,
                linkedin,
                skills,
                investorStage,
                investorMinTicket,
                investorMaxTicket,
                mentorExpertise,
                mentorAvailability,
            },
            create: {
                userId,
                fullName: fullName || 'Name Pending',
                bio,
                company,
                title,
                industry,
                location,
                website,
                linkedin,
                skills: skills || [],
                investorStage,
                investorMinTicket,
                investorMaxTicket,
                mentorExpertise,
                mentorAvailability,
            },
        });
        return res.json({
            message: 'Profile updated successfully',
            profile: updatedProfile,
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
