import mongoose from 'mongoose';

export const PRIORITIES = ['Low', 'Medium', 'High'];

const taskSchema = new mongoose.Schema(
  {
    // The user this task belongs to.
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: { type: String, required: true },
    done: { type: Boolean, default: false },
    // A YYYY-MM-DD string, or '' when there is no due date.
    // Not a Date, so time zones can't shift it by a day.
    dueDate: { type: String, default: '' },
    priority: { type: String, enum: PRIORITIES, default: 'Medium' },
  },
  {
    // Adds createdAt and updatedAt.
    timestamps: true,
    // Includes the `id` virtual (a string copy of _id) in the JSON.
    toJSON: { virtuals: true },
  },
);

export default mongoose.model('Task', taskSchema);
