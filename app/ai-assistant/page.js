"use client";
import { useState, useRef, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { crops } from '@/lib/data';
import styles from './ai-chat.module.css';
import { useRouter } from 'next/navigation';

export default function AIChat() {
    const router = useRouter();
    const [messages, setMessages] = useState([
        { id: 1, text: "Namaste! I am Krishi Sahayak 🤖. How can I help you today?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate AI Processing
        setTimeout(() => {
            const botResponse = generateResponse(userMsg.text);
            setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse.text, sender: 'bot', action: botResponse.action }]);
            setIsTyping(false);
        }, 1500);
    };

    const generateResponse = (text) => {
        const lowerText = text.toLowerCase();

        // 1. Price Queries
        if (lowerText.includes('price') || lowerText.includes('rate') || lowerText.includes('bhav')) {
            const crop = crops.find(c => lowerText.includes(c.name.toLowerCase()));
            if (crop) {
                return { text: `The current market price for ${crop.name} is ₹${crop.price}/quintal in ${crop.market}.` };
            }
            return { text: "I can check crop prices for you. Try asking 'Price of Tomato' or 'Wheat rate'." };
        }

        // 2. Weather Queries
        if (lowerText.includes('weather') || lowerText.includes('rain') || lowerText.includes('mausam')) {
            return {
                text: "Today's forecast: Sunny ☀️ with a high of 32°C. No rain expected in the next 24 hours. Good day for harvesting!",
                action: { label: "View Full Weather", url: "/weather" }
            };
        }

        // 3. Navigation / Transport
        if (lowerText.includes('transport') || lowerText.includes('truck') || lowerText.includes('driver')) {
            return {
                text: "I can help you find a vehicle. We have 12 drivers available nearby.",
                action: { label: "Find Transport", url: "/transport" }
            };
        }

        // 4. Mandi / Market
        if (lowerText.includes('mandi') || lowerText.includes('market')) {
            return {
                text: "You can view live prices from all major mandis in our Mandi section.",
                action: { label: "Go to Mandi Prices", url: "/mandi" }
            };
        }

        // 5. Greetings / General
        if (lowerText.includes('hello') || lowerText.includes('hi') || lowerText.includes('namaste')) {
            return { text: "Namaste! 🙏 How is your farming going today?" };
        }

        if (lowerText.includes('thank')) {
            return { text: "You're welcome! Happy to help. 🌾" };
        }

        // Default Fallback
        return { text: "I'm still learning! I can help you with Market Prices, Weather Updates, or finding Transport. What do you need?" };
    };

    const suggestions = [
        "Price of Tomato 🍅",
        "Weather today ☁️",
        "Find a Truck 🚛",
        "Mandi Rates 📈"
    ];

    return (
        <main className={styles.main}>
            <Navbar />
            <div className={styles.chatContainer}>
                <div className={styles.header}>
                    <div className={styles.botAvatar}>🤖</div>
                    <div className={styles.headerInfo}>
                        <h2>Krishi Sahayak</h2>
                        <p>Always here to help</p>
                    </div>
                </div>

                <div className={styles.messagesArea}>
                    {messages.map(msg => (
                        <div key={msg.id} className={`${styles.message} ${msg.sender === 'bot' ? styles.botMessage : styles.userMessage}`}>
                            {msg.text}
                            {msg.action && (
                                <button
                                    onClick={() => router.push(msg.action.url)}
                                    style={{
                                        display: 'block',
                                        marginTop: '10px',
                                        padding: '8px 15px',
                                        background: '#2e7d32',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '5px',
                                        cursor: 'pointer',
                                        fontSize: '0.85rem'
                                    }}
                                >
                                    {msg.action.label}
                                </button>
                            )}
                        </div>
                    ))}
                    {isTyping && (
                        <div className={styles.typing}>
                            <div className={styles.dot}></div>
                            <div className={styles.dot}></div>
                            <div className={styles.dot}></div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className={styles.inputArea}>
                    <div className={styles.suggestionChips}>
                        {suggestions.map((s, i) => (
                            <div key={i} className={styles.chip} onClick={() => setInput(s)}>
                                {s}
                            </div>
                        ))}
                    </div>
                    <form onSubmit={handleSend} className={styles.inputForm}>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="Ask me anything..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button type="submit" className={styles.sendBtn}>
                            ➤
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}
