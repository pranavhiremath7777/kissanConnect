"use client";
import { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function Chat() {
    const [currentUser, setCurrentUser] = useState(null);
    const [activeChatUser, setActiveChatUser] = useState(null); // The phone number of the person we are chatting with
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const messagesEndRef = useRef(null);

    // Mock list of contacts (In real app, this would come from an API)
    const contacts = [
        { name: "Ramesh Kumar", phone: "9876543210", role: "Farmer" },
        { name: "BigBasket Buyer", phone: "9988776655", role: "Buyer" },
        { name: "Suresh Patil", phone: "9123456789", role: "Farmer" }
    ];

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (user) {
            setCurrentUser(user);
            // Default to first contact that isn't me
            const firstContact = contacts.find(c => c.phone !== user.phone);
            if (firstContact) setActiveChatUser(firstContact);
        }
    }, []);

    // Poll for messages
    useEffect(() => {
        if (!currentUser || !activeChatUser) return;

        const fetchMessages = async () => {
            try {
                const res = await fetch(`/api/chat?user1=${currentUser.phone}&user2=${activeChatUser.phone}`);
                const data = await res.json();
                if (data.success) {
                    setMessages(data.data);
                }
            } catch (error) {
                console.error("Error fetching messages:", error);
            }
        };

        fetchMessages();
        const interval = setInterval(fetchMessages, 3000); // Poll every 3 seconds

        return () => clearInterval(interval);
    }, [currentUser, activeChatUser]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!message.trim() || !currentUser || !activeChatUser) return;

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sender: currentUser.phone,
                    receiver: activeChatUser.phone,
                    text: message
                })
            });

            const data = await res.json();
            if (data.success) {
                setMessages([...messages, data.data]);
                setMessage('');
            }
        } catch (error) {
            console.error("Error sending message:", error);
        }
    };

    if (!currentUser) return <div style={{ padding: '50px', textAlign: 'center' }}>Please login to chat.</div>;

    return (
        <main style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <div className="container" style={{ flex: 1, display: 'flex', gap: '20px', padding: '20px', overflow: 'hidden', height: 'calc(100vh - 80px)' }}>

                {/* Sidebar */}
                <div className="card" style={{ width: '300px', display: 'flex', flexDirection: 'column', padding: '0' }}>
                    <div style={{ padding: '15px', borderBottom: '1px solid #eee', background: '#f8f9fa' }}>
                        <h3 style={{ margin: 0 }}>Messages</h3>
                    </div>
                    <div style={{ flex: 1, overflowY: 'auto' }}>
                        {contacts.filter(c => c.phone !== currentUser.phone).map(contact => (
                            <div
                                key={contact.phone}
                                onClick={() => setActiveChatUser(contact)}
                                style={{
                                    padding: '15px',
                                    borderBottom: '1px solid #eee',
                                    cursor: 'pointer',
                                    backgroundColor: activeChatUser?.phone === contact.phone ? '#e8f5e9' : 'white',
                                    transition: 'background 0.2s'
                                }}
                            >
                                <h4 style={{ margin: 0, fontSize: '1rem' }}>{contact.name}</h4>
                                <p style={{ margin: 0, fontSize: '0.8rem', color: '#666' }}>{contact.role}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Window */}
                <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0' }}>
                    <div style={{ padding: '15px', borderBottom: '1px solid #eee', background: '#f8f9fa', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>👤</div>
                        <div>
                            <h3 style={{ margin: 0 }}>{activeChatUser?.name}</h3>
                            <span style={{ fontSize: '0.8rem', color: 'green' }}>● Online</span>
                        </div>
                    </div>

                    <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', background: '#fff' }}>
                        {messages.length === 0 && (
                            <div style={{ textAlign: 'center', color: '#999', marginTop: '50px' }}>No messages yet. Say hello! 👋</div>
                        )}
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                style={{
                                    alignSelf: msg.sender === currentUser.phone ? 'flex-end' : 'flex-start',
                                    maxWidth: '70%',
                                    padding: '10px 15px',
                                    borderRadius: '15px',
                                    backgroundColor: msg.sender === currentUser.phone ? '#2e7d32' : '#f1f0f0',
                                    color: msg.sender === currentUser.phone ? 'white' : 'black',
                                    boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                                    borderBottomRightRadius: msg.sender === currentUser.phone ? '2px' : '15px',
                                    borderBottomLeftRadius: msg.sender === currentUser.phone ? '15px' : '2px'
                                }}
                            >
                                {msg.text}
                                <div style={{ fontSize: '0.65rem', opacity: 0.7, textAlign: 'right', marginTop: '4px' }}>
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    <form onSubmit={handleSend} style={{ padding: '15px', borderTop: '1px solid #eee', display: 'flex', gap: '10px', background: '#f8f9fa' }}>
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type a message..."
                            style={{ flex: 1, padding: '12px', borderRadius: '25px', border: '1px solid #ddd', outline: 'none' }}
                        />
                        <button type="submit" className="btn btn-primary" style={{ borderRadius: '50%', width: '45px', height: '45px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>➤</button>
                    </form>
                </div>

            </div>
        </main>
    );
}
