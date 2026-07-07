import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { urlAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = ({ generatedId, setGeneratedId }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await urlAPI.createShortUrl(url);
      setGeneratedId(response.id);
      setUrl('');
    } catch (err) {
      setError('Failed to create short URL');
      console.error('Error creating URL:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleViewAll = () => {
    navigate('/getall');
  };

  return (
    <div className="dashboard-container">
      <div className="container">
        <div className="header">
          <h1>🔗 URL Shortener</h1>
          <p>Welcome {user?.name || user?.email}!</p>
        </div>

        <div className="content">
          {generatedId && (
            <div className="success-message">
              <strong>✅ URL Generated Successfully!</strong>
              <p>Your shortened URL: <strong>http://localhost:3001/url/{generatedId}</strong></p>
            </div>
          )}
          
          {error && (
            <div className="error-message">
              <strong>❌ Error:</strong> {error}
            </div>
          )}

          <div className="user-info">
            <strong>Logged in as:</strong> {user?.email}
            {user?.role === 'admin' && (
              <span className="admin-badge">ADMIN</span>
            )}
          </div>

          {user?.role !== 'admin' && (
            <div className="url-form">
              <h3>Create Short URL</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="url">Enter Original URL</label>
                  <input
                    type="url"
                    id="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://www.example.com"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Generating...' : 'Generate Short URL'}
                </button>
              </form>
            </div>
          )}

          {user?.role === 'admin' && (
            <div className="admin-dashboard">
              <h3>👑 Admin Dashboard</h3>
              <p>View and manage all shortened URLs created by users</p>
            </div>
          )}

          <div className="actions">
            <button onClick={handleViewAll} className="btn btn-secondary">View All URLs</button>
            <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
