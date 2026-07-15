import React from 'react';

function HomePage() {
  return (
    <div className="hero-section">
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <div className="hero-card">
            <span className="badge-soft">Professional Resume Review</span>
            <h1 className="display-4 fw-bold mb-3">Resume Review Portal</h1>
            <p className="hero-subtitle">Build a professional resume, analyze your resume, and discover jobs that match your skills.</p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <a className="btn btn-primary btn-lg px-4" href="/register">Get Started</a>
              <a className="btn btn-outline-primary btn-lg px-4" href="/login">Sign In</a>
            </div>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="hero-illustration-card">
            <div className="hero-illustration-icon">
              <i className="fas fa-file-alt fa-3x text-primary"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
