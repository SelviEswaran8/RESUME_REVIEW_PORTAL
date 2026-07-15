import { useEffect, useState } from 'react';
import axios from 'axios';

function AdminPage() {
  const [users, setUsers] = useState([]);
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [usersRes, resumesRes, jobsRes] = await Promise.all([
          axios.get(`${process.env.REACT_APP_API_URL}/admin/users`),
          axios.get(`${process.env.REACT_APP_API_URL}/admin/resumes`),
          axios.get(`${process.env.REACT_APP_API_URL}/admin/jobs`),
        ]);
        setUsers(usersRes.data);
        setResumes(resumesRes.data);
        setJobs(jobsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Admin management</h2>
          <p className="text-muted mb-0">Monitor platform activity from a single control center.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
      ) : (
        <>
          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <div className="card stat-card">
                <div className="stat-icon blue"><i className="fas fa-users"></i></div>
                <div><h6>Users</h6><h3>{users.length}</h3></div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card stat-card">
                <div className="stat-icon green"><i className="fas fa-file-alt"></i></div>
                <div><h6>Resumes</h6><h3>{resumes.length}</h3></div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card stat-card">
                <div className="stat-icon purple"><i className="fas fa-briefcase"></i></div>
                <div><h6>Jobs</h6><h3>{jobs.length}</h3></div>
              </div>
            </div>
          </div>

          <div className="card dashboard-card p-4">
            <h5 className="mb-3">System summary</h5>
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Count</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Users</td><td>{users.length}</td><td><span className="badge-soft">Active</span></td></tr>
                  <tr><td>Resumes</td><td>{resumes.length}</td><td><span className="badge-soft">Available</span></td></tr>
                  <tr><td>Jobs</td><td>{jobs.length}</td><td><span className="badge-soft">Published</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default AdminPage;
