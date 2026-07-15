import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      // After successful login, redirect to Resumes page per requirements
      navigate('/resumes');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center align-items-center py-3">
      <div className="col-lg-5">
        <div className="card auth-card shadow-sm">
          <div className="card-body p-4 p-lg-5">
            <div className="text-center mb-4">
              <div className="auth-icon"><i className="fas fa-sign-in-alt"></i></div>
              <h3 className="mb-2">Welcome back</h3>
              <p className="text-muted">Access your resume review dashboard</p>
            </div>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button className="btn btn-primary w-100" disabled={loading}>
                {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : null}
                Sign in
              </button>
            </form>
            <div className="text-center mt-3">
              <small className="text-muted">New here? <Link to="/register">Create an account</Link></small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
