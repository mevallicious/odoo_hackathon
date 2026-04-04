import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Lock, Coffee } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({ identifier: '', password: '' });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login
    console.log('Logged in with', formData);
    if(formData.identifier.toLowerCase().includes('admin')) {
      localStorage.setItem('userRole', 'admin');
    } else {
      localStorage.setItem('userRole', 'user');
    }
    navigate('/home');
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <div className="auth-icon">
          <Coffee size={32} />
        </div>
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">Sign in to the Odoo POS Cafe system.</p>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="identifier">Email / Username</label>
          <div className="form-input-container">
            <User className="form-icon" />
            <input 
              type="text" 
              id="identifier"
              name="identifier" 
              className="form-input" 
              placeholder="Email or Username" 
              value={formData.identifier}
              onChange={handleInputChange}
              required 
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">Password</label>
          <div className="form-input-container">
            <Lock className="form-icon" />
            <input 
              type="password" 
              id="password"
              name="password" 
              className="form-input" 
              placeholder="••••••••" 
              value={formData.password}
              onChange={handleInputChange}
              required 
            />
          </div>
        </div>

        <button type="submit" className="auth-button">Sign In</button>
      </form>

      <div className="auth-footer">
        Don't have an account? <Link to="/signup" className="auth-link">Sign up</Link>
      </div>
    </div>
  );
};

export default Login;
