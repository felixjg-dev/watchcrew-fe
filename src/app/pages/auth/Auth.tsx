import { useState, type FormEvent } from 'react';
import { authService } from '../../../services/api';
import type { AuthResponse } from '../../../services/api/types';
import './Auth.scss';

interface AuthPageProps {
  onLoginSuccess?: (authData: AuthResponse) => void;
}

const Auth = ({ onLoginSuccess }: AuthPageProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Login form state
  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
  });

  // Register form state
  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    preferredGenres: [] as string[],
  });

  const genres = [
    'ACTION', 'COMEDY', 'DRAMA', 'HORROR', 'SCI_FI', 
    'ROMANCE', 'THRILLER', 'ADVENTURE', 'ANIMATION', 'DOCUMENTARY'
  ];

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await authService.login({
        username: loginData.username,
        password: loginData.password,
      });
      
      setSuccess('Login successful! Welcome back.');
      console.log('Logged in:', response);
      
      // Call the callback if provided
      if (onLoginSuccess) {
        onLoginSuccess(response);
      }
      
      // Clear form
      setLoginData({ username: '', password: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed. Please check your credentials.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    // Validation
    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (registerData.password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    try {
      const response = await authService.register({
        username: registerData.username,
        email: registerData.email,
        password: registerData.password,
        preferredGenres: registerData.preferredGenres.length > 0 
          ? registerData.preferredGenres 
          : undefined,
      });
      
      setSuccess('Registration successful! You are now logged in.');
      console.log('Registered:', response);
      
      // Call the callback if provided
      if (onLoginSuccess) {
        onLoginSuccess(response);
      }
      
      // Clear form
      setRegisterData({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        preferredGenres: [],
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed. Username or email may already exist.');
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleGenre = (genre: string) => {
    setRegisterData(prev => ({
      ...prev,
      preferredGenres: prev.preferredGenres.includes(genre)
        ? prev.preferredGenres.filter(g => g !== genre)
        : [...prev.preferredGenres, genre],
    }));
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>🎬 WatchCrew</h1>
          <p>Your social movie platform</p>
        </div>

        <div className="auth-tabs">
          <button
            className={isLogin ? 'active' : ''}
            onClick={() => {
              setIsLogin(true);
              setError(null);
              setSuccess(null);
            }}
          >
            Login
          </button>
          <button
            className={isLogin ? '' : 'active'}
            onClick={() => {
              setIsLogin(false);
              setError(null);
              setSuccess(null);
            }}
          >
            Register
          </button>
        </div>

        {error && (
          <div className="message error">
            {error}
          </div>
        )}

        {success && (
          <div className="message success">
            {success}
          </div>
        )}

        {isLogin ? (
          <form onSubmit={handleLoginSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="login-username">Username</label>
              <input
                id="login-username"
                type="text"
                value={loginData.username}
                onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                placeholder="Enter your username"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                placeholder="Enter your password"
                required
                disabled={loading}
              />
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="register-username">Username</label>
              <input
                id="register-username"
                type="text"
                value={registerData.username}
                onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                placeholder="Choose a username"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="register-email">Email</label>
              <input
                id="register-email"
                type="email"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                placeholder="Enter your email"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                type="password"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                placeholder="Create a password"
                required
                disabled={loading}
                minLength={6}
              />
            </div>

            <div className="form-group">
              <label htmlFor="register-confirm">Confirm Password</label>
              <input
                id="register-confirm"
                type="password"
                value={registerData.confirmPassword}
                onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                placeholder="Confirm your password"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <div>
                <span className="label-text">Preferred Genres (Optional)</span>
              </div>
              <div className="genre-selector">
                {genres.map(genre => (
                  <button
                    key={genre}
                    type="button"
                    className={registerData.preferredGenres.includes(genre) ? 'genre-tag active' : 'genre-tag'}
                    onClick={() => toggleGenre(genre)}
                    disabled={loading}
                  >
                    {genre.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Creating account...' : 'Register'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Auth;
