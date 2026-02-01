import React from 'react';

const ProductCard = ({ product }) => {
    return (
        <div style={{
            backgroundColor: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            border: '1px solid var(--border-color)',
            transition: 'all 0.3s ease',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column'
        }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
            }}
        >
            <div style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                backgroundColor: 'var(--accent-primary)',
                color: '#000',
                fontSize: '0.75rem',
                fontWeight: '700',
                zIndex: 10
            }}>
                NEW
            </div>

            <div style={{
                height: '240px',
                backgroundColor: '#1f2229',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
            }}>
                <span style={{ fontSize: '3rem' }}>{product.emoji}</span>
            </div>

            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div className="flex justify-between items-start" style={{ marginBottom: '0.5rem' }}>
                    <h3 className="font-bold" style={{ fontSize: '1.1rem', margin: 0 }}>{product.name}</h3>
                    <div className="flex items-center gap-1">
                        <span style={{ color: '#fbbf24' }}>★</span>
                        <span className="text-muted" style={{ fontSize: '0.9rem' }}>{product.rating}</span>
                    </div>
                </div>

                <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                    {product.store}
                </p>

                <div className="flex items-center justify-between" style={{ marginTop: 'auto' }}>
                    <span className="font-bold" style={{ fontSize: '1.25rem' }}>${product.price}</span>
                    <button
                        className="btn btn-primary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                    >
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
};

const NewArrivalsSection = ({ products = [] }) => {

    return (
        <section className="container" style={{ marginBottom: '6rem' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '2rem' }}>
                <h2 className="font-bold" style={{ fontSize: '1.5rem' }}>🔥 New Arrivals</h2>
                <a href="#" className="text-muted hover:text-white" style={{ textDecoration: 'none' }}>View all new items</a>
            </div>

            <div className="grid" style={{
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '2rem'
            }}>
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
};

export default NewArrivalsSection;
