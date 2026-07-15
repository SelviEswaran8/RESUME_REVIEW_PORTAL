const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    jobTitle: {
      type: String,
      default: '',
    },
    company: {
      type: String,
      required: true,
    },
    location: String,
    salary: String,
    experience: String,
    requiredSkills: [String],
    description: String,
    postedDate: {
      type: Date,
      default: Date.now,
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);
