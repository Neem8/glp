import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import InjectionForm from '../components/InjectionForm';
import SymptomForm from '../components/SymptomForm';

function LogForm() {
    const navigate = useNavigate();
    const [injectionsList, setInjectionsList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [logDetails, setLogDetails] = useState({
        injection_id: '',
        dosage: '',
        log_date: new Date().toISOString().substring(0, 16), // YYYY-MM-DDTHH:MM
        notes: '',
        symptom: '',
        severity: 3, // Default severity
    });

    useEffect(() => {
        fetchInjections();
    }, []);

    // 1. Fetch Injections List (from Task 6.2)
    const fetchInjections = async () => {
        const { data, error } = await supabase
            .from('injections')
            .select('id, name');

        if (error) {
            console.error('Error fetching injections list:', error);
        } else {
            setInjectionsList(data || []);
            if (data && data.length > 0) {
                // Set default selected injection
                setLogDetails(prev => ({ ...prev, injection_id: data[0].id }));
            }
        }
        setLoading(false);
    };

    // ... Handle Form Changes (Task 6.2) ...
    // ... Handle Submission (Task 6.3) ...

    if (loading) return <div>Loading form data...</div>;

    return (
        <div className="log-form-container">
            <h1>Log Your GLP Activity</h1>
            <div className="form-sections">
                <InjectionForm logDetails={logDetails} setLogDetails={setLogDetails} injectionsList={injectionsList} navigate={navigate} />
                <SymptomForm logDetails={logDetails} setLogDetails={setLogDetails} navigate={navigate} />
            </div>
        </div>
    );
}

export default LogForm;