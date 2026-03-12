import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { failure } from '../utils/response.js';

export function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return failure(res, 'Missing or invalid authorization header', 401);
  }

  const token = authHeader.replace('Bearer ', '');

  try {
    req.user = jwt.verify(token, env.jwtSecret);
    return next();
  } catch {
    return failure(res, 'Invalid or expired token', 401);
  }
}
