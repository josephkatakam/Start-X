import { Response } from 'express';
import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { AuthenticatedRequest } from '../middleware/auth';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'startx_jwt_secret_key_987654321';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'startx_jwt_refresh_secret_key_123456789';

const generateTokens = (user: { id: string; email: string; role: Role }) => {
  const tokenPayload = { id: user.id, email: user.email, role: user.role };
  
  const accessToken = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '1d' });
  const refreshToken = jwt.sign(tokenPayload, JWT_REFRESH_SECRET, { expiresIn: '7d' });

  return { accessToken, refreshToken };
};

export async function register(req: AuthenticatedRequest, res: Response) {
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
    const userRole = role.toUpperCase() as Role;

    if (!Object.values(Role).includes(userRole)) {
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
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function login(req: AuthenticatedRequest, res: Response) {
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
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function refreshToken(req: AuthenticatedRequest, res: Response) {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ error: 'Refresh token is required' });
    }

    jwt.verify(refreshToken, JWT_REFRESH_SECRET, (err: any, user: any) => {
      if (err) {
        return res.status(403).json({ error: 'Forbidden: Invalid or expired refresh token' });
      }

      const tokens = generateTokens({ id: user.id, email: user.email, role: user.role });
      return res.json(tokens);
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function getProfile(req: AuthenticatedRequest, res: Response) {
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
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}

export async function updateProfile(req: AuthenticatedRequest, res: Response) {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const {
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
    } = req.body;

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
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}
