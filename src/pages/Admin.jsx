import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import InjectionManager from '../components/InjectionManager.jsx'; // To be created
import AffiliateManager from '../components/AffiliateManager.jsx'; // To be created

// IMPORTANT: REPLACE THIS with the UUID you obtained in Step 3!
const ADMIN_UUID = '6d9b0ae4-1765-4300-98ff-2546577758ed'; 

function Admin() {
    const navigate = useNavigate();
    const [userId, setUserId] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAdminAccess = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            
            if (!user) {
                // Not logged in
                navigate('/login');
                return;
            }

            setUserId(user.id);
            setLoading(false);
        };
        checkAdminAccess();
    }, [navigate]);

    if (loading) {
        return <div className="loading-spinner">Verifying Admin Status...</div>;
    }

    // FINAL ACCESS CHECK
    if (userId !== ADMIN_UUID) {
        return (
            <div style={{ padding: '20px', color: 'red' }}>
                <h1>Access Denied</h1>
                <p>You are not authorized to view the Admin Control Panel.</p>
                <button onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
            </div>
        );
    }

    return (
        <div className="admin-panel-container">
            <h1>GLP Admin Control Panel</h1>
            <p>Welcome, Administrator. Manage app data and monetization here.</p>
            
            <hr />
            <InjectionManager />
            
            <hr />
            <AffiliateManager />
        </div>
    );
}

export default Admin;