import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        });

        if (error) {
            alert(error.message);
        } else {
            // Success, navigate to dashboard (ProtectedRoute will handle the check)
            navigate('/dashboard'); 
        }
        setLoading(false);
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        // Use the signInWithOAuth method for social login
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                // Ensure this matches your Vercel/Netlify URL when deployed
                redirectTo: window.location.origin + '/dashboard', 
            },
        });

        if (error) {
            alert('Error initiating Google sign-in: ' + error.message);
        }
        // Redirection happens automatically via the Google OAuth flow
        setLoading(false);
    };

    return (
        <div className="auth-container">
            <h1>GLP Tracker Login</h1>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit" disabled={loading}>
                    {loading ? 'Logging In...' : 'Log In'}
                </button>
            </form>
            
            <button onClick={handleGoogleLogin} disabled={loading} className="google-btn">
                Sign in with Google
            </button>
            
            <p>Don't have an account? <a href="/signup">Sign Up</a></p>
        </div>
    );
}

export default Login;