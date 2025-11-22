"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function FloatingChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { sender: 'bot', text: 'Namaste! 🙏 I am Krishi Sahayak, your farming assistant. How can I help you today?' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { sender: 'user', text: input };
        setMessages([...messages, userMessage]);

        // Simple keyword-based responses
        setTimeout(() => {
            let botResponse = "I'm here to help! You can ask me about crop prices, weather, or navigation.";

            const lowerInput = input.toLowerCase();
            if (lowerInput.includes('price') || lowerInput.includes('mandi')) {
                botResponse = "📊 Check current mandi prices at /mandi. Wheat is ₹2200/quintal today!";
            } else if (lowerInput.includes('weather')) {
                botResponse = "🌦️ View weather forecast at /weather. Today: 28°C, Partly Cloudy.";
            } else if (lowerInput.includes('transport')) {
                botResponse = "🚚 Find transport at /transport. We have 4 drivers available nearby!";
            } else if (lowerInput.includes('marketplace') || lowerInput.includes('buy') || lowerInput.includes('sell')) {
                botResponse = "🛒 Visit /marketplace to buy or sell crops directly!";
            } else if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('namaste')) {
                botResponse = "Namaste! 🙏 How can I assist you with farming today?";
            }

            setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
        }, 500);

        setInput('');
    };

    return (
        <>
            {/* Floating Chat Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    style={{
                        position: 'fixed',
                        bottom: '20px',
                        right: '20px',
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #2e7d32 0%, #66bb6a 100%)',
                        border: 'none',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                        cursor: 'pointer',
                        fontSize: '28px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 9999,
                        transition: 'transform 0.2s',
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                    💬
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div style={{
                    position: 'fixed',
                    bottom: '20px',
                    right: '20px',
                    width: '350px',
                    height: '500px',
                    background: 'white',
                    borderRadius: '15px',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                    display: 'flex',
                    flexDirection: 'column',
                    zIndex: 9999,
                    overflow: 'hidden'
                }}>
                    {/* Header */}
                    <div style={{
                        background: 'linear-gradient(135deg, #2e7d32 0%, #66bb6a 100%)',
                        color: 'white',
                        padding: '15px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>🤖 Krishi Sahayak</h3>
                            <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.9 }}>Your AI Farming Assistant</p>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            style={{
                                background: 'rgba(255,255,255,0.2)',
                                border: 'none',
                                color: 'white',
                                fontSize: '20px',
                                cursor: 'pointer',
                                width: '30px',
                                height: '30px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            ✕
                        </button>
                    </div>

                    {/* Messages */}
                    <div style={{
                        flex: 1,
                        overflowY: 'auto',
                        padding: '15px',
                        background: '#f5f5f5'
                    }}>
                        {messages.map((msg, idx) => (
                            <div key={idx} style={{
                                marginBottom: '10px',
                                display: 'flex',
                                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start'
                            }}>
                                <div style={{
                                    maxWidth: '75%',
                                    padding: '10px 15px',
                                    borderRadius: '15px',
                                    background: msg.sender === 'user' ? '#2e7d32' : 'white',
                                    color: msg.sender === 'user' ? 'white' : '#333',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                    fontSize: '0.9rem'
                                }}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} style={{
                        padding: '15px',
                        borderTop: '1px solid #ddd',
                        display: 'flex',
                        gap: '10px'
                    }}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your message..."
                            style={{
                                flex: 1,
                                padding: '10px',
                                border: '1px solid #ddd',
                                borderRadius: '20px',
                                outline: 'none',
                                fontSize: '0.9rem'
                            }}
                        />
                        <button
                            type="submit"
                            style={{
                                background: '#2e7d32',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: '40px',
                                height: '40px',
                                cursor: 'pointer',
                                fontSize: '18px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            ➤
                        </button>
                    </form>
                </div>
            )}
        </>
    );
}
