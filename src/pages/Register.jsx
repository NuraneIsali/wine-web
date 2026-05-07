
import './Auth.css';

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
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
    
    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    // Simulate API call
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      
      // Redirect after showing success message briefly
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="auth-container">
        <div className="auth-form-container" style={{ textAlign: 'center' }}>
          <div className="success-icon" style={{ fontSize: '64px', color: 'var(--primary)', marginBottom: '20px' }}>✓</div>
          <h2>Registration Successful!</h2>
          <p style={{ marginTop: '10px', color: 'var(--gray)' }}>
            Welcome to the VinTage Club, {formData.firstName}. 
            Redirecting you to login...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-form-container register-form">
        <div className="auth-header">
          <h2>Join VinTage Club</h2>
          <p>Already have an account? <Link to="/login">Sign In</Link></p>
        </div>
        
        {error && <div className="auth-error" style={{ color: '#d32f2f', backgroundColor: '#ffebee', padding: '10px 15px', borderRadius: '4px', marginBottom: '20px', fontSize: '14px' }}>{error}</div>}
        
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input type="text" id="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" required />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input type="text" id="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" required />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" value={formData.password} onChange={handleChange} placeholder="••••••••" required />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input type="password" id="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" required />
          </div>
          
          <div className="form-options" style={{ marginBottom: '24px' }}>
            <label className="checkbox-container">
              <input type="checkbox" id="agreeTerms" checked={formData.agreeTerms} onChange={handleChange} required />
              <span className="checkmark"></span>
              I agree to the Terms of Service and Privacy Policy
            </label>
          </div>
          
          <button type="submit" className="btn btn-full" disabled={isLoading}>
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
      </div>
      <div className="auth-banner" style={{backgroundImage: "url('https://images.unsplash.com/photo-1549416878-b9ca95e26903?w=800&q=80')"}}>
        <div className="auth-banner-overlay"></div>
        <h2>Unlock Exclusive Vintages</h2>
        <p>Members get early access to limited allocations, free climate-controlled shipping, and invites to private tasting events.</p>
      </div>
    </div>
  );
};

export default Register;
