import React from 'react';

function PrivacyPolicy() {
    return (
        <div className="legal-container">
            <h1>Privacy Policy</h1>
            <p>Last updated: November 24, 2025</p>

            <h3>Data Collection</h3>
            <p>We collect the following types of information:</p>
            <ul>
                <li><strong>Personal Data:</strong> Email address (for authentication via Supabase).</li>
                <li><strong>Tracking Data:</strong> Injection dates, dosage amounts, notes, logged symptoms, and severity.</li>
            </ul>

            <h3>Data Storage and Security</h3>
            <p>All user data is stored in a secure, privacy-focused **Supabase database (PostgreSQL)**. Access to your personal tracking data is strictly controlled by **Row Level Security (RLS)**, ensuring only you (the authenticated user) can read or modify your logs.</p>

            <h3>Use of Data</h3>
            <p>Your data is used solely for the purpose of providing you with your personal tracking dashboard and visualizations. We **do not sell or share individual, identifiable tracking data** with any third parties or advertisers.</p>
            
            <h3>Third-Party Services</h3>
            <p>We use **Supabase** for database hosting and authentication and **Google Analytics** (once implemented) to track general website usage (e.g., page views) in an aggregated, non-identifiable manner.</p>

            <p style={{ marginTop: '20px' }}>&larr; <a href="/">Back to Home</a></p>
        </div>
    );
}

export default PrivacyPolicy;