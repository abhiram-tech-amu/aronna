import React from 'react';

const HeroSection = () => {
    return (
        <section className="container hero-section-container">
            <div className="hero-grid">
                {/* Left Side: New Products */}
                <div className="hero-card">
                    <div className="hero-card-glow-blue"></div>

                    <span className="text-accent hero-label">NEW ARRIVALS</span>
                    <h1 className="hero-title hero-title-new">
                        Future Tech.<br />Unboxed.
                    </h1>
                    <p className="text-muted hero-desc">
                        Experience the latest launches with pristine quality and full manufacturer warranty.
                    </p>
                    <div>
                        <button className="btn btn-primary" style={{ marginRight: '1rem' }}>Shop New Releases</button>
                    </div>
                </div>

                {/* Right Side: Used Products */}
                <div className="hero-card">
                    <div className="hero-card-glow-green"></div>

                    <span className="hero-label" style={{ color: 'var(--accent-secondary)' }}>PRE-LOVED</span>
                    <h1 className="hero-title hero-title-used">
                        Verified.<br />Sustainable.
                    </h1>
                    <p className="text-muted hero-desc">
                        Discover hidden gems and premium gear at a fraction of the cost. Verified by experts.
                    </p>
                    <div>
                        <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            Browse Used
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
