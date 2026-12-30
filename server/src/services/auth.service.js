import bcrypt from 'bcryptjs';
import User from '../models/user.model.js';

const HASH_COST = 10;
const DUPLICATE_KEY = 11000; // MongoDB's error code for a repeated unique value

// Picks the fields that are safe to send, so the hash never leaves the server.
function toPublicUser(user) {
  return { id: user.id, name: user.name, email: user.email };
}

// Returns the new user, or null if the email is already in use.
export async function registerUser({ name, email, password }) {
  const passwordHash = await bcrypt.hash(password, HASH_COST);
  try {
    return toPublicUser(await User.create({ name, email, passwordHash }));
  } catch (error) {
    if (error.code === DUPLICATE_KEY) return null;
    throw error;
  }
}

// Returns the user, or null if the email or the password is wrong.
export async function loginUser({ email, password }) {
  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user) return null;
  const matches = await bcrypt.compare(password, user.passwordHash);
  return matches ? toPublicUser(user) : null;
}
