import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Link } from 'react-router-dom';

function AffiliateProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    // Fetch products list (anyone can read this, RLS should be set to true for SELECT)
    const fetchProducts = async () => {
        const { data, error } = await supabase
            .from('affiliate_products')
            .select('*')
            .order('name');

        if (error) {
            console.error('Error fetching affiliate products:', error);
        } else {
            setProducts(data || []);
        }
        setLoading(false);
    };

    if (loading) {
        return <div className="loading-spinner">Loading product recommendations...</div>;
    }

    return (
        <div className="affiliate-page-container">
            <h1>Recommended GLP Supplies</h1>
            <p className="disclosure">
                <span style={{ fontWeight: 'bold' }}>Affiliate Disclosure:</span> We may earn a commission from purchases made through the links below. This helps support the free tracking service we offer.
            </p>
            
            <div className="product-grid">
                {products.length === 0 ? (
                    <p>No products are currently listed.</p>
                ) : (
                    products.map(product => (
                        <div key={product.id} className="product-card">
                            {product.image_url && <img src={product.image_url} alt={product.name} />}
                            <h3>{product.name}</h3>
                            <p>{product.description}</p>
                            <a 
                                href={product.link} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="buy-button"
                            >
                                View Product &rarr;
                            </a>
                        </div>
                    ))
                )}
            </div>

            <p style={{ marginTop: '30px' }}>
                <Link to="/login">Go back to the Tracker Login</Link>
            </p>
            
            {/* Disclaimer link added here (Task 8.2) */}
            <div className="footer-links">
                 <Link to="/disclaimer">Medical Disclaimer</Link> | <Link to="/privacy-policy">Privacy Policy</Link>
            </div>
        </div>
    );
}

export default AffiliateProducts;