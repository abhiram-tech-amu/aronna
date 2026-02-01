import React from 'react';

const Navbar = ({ user, onAuthClick, onSellClick, searchQuery, setSearchQuery, onChatClick }) => {
  return (
    <nav style={{
      borderBottom: '1px solid var(--border-color)',
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      backgroundColor: 'rgba(15, 17, 21, 0.8)',
      backdropFilter: 'blur(12px)',
      zIndex: 100
    }}>
      <div className="container flex items-center justify-between navbar-content">
        {/* Logo */}
        <div className="flex items-center gap-2" style={{ minWidth: 'fit-content' }}>
          <div style={{
            width: '24px',
            height: '24px',
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
            borderRadius: '6px'
          }}></div>
          <span className="font-bold" style={{ fontSize: '1.25rem', letterSpacing: '-0.02em' }}>Aronna</span>
        </div>

        {/* Search Bar */}
        <div className="search-container" style={{ flex: 1, maxWidth: '500px', margin: '0 2rem' }}>
          <div style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center'
          }}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery || ''}
              onChange={(e) => setSearchQuery && setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '0.75rem 1rem 0.75rem 2.5rem',
                color: 'var(--text-main)',
                outline: 'none',
                fontSize: '0.9rem'
              }}
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                position: 'absolute',
                left: '12px',
                color: 'var(--text-muted)'
              }}
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-6 nav-actions">
          <button onClick={onSellClick} className="text-muted hover:text-white" style={{ textDecoration: 'none', fontSize: '0.9rem' }}>Sell</button>
          <button onClick={() => onChatClick && onChatClick()} className="text-muted hover:text-white" style={{ textDecoration: 'none', fontSize: '0.9rem' }}>Messages</button>
          <a href="#" className="text-muted" style={{ textDecoration: 'none', fontSize: '0.9rem' }}>Stores</a>
          <div className="flex items-center gap-4">
            <button className="text-muted hover:text-white" onClick={onAuthClick}>
              {user ? (
                <div style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: 'linear-gradient(to right, #00f0ff, #39ff14)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#000', fontWeight: 'bold', fontSize: '0.9rem'
                }}>
                  {user.name[0]}
                </div>
              ) : (
                <>
                  <span className="sr-only">Account</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </>
              )}
            </button>
            <button className="text-muted">
              <span className="sr-only">Cart</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
