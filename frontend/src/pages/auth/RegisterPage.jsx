import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth'; 

export default function RegisterPage() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
        const response = await register({ username, email, password }); 
        
        // Check what role the user actually has
        const userRole = response.user.role;

        if (userRole === 'Admin' || userRole === 'Staff') {
            navigate('/dashboard');
        } else {
            navigate('/menu'); // 👈 Send regular customers to the food!
        }
    } catch (err) {
        setError(err.response?.data?.message || 'Registration failed.');
    } finally {
        setIsLoading(false);
    }
};

    return (
        <div className="premium-register-wrapper">
            <div className="brand-header">
                <h1>Cafe King</h1>
                <p>Premium Concierge Terminal</p>
            </div>

            <div className="register-card">
                <h2>Register Staff</h2>
                <p className="subtitle">Create a new system account.</p>

                <form onSubmit={handleSubmit}>
                    {error && <div className="error-box">{error}</div>}

                    <div className="form-group">
                        <label>USERNAME</label>
                        <div className="input-wrapper">
                            <span className="input-icon">👤</span>
                            <input 
                                type="text" 
                                value={username} 
                                onChange={(e) => setUsername(e.target.value)} 
                                placeholder="e.g. akarsh_01"
                                required 
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>EMAIL ADDRESS</label>
                        <div className="input-wrapper">
                            <span className="input-icon">@</span>
                            <input 
                                type="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                placeholder="staff@cafe-king.com"
                                required 
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>PASSWORD</label>
                        <div className="input-wrapper">
                            <span className="input-icon">🔒</span>
                            <input 
                                type="password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                placeholder="••••••••••••"
                                required 
                                minLength="6"
                            />
                        </div>
                    </div>

                    <button type="submit" className="primary-btn" disabled={isLoading}>
                        {isLoading ? 'Creating Account...' : 'Register Staff →'}
                    </button>
                    
                    <div className="login-redirect">
                        <span>Already registered? </span>
                        <Link to="/login" className="login-link">Sign In</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}