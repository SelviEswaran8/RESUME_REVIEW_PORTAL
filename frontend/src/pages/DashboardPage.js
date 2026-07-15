import { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
import { useAuth } from '../context/AuthContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function DashboardPage() {
  const { user } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resumesRes, jobsRes] = await Promise.all([
          axios.get(`${process.env.REACT_APP_API_URL}/resumes`),
          axios.get(`${process.env.REACT_APP_API_URL}/jobs`),
        ]);
        setResumes(resumesRes.data);
        setJobs(jobsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const latestResume = resumes.length ? resumes[0] : null;
  const totalJobsCount = jobs.length;
  const averageScore = resumes.length
    ? Math.round(resumes.reduce((sum, resume) => sum + (resume.score || 0), 0) / resumes.length)
    : 0;
  const atsScore = latestResume
    ? (latestResume.resumeScore > 0 ? latestResume.resumeScore : latestResume.score || 0)
    : 0;

  const chartData = {
    labels: ['Resumes', 'Total Jobs', 'Score'],
    datasets: [{
      label: 'Overview',
      data: [resumes.length, totalJobsCount, averageScore],
      backgroundColor: ['#3b82f6', '#60a5fa', '#93c5fd'],
      borderRadius: 8,
    }],
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Welcome back, {user?.name}</h2>
          <p className="text-muted mb-0">A quick overview of your resume activity and job matches.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
      ) : (
        <>
          <div className="row g-4 mb-4">
            <div className="col-md-3">
              <div className="card stat-card">
                <div className="stat-icon blue"><i className="fas fa-file-alt"></i></div>
                <div>
                  <h6>Total Resumes</h6>
                  <h3>{resumes.length}</h3>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card stat-card">
                <div className="stat-icon green"><i className="fas fa-star"></i></div>
                <div>
                  <h6>Resume Score</h6>
                  <h3>{averageScore}%</h3>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card stat-card">
                <div className="stat-icon orange"><i className="fas fa-file-alt"></i></div>
                <div>
                  <h6>ATS Score</h6>
                  <h3>{atsScore}%</h3>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card stat-card">
                <div className="stat-icon purple"><i className="fas fa-briefcase"></i></div>
                <div>
                  <h6>Total Jobs</h6>
                  <h3>{totalJobsCount}</h3>
                </div>
              </div>
            </div>
          </div>

        </>
      )}
    </div>
  );
}

export default DashboardPage;
