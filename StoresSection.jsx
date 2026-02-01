import React from 'react';

const stores = [
    { name: 'TechNova Store', rating: 4.9, products: '1.2K', logo: 'T' },
    { name: 'Urban Gadgets', rating: 4.7, products: '850', logo: 'U' },
    { name: 'SmartLiving', rating: 4.8, products: '2.1K', logo: 'S' },
    { name: 'ReTech Renewed', rating: 4.6, products: '3.4K', logo: 'R' },
];

const StoresSection = () => {
    return (
        <section className="container" style={{ marginBottom: '6rem' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '2rem' }}>
                <h2 className="font-bold" style={{ fontSize: '1.5rem' }}>Featured Stores</h2>
                <a href="#" className="text-accent hover:underline" style={{ fontSize: '0.9rem', textDecoration: 'none' }}>View All Stores</a>
            </div>

            <div className="grid" style={{
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: '1.5rem'
            }}>
                {stores.map((store, index) => (
                    <div key={index} style={{
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        padding: '1.5rem',
                        textAlign: 'center',
                        transition: 'border-color 0.2s',
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--text-muted)'}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
                    >
                        <div style={{
                            width: '64px',
                            height: '64px',
                            backgroundColor: '#2a2e37',
                            borderRadius: '50%',
                            margin: '0 auto 1rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            color: 'var(--text-main)'
                        }}>
                            {store.logo}
                        </div>

                        <h3 className="font-bold" style={{ marginBottom: '0.5rem' }}>{store.name}</h3>

                        <div className="flex justify-center gap-4 text-muted" style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                            <span className="flex items-center gap-1">
                                <span style={{ color: '#fbbf24' }}>★</span> {store.rating}
                            </span>
                            <span>{store.products} items</span>
                        </div>

                        <button className="btn btn-outline" style={{ width: '100%' }}>Visit Store</button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default StoresSection;
