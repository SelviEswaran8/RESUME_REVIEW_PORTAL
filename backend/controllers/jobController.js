const Job = require('../models/Job');
const Resume = require('../models/Resume');

const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch jobs' });
  }
};

const createJob = async (req, res) => {
  try {
    const job = await Job.create({ ...req.body, postedBy: req.user._id });
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create job' });
  }
};

const getRecommendedJobs = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id });
    const jobs = await Job.find();

    const userSkills = new Set(
      resumes.flatMap((resume) => [
        ...(resume.skills || []),
        ...(resume.strengths || []),
        ...(resume.missingSkills || []).filter((skill) => skill && skill.length > 0),
      ])
    );

    const recommendations = jobs.map((job) => {
      const requiredSkills = job.requiredSkills || [];
      const matchedSkills = requiredSkills.filter((skill) => userSkills.has(skill));
      const missingSkills = requiredSkills.filter((skill) => !userSkills.has(skill));
      const match = Math.min(95, Math.max(30, Math.round((matchedSkills.length / Math.max(requiredSkills.length, 1)) * 100)));

      return {
        ...job.toObject(),
        matchPercentage: match,
        missingSkills,
      };
    });

    res.json(recommendations.sort((a, b) => b.matchPercentage - a.matchPercentage));
  } catch (error) {
    res.status(500).json({ message: 'Failed to generate recommendations' });
  }
};

module.exports = { getJobs, createJob, getRecommendedJobs };
