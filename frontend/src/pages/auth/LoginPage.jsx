import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const { login } = useAuth();
    const navigate = useNavigate();

    // Changed name to handleSubmit to match your form's onSubmit
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true); // Start loader
        setError(null);     // Clear previous errors

        try {
            // 1. Create the credentials object from your state
            const credentials = { email, password };

            // 2. Pass it to your login hook
            const response = await login(credentials); 
            
            // 3. Get role directly from the successful response
            const userRole = response.user.role; 

            // 4. Role-based navigation logic
            if (userRole === 'Admin') {
                navigate('/admin/staff');
            } else if (userRole === 'Staff') {
                navigate('/dashboard');
            } else {
                navigate('/menu');
            }
        } catch (err) {
            console.error("Login Error:", err);
            // Show the actual error message from your backend if available
            setError(err.response?.data?.message || "Invalid email or password");
        } finally {
            setIsLoading(false); // Stop loader
        }
    };

    return (
        <div className="premium-login-wrapper">
            <div className="brand-header">
                <h1>Cafe King</h1>
            </div>

            <div className="login-card">
                <h2>Welcome Back</h2>
                <p className="subtitle">Enter your credentials to access your session.</p>

                {/* This now matches the function name above */}
                <form onSubmit={handleSubmit}>
                    {error && <div className="error-box" style={{color: 'red', marginBottom: '1rem'}}>{error}</div>}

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
                        <div className="label-row">
                            <label>PASSWORD</label>
                            <a href="#" className="forgot-link">FORGOT?</a>
                        </div>
                        <div className="input-wrapper">
                            <span className="input-icon">🔒</span>
                            <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••••••"
                                required 
                            />
                        </div>
                    </div>

                    <button type="submit" className="primary-btn" disabled={isLoading}>
                        {isLoading ? 'Verifying...' : 'Log In →'}
                    </button>
                    
                    <div className="register-redirect">
                        <span>Don't have an account? </span>
                        <Link to="/register" className="register-link">Register Staff</Link>
                    </div>
                </form>
            </div>

            <div className="footer-links">
                <a href="#">PRIVACY POLICY</a> • <a href="#">TERMS OF SERVICE</a> • <a href="#">HELP</a>
            </div>
        </div>
    );
}