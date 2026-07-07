import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { urlAPI } from '../services/api';
import './AllUrls.css';

const AllUrls = () => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchUrls();
  }, []);

  const fetchUrls = async () => {
    try {
      const response = await urlAPI.getAllUrls();
      setUrls(response.urls || []);
    } catch (error) {
      console.error('Error fetching URLs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleCreateNew = () => {
    navigate('/');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="all-urls-container">
      <div className="container">
        <div className="header">
          <h1>🔗 All URLs</h1>
          <p>Manage your shortened URLs</p>
        </div>

        <div className="content">
          <div className="actions">
            <button onClick={handleCreateNew} className="btn btn-primary">Create New URL</button>
            <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
          </div>

          {urls && urls.length > 0 ? (
            <div className="url-grid">
              {urls.map((u) => (
                <div key={u._id} className="url-card">
                  <div className="url-id">/{u.shortID}</div>
                  <div className="url-original">
                    <strong>Original:</strong> {u.redirectUrl}
                  </div>
                  <div className="url-original">
                    <strong>Short:</strong> 
                    <a 
                      href={`http://localhost:3001/url/${u.shortID}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="url-link"
                    >
                      http://localhost:3001/url/{u.shortID}
                    </a>
                  </div>
                  <div className="url-stats">
                    <span className="visit-count">
                      👁️ {u.visitHistory?.length || 0} visits
                    </span>
                    {u.createdBy && u.createdBy.name && (
                      <small>Created by: {u.createdBy.name}</small>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-urls">
              <h3>No URLs found</h3>
              <p>Start by creating your first shortened URL!</p>
              <br />
              <button onClick={handleCreateNew} className="btn btn-primary">Create URL</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllUrls;
