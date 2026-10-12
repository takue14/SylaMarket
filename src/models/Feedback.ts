import mongoose, { Schema } from 'mongoose';

const feedbackSchema = new Schema({
  rating: { type: Number, required: true, min: 0, max: 100 },
  label: { type: String, enum: ['BAD', 'NOT BAD', 'GOOD'], required: true },
  note: { type: String, required: true, maxlength: 1000 },
  userRole: { type: String, default: null },
  userId: { type: String, default: null },
  createdAt: { type: Date, default: Date.now, index: true },
});

export default mongoose.models.Feedback || mongoose.model('Feedback', feedbackSchema);