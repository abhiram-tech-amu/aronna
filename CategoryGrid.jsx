import React from 'react';

const categories = [
    { name: 'Smartphones', count: '120+ Items', icon: '📱', color: '#00f0ff' },
    { name: 'Laptops', count: '85+ Items', icon: '💻', color: '#39ff14' },
    { name: 'Audio', count: '45+ Items', icon: '🎧', color: '#ff0055' },
    { name: 'Cameras', count: '32+ Items', icon: '📷', color: '#ffcc00' },
    { name: 'Gaming', count: '64+ Items', icon: '🎮', color: '#9d00ff' },
    { name: 'Smart Home', count: '50+ Items', icon: '🏠', color: '#00ccff' },
    { name: 'Wearables', count: '28+ Items', icon: '⌚', color: '#ff6600' },
    { name: 'Accessories', count: '200+ Items', icon: '🔌', color: '#aaaaaa' },
];

const CategoryGrid = () => {
    return (
        <section className="container" style={{ marginBottom: '6rem' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '2rem' }}>
                <h2 className="font-bold" style={{ fontSize: '1.5rem' }}>Browse Categories</h2>
                <a href="#" className="text-accent hover:underline" style={{ fontSize: '0.9rem', textDecoration: 'none' }}>View All</a>
            </div>

            <div className="grid" style={{
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '1.5rem'
            }}>
                {categories.map((cat, index) => (
                    <div key={index} style={{
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        padding: '1.5rem',
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease, border-color 0.2s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem'
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = cat.color;
                            e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border-color)';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}
                    >
                        <div style={{
                            width: '48px',
                            height: '48px',
                            backgroundColor: `${cat.color}20`, // 20% opacity
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.5rem',
                            color: cat.color
                        }}>
                            {cat.icon}
                        </div>
                        <div>
                            <h3 className="font-bold" style={{ fontSize: '1rem', marginBottom: '0.25rem', margin: 0 }}>{cat.name}</h3>
                            <p className="text-muted" style={{ fontSize: '0.8rem', margin: 0 }}>{cat.count}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CategoryGrid;
