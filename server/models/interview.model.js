const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  duration: {
    type: Number, // duration in seconds
    default: 0,
  },
  targetRole: {
    type: String,
    required: true,
  },
  questions: {
    type: [String],
    default: [],
  },
  answers: {
    type: [String],
    default: [],
  },
  overallScore: {
    type: Number,
    default: 0,
  },
  feedback: {
    communication: {
      score: { type: Number, default: 0 },
      details: { type: String, default: '' }
    },
    confidence: {
      score: { type: Number, default: 0 },
      details: { type: String, default: '' }
    },
    technicalKnowledge: {
      score: { type: Number, default: 0 },
      details: { type: String, default: '' }
    },
    strengths: {
      type: [String],
      default: [],
    },
    weaknesses: {
      type: [String],
      default: [],
    },
    suggestions: {
      type: [String],
      default: [],
    },
  },
  status: {
    type: String,
    enum: ['ongoing', 'completed'],
    default: 'ongoing',
  },
});

module.exports = mongoose.model('Interview', interviewSchema);
