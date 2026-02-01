import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const AuthModal = ({ isOpen, onClose, onLogin, initialView = 'login' }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''
    });

    useEffect(() => {
        if (isOpen) {
            setIsLogin(initialView === 'login');
            setError(null);
            setLoading(false);
        }
    }, [isOpen, initialView]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isLogin) {
                const { data, error } = await supabase.auth.signInWithPassword({
                    email: formData.email,
                    password: formData.password,
                });
                if (error) throw error;
                // onLogin logic will be handled by auth state listener in App.jsx
                onClose();

            } else {
                const { data, error } = await supabase.auth.signUp({
                    email: formData.email,
                    password: formData.password,
                    options: {
                        data: {
                            name: formData.name,
                            phone: formData.phone,
                            avatar_url: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=random`
                        }
                    }
                });
                if (error) throw error;
                alert('Success! Check your email for the confirmation link.');
                onClose();
            }
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.8)', // Dark overlay
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        }} onClick={onClose}>
            <div style={{
                backgroundColor: '#13151a',
                border: '1px solid #2a2e37',
                borderRadius: '24px',
                padding: '2rem',
                width: '100%',
                maxWidth: '480px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                textAlign: 'center',
                position: 'relative',
                color: 'white'
            }} onClick={e => e.stopPropagation()}>

                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontSize: '1.5rem', color: '#9ca3af' }}
                >
                    ✕
                </button>

                {/* Logo Icon */}
                <div style={{
                    fontSize: '2.5rem',
                    marginBottom: '1rem'
                }}>
                    ✨
                </div>

                <h2 style={{
                    fontSize: '1.8rem',
                    fontWeight: '800',
                    color: '#ffffff',
                    marginBottom: '0.5rem'
                }}>
                    {isLogin ? 'Welcome Back' : 'Join Aura'}
                </h2>
                <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>
                    {isLogin ? 'Log in to find your perfect upgrade.' : 'Create an account to verify your community status.'}
                </p>

                {error && (
                    <div style={{
                        backgroundColor: 'rgba(234, 67, 53, 0.1)',
                        color: '#ea4335',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        marginBottom: '1rem',
                        fontSize: '0.9rem'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', textAlign: 'left' }}>
                    {!isLogin && (
                        <>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#9ca3af', marginBottom: '0.5rem' }}>Full Name *</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Enter your name"
                                    style={{
                                        width: '100%',
                                        padding: '0.8rem 1rem',
                                        backgroundColor: '#1f2229',
                                        border: '1px solid #2a2e37',
                                        borderRadius: '12px',
                                        color: '#ffffff',
                                        outline: 'none',
                                        fontSize: '0.95rem'
                                    }}
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#9ca3af', marginBottom: '0.5rem' }}>Phone Number</label>
                                <input
                                    type="tel"
                                    required
                                    placeholder="+1 (555) 000-0000"
                                    style={{
                                        width: '100%',
                                        padding: '0.8rem 1rem',
                                        backgroundColor: '#1f2229',
                                        border: '1px solid #2a2e37',
                                        borderRadius: '12px',
                                        color: '#ffffff',
                                        outline: 'none',
                                        fontSize: '0.95rem'
                                    }}
                                    value={formData.phone}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </>
                    )}

                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#9ca3af', marginBottom: '0.5rem' }}>Email Address *</label>
                        <input
                            type="email"
                            required
                            placeholder="you@example.com"
                            style={{
                                width: '100%',
                                padding: '0.8rem 1rem',
                                backgroundColor: '#1f2229',
                                border: '1px solid #2a2e37',
                                borderRadius: '12px',
                                color: '#ffffff',
                                outline: 'none',
                                fontSize: '0.95rem'
                            }}
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '500', color: '#9ca3af', marginBottom: '0.5rem' }}>Password *</label>
                        <input
                            type="password"
                            required
                            placeholder="••••••••"
                            style={{
                                width: '100%',
                                padding: '0.8rem 1rem',
                                backgroundColor: '#1f2229',
                                border: '1px solid #2a2e37',
                                borderRadius: '12px',
                                color: '#ffffff',
                                outline: 'none',
                                fontSize: '0.95rem'
                            }}
                            value={formData.password}
                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            marginTop: '0.5rem',
                            width: '100%',
                            padding: '1rem',
                            background: loading ? '#555' : 'linear-gradient(to right, #00f0ff, #00d0df)',
                            color: '#000000',
                            border: 'none',
                            borderRadius: '30px',
                            fontWeight: '700',
                            fontSize: '1rem',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            boxShadow: loading ? 'none' : '0 0 15px rgba(0, 240, 255, 0.4)'
                        }}
                    >
                        {loading ? 'Processing...' : (isLogin ? 'Log In' : 'Create Account')}
                    </button>

                    {isLogin && (
                        <a href="#" style={{ textAlign: 'center', color: '#00f0ff', fontSize: '0.9rem', textDecoration: 'none', fontWeight: '500' }}>Forgot Password?</a>
                    )}
                </form>

                <div style={{ display: 'flex', alignItems: 'center', margin: '2rem 0' }}>
                    <div style={{ flex: 1, height: '1px', backgroundColor: '#2a2e37' }}></div>
                    <span style={{ padding: '0 1rem', color: '#9ca3af', fontSize: '0.85rem' }}>OR</span>
                    <div style={{ flex: 1, height: '1px', backgroundColor: '#2a2e37' }}></div>
                </div>

                <div
                    style={{
                        width: '100%',
                        padding: '0.8rem',
                        backgroundColor: 'transparent',
                        border: '1px solid #2a2e37',
                        borderRadius: '30px',
                        color: '#ffffff',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem'
                    }}>
                    <span style={{ color: '#ea4335', fontWeight: 'bold' }}>G</span> Sign in with Google (Coming Soon)
                </div>
            </div>
        </div>
    );
};

export default AuthModal;
