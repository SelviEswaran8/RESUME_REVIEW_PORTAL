import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

function JobsPage() {
  const [recommendedJobs, setRecommendedJobs] = useState([]);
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
        
        if (latest && latest.recommendedJobs) {
          setRecommendedJobs(latest.recommendedJobs);
        } else {
          setRecommendedJobs([]);
        }
      } catch (err) {
        console.error(err);
        setRecommendedJobs([]);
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

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Recommended Jobs</h2>
          <p className="text-muted mb-0">Jobs matched to your resume skills.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
      ) : (
        <div className="row g-3">
          {recommendedJobs && recommendedJobs.length > 0 ? (
            recommendedJobs.slice(0, 8).map((job, index) => (
              <div className="col-lg-6" key={job.jobId || index}>
                <div className="card dashboard-card p-4 h-100">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <h5 className="mb-1">{job.company}</h5>
                      <p className="text-muted mb-0">{job.jobTitle}</p>
                    </div>
                    <span className="badge-soft">{job.matchPercentage || 0}% match</span>
                  </div>
                  <div className="mb-3">
                    <div className="d-flex justify-content-between mb-1">
                      <span>Skill fit</span>
                      <strong>{job.matchPercentage || 0}%</strong>
                    </div>
                    <div className="progress"><div className="progress-bar" style={{ width: `${job.matchPercentage || 0}%` }}></div></div>
                  </div>
                  <p><strong>Matched Skills:</strong> {(job.matchedSkills || []).join(', ') || 'None'}</p>
                  <p><strong>Missing Skills:</strong> {(job.missingSkills || []).join(', ') || 'None'}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12">
              <div className="alert alert-info">
                {latestResume ? 'No recommended jobs found based on your resume.' : 'Upload a resume to see job recommendations.'}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default JobsPage;
