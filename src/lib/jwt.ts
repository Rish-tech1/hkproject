import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'hk_consultancy_super_secure_jwt_token_secret_key_2026';

export function signToken(payload: { username: string }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET) as { username: string };
  } catch (error) {
    return null;
  }
}
