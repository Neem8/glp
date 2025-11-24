import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../supabaseClient';

function AffiliateManager() {
    const [products, setProducts] = useState([]);
    const [newProduct, setNewProduct] = useState({ name: '', link: '', description: '', image_url: '' });
    const [loading, setLoading] = useState(false);

    // Fetch the current list of products
    const fetchProducts = useCallback(async () => {
        setLoading(true);
        const { data, error } = await supabase.from('affiliate_products').select('*').order('name');
        
        if (error) {
            console.error('Error fetching products:', error);
        } else {
            setProducts(data || []);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const handleAddProduct = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const { error } = await supabase.from('affiliate_products').insert([newProduct]);

        if (error) {
            alert('Error adding product: ' + error.message);
        } else {
            setNewProduct({ name: '', link: '', description: '', image_url: '' });
            fetchProducts(); // Refresh the list
        }
        setLoading(false);
    };

    const handleDeleteProduct = async (id) => {
        if (!window.confirm('Are you sure you want to delete this affiliate product?')) return;
        setLoading(true);
        
        const { error } = await supabase.from('affiliate_products').delete().eq('id', id);

        if (error) {
            alert('Error deleting product: ' + error.message);
        } else {
            fetchProducts(); // Refresh the list
        }
    };

    return (
        <section>
            <h3>2. Manage Affiliate Products</h3>
            <form onSubmit={handleAddProduct}>
                <input type="text" name="name" placeholder="Product Name" required 
                    value={newProduct.name} 
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} 
                />
                <input type="url" name="link" placeholder="Affiliate Link (Full URL)" required 
                    value={newProduct.link} 
                    onChange={(e) => setNewProduct({ ...newProduct, link: e.target.value })} 
                />
                <input type="url" name="image_url" placeholder="Image URL (Optional)" 
                    value={newProduct.image_url} 
                    onChange={(e) => setNewProduct({ ...newProduct, image_url: e.target.value })} 
                />
                <textarea name="description" placeholder="Product Description" 
                    value={newProduct.description} 
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} 
                />
                <button type="submit" disabled={loading}>
                    {loading ? 'Adding...' : 'Add New Product'}
                </button>
            </form>

            <h4>Current Products:</h4>
            {loading ? <p>Loading...</p> : (
                <ul>
                    {products.map(prod => (
                        <li key={prod.id}>
                            {prod.name} ({prod.link.substring(0, 30)}...)
                            <button onClick={() => handleDeleteProduct(prod.id)} disabled={loading}>Delete</button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default AffiliateManager;