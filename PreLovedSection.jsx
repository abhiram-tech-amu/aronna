import React from 'react';

const ProductCard = ({ product, onChatClick }) => {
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
                backgroundColor: 'rgba(57, 255, 20, 0.2)',
                color: 'var(--accent-secondary)',
                fontSize: '0.75rem',
                fontWeight: '700',
                zIndex: 10,
                border: '1px solid rgba(57, 255, 20, 0.3)'
            }}>
                USED
            </div>

            <div style={{
                height: '240px',
                backgroundColor: '#1f2229',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {product.image_url ? (
                    <img
                        src={product.image_url}
                        alt={product.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                ) : (
                    <span style={{ fontSize: '3rem' }}>{product.emoji}</span>
                )}

                {/* Time Badge */}
                <div style={{
                    position: 'absolute',
                    bottom: '0.5rem',
                    right: '0.5rem',
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    color: '#fff',
                    fontSize: '0.75rem',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                }}>
                    <span>🕒</span> {product.postedAt || 'Recently'}
                </div>
            </div>

            <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div className="flex justify-between items-start" style={{ marginBottom: '0.5rem' }}>
                    <h3 className="font-bold" style={{ fontSize: '1.1rem', margin: 0 }}>{product.name}</h3>
                    <span className="font-bold" style={{ fontSize: '1.2rem', color: 'var(--accent-primary)' }}>${product.price}</span>
                </div>

                <div className="flex items-center gap-1" style={{ marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.9rem' }}>📍</span>
                    <span className="text-muted" style={{ fontSize: '0.85rem' }}>{product.location || 'Online'}</span>
                </div>

                <div style={{
                    marginTop: 'auto',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                        Seller: <span style={{ color: 'white' }}>{product.seller || product.store}</span>
                    </span>
                    <button
                        className="btn btn-outline"
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', cursor: 'pointer', zIndex: 20 }}
                        onClick={(e) => {
                            e.stopPropagation();
                            onChatClick && onChatClick(product);
                        }}
                    >
                        Chat
                    </button>
                </div>
            </div>
        </div>
    );
};

const PreLovedSection = ({ products = [], onChatClick }) => {

    return (
        <section className="container" style={{ marginBottom: '6rem' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '2rem' }}>
                <h2 className="font-bold" style={{ fontSize: '1.5rem', color: 'var(--accent-secondary)' }}>♻️ Featured Pre-Loved</h2>
                <a href="#" className="text-muted hover:text-white" style={{ textDecoration: 'none' }}>View all used items</a>
            </div>

            <div className="grid" style={{
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '2rem'
            }}>
                {products.map(product => (
                    <ProductCard key={product.id} product={product} onChatClick={onChatClick} />
                ))}
            </div>
        </section>
    );
};

export default PreLovedSection;
