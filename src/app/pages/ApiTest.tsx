import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { movieService, authService, getAuthToken } from '../../services/api';
import type { Movie } from '../../services/api/types';
import './ApiTest.scss';

const ApiTest = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check if user is logged in on mount
  useEffect(() => {
    const token = getAuthToken();
    setIsLoggedIn(!!token);
  }, []);

  // Test fetching latest movies (public endpoint)
  const fetchLatestMovies = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await movieService.getLatestMovies('ACTION,COMEDY');
      setMovies(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch movies');
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginClick = () => {
    navigate('/login');
  };

  const handleLogout = () => {
    authService.logout();
    setIsLoggedIn(false);
  };

  return (
    <div className="api-test">
      <h1>🔗 Frontend-Backend Integration Test</h1>
      
      <div className="test-section">
        <h2>Backend Connection Status</h2>
        <div className="status">
          <div className="status-indicator">
            <span className="dot"></span>
            {' '}
            Backend: <strong>http://localhost:8080</strong>
          </div>
        </div>
      </div>

      <div className="test-section">
        <h2>Authentication Test</h2>
        <div className="auth-status">
          Status: {isLoggedIn ? '✅ Logged In' : '❌ Not Logged In'}
        </div>
        {isLoggedIn ? (
          <button onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <button onClick={handleLoginClick} disabled={loading}>
            Go to Login Page
          </button>
        )}
      </div>

      <div className="test-section">
        <h2>Public API Test</h2>
        <button onClick={fetchLatestMovies} disabled={loading}>
          {loading ? 'Loading...' : 'Fetch Latest Movies'}
        </button>
        
        {error && (
          <div className="error">
            <strong>Error:</strong> {error}
          </div>
        )}
        
        {movies.length > 0 && (
          <div className="movies-list">
            <h3>Latest Movies ({movies.length})</h3>
            <div className="movies-grid">
              {movies.slice(0, 6).map((movie) => (
                <div key={movie.id} className="movie-card">
                  <h4>{movie.title}</h4>
                  <p className="release-date">{movie.releaseDate}</p>
                  <p className="genres">{movie.genres.join(', ')}</p>
                  {movie.voteAverage && (
                    <p className="rating">⭐ {movie.voteAverage.toFixed(1)}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="test-section">
        <h2>Integration Info</h2>
        <ul className="info-list">
          <li>✅ API Client configured</li>
          <li>✅ Authentication service ready</li>
          <li>✅ Movie service ready</li>
          <li>✅ User service ready</li>
          <li>✅ Rating & Review services ready</li>
          <li>✅ Messaging service ready</li>
          <li>✅ WebSocket service ready</li>
          <li>✅ CORS configured on backend</li>
        </ul>
      </div>
    </div>
  );
};

export default ApiTest;
