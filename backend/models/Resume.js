const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    resumeTitle: {
      type: String,
      default: '',
    },
    filename: {
      type: String,
      required: true,
    },
    fileName: {
      type: String,
      default: '',
    },
    path: {
      type: String,
      required: true,
    },
    resumeText: {
      type: String,
      default: '',
    },
    skills: [String],
    education: {
      type: String,
      default: '',
    },
    experience: {
      type: String,
      default: '',
    },
    score: {
      type: Number,
      default: 0,
    },
    resumeScore: {
      type: Number,
      default: 0,
    },
    strengths: [String],
    weaknesses: [String],
    suggestions: [String],
    missingSkills: [String],
    recommendedJobs: [
      {
        jobId: mongoose.Schema.Types.ObjectId,
        company: String,
        jobTitle: String,
        matchPercentage: Number,
        matchedSkills: [String],
        missingSkills: [String],
      }
    ],
    analysis: {
      type: String,
      default: '',
    },
    analysisDate: {
      type: Date,
      default: Date.now,
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
