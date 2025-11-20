export type Category = 'Tops' | 'Bottoms' | 'Shoes' | 'Outerwear' | 'Accessories';

export interface Item {
    id: string;
    name: string;
    image: string; // URL or placeholder
    category: Category;
    color: string;
    brand?: string;
    status: 'clean' | 'dirty' | 'laundry';
    sustainabilityScore: number; // 1-10
    tags: string[];
}

export interface Outfit {
    id: string;
    name: string;
    items: string[]; // Array of Item IDs
    datePlanned?: string;
    tags: string[];
}
