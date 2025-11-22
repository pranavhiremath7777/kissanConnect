import Image from 'next/image';
import styles from './WhatsAppPreview.module.css';

export default function WhatsAppPreview({ notification }) {
    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    };

    const formatDate = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    return (
        <div className={styles.phoneFrame}>
            <div className={styles.phoneHeader}>
                <div className={styles.statusBar}>
                    <span>📶</span>
                    <span>{formatTime(notification.timestamp)}</span>
                    <span>🔋 85%</span>
                </div>
            </div>

            <div className={styles.whatsappScreen}>
                <div className={styles.chatHeader}>
                    <div className={styles.headerLeft}>
                        <button className={styles.backBtn}>←</button>
                        <div className={styles.avatar}>🌾</div>
                        <div className={styles.contactInfo}>
                            <div className={styles.contactName}>KrishiDirect</div>
                            <div className={styles.contactStatus}>Tap for info</div>
                        </div>
                    </div>
                    <div className={styles.headerRight}>
                        <button className={styles.iconBtn}>📹</button>
                        <button className={styles.iconBtn}>📞</button>
                        <button className={styles.iconBtn}>⋮</button>
                    </div>
                </div>

                <div className={styles.chatBackground}>
                    <div className={styles.dateLabel}>{formatDate(notification.timestamp)}</div>

                    <div className={styles.messageContainer}>
                        <div className={styles.messageBubble}>
                            <div className={styles.messageContent}>
                                {notification.content.split('\n').map((line, index) => (
                                    <div key={index} className={styles.messageLine}>
                                        {line}
                                    </div>
                                ))}
                            </div>
                            <div className={styles.messageFooter}>
                                <span className={styles.messageTime}>{formatTime(notification.timestamp)}</span>
                                <span className={styles.checkmarks}>✓✓</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.inputBar}>
                    <button className={styles.emojiBtn}>😊</button>
                    <input
                        type="text"
                        placeholder="Type a message"
                        className={styles.messageInput}
                        disabled
                    />
                    <button className={styles.attachBtn}>📎</button>
                    <button className={styles.sendBtn}>🎤</button>
                </div>
            </div>
        </div>
    );
}
