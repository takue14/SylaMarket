import mongoose, { Schema } from 'mongoose';

const deletionRequestSchema = new Schema({
  contact: { type: String, required: true, maxlength: 120 },
  role: { type: String, enum: ['buyer', 'seller', 'delivery'], required: true },
  reason: { type: String, default: '', maxlength: 500 },
  status: { type: String, enum: ['pending', 'completed', 'rejected'], default: 'pending', index: true },
  createdAt: { type: Date, default: Date.now },
  handledAt: { type: Date, default: null },
});

export default mongoose.models.DeletionRequest || mongoose.model('DeletionRequest', deletionRequestSchema);