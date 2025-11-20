export default function MarketplacePage() {
    const mockListings = [
        {
            id: 1,
            title: "Vintage Leather Jacket",
            price: "$120",
            seller: "Alex M.",
            image: "https://images.unsplash.com/photo-1551028919-ac76c9085918?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: 2,
            title: "Nike Air Max 90",
            price: "$85",
            seller: "Sarah K.",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
        },
        {
            id: 3,
            title: "Designer Silk Scarf",
            price: "$45",
            seller: "Emma R.",
            image: "https://images.unsplash.com/photo-1584030373081-f37b7bb4fa33?auto=format&fit=crop&w=800&q=80",
        },
    ];

    return (
        <main className="container" style={{ paddingTop: "6rem", paddingBottom: "2rem", minHeight: "100vh" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                <h1 className="animate-fade-in" style={{ fontSize: "2.5rem", fontWeight: "800", marginBottom: "1rem" }}>
                    Marketplace
                </h1>
                <p className="animate-fade-in" style={{ color: "hsl(var(--muted-foreground))", animationDelay: "0.1s" }}>
                    Discover unique pieces from the community.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: '2rem'
            }}>
                {mockListings.map((item) => (
                    <div key={item.id} className="glass-panel animate-fade-in" style={{ overflow: 'hidden', transition: 'transform 0.2s', animationDelay: '0.2s' }}>
                        <div style={{ height: '250px', width: '100%' }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={item.image}
                                alt={item.title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                        <div style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{item.title}</h3>
                                <span style={{ fontWeight: 'bold', color: 'hsl(var(--primary))' }}>{item.price}</span>
                            </div>
                            <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                Sold by {item.seller}
                            </p>
                            <button className="btn btn-outline" style={{ width: '100%' }}>View Details</button>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
