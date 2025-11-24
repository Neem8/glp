import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

function Signup() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        setLoading(true);

        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
        });

        if (error) {
            alert(error.message);
        } else {
            // Check if email confirmation is required by Supabase settings
            if (data.user && data.user.identities && data.user.identities.length === 0) {
                 alert('Check your email to confirm your account before logging in.');
            } else {
                 alert('Successfully registered! Logging you in...');
                 navigate('/dashboard');
            }
        }
        setLoading(false);
    };

    const handleGoogleSignup = async () => {
        // Uses the same OAuth flow as login
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin + '/dashboard',
            },
        });
        // Redirection handled by Google/Supabase flow
    };

    return (
        <div className="auth-container">
            <h1>GLP Tracker Sign Up</h1>
            <form onSubmit={handleSignup}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password (min 6 chars)" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit" disabled={loading}>
                    {loading ? 'Signing Up...' : 'Sign Up'}
                </button>
            </form>

            <button onClick={handleGoogleSignup} disabled={loading} className="google-btn">
                Sign up with Google
            </button>
            
            <p>Already have an account? <a href="/login">Log In</a></p>
        </div>
    );
}

export default Signup;