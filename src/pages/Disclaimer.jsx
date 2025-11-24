import React from 'react';

function Disclaimer() {
    return (
        <div className="legal-container">
            <h1>Medical Disclaimer</h1>
            <p><strong>IMPORTANT NOTICE:</strong></p>
            <p>The information provided by GLP Tracker is for informational and tracking purposes only. It is not intended to be a substitute for professional medical advice, diagnosis, or treatment.</p>
            
            <h3>Not Medical Advice</h3>
            <p>Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition, treatment plan, dosage changes, or potential side effects of medications like Ozempic, Mounjaro, or any other drug.</p>
            <p>Do not disregard professional medical advice or delay in seeking it because of something you have read on this website.</p>
            
            <h3>Data Accuracy</h3>
            <p>While we strive for accuracy in data logging, **GLP Tracker is not a medical device.** The data visualizations and tracking tools are based solely on user-entered data and should never be used to make critical medical decisions.</p>

            <h3>Affiliate Disclosure</h3>
            <p>This site may contain links to affiliate websites, and we receive an affiliate commission for any purchases made by you on the affiliate website using such links. Our recommendations are based on our own research and judgment.</p>

            <p style={{ marginTop: '20px' }}>&larr; <a href="/">Back to Home</a></p>
        </div>
    );
}

export default Disclaimer;