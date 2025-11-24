import React from 'react';

function SymptomForm({ logDetails, setLogDetails, navigate }) {
    
    // Function to handle logging the symptom/side effect
    const handleSymptomSubmit = async (e) => {
        e.preventDefault();
        const { symptom, severity } = logDetails;
        
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const { error } = await supabase
            .from('side_effects')
            .insert([{ 
                user_id: user.id, 
                symptom, 
                severity: parseInt(severity), 
                effect_date: new Date().toISOString() // Logs current time
            }]);

        if (error) {
            alert('Error logging symptom: ' + error.message);
        } else {
            alert('Symptom logged successfully!');
            navigate('/dashboard');
        }
    };

    const handleChange = (e) => {
        setLogDetails(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <div className="form-card">
            <h2>Log New Side Effect / Symptom</h2>
            <form onSubmit={handleSymptomSubmit}>
                {/* 1. Symptom Name */}
                <label>Symptom:</label>
                <input type="text" name="symptom" value={logDetails.symptom} onChange={handleChange} placeholder="e.g., Nausea, Headache, Fatigue" required />

                {/* 2. Severity Slider */}
                <label>Severity (1=Mild, 5=Severe): {logDetails.severity}</label>
                <input type="range" name="severity" min="1" max="5" value={logDetails.severity} onChange={handleChange} required />
                
                <button type="submit">Log Symptom</button>
            </form>
        </div>
    );
}

export default SymptomForm;