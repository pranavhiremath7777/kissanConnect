"use client";
import { useState, useEffect } from 'react';
import { getBuyerNotifications, getUnreadCount, markAllAsRead } from '@/lib/notificationService';
import styles from './NotificationBell.module.css';

export default function NotificationBell() {
    const [unreadCount, setUnreadCount] = useState(0);
    const [showDropdown, setShowDropdown] = useState(false);
    const [recentNotifications, setRecentNotifications] = useState([]);

    useEffect(() => {
        loadNotifications();
        // Poll for new notifications every 10 seconds
        const interval = setInterval(loadNotifications, 10000);
        return () => clearInterval(interval);
    }, []);

    const loadNotifications = () => {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        if (currentUser.id) {
            const count = getUnreadCount(currentUser.id);
            setUnreadCount(count);

            const notifications = getBuyerNotifications(currentUser.id);
            setRecentNotifications(notifications.slice(0, 5));
        }
    };

    const handleMarkAllRead = () => {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        if (currentUser.id) {
            markAllAsRead(currentUser.id);
            loadNotifications();
        }
    };

    const formatTimestamp = (timestamp) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    };

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'sms': return '📱';
            case 'whatsapp': return '💬';
            case 'email': return '📧';
            case 'push': return '🔔';
            default: return '📬';
        }
    };

    return (
        <div className={styles.bellContainer}>
            <button
                className={styles.bellButton}
                onClick={() => setShowDropdown(!showDropdown)}
            >
                🔔
                {unreadCount > 0 && (
                    <span className={styles.badge}>{unreadCount > 99 ? '99+' : unreadCount}</span>
                )}
            </button>

            {showDropdown && (
                <div className={styles.dropdown}>
                    <div className={styles.dropdownHeader}>
                        <h3>Notifications</h3>
                        {unreadCount > 0 && (
                            <button onClick={handleMarkAllRead} className={styles.markAllBtn}>
                                Mark all read
                            </button>
                        )}
                    </div>

                    <div className={styles.notificationList}>
                        {recentNotifications.length === 0 ? (
                            <div className={styles.emptyState}>
                                <p>No notifications yet</p>
                                <small>You'll be notified when crops matching your interests are listed</small>
                            </div>
                        ) : (
                            recentNotifications.map(notification => (
                                <div
                                    key={notification.id}
                                    className={`${styles.notificationItem} ${!notification.read ? styles.unread : ''}`}
                                >
                                    <div className={styles.notificationIcon}>
                                        {getNotificationIcon(notification.type)}
                                    </div>
                                    <div className={styles.notificationContent}>
                                        <div className={styles.notificationTitle}>
                                            {notification.crop?.cropType} - {notification.crop?.location}
                                        </div>
                                        <div className={styles.notificationText}>
                                            {notification.crop?.quantity} {notification.crop?.unit} at ₹{notification.crop?.price}/{notification.crop?.unit}
                                        </div>
                                        <div className={styles.notificationTime}>
                                            {formatTimestamp(notification.timestamp)}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <a href="/buyer/notifications" className={styles.viewAllLink}>
                        View All Notifications
                    </a>
                </div>
            )}
        </div>
    );
}
