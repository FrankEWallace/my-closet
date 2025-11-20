import { Item, Outfit } from '@/types';

// Mock Data
const initialItems: Item[] = [
    {
        id: '1',
        name: 'Classic White Tee',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
        category: 'Tops',
        color: 'White',
        brand: 'Uniqlo',
        status: 'clean',
        sustainabilityScore: 8,
        tags: ['basic', 'summer', 'casual'],
    },
    {
        id: '2',
        name: 'Vintage Denim Jacket',
        image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=800&q=80',
        category: 'Outerwear',
        color: 'Blue',
        brand: 'Levi\'s',
        status: 'clean',
        sustainabilityScore: 9,
        tags: ['vintage', 'layering', 'fall'],
    },
    {
        id: '3',
        name: 'Black Slim Jeans',
        image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
        category: 'Bottoms',
        color: 'Black',
        brand: 'Acne Studios',
        status: 'dirty',
        sustainabilityScore: 7,
        tags: ['everyday', 'work'],
    },
    {
        id: '4',
        name: 'Leather Chelsea Boots',
        image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80',
        category: 'Shoes',
        color: 'Black',
        brand: 'Common Projects',
        status: 'clean',
        sustainabilityScore: 6,
        tags: ['formal', 'winter'],
    },
];

export const getItems = (): Item[] => {
    // In a real app, this would fetch from an API or DB
    if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('wardrobe_items');
        if (stored) {
            return JSON.parse(stored);
        }
        // Initialize with mock data if empty
        localStorage.setItem('wardrobe_items', JSON.stringify(initialItems));
        return initialItems;
    }
    return initialItems;
};

export const addItem = (item: Item): void => {
    const items = getItems();
    const newItems = [...items, item];
    if (typeof window !== 'undefined') {
        localStorage.setItem('wardrobe_items', JSON.stringify(newItems));
    }
};

export const getOutfits = (): Outfit[] => {
    if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('wardrobe_outfits');
        if (stored) {
            return JSON.parse(stored);
        }
        return [];
    }
    return [];
};

export const addOutfit = (outfit: Outfit): void => {
    const outfits = getOutfits();
    const newOutfits = [...outfits, outfit];
    if (typeof window !== 'undefined') {
        localStorage.setItem('wardrobe_outfits', JSON.stringify(newOutfits));
    }
};
