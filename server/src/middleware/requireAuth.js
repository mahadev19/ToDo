import jwt from 'jsonwebtoken';

// Stop at startup if the secret is missing, instead of failing at log in.
if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing from .env');

// Lets a request through only with a valid "Authorization: Bearer <token>"
// header, and saves who is asking in req.userId.
export function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');
  let userId;
  if (scheme === 'Bearer' && token) {
    try {
      // Throws if the token is fake or has expired.
      userId = jwt.verify(token, process.env.JWT_SECRET).userId;
    } catch {
      // userId stays undefined, so the request is rejected below.
    }
  }
  if (!userId) return res.status(401).json({ error: 'Please log in' });
  req.userId = userId;
  next();
}
