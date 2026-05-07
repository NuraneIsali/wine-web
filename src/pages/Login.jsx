
import './Auth.css';

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    // Simulate Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    // Simulate API call
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      
      // Simulate successful login
      if (formData.email && formData.password.length >= 6) {
        setIsSuccess(true);
        // Redirect to home page
        setTimeout(() => {
          navigate('/');
        }, 1500);
      } else {
        setError('Invalid email or password');
      }
    }, 1200);
  };

  if (isSuccess) {
    return (
      <div className="auth-container">
        <div className="auth-form-container" style={{ textAlign: 'center' }}>
          <div className="success-icon" style={{ fontSize: '64px', color: 'var(--primary)', marginBottom: '20px' }}>✓</div>
          <h2>Welcome Back!</h2>
          <p style={{ marginTop: '10px', color: 'var(--gray)' }}>
            Successfully signed in. Redirecting to your cellar...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-banner">
        <div className="auth-banner-overlay"></div>
        <h2>Welcome Back</h2>
        <p>Log in to access your curated collection, order history, and exclusive sommelier recommendations.</p>
      </div>
      <div className="auth-form-container">
        <div className="auth-header">
          <h2>Sign In to VinTage</h2>
          <p>Don't have an account? <Link to="/register">Create one</Link></p>
        </div>
        
        {error && <div className="auth-error" style={{ color: '#d32f2f', backgroundColor: '#ffebee', padding: '10px 15px', borderRadius: '4px', marginBottom: '20px', fontSize: '14px' }}>{error}</div>}
        
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" value={formData.password} onChange={handleChange} placeholder="••••••••" required />
          </div>
          
          <div className="form-options">
            <label className="checkbox-container">
              <input type="checkbox" id="rememberMe" checked={formData.rememberMe} onChange={handleChange} />
              <span className="checkmark"></span>
              Remember me
            </label>
            <a href="#" className="forgot-password">Forgot password?</a>
          </div>
          
          <button type="submit" className="btn btn-full" disabled={isLoading}>
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
