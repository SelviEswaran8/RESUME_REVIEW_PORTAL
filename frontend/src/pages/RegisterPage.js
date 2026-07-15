import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register(name, email, password);
      // Redirect to Resumes page after successful registration
      navigate('/resumes');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center align-items-center py-3">
      <div className="col-lg-6">
        <div className="card auth-card shadow-sm">
          <div className="card-body p-4 p-lg-5">
            <div className="text-center mb-4">
              <div className="auth-icon"><i className="fas fa-user-plus"></i></div>
              <h3 className="mb-2">Create your account</h3>
              <p className="text-muted">Join the professional resume review workflow</p>
            </div>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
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
                Create account
              </button>
            </form>
            <div className="text-center mt-3">
              <small className="text-muted">Already have an account? <Link to="/login">Sign in</Link></small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
