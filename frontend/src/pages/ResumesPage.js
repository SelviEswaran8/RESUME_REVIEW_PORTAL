import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

function ResumesPage() {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [resume, setResume] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [fetchingResume, setFetchingResume] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { user, token } = useAuth();

  // Don't auto-fetch resume on page load
  // Only show resume after user uploads in this session

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage('Please choose a PDF or DOCX file.');
      return;
    }

    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      setMessage('Invalid file type. Please upload a PDF or DOCX file.');
      return;
    }

    const formData = new FormData();
    formData.append('title', title || file.name);
    formData.append('resume', file);

    try {
      setUploading(true);
      setMessage('');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/resumes`, formData, { headers });
      setResume(response.data);
      setMessage('Resume uploaded successfully. Analysis is ready.');
      setTitle('');
      setFile(null);
    } catch (err) {
      const status = err.response?.status;
      if (status === 401 || status === 403) {
        setMessage('You must be logged in to upload a resume. Please sign in and try again.');
      } else {
        setMessage(err.response?.data?.message || 'Upload failed. Please try again.');
      }
      setResume(null);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      setFile(droppedFile);
      setMessage('');
    }
  };

  return (
    <div>
      <div className="mb-4">
        <h2 className="mb-1">Resume Upload</h2>
        <p className="text-muted mb-0">Upload a PDF or DOCX resume and receive a structured analysis result.</p>
      </div>

      {message && <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>{message}</div>}

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card dashboard-card p-4">
            <h5 className="mb-3">Resume Upload</h5>
            <form onSubmit={handleUpload}>
              {!user && <div className="alert alert-info">Please sign in to upload a resume.</div>}
              <div className="mb-3">
                <label className="form-label">Resume Title</label>
                <input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Senior Frontend Developer" disabled={!user || uploading} />
              </div>

              <div
                className={`upload-zone ${dragActive ? 'active' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
              >
                <i className="fas fa-cloud-upload-alt"></i>
                <p className="mb-2">Drag and drop your resume here</p>
                <p className="small text-muted">Accepted formats: PDF, DOCX</p>
                <input
                  type="file"
                  className="form-control mt-3"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  accept=".pdf,.docx"
                  disabled={!user || uploading}
                />
              </div>

              <div className="mt-3 text-muted small">Selected file: {file ? file.name : 'No file chosen'}</div>

              <button className="btn btn-primary w-100 mt-3" disabled={!user || uploading}>
                {uploading ? <span className="spinner-border spinner-border-sm me-2"></span> : null}
                Upload Resume
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card dashboard-card p-4">
            <h5 className="mb-3">Resume Analysis Result</h5>
            {resume ? (
              <div className="analysis-panel">
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="mini-card wide-card">
                      <strong>Resume Title</strong>
                      <div>{resume.title || resume.resumeTitle || 'Uploaded Resume'}</div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mini-card wide-card">
                      <strong>Score</strong>
                      <div>{resume.score || resume.resumeScore || 0}%</div>
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <h6>Strengths</h6>
                  <div>{(resume.strengths || []).join(', ') || 'No strengths listed'}</div>
                </div>
                <div className="mt-3">
                  <h6>Missing Skills</h6>
                  <div>{(resume.missingSkills || []).join(', ') || 'No missing skills listed'}</div>
                </div>
                <div className="mt-3">
                  <h6>Suggestions</h6>
                  <div>{(resume.suggestions || []).join(', ') || 'No suggestions available'}</div>
                </div>
                <div className="mt-3">
                  <h6>Analysis</h6>
                  <div>{resume.analysis || 'No analysis text available'}</div>
                </div>
              </div>
            ) : (
              <div className="text-muted py-5 text-center">Your resume analysis will appear here after upload.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumesPage;
