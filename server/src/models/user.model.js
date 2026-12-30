import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    // `unique` makes MongoDB reject a second user with the same email.
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    // Only the bcrypt hash is saved, never the password itself.
    passwordHash: { type: String, required: true },
  },
  { timestamps: true },
);

export default mongoose.model('User', userSchema);
