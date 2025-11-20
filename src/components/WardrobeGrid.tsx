"use client";

import { useEffect, useState } from 'react';
import { Item } from '@/types';
import { getItems } from '@/lib/store';
import AddItemModal from './AddItemModal';

export default function WardrobeGrid() {
    const [items, setItems] = useState<Item[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        setItems(getItems());
    }, []);

    const handleAddItem = (newItem: Item) => {
        setItems([...items, newItem]);
    };

    return (
        <section className="container" style={{ padding: '4rem 1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: '700' }}>My Wardrobe</h2>
                <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                    + Add Item
                </button>
            </div>

            <AddItemModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAddItem}
            />

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: '2rem'
            }}>
                {items.map((item) => (
                    <div key={item.id} className="glass-panel animate-fade-in" style={{ overflow: 'hidden', transition: 'transform 0.2s' }}>
                        <div style={{ position: 'relative', height: '300px', width: '100%' }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={item.image}
                                alt={item.name}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            <div style={{
                                position: 'absolute',
                                top: '1rem',
                                right: '1rem',
                                background: 'rgba(0,0,0,0.6)',
                                color: 'white',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '1rem',
                                fontSize: '0.8rem',
                                backdropFilter: 'blur(4px)'
                            }}>
                                {item.category}
                            </div>
                        </div>
                        <div style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{item.name}</h3>
                                <span style={{
                                    fontSize: '0.8rem',
                                    padding: '0.2rem 0.5rem',
                                    borderRadius: '0.5rem',
                                    background: item.status === 'clean' ? 'hsl(var(--secondary))' : 'hsl(var(--destructive))',
                                    color: item.status === 'clean' ? 'hsl(var(--secondary-foreground))' : 'white'
                                }}>
                                    {item.status}
                                </span>
                            </div>
                            <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                {item.brand} • {item.color}
                            </p>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {item.tags.map(tag => (
                                    <span key={tag} style={{
                                        fontSize: '0.75rem',
                                        color: 'hsl(var(--muted-foreground))',
                                        border: '1px solid hsl(var(--border))',
                                        padding: '0.1rem 0.5rem',
                                        borderRadius: '1rem'
                                    }}>
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
