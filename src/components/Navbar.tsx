"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            background: 'rgba(255,255,255,0.8)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid hsl(var(--border))'
        }}>
            <div className="container" style={{ height: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Link href="/" style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.05em' }}>
                    StyleSync
                </Link>

                <div style={{ display: 'flex', gap: '2rem' }}>
                    <Link href="/" style={{
                        color: isActive('/') ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
                        fontWeight: isActive('/') ? '600' : '400',
                        transition: 'color 0.2s'
                    }}>
                        Wardrobe
                    </Link>
                    <Link href="/outfits" style={{
                        color: isActive('/outfits') ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
                        fontWeight: isActive('/outfits') ? '600' : '400',
                        transition: 'color 0.2s'
                    }}>
                        Outfits
                    </Link>
                    <Link href="/marketplace" style={{
                        color: isActive('/marketplace') ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
                        fontWeight: isActive('/marketplace') ? '600' : '400',
                        transition: 'color 0.2s'
                    }}>
                        Marketplace
                    </Link>
                </div>
            </div>
        </nav>
    );
}
