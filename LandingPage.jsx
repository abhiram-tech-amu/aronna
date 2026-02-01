import React from 'react';

const LandingPage = ({ onLoginClick, onSignupClick }) => {
    return (
        <div className="landing-container">
            {/* Background Elements */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                height: '100%',
                zIndex: 0,
                opacity: 0.1,
                pointerEvents: 'none',
                background: 'radial-gradient(circle at 50% 50%, #00f0ff, transparent 60%)'
            }}></div>

            {/* Navbar */}
            <nav className="landing-nav">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{
                        width: '24px',
                        height: '24px',
                        background: 'linear-gradient(135deg, #00f0ff, #39ff14)',
                        borderRadius: '6px'
                    }}></div>
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ffffff' }}>Aronna</span>
                </div>
                <div className="landing-nav-actions">
                    <a href="#" style={{ textDecoration: 'none', color: '#9ca3af', fontWeight: '500' }}>For Business</a>
                    <button onClick={() => onLoginClick()} style={{ fontWeight: '500', color: '#ffffff' }}>Login</button>
                    <button
                        onClick={() => onSignupClick()}
                        style={{
                            background: 'linear-gradient(to right, #00f0ff, #00d0df)',
                            color: '#000000',
                            padding: '0.6rem 1.5rem',
                            borderRadius: '25px',
                            fontWeight: '700',
                            boxShadow: '0 4px 15px rgba(0, 240, 255, 0.3)'
                        }}
                    >
                        Sign Up
                    </button>
                </div>

                {/* Mobile visible action (e.g. Login) if needed or strict mobile menu implementation */}
                {/* For now, the CSS hides the main actions and we can add a simple Login button for mobile if requested, 
                    but the user asked for fit, so hiding overflow is step 1. 
                    I'll add the mobile-visible container in case we want to show something. */}
                <div className="landing-nav-mobile-visible" style={{ display: 'none' }}>
                    {/* Currently controlled by CSS media query to show/hide */}
                    <button onClick={() => onLoginClick()} style={{ fontWeight: '500', color: '#ffffff' }}>Login</button>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="landing-hero-container">
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    backgroundColor: 'rgba(0, 240, 255, 0.1)',
                    color: '#00f0ff',
                    padding: '0.5rem 1rem',
                    borderRadius: '50px',
                    border: '1px solid rgba(0, 240, 255, 0.2)',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    marginBottom: '2rem'
                }}>
                    <span>✨</span>
                    <span>#1 Marketplace for Tech</span>
                </div>

                <h1 className="landing-hero-title">
                    Give your tech the <br />
                    <span style={{ color: '#39ff14', WebkitTextFillColor: '#39ff14' }}>second life</span> as it deserves.
                </h1>

                <p className="landing-hero-description" style={{
                    fontSize: '1.25rem',
                    color: '#9ca3af',
                    maxWidth: '600px',
                    lineHeight: '1.6',
                    marginBottom: '3rem'
                }}>
                    Connect with trusted buyers and sellers, trade your gadgets, and find the perfect upgrade for your setup in a safe, verified community.
                </p>

                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <button
                        onClick={() => onSignupClick()}
                        style={{
                            backgroundColor: '#39ff14',
                            color: '#000000',
                            padding: '1rem 2.5rem',
                            borderRadius: '50px',
                            fontSize: '1.1rem',
                            fontWeight: '700',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            boxShadow: '0 0 20px rgba(57, 255, 20, 0.4)'
                        }}>
                        <span>⚙️</span> Get Started
                    </button>
                    <button
                        onClick={() => onLoginClick()}
                        style={{
                            backgroundColor: 'transparent',
                            color: '#ffffff',
                            padding: '1rem 2.5rem',
                            borderRadius: '50px',
                            fontSize: '1.1rem',
                            fontWeight: '600',
                            border: '1px solid #2a2e37',
                        }}>
                        Log In
                    </button>
                </div>

                {/* Floating Icons for 'Vibe' */}
                <div style={{ position: 'absolute', top: '10%', left: '10%', fontSize: '3rem', opacity: 0.2, transform: 'rotate(-15deg)' }}>💻</div>
                <div style={{ position: 'absolute', top: '20%', right: '15%', fontSize: '2.5rem', opacity: 0.2, transform: 'rotate(10deg)' }}>🎧</div>
                <div style={{ position: 'absolute', bottom: '15%', left: '15%', fontSize: '2.5rem', opacity: 0.2, transform: 'rotate(10deg)' }}>📸</div>
                <div style={{ position: 'absolute', bottom: '25%', right: '10%', fontSize: '3rem', opacity: 0.2, transform: 'rotate(-20deg)' }}>📱</div>
            </main>
        </div>
    );
};

export default LandingPage;
