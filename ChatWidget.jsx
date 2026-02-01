import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../supabaseClient';

const ChatWidget = ({ isOpen, onClose, product }) => {
    // view: 'list' | 'chat'
    const [view, setView] = useState('list');
    const [activeConversation, setActiveConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [conversations, setConversations] = useState([]);
    const [input, setInput] = useState('');
    const [isOfferMode, setIsOfferMode] = useState(false);
    const [offerAmount, setOfferAmount] = useState('');
    const [currentUser, setCurrentUser] = useState(null);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, view]);

    // Initialize intent
    useEffect(() => {
        if (isOpen) {
            if (product) {
                // If opened with a specific product, go straight to chat
                setView('chat');
                setActiveConversation({
                    item_id: product.id,
                    other_user_id: product.seller_id,
                    product: product
                });
            } else {
                // If opened globally, go to list
                setView('list');
                setActiveConversation(null);
            }
        }
    }, [isOpen, product]);

    useEffect(() => {
        const fetchUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setCurrentUser(user);
        };
        fetchUser();
    }, []);

    // Fetch Conversations (List View)
    useEffect(() => {
        if (!isOpen || view !== 'list' || !currentUser) return;

        const fetchConversations = async () => {
            const { data, error } = await supabase
                .from('messages')
                .select('*, sender_id, receiver_id, item:items(*)')
                .or(`sender_id.eq.${currentUser.id},receiver_id.eq.${currentUser.id}`)
                .order('created_at', { ascending: false });

            if (!error && data) {
                const convMap = new Map();
                data.forEach(msg => {
                    const otherId = msg.sender_id === currentUser.id ? msg.receiver_id : msg.sender_id;
                    const key = `${msg.item_id}-${otherId}`;
                    if (!convMap.has(key)) {
                        convMap.set(key, {
                            id: key,
                            item_id: msg.item_id,
                            other_user_id: otherId,
                            last_message: msg,
                            product: msg.item || null // Try to use relation if available
                        });
                    }
                });
                setConversations(Array.from(convMap.values()));
            }
        };

        fetchConversations();
    }, [isOpen, view, currentUser]);


    // Fetch Messages (Chat View)
    useEffect(() => {
        if (!isOpen || view !== 'chat' || !activeConversation || !currentUser) return;

        let channel;

        const fetchMessages = async () => {
            const { data, error } = await supabase
                .from('messages')
                .select('*')
                .eq('item_id', activeConversation.item_id)
                .or(`sender_id.eq.${currentUser.id},receiver_id.eq.${currentUser.id}`)
                .order('created_at', { ascending: true });

            if (!error && data) {
                setMessages(data);
            }
        };

        fetchMessages();

        // Realtime subscription
        channel = supabase
            .channel('public:messages')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
                const newMsg = payload.new;
                if (newMsg.item_id === activeConversation.item_id) {
                    setMessages((prev) => {
                        if (prev.some(m => m.id === newMsg.id)) return prev;
                        return [...prev, newMsg];
                    });
                }
            })
            .subscribe();

        return () => {
            if (channel) supabase.removeChannel(channel);
        };
    }, [isOpen, view, activeConversation, currentUser]);


    const handleSend = async () => {
        if (!input.trim() || !currentUser || !activeConversation) return;

        const text = input;
        setInput('');

        const receiverId = activeConversation.other_user_id;

        if (!receiverId) {
            alert("Cannot determine receiver.");
            return;
        }

        const newMessage = {
            sender_id: currentUser.id,
            receiver_id: receiverId,
            item_id: activeConversation.item_id,
            text: text,
            is_offer: false
        };

        const { error } = await supabase
            .from('messages')
            .insert([newMessage]);

        if (error) {
            console.error('Error sending message:', error);
            alert('Failed to send message: ' + error.message);
        }
    };

    const handleSendOffer = async () => {
        if (!currentUser || !activeConversation) return;

        const newMessage = {
            sender_id: currentUser.id,
            receiver_id: activeConversation.other_user_id,
            item_id: activeConversation.item_id,
            text: `OFFER: I'd like to offer $${offerAmount}`,
            is_offer: true,
            offer_amount: parseFloat(offerAmount)
        };

        const { error } = await supabase
            .from('messages')
            .insert([newMessage]);

        if (error) {
            console.error('Error sending offer:', error);
            alert('Failed to send offer: ' + error.message);
        } else {
            setIsOfferMode(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeIn 0.2s ease-out'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '600px', // Mobile-first but constrained on desktop
                height: '100%', // Full height
                backgroundColor: '#1a1d24',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 0 50px rgba(0,0,0,0.5)',
                position: 'relative'
            }}>

                {/* Header */}
                <div style={{
                    padding: '1rem',
                    borderBottom: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: '#1f2229'
                }}>
                    <div className="flex items-center gap-3">
                        {view === 'chat' && (
                            <button
                                onClick={() => setView('list')}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'white',
                                    fontSize: '1.2rem',
                                    cursor: 'pointer',
                                    padding: '0.5rem',
                                    marginRight: '0.5rem'
                                }}>
                                ←
                            </button>
                        )}
                        <h2 className="font-bold" style={{ fontSize: '1.2rem', margin: 0 }}>
                            {view === 'list' ? 'Messages' : (activeConversation?.product?.seller || 'Chat')}
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: 'none',
                            borderRadius: '50%',
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            cursor: 'pointer'
                        }}>
                        ✕
                    </button>
                </div>

                {/* Content Area */}
                <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#13151a' }}>

                    {/* LIST VIEW */}
                    {view === 'list' && (
                        <div style={{ padding: '1rem' }}>
                            {currentUser ? (
                                conversations.length === 0 ? (
                                    <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '4rem' }}>
                                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💬</div>
                                        <h3>No conversations yet</h3>
                                        <p>Start chatting with sellers to make deals!</p>
                                    </div>
                                ) : (
                                    conversations.map(conv => (
                                        <div
                                            key={conv.id}
                                            onClick={() => {
                                                setActiveConversation(conv);
                                                setView('chat');
                                            }}
                                            style={{
                                                padding: '1rem',
                                                backgroundColor: '#1f2229',
                                                borderRadius: '12px',
                                                marginBottom: '0.75rem',
                                                cursor: 'pointer',
                                                border: '1px solid var(--border-color)',
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center'
                                            }}
                                        >
                                            <div>
                                                <div style={{ fontWeight: 600 }}>{conv.product?.name || 'Item Chat'}</div>
                                                <div className="text-muted" style={{ fontSize: '0.9rem' }}>
                                                    {conv.last_message?.text?.substring(0, 30)}...
                                                </div>
                                            </div>
                                            <div style={{ fontSize: '1.2rem' }}>›</div>
                                        </div>
                                    ))
                                )
                            ) : (
                                <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                                    <p>Please log in to view messages</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* CHAT VIEW */}
                    {view === 'chat' && (
                        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
                            {/* Product Info Bar */}
                            {activeConversation?.product && (
                                <div style={{
                                    padding: '1rem',
                                    backgroundColor: 'rgba(255,255,255,0.03)',
                                    borderBottom: '1px solid var(--border-color)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                }}>
                                    <div className="flex items-center gap-3">
                                        <span style={{ fontSize: '1.5rem' }}>{activeConversation.product.emoji || '📦'}</span>
                                        <div>
                                            <div style={{ fontWeight: 'bold' }}>{activeConversation.product.name}</div>
                                            <div className="text-muted" style={{ fontSize: '0.9rem' }}>${activeConversation.product.price}</div>
                                        </div>
                                    </div>
                                    {!isOfferMode && (
                                        <button
                                            onClick={() => setIsOfferMode(true)}
                                            className="btn-outline"
                                            style={{ fontSize: '0.9rem' }}
                                        >
                                            Make Offer
                                        </button>
                                    )}
                                </div>
                            )}

                            {/* Offer Mode */}
                            {isOfferMode && (
                                <div style={{
                                    padding: '1rem',
                                    backgroundColor: 'rgba(236, 72, 153, 0.1)',
                                    borderBottom: '1px solid var(--border-color)'
                                }}>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span style={{ flex: 1, fontWeight: 'bold', color: 'var(--accent-secondary)' }}>Enter Offer Amount</span>
                                        <button onClick={() => setIsOfferMode(false)} style={{ color: 'var(--text-muted)' }}>Cancel</button>
                                    </div>
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            value={offerAmount}
                                            onChange={(e) => setOfferAmount(e.target.value)}
                                            className="input-field"
                                            style={{ flex: 1 }}
                                            placeholder="0.00"
                                        />
                                        <button
                                            onClick={handleSendOffer}
                                            className="btn-primary"
                                            style={{ backgroundColor: 'var(--accent-secondary)', color: 'black' }}
                                        >
                                            Send Offer
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Messages Area */}
                            <div style={{ flex: 1, padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {messages.map((msg) => {
                                    const isMe = currentUser && msg.sender_id === currentUser.id;
                                    return (
                                        <div key={msg.id} style={{
                                            alignSelf: isMe ? 'flex-end' : 'flex-start',
                                            maxWidth: '85%',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: isMe ? 'flex-end' : 'flex-start'
                                        }}>
                                            <div style={{
                                                backgroundColor: msg.is_offer ? 'rgba(236, 72, 153, 0.15)' : (isMe ? 'var(--accent-primary)' : '#2a2d35'),
                                                color: isMe && !msg.is_offer ? '#000' : '#fff',
                                                border: msg.is_offer ? '1px solid var(--accent-secondary)' : 'none',
                                                padding: '0.8rem 1rem',
                                                borderRadius: isMe ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                                                boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                                            }}>
                                                {msg.is_offer && <div style={{ fontWeight: 'bold', color: 'var(--accent-secondary)', marginBottom: '0.25rem', fontSize: '0.8rem' }}>💰 OFFER SENT</div>}
                                                <div style={{ lineHeight: '1.4' }}>{msg.text}</div>
                                            </div>
                                            <span style={{
                                                fontSize: '0.7rem',
                                                color: 'var(--text-muted)',
                                                marginTop: '0.25rem',
                                                marginRight: isMe ? '0.5rem' : 0,
                                                marginLeft: !isMe ? '0.5rem' : 0
                                            }}>
                                                {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    );
                                })}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input Area */}
                            <div style={{
                                padding: '1rem',
                                borderTop: '1px solid var(--border-color)',
                                backgroundColor: '#1f2229'
                            }}>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Type a message..."
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                        style={{
                                            flex: 1,
                                            backgroundColor: '#13151a',
                                            border: '1px solid var(--border-color)',
                                            borderRadius: '24px',
                                            padding: '0.75rem 1.25rem',
                                            color: 'white',
                                            outline: 'none',
                                            fontSize: '1rem'
                                        }}
                                    />
                                    <button
                                        onClick={handleSend}
                                        style={{
                                            borderRadius: '50%',
                                            width: '48px',
                                            height: '48px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            backgroundColor: 'var(--accent-primary)',
                                            border: 'none',
                                            color: 'black',
                                            cursor: 'pointer',
                                            fontSize: '1.2rem'
                                        }}
                                    >
                                        ➤
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChatWidget;
