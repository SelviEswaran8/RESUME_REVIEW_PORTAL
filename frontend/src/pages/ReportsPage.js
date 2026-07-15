import { useEffect, useState } from 'react';
import axios from 'axios';
import { Doughnut, Pie, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend, Title } from 'chart.js';
import { useAuth } from '../context/AuthContext';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend, Title);

function ReportsPage() {
  const [loading, setLoading] = useState(true);
  const [latestResume, setLatestResume] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resumesRes = await axios.get(`${process.env.REACT_APP_API_URL}/resumes`);
        const resumes = Array.isArray(resumesRes.data) ? resumesRes.data : [];
        const latest = resumes.length > 0 ? resumes[0] : null;
        setLatestResume(latest);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const resume = latestResume;
  const score = resume?.score || 0;
  const strengths = resume?.strengths || [];
  const missingSkills = resume?.missingSkills || [];
  const suggestions = resume?.suggestions || [];
  const matchedSkills = resume?.skills || [];
  const recommendedJobs = resume?.recommendedJobs || [];

  const scoreChartData = {
    labels: ['Resume Score', 'Remaining Score'],
    datasets: [
      {
        data: [score, Math.max(0, 100 - score)],
        backgroundColor: ['#1f77b4', '#d8e6f4'],
        borderColor: ['#1f77b4', '#d8e6f4'],
        borderWidth: 2,
      },
    ],
  };

  const skillDistributionData = {
    labels: ['Matched Skills', 'Missing Skills'],
    datasets: [
      {
        data: [matchedSkills.length, missingSkills.length],
        backgroundColor: ['#4dabf7', '#ff922b'],
        borderColor: ['#4dabf7', '#ff922b'],
        borderWidth: 2,
      },
    ],
  };

  const summaryData = {
    labels: ['Strengths', 'Missing Skills', 'Suggestions'],
    datasets: [
      {
        label: 'Counts',
        data: [strengths.length, missingSkills.length, suggestions.length],
        backgroundColor: ['#4dabf7', '#ff922b', '#51cf66'],
        borderColor: ['#4dabf7', '#ff922b', '#51cf66'],
        borderWidth: 1,
      },
    ],
  };

  const jobMatchData = {
    labels: recommendedJobs.map((job) => job.company || job.jobTitle || 'Unknown'),
    datasets: [
      {
        label: 'Match %',
        data: recommendedJobs.map((job) => job.matchPercentage || 0),
        backgroundColor: '#51cf66',
        borderColor: '#2b8a3e',
        borderWidth: 1,
      },
    ],
  };

  const roadmapTemplates = {
    springboot: [
      'Learn Spring Boot fundamentals',
      'Build REST APIs using Spring Boot',
    ],
    docker: [
      'Learn Docker and containerization',
      'Deploy an application using Docker',
    ],
    aws: [
      'Learn AWS EC2 and S3',
      'Deploy the application to AWS',
    ],
    azure: [
      'Learn Azure fundamentals',
      'Deploy your application to Azure',
    ],
    gcp: [
      'Learn Google Cloud fundamentals',
      'Deploy your application to Google Cloud',
    ],
    react: [
      'Learn React fundamentals',
      'Build a component-based React application',
    ],
    node: [
      'Learn Node.js fundamentals',
      'Build an API using Node.js and Express',
    ],
    python: [
      'Learn Python fundamentals',
      'Build a Python project using relevant libraries',
    ],
    java: [
      'Learn Java fundamentals',
      'Build a Java project using modern frameworks',
    ],
    mongodb: [
      'Learn MongoDB data modeling and queries',
      'Build a full-stack app using MongoDB',
    ],
    sql: [
      'Learn SQL queries and database design',
      'Build a data-backed app using SQL',
    ],
    dockercompose: [
      'Learn Docker Compose for multi-container apps',
      'Deploy a multi-service application with Docker Compose',
    ],
  };

  const buildRoadmap = (skills) => {
    const normalizedSkills = skills
      .map((skill) => skill.toString().trim().toLowerCase())
      .filter(Boolean);

    const orderedKeys = [];
    normalizedSkills.forEach((skill) => {
      const matchedKey = Object.keys(roadmapTemplates).find((key) => skill.includes(key));
      if (matchedKey && !orderedKeys.includes(matchedKey)) {
        orderedKeys.push(matchedKey);
      }
    });

    const roadmap = [];
    orderedKeys.forEach((key) => {
      roadmap.push(...roadmapTemplates[key]);
    });

    if (roadmap.length === 0 && normalizedSkills.length > 0) {
      normalizedSkills.forEach((skill) => {
        roadmap.push(`Learn ${skill.charAt(0).toUpperCase() + skill.slice(1)}`);
      });
      roadmap.push('Build a small project to practice your new skills');
    }

    return roadmap.map((task, index) => ({ week: index + 1, task }));
  };

  const roadmapItems = buildRoadmap(missingSkills);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { boxWidth: 12, padding: 16 } },
      title: { display: false },
    },
  };

  const horizontalOptions = {
    ...chartOptions,
    indexAxis: 'y',
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
        ticks: { callback: (value) => `${value}%` },
      },
      y: { ticks: { autoSkip: false, maxRotation: 0, minRotation: 0 } },
    },
  };

  const summaryOptions = {
    ...chartOptions,
    scales: {
      y: { beginAtZero: true, precision: 0, ticks: { stepSize: 1 } },
    },
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Reports & insights</h2>
          <p className="text-muted mb-0">Resume analysis dashboard with score, skills, and job fit metrics.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
      ) : resume ? (
        <>
          <div className="row g-4 mb-4">
            <div className="col-lg-6 col-xl-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <h6 className="mb-1">Resume Score</h6>
                      <p className="text-muted small mb-0">Doughnut chart showing score vs remaining.</p>
                    </div>
                    <div className="text-primary fs-3"><i className="fas fa-chart-pie"></i></div>
                  </div>
                  <div style={{ height: 220 }}>
                    <Doughnut data={scoreChartData} options={chartOptions} />
                  </div>
                  <div className="text-center mt-3">
                    <span className="badge bg-primary text-white fs-6">{score}% Resume Score</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6 col-xl-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <h6 className="mb-1">Skill Distribution</h6>
                      <p className="text-muted small mb-0">Matched vs missing skills.</p>
                    </div>
                    <div className="text-warning fs-3"><i className="fas fa-chart-pie"></i></div>
                  </div>
                  <div style={{ height: 220 }}>
                    <Pie data={skillDistributionData} options={chartOptions} />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6 col-xl-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <h6 className="mb-1">Analysis Summary</h6>
                      <p className="text-muted small mb-0">Count of strengths, missing skills and suggestions.</p>
                    </div>
                    <div className="text-success fs-3"><i className="fas fa-chart-bar"></i></div>
                  </div>
                  <div style={{ height: 220 }}>
                    <Bar data={summaryData} options={summaryOptions} />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6 col-xl-3">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <h6 className="mb-1">Job Match Percentage</h6>
                      <p className="text-muted small mb-0">Fit score for recommended employers.</p>
                    </div>
                    <div className="text-info fs-3"><i className="fas fa-briefcase"></i></div>
                  </div>
                  <div style={{ height: 220 }}>
                    <Bar data={jobMatchData} options={horizontalOptions} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-12">
              <div className="card shadow-sm">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <h5 className="mb-0">📚 Learning Roadmap</h5>
                      <p className="text-muted small mb-0">A personalized roadmap based on your missing skills.</p>
                    </div>
                  </div>
                  {roadmapItems.length > 0 ? (
                    <div className="timeline-list">
                      {roadmapItems.map((item) => (
                        <div key={item.week} className="timeline-item mb-3">
                          <h6 className="mb-1">Week {item.week}</h6>
                          <p className="mb-0">{item.task}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted mb-0">No learning roadmap available. Add missing skills to generate a roadmap.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="row">
          <div className="col-12">
            <div className="alert alert-info">Upload a resume to see analysis and recommendations.</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReportsPage;
