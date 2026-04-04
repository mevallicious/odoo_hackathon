import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Coffee } from 'lucide-react';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', identifier: '', password: '' });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate successful signup
    console.log('Signed up with', formData);
    navigate('/login');
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <div className="auth-icon">
          <Coffee size={32} />
        </div>
        <h1 className="auth-title">Odoo POS Cafe</h1>
        <p className="auth-subtitle">Create your account to get started.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="name">Name</label>
          <div className="form-input-container">
            <User className="form-icon" />
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="identifier">Email / Username</label>
          <div className="form-input-container">
            <Mail className="form-icon" />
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

        <button type="submit" className="auth-button">Create Account</button>
      </form>

      <div className="auth-footer">
        Already have an account? <Link to="/login" className="auth-link">Log in</Link>
      </div>
    </div>
  );
};

export default Signup;
