import jwt from 'jsonwebtoken';
import * as authService from '../services/auth.service.js';

// Express 5 passes errors from async functions to the error handler,
// so these don't need try/catch.

// Returns an error message for the first missing field, or null.
function findMissingField(fields) {
  for (const [name, value] of Object.entries(fields)) {
    if (typeof value !== 'string' || value.trim() === '') {
      return `${name} is required`;
    }
  }
  return null;
}

export async function register(req, res) {
  // req.body is undefined when the request has no JSON body.
  const { name, email, password } = req.body ?? {};
  const missing = findMissingField({
    Name: name,
    Email: email,
    Password: password,
  });
  if (missing) return res.status(400).json({ error: missing });

  const user = await authService.registerUser({ name, email, password });
  if (!user) return res.status(400).json({ error: 'Email already in use' });
  res.status(201).json({ user });
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  const missing = findMissingField({ Email: email, Password: password });
  if (missing) return res.status(400).json({ error: missing });

  const user = await authService.loginUser({ email, password });
  // The same message for both cases, so nobody can find out which emails exist.
  if (!user) {
    return res.status(401).json({ error: 'Wrong email or password' });
  }
  // The browser sends this token back with every tasks request.
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });
  res.json({ user, token });
}
