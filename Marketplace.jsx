import React, { useState, useMemo, useEffect } from 'react';
import { initialNewArrivals, initialPreLoved } from '../data/products';
import { supabase } from '../supabaseClient';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import CategoryGrid from '../components/CategoryGrid';
import NewArrivalsSection from '../components/NewArrivalsSection';
import PreLovedSection from '../components/PreLovedSection';
import StoresSection from '../components/StoresSection';
import ChatWidget from '../components/ChatWidget';
import CreateListingModal from '../components/CreateListingModal';

const Marketplace = ({ user, onOpenAuth }) => {
    const [activeMode, setActiveMode] = useState('community'); // 'shop' | 'community'
    const [searchQuery, setSearchQuery] = useState('');
    const [listings, setListings] = useState([]);
    const [isListingOpen, setIsListingOpen] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [activeChatProduct, setActiveChatProduct] = useState(null);

    useEffect(() => {
        fetchListings();
    }, []);

    const fetchListings = async () => {
        const { data, error } = await supabase
            .from('items')
            .select('*')
            .order('created_at', { ascending: false });

        if (!error && data) {
            const mapItems = data.map(item => ({
                id: item.id,
                name: item.title,
                price: item.price,
                seller: 'Community Seller',
                seller_id: item.seller_id, // Add this line
                emoji: item.emoji || '📦',
                isNew: false,
                store: 'Community',
                postedAt: new Date(item.created_at).toLocaleDateString(),
                image_url: item.image_url
            }));
            setListings(mapItems);
        }
    };

    // Filter products based on search query
    const filteredNewArrivals = useMemo(() => {
        if (!searchQuery) return initialNewArrivals;
        const lowerQuery = searchQuery.toLowerCase();
        return initialNewArrivals.filter(product =>
            product.name.toLowerCase().includes(lowerQuery) ||
            product.store.toLowerCase().includes(lowerQuery) ||
            product.emoji.includes(lowerQuery)
        );
    }, [searchQuery]);

    const filteredPreLoved = useMemo(() => {
        const allPreLoved = [...listings];
        if (!searchQuery) return allPreLoved;
        const lowerQuery = searchQuery.toLowerCase();
        return allPreLoved.filter(product =>
            product.name.toLowerCase().includes(lowerQuery) ||
            product.store.toLowerCase().includes(lowerQuery) ||
            product.emoji.includes(lowerQuery)
        );
    }, [searchQuery, listings]);

    const handlePostItem = (newItem) => {
        setListings([newItem, ...listings]);
        setIsListingOpen(false);
        setActiveMode('community');
    };

    const openSellModal = () => {
        if (!user) {
            onOpenAuth();
        } else {
            setIsListingOpen(true);
        }
    };

    const handleOpenChat = (product = null) => {
        setActiveChatProduct(product);
        setIsChatOpen(true);
    };

    return (
        <div style={{ paddingBottom: '4rem' }}>
            <Navbar
                user={user}
                onAuthClick={onOpenAuth}
                onSellClick={openSellModal}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onChatClick={() => handleOpenChat(null)}
            />

            {/* Mode Toggle */}
            <div className="container" style={{ marginTop: '2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
                <div style={{
                    display: 'flex',
                    backgroundColor: '#1f2229',
                    padding: '0.5rem',
                    borderRadius: '50px',
                    border: '1px solid var(--border-color)',
                    gap: '0.5rem'
                }}>
                    <button
                        onClick={() => setActiveMode('shop')}
                        style={{
                            padding: '0.75rem 2rem',
                            borderRadius: '40px',
                            fontWeight: '600',
                            backgroundColor: activeMode === 'shop' ? 'var(--accent-primary)' : 'transparent',
                            color: activeMode === 'shop' ? '#000' : 'var(--text-muted)',
                            transition: 'all 0.3s ease',
                            border: 'none',
                            cursor: 'pointer'
                        }}>
                        🛍️ Shop New (Coming Soon)
                    </button>
                    <button
                        onClick={() => setActiveMode('community')}
                        style={{
                            padding: '0.75rem 2rem',
                            borderRadius: '40px',
                            fontWeight: '600',
                            backgroundColor: activeMode === 'community' ? 'var(--accent-secondary)' : 'transparent',
                            color: activeMode === 'community' ? '#000' : 'var(--text-muted)',
                            transition: 'all 0.3s ease',
                            border: 'none',
                            cursor: 'pointer'
                        }}>
                        🤝 Community Market
                    </button>
                </div>
            </div>

            {activeMode === 'shop' ? (
                <>
                    <div className="container" style={{
                        minHeight: '400px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        padding: '2rem'
                    }}>
                        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚀</div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#fff' }}>
                            Brand New Gear <span style={{ color: 'var(--accent-primary)' }}>Coming Soon</span>
                        </h2>
                        <p className="text-muted" style={{ fontSize: '1.2rem', maxWidth: '600px' }}>
                            We're partnering with top retailers to bring you the best new tech deals.
                            Stay tuned for exclusive launches and discounts!
                        </p>
                        <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                            <p style={{ margin: 0, color: 'var(--text-muted)' }}>
                                In the meantime, check out our <strong>Community Market</strong> for great pre-loved finds!
                            </p>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    {/* Community Mode Content */}
                    <div className="container" style={{ marginBottom: '3rem', textAlign: 'center' }}>
                        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', color: '#fff' }}>
                            Community <span style={{ color: 'var(--accent-secondary)' }}>Unboxed</span>
                        </h1>
                        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 2rem auto', fontSize: '1.1rem' }}>
                            Buy and sell pre-loved tech directly from the community. Verified listings, secure chats, and sustainable upgrades.
                        </p>
                        <button
                            onClick={openSellModal}
                            className="btn-primary"
                            style={{
                                backgroundColor: 'var(--accent-secondary)',
                                color: '#000',
                                boxShadow: '0 0 20px rgba(236, 72, 153, 0.4)',
                                padding: '1rem 2rem',
                                fontSize: '1.1rem'
                            }}>
                            + Post an Ad
                        </button>
                    </div>
                    <PreLovedSection products={filteredPreLoved} onChatClick={handleOpenChat} />
                </>
            )}

            {/* Footer */}
            <footer className="container" style={{
                borderTop: '1px solid var(--border-color)',
                paddingTop: '3rem',
                marginTop: '6rem',
                display: 'flex',
                justifyContent: 'space-between'
            }}>
                <div>
                    <h4 className="font-bold" style={{ marginBottom: '1rem' }}>Aronna</h4>
                    <p className="text-muted" style={{ maxWidth: '300px' }}>
                        The modern marketplace for next-gen tech and sustainable finds.
                    </p>
                </div>
                <div className="flex gap-8">
                    <div className="flex flex-col gap-2">
                        <span className="font-bold">Shop</span>
                        <a href="#" className="text-muted" style={{ textDecoration: 'none' }}>New Arrivals</a>
                        <a href="#" className="text-muted" style={{ textDecoration: 'none' }}>Pre-Loved</a>
                        <a href="#" className="text-muted" style={{ textDecoration: 'none' }}>Stores</a>
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="font-bold">Support</span>
                        <a href="#" className="text-muted" style={{ textDecoration: 'none' }}>Help Center</a>
                        <a href="#" className="text-muted" style={{ textDecoration: 'none' }}>Safety</a>
                        <a href="#" className="text-muted" style={{ textDecoration: 'none' }}>Terms</a>
                    </div>
                </div>
            </footer>

            <ChatWidget
                isOpen={isChatOpen}
                onClose={() => setIsChatOpen(false)}
                product={activeChatProduct}
            />

            <CreateListingModal
                isOpen={isListingOpen}
                onClose={() => setIsListingOpen(false)}
                onSubmit={handlePostItem}
            />
        </div>
    );
};

export default Marketplace;
