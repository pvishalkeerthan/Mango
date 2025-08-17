import mongoose from 'mongoose';

const SummarySchema = new mongoose.Schema({
  prompt: { type: String, required: true },
  response: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  edited: { type: Boolean, default: false },
  editedContent: { type: String }
});

const SessionSchema = new mongoose.Schema({
  sessionId: { 
    type: String, 
    required: true, 
    unique: true 
  },
  originalTranscript: { 
    type: String, 
    required: true 
  },
  summaryHistory: [SummarySchema],
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  expiresAt: { 
    type: Date, 
    default: Date.now, 
    expires: 86400 // 24 hours
  }
});

export default mongoose.models.Session || mongoose.model('Session', SessionSchema);