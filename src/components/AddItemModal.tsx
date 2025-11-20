"use client";

import { useState } from 'react';
import { Item, Category } from '@/types';
import { addItem } from '@/lib/store';

interface AddItemModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (item: Item) => void;
}

export default function AddItemModal({ isOpen, onClose, onAdd }: AddItemModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        category: 'Tops' as Category,
        color: '',
        brand: '',
        image: '',
        tags: '',
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newItem: Item = {
            id: Date.now().toString(),
            name: formData.name,
            category: formData.category,
            color: formData.color,
            brand: formData.brand,
            image: formData.image || 'https://placehold.co/400x400?text=No+Image',
            status: 'clean',
            sustainabilityScore: 5, // Default
            tags: formData.tags.split(',').map(t => t.trim()).filter(t => t),
        };

        addItem(newItem);
        onAdd(newItem);
        onClose();
        setFormData({
            name: '',
            category: 'Tops',
            color: '',
            brand: '',
            image: '',
            tags: '',
        });
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
        }} onClick={onClose}>
            <div
                className="glass-panel animate-fade-in"
                style={{
                    width: '100%',
                    maxWidth: '500px',
                    padding: '2rem',
                    background: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))'
                }}
                onClick={e => e.stopPropagation()}
            >
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Add New Item</h2>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Name</label>
                        <input
                            required
                            className="glass-panel"
                            style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.05)', color: 'inherit' }}
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Blue Silk Shirt"
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Category</label>
                            <select
                                className="glass-panel"
                                style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.05)', color: 'inherit' }}
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value as Category })}
                            >
                                <option value="Tops">Tops</option>
                                <option value="Bottoms">Bottoms</option>
                                <option value="Shoes">Shoes</option>
                                <option value="Outerwear">Outerwear</option>
                                <option value="Accessories">Accessories</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Color</label>
                            <input
                                required
                                className="glass-panel"
                                style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.05)', color: 'inherit' }}
                                value={formData.color}
                                onChange={e => setFormData({ ...formData, color: e.target.value })}
                                placeholder="e.g. Navy"
                            />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Brand</label>
                        <input
                            className="glass-panel"
                            style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.05)', color: 'inherit' }}
                            value={formData.brand}
                            onChange={e => setFormData({ ...formData, brand: e.target.value })}
                            placeholder="e.g. Zara"
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Image URL</label>
                        <input
                            className="glass-panel"
                            style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.05)', color: 'inherit' }}
                            value={formData.image}
                            onChange={e => setFormData({ ...formData, image: e.target.value })}
                            placeholder="https://..."
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Tags (comma separated)</label>
                        <input
                            className="glass-panel"
                            style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.05)', color: 'inherit' }}
                            value={formData.tags}
                            onChange={e => setFormData({ ...formData, tags: e.target.value })}
                            placeholder="summer, casual, work"
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <button type="button" onClick={onClose} className="btn btn-outline" style={{ flex: 1 }}>Cancel</button>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Add Item</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
