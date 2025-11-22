import styles from './SMSPreview.module.css';

export default function SMSPreview({ notification }) {
    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className={styles.phoneFrame}>
            <div className={styles.phoneHeader}>
                <div className={styles.carrier}>📶 Carrier</div>
                <div className={styles.time}>{formatTime(notification.timestamp)}</div>
                <div className={styles.battery}>🔋 85%</div>
            </div>

            <div className={styles.smsScreen}>
                <div className={styles.smsHeader}>
                    <button className={styles.backBtn}>← Messages</button>
                    <div className={styles.contactName}>KrishiDirect</div>
                    <div className={styles.contactNumber}>+91-XXXX-XXXX</div>
                </div>

                <div className={styles.messageContainer}>
                    <div className={styles.messageBubble}>
                        <div className={styles.messageText}>
                            {notification.content}
                        </div>
                        <div className={styles.messageTime}>
                            {formatTime(notification.timestamp)}
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.phoneFooter}>
                <div className={styles.homeButton}></div>
            </div>
        </div>
    );
}
