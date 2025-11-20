"use client";

import { useEffect, useState } from 'react';
import { Item, Outfit } from '@/types';
import { getItems, addOutfit } from '@/lib/store';

export default function OutfitBuilder() {
    const [items, setItems] = useState<Item[]>([]);
    const [selectedItems, setSelectedItems] = useState<Item[]>([]);
    const [outfitName, setOutfitName] = useState('');

    useEffect(() => {
        setItems(getItems());
    }, []);

    const toggleItem = (item: Item) => {
        if (selectedItems.find(i => i.id === item.id)) {
            setSelectedItems(selectedItems.filter(i => i.id !== item.id));
        } else {
            setSelectedItems([...selectedItems, item]);
        }
    };

    const handleSave = () => {
        if (!outfitName || selectedItems.length === 0) return;

        const newOutfit: Outfit = {
            id: Date.now().toString(),
            name: outfitName,
            items: selectedItems.map(i => i.id),
            datePlanned: new Date().toISOString(),
            tags: [],
        };

        addOutfit(newOutfit);
        setOutfitName('');
        setSelectedItems([]);
        alert('Outfit saved!');
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem', height: 'calc(100vh - 6rem)' }}>
            {/* Left Column: Wardrobe Items */}
            <div style={{ overflowY: 'auto', paddingRight: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Select Items</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                    gap: '1rem'
                }}>
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="glass-panel"
                            style={{
                                cursor: 'pointer',
                                border: selectedItems.find(i => i.id === item.id) ? '2px solid hsl(var(--primary))' : '1px solid hsl(var(--border))',
                                opacity: selectedItems.find(i => i.id === item.id) ? 1 : 0.8,
                                transition: 'all 0.2s'
                            }}
                            onClick={() => toggleItem(item)}
                        >
                            <div style={{ height: '150px', width: '100%' }}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius) var(--radius) 0 0' }}
                                />
                            </div>
                            <div style={{ padding: '0.75rem' }}>
                                <p style={{ fontSize: '0.9rem', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</p>
                                <p style={{ fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))' }}>{item.category}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Column: Canvas */}
            <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Current Outfit</h2>

                <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1.5rem' }}>
                    {selectedItems.length === 0 ? (
                        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'hsl(var(--muted-foreground))', textAlign: 'center' }}>
                            <p>Select items from the left to build your outfit.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {selectedItems.map(item => (
                                <div key={item.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center', background: 'rgba(0,0,0,0.05)', padding: '0.5rem', borderRadius: '0.5rem' }}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '0.25rem' }} />
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>{item.name}</p>
                                        <p style={{ fontSize: '0.8rem', color: 'hsl(var(--muted-foreground))' }}>{item.category}</p>
                                    </div>
                                    <button
                                        onClick={() => toggleItem(item)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'hsl(var(--destructive))' }}
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{ borderTop: '1px solid hsl(var(--border))', paddingTop: '1.5rem' }}>
                    <input
                        className="glass-panel"
                        style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.05)', color: 'inherit', marginBottom: '1rem' }}
                        placeholder="Outfit Name (e.g. Date Night)"
                        value={outfitName}
                        onChange={e => setOutfitName(e.target.value)}
                    />
                    <button
                        className="btn btn-primary"
                        style={{ width: '100%' }}
                        disabled={selectedItems.length === 0 || !outfitName}
                        onClick={handleSave}
                    >
                        Save Outfit
                    </button>
                </div>
            </div>
        </div>
    );
}
