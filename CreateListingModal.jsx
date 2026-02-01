import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

const CreateListingModal = ({ isOpen, onClose, onSubmit }) => {
    const [loading, setLoading] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: 'Electronics',
        condition: 'Used - Good',
        description: ''
    });

    if (!isOpen) return null;

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const uploadImage = async (file) => {
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('item-images')
                .upload(filePath, file);

            if (uploadError) {
                throw uploadError;
            }

            const { data } = supabase.storage
                .from('item-images')
                .getPublicUrl(filePath);

            return data.publicUrl;
        } catch (error) {
            console.error('Error uploading image:', error);
            alert('Failed to upload image: ' + error.message);
            return null;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error('You must be logged in to post.');

            let imageUrl = null;
            if (imageFile) {
                imageUrl = await uploadImage(imageFile);
                if (!imageUrl) throw new Error('Image upload failed');
            }

            const newItem = {
                seller_id: user.id,
                title: formData.name,
                price: parseFloat(formData.price),
                category: formData.category,
                condition: formData.condition,
                description: formData.description,
                emoji: '📦',
                status: 'active',
                image_url: imageUrl
            };

            const { data, error } = await supabase
                .from('items')
                .insert([newItem])
                .select();

            if (error) throw error;

            // Map back to frontend structure for optimistic update
            const frontendItem = {
                ...formData,
                id: data[0].id,
                seller: user.user_metadata.name || 'You',
                rating: 5.0,
                emoji: '📦',
                image_url: imageUrl,
                isNew: false
            };

            onSubmit(frontendItem);
            onClose();
            // Reset form
            setFormData({
                name: '',
                price: '',
                category: 'Electronics',
                condition: 'Used - Good',
                description: ''
            });
            setImageFile(null);
            setImagePreview(null);

        } catch (error) {
            alert('Error creating listing: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        }} onClick={onClose}>
            <div style={{
                backgroundColor: '#1a1d24',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.5rem',
                width: '100%',
                maxWidth: '500px',
                maxHeight: '90vh',
                overflowY: 'auto'
            }} onClick={e => e.stopPropagation()}>

                <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                    <h2 className="font-bold" style={{ fontSize: '1.5rem', margin: 0 }}>Sell Your Item</h2>
                    <button onClick={onClose} className="text-muted hover:text-white">✕</button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    {/* Image Upload */}
                    <div>
                        <label className="text-muted" style={{ fontSize: '0.85rem' }}>Item Photo</label>
                        <div style={{
                            marginTop: '0.25rem',
                            border: '1px dashed var(--border-color)',
                            borderRadius: '8px',
                            padding: '1rem',
                            textAlign: 'center',
                            cursor: 'pointer',
                            backgroundColor: 'var(--bg-dark)',
                            position: 'relative',
                            overflow: 'hidden'
                        }} onClick={() => document.getElementById('fileInput').click()}>

                            {imagePreview ? (
                                <img src={imagePreview} alt="Preview" style={{ maxWidth: '100%', maxHeight: '200px', objectFit: 'contain' }} />
                            ) : (
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '0.5rem' }}>📸</span>
                                    Click to upload photo
                                </div>
                            )}
                            <input
                                id="fileInput"
                                type="file"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={handleImageChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-muted" style={{ fontSize: '0.85rem' }}>Product Name</label>
                        <input
                            type="text"
                            required
                            placeholder="e.g. iPhone 13 Pro Max"
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                backgroundColor: 'var(--bg-dark)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '8px',
                                color: 'white',
                                marginTop: '0.25rem'
                            }}
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="flex gap-4 flex-col-mobile">
                        <div style={{ flex: 1 }}>
                            <label className="text-muted" style={{ fontSize: '0.85rem' }}>Price ($)</label>
                            <input
                                type="number"
                                required
                                placeholder="0.00"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    backgroundColor: 'var(--bg-dark)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '8px',
                                    color: 'white',
                                    marginTop: '0.25rem'
                                }}
                                value={formData.price}
                                onChange={e => setFormData({ ...formData, price: e.target.value })}
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label className="text-muted" style={{ fontSize: '0.85rem' }}>Category</label>
                            <select
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    backgroundColor: 'var(--bg-dark)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '8px',
                                    color: 'white',
                                    marginTop: '0.25rem'
                                }}
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option>Electronics</option>
                                <option>Furniture</option>
                                <option>Clothing</option>
                                <option>Books</option>
                                <option>Other</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="text-muted" style={{ fontSize: '0.85rem' }}>Condition</label>
                        <select
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                backgroundColor: 'var(--bg-dark)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '8px',
                                color: 'white',
                                marginTop: '0.25rem'
                            }}
                            value={formData.condition}
                            onChange={e => setFormData({ ...formData, condition: e.target.value })}
                        >
                            <option>New (Sealed)</option>
                            <option>Like New</option>
                            <option>Used - Good</option>
                            <option>Used - Fair</option>
                        </select>
                    </div>

                    <div>
                        <label className="text-muted" style={{ fontSize: '0.85rem' }}>Description</label>
                        <textarea
                            rows="3"
                            placeholder="Describe your item..."
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                backgroundColor: 'var(--bg-dark)',
                                border: '1px solid var(--border-color)',
                                borderRadius: '8px',
                                color: 'white',
                                marginTop: '0.25rem',
                                resize: 'none'
                            }}
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary"
                        style={{
                            marginTop: '0.5rem',
                            width: '100%',
                            padding: '1rem',
                            opacity: loading ? 0.7 : 1,
                            backgroundColor: 'var(--accent-primary)',
                            color: 'black',
                            fontWeight: 'bold',
                            border: 'none',
                            borderRadius: '30px',
                            cursor: 'pointer'
                        }}
                    >
                        {loading ? 'Posting...' : 'Post Item'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateListingModal;
