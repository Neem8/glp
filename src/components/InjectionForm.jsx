import React from 'react';

function InjectionForm({ logDetails, setLogDetails, injectionsList, navigate }) {
    
    // Function to handle logging the injection
    const handleInjectionSubmit = async (e) => {
        e.preventDefault();
        const { injection_id, dosage, log_date, notes } = logDetails;
        
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return; // Should be protected, but safety first

        const { error } = await supabase
            .from('user_logs')
            .insert([{ 
                user_id: user.id, 
                injection_id, 
                dosage: parseFloat(dosage), 
                log_date, 
                notes 
            }]);

        if (error) {
            alert('Error logging shot: ' + error.message);
        } else {
            alert('Shot logged successfully!');
            navigate('/dashboard'); // Go back to dashboard to see the update
        }
    };

    const handleChange = (e) => {
        setLogDetails(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <div className="form-card">
            <h2>Log New Injection Shot</h2>
            <form onSubmit={handleInjectionSubmit}>
                {/* 1. Injection Selector */}
                <label>Injection:</label>
                <select name="injection_id" value={logDetails.injection_id} onChange={handleChange} required>
                    {injectionsList.map(inj => (
                        <option key={inj.id} value={inj.id}>{inj.name}</option>
                    ))}
                </select>

                {/* 2. Dosage */}
                <label>Dosage (mg):</label>
                <input type="number" name="dosage" value={logDetails.dosage} onChange={handleChange} step="0.1" required />
                
                {/* 3. Date/Time */}
                <label>Date/Time:</label>
                <input type="datetime-local" name="log_date" value={logDetails.log_date} onChange={handleChange} required />
                
                {/* 4. Notes */}
                <label>Notes:</label>
                <textarea name="notes" value={logDetails.notes} onChange={handleChange} placeholder="Any immediate effects or observations..." />
                
                <button type="submit">Log Shot</button>
            </form>
        </div>
    );
}

export default InjectionForm;