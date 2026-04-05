// src/pages/admin/AdminProducts.jsx
import React, { useEffect, useState } from 'react';
import api from '../../api/config';

export default function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({ productName: '', category: '', price: '', active: true });
    const [editingId, setEditingId] = useState(null);
    const [imageFile, setImageFile] = useState(null); // will hold base64 dataURL when selected
    const [preview, setPreview] = useState(null);

    const fetchProducts = async () => {
        try {
            const res = await api.get('/products');
            setProducts(res.data);
        } catch (err) {
            console.error('Failed to fetch products', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleFileChange = (e) => {
        const file = e.target.files?.[0] || null;
        if (!file) {
            setImageFile(null);
            setPreview(null);
            try { localStorage.removeItem('admin_product_image'); } catch {}
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = reader.result;
            setImageFile(dataUrl);
            setPreview(dataUrl);
            try { localStorage.setItem('admin_product_image', dataUrl); } catch {}
        };
        reader.readAsDataURL(file);
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const payload = { productName: form.productName, category: form.category, price: Number(form.price), active: form.active };
            if (imageFile) payload.imageBase64 = imageFile;

            const res = await api.post('/products/add', payload);
            setProducts(prev => [res.data.product, ...prev]);
            setForm({ productName: '', category: '', price: '', active: true });
            setImageFile(null);
            setPreview(null);
            try { localStorage.removeItem('admin_product_image'); } catch {}
        } catch (err) {
            console.error('Create failed', err);
            alert('Failed to create product: ' + (err.response?.data?.message || err.message));
        }
    };

    const startEdit = (p) => {
        setEditingId(p._id);
        setForm({ productName: p.productName, category: p.category, price: p.price, active: p.active });
        setPreview(p.image || null);
        setImageFile(null);
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            if (imageFile) {
                const payload = { productName: form.productName, category: form.category, price: Number(form.price), active: form.active, imageBase64: imageFile };
                const res = await api.patch(`/products/${editingId}`, payload);
                setProducts(prev => prev.map(p => p._id === editingId ? res.data.product : p));
            } else {
                const updates = { productName: form.productName, category: form.category, price: Number(form.price), active: form.active };
                const res = await api.patch(`/products/${editingId}`, updates);
                setProducts(prev => prev.map(p => p._id === editingId ? res.data.product : p));
            }

            setEditingId(null);
            setForm({ productName: '', category: '', price: '', active: true });
            setImageFile(null);
            setPreview(null);
            try { localStorage.removeItem('admin_product_image'); } catch {}
        } catch (err) {
            console.error('Update failed', err);
            alert('Failed to update product');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this product?')) return;
        try {
            await api.delete(`/products/${id}`);
            setProducts(prev => prev.filter(p => p._id !== id));
        } catch (err) {
            console.error('Delete failed', err);
            alert('Failed to delete product');
        }
    };

    if (loading) return <div>Loading products...</div>;

    return (
        <div className="admin-products-wrapper">
            <header className="admin-header">
                <div className="title-area">
                    <h1>Product Management</h1>
                    <p>Create, edit and remove products available on the menu.</p>
                </div>
            </header>

            <section className="product-form">
                <form onSubmit={editingId ? handleUpdate : handleCreate}>
                    <input name="productName" placeholder="Name" value={form.productName} onChange={handleChange} required />
                    <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
                    <input name="price" placeholder="Price" value={form.price} onChange={handleChange} required type="number" step="0.01" />
                    <input name="image" type="file" accept="image/*" onChange={handleFileChange} />
                    {preview && <img src={preview} alt="preview" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }} />}
                    <button type="submit">{editingId ? 'Update Product' : 'Add Product'}</button>
                    {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ productName: '', category: '', price: '', active: true }); setImageFile(null); setPreview(null); }}>Cancel</button>}
                </form>
            </section>

            <section className="product-list">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Active</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p._id}>
                                <td>{p.productName}</td>
                                <td>{p.category}</td>
                                <td>${Number(p.price).toFixed(2)}</td>
                                <td>{p.active ? 'Yes' : 'No'}</td>
                                <td>
                                    <div className="actions">
                                        <button className="edit" onClick={() => startEdit(p)}>
                                            <span className="icon">✏️</span>
                                            <span className="text">Edit</span>
                                        </button>
                                        <button className="delete" onClick={() => handleDelete(p._id)}>
                                            <span className="icon">🗑️</span>
                                            <span className="text">Delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </div>
    );
}
