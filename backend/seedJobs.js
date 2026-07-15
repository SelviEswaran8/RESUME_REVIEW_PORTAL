const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Job = require('./models/Job');

dotenv.config();

const jobs = [
  { company: 'TCS', jobTitle: 'Frontend Developer', location: 'Bengaluru', salary: '8-12 LPA', experience: '2+ years', requiredSkills: ['React', 'JavaScript', 'HTML', 'CSS'], description: 'Build responsive user interfaces for enterprise web applications.', postedDate: new Date() },
  { company: 'Infosys', jobTitle: 'Backend Developer', location: 'Pune', salary: '6-10 LPA', experience: '1+ years', requiredSkills: ['Node.js', 'Express', 'MongoDB', 'API'], description: 'Develop and maintain scalable backend services.', postedDate: new Date() },
  { company: 'Wipro', jobTitle: 'Full Stack Engineer', location: 'Hyderabad', salary: '9-14 LPA', experience: '3+ years', requiredSkills: ['React', 'Node.js', 'MongoDB', 'REST APIs'], description: 'Work across frontend and backend product modules.', postedDate: new Date() },
  { company: 'Cognizant', jobTitle: 'Software Engineer', location: 'Chennai', salary: '7-11 LPA', experience: '2+ years', requiredSkills: ['JavaScript', 'React', 'CSS', 'Bootstrap'], description: 'Deliver polished web products with modern UI design.', postedDate: new Date() },
  { company: 'Accenture', jobTitle: 'UI Engineer', location: 'Mumbai', salary: '8-13 LPA', experience: '2+ years', requiredSkills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'], description: 'Create modular and accessible UI experiences.', postedDate: new Date() },
  { company: 'Capgemini', jobTitle: 'Node.js Developer', location: 'Noida', salary: '6-10 LPA', experience: '1+ years', requiredSkills: ['Node.js', 'Express', 'JWT', 'MongoDB'], description: 'Develop secure APIs and data integrations.', postedDate: new Date() },
  { company: 'IBM', jobTitle: 'React Developer', location: 'Gurugram', salary: '10-15 LPA', experience: '3+ years', requiredSkills: ['React', 'Redux', 'JavaScript', 'Bootstrap'], description: 'Build enterprise dashboards with React.', postedDate: new Date() },
  { company: 'HCL', jobTitle: 'DevOps Engineer', location: 'Ahmedabad', salary: '8-12 LPA', experience: '2+ years', requiredSkills: ['Linux', 'Docker', 'AWS', 'CI/CD'], description: 'Support deployment pipelines and cloud environments.', postedDate: new Date() },
  { company: 'Zoho', jobTitle: 'Product Engineer', location: 'Chennai', salary: '9-14 LPA', experience: '3+ years', requiredSkills: ['JavaScript', 'Node.js', 'MongoDB', 'React'], description: 'Join a fast-paced product engineering team.', postedDate: new Date() },
  { company: 'Tech Mahindra', jobTitle: 'Data Analyst', location: 'Pune', salary: '5-8 LPA', experience: '1+ years', requiredSkills: ['SQL', 'Excel', 'Power BI', 'Analytics'], description: 'Support reporting and business intelligence workflows.', postedDate: new Date() },
  { company: 'TCS', jobTitle: 'QA Engineer', location: 'Bengaluru', salary: '5-9 LPA', experience: '1+ years', requiredSkills: ['Testing', 'Selenium', 'Jira', 'Automation'], description: 'Validate applications through automated test suites.', postedDate: new Date() },
  { company: 'Infosys', jobTitle: 'Solution Architect', location: 'Pune', salary: '12-18 LPA', experience: '5+ years', requiredSkills: ['System Design', 'Microservices', 'Cloud', 'Architecture'], description: 'Guide technical delivery for strategic customer projects.', postedDate: new Date() },
  { company: 'Wipro', jobTitle: 'Mobile App Developer', location: 'Hyderabad', salary: '7-11 LPA', experience: '2+ years', requiredSkills: ['React Native', 'JavaScript', 'API', 'UI'], description: 'Build cross-platform mobile experiences.', postedDate: new Date() },
  { company: 'Cognizant', jobTitle: 'Cloud Engineer', location: 'Chennai', salary: '8-13 LPA', experience: '2+ years', requiredSkills: ['AWS', 'Azure', 'Docker', 'Linux'], description: 'Maintain cloud-based application services.', postedDate: new Date() },
  { company: 'Accenture', jobTitle: 'Business Analyst', location: 'Mumbai', salary: '6-10 LPA', experience: '2+ years', requiredSkills: ['Business Analysis', 'SQL', 'Communication', 'Documentation'], description: 'Coordinate requirements and business process improvements.', postedDate: new Date() },
  { company: 'Capgemini', jobTitle: 'Data Engineer', location: 'Noida', salary: '8-12 LPA', experience: '2+ years', requiredSkills: ['Python', 'SQL', 'ETL', 'Spark'], description: 'Create robust data pipelines for analytics platforms.', postedDate: new Date() },
  { company: 'IBM', jobTitle: 'AI Engineer', location: 'Gurugram', salary: '11-16 LPA', experience: '3+ years', requiredSkills: ['Python', 'Machine Learning', 'AI', 'Data Science'], description: 'Develop and deploy AI-driven solutions.', postedDate: new Date() },
  { company: 'HCL', jobTitle: 'Database Administrator', location: 'Ahmedabad', salary: '6-10 LPA', experience: '2+ years', requiredSkills: ['MongoDB', 'SQL', 'MySQL', 'Performance Tuning'], description: 'Maintain database health and optimize performance.', postedDate: new Date() },
  { company: 'Zoho', jobTitle: 'Technical Support Engineer', location: 'Chennai', salary: '4-7 LPA', experience: '1+ years', requiredSkills: ['Troubleshooting', 'Communication', 'Networking', 'Support'], description: 'Assist customers and resolve technical cases.', postedDate: new Date() },
  { company: 'Tech Mahindra', jobTitle: 'Senior Frontend Engineer', location: 'Pune', salary: '10-15 LPA', experience: '4+ years', requiredSkills: ['React', 'TypeScript', 'CSS', 'UI'], description: 'Lead frontend architecture and implementation.', postedDate: new Date() },
];

async function seedJobs() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Job.deleteMany({});
    await Job.insertMany(jobs.map((job) => ({ ...job, title: job.jobTitle, requiredSkills: job.requiredSkills })));
    console.log('Seeded 20 jobs');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seedJobs();
