import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import { failure, success } from '../utils/response.js';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function register(req, res, next) {
  try {
    const payload = registerSchema.parse(req.body);
    const exists = await prisma.lender.findUnique({ where: { email: payload.email } });
    if (exists) return failure(res, 'Email already in use', 409);

    const passwordHash = await bcrypt.hash(payload.password, 10);
    const lender = await prisma.lender.create({
      data: { name: payload.name, email: payload.email, passwordHash },
    });

    return success(res, { id: lender.id, email: lender.email, name: lender.name }, 201);
  } catch (error) {
    return next(error);
  }
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function login(req, res, next) {
  try {
    const payload = loginSchema.parse(req.body);
    const lender = await prisma.lender.findUnique({ where: { email: payload.email } });
    if (!lender) return failure(res, 'Invalid credentials', 401);

    const validPassword = await bcrypt.compare(payload.password, lender.passwordHash);
    if (!validPassword) return failure(res, 'Invalid credentials', 401);

    const token = jwt.sign({ sub: lender.id, role: lender.role }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn,
    });

    return success(res, {
      token,
      lender: { id: lender.id, name: lender.name, email: lender.email, role: lender.role },
    });
  } catch (error) {
    return next(error);
  }
}
