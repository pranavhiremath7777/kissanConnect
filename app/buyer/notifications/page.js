"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getBuyerNotifications, markAsRead, markAllAsRead } from '@/lib/notificationService';
import SMSPreview from '@/components/notifications/SMSPreview';
import WhatsAppPreview from '@/components/notifications/WhatsAppPreview';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './notifications.module.css';

export default function Notifications() {
    const router = useRouter();
    const [notifications, setNotifications] = useState([]);
    const [filter, setFilter] = useState('all'); // 'all', 'sms', 'whatsapp', 'unread'
    const [selectedNotification, setSelectedNotification] = useState(null);

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = () => {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        if (!currentUser.id || currentUser.role !== 'buyer') {
            router.push('/login?role=buyer');
            return;
        }

        const allNotifications = getBuyerNotifications(currentUser.id);
        setNotifications(allNotifications);
    };

    const handleMarkAllRead = () => {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        markAllAsRead(currentUser.id);
        loadNotifications();
    };

    const handleNotificationClick = (notification) => {
        if (!notification.read) {
            markAsRead(notification.id);
            loadNotifications();
        }
        setSelectedNotification(notification);
    };

    const filteredNotifications = notifications.filter(n => {
        if (filter === 'all') return true;
        if (filter === 'unread') return !n.read;
        return n.type === filter;
    });

    const formatTimestamp = (timestamp) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes} minutes ago`;
        if (hours < 24) return `${hours} hours ago`;
        if (days === 1) return 'Yesterday';
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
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

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div className={styles.page}>
            <Navbar />
            <main className={styles.main}>
                <div className={styles.container}>
                    <div className={styles.header}>
                        <div>
                            <h1>Notifications</h1>
                            <p>{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
                        </div>
                        <div className={styles.headerActions}>
                            <button onClick={() => router.push('/buyer/preferences')} className={styles.settingsBtn}>
                                ⚙️ Preferences
                            </button>
                            {unreadCount > 0 && (
                                <button onClick={handleMarkAllRead} className={styles.markAllBtn}>
                                    ✓ Mark all read
                                </button>
                            )}
                        </div>
                    </div>

                    <div className={styles.filters}>
                        <button
                            className={`${styles.filterBtn} ${filter === 'all' ? styles.filterActive : ''}`}
                            onClick={() => setFilter('all')}
                        >
                            All ({notifications.length})
                        </button>
                        <button
                            className={`${styles.filterBtn} ${filter === 'unread' ? styles.filterActive : ''}`}
                            onClick={() => setFilter('unread')}
                        >
                            Unread ({unreadCount})
                        </button>
                        <button
                            className={`${styles.filterBtn} ${filter === 'sms' ? styles.filterActive : ''}`}
                            onClick={() => setFilter('sms')}
                        >
                            📱 SMS
                        </button>
                        <button
                            className={`${styles.filterBtn} ${filter === 'whatsapp' ? styles.filterActive : ''}`}
                            onClick={() => setFilter('whatsapp')}
                        >
                            💬 WhatsApp
                        </button>
                    </div>

                    <div className={styles.content}>
                        <div className={styles.notificationList}>
                            {filteredNotifications.length === 0 ? (
                                <div className={styles.emptyState}>
                                    <div className={styles.emptyIcon}>📭</div>
                                    <h3>No notifications</h3>
                                    <p>You'll receive notifications when crops matching your interests are listed</p>
                                    <button
                                        onClick={() => router.push('/buyer/preferences')}
                                        className="btn btn-primary"
                                    >
                                        Set Preferences
                                    </button>
                                </div>
                            ) : (
                                filteredNotifications.map(notification => (
                                    <div
                                        key={notification.id}
                                        className={`${styles.notificationCard} ${!notification.read ? styles.unread : ''} ${selectedNotification?.id === notification.id ? styles.selected : ''}`}
                                        onClick={() => handleNotificationClick(notification)}
                                    >
                                        <div className={styles.notificationIcon}>
                                            {getNotificationIcon(notification.type)}
                                        </div>
                                        <div className={styles.notificationContent}>
                                            <div className={styles.notificationHeader}>
                                                <span className={styles.notificationType}>
                                                    {notification.type.toUpperCase()}
                                                </span>
                                                <span className={styles.notificationTime}>
                                                    {formatTimestamp(notification.timestamp)}
                                                </span>
                                            </div>
                                            <div className={styles.notificationTitle}>
                                                {notification.crop?.cropType} - {notification.crop?.location}
                                            </div>
                                            <div className={styles.notificationText}>
                                                {notification.crop?.quantity} {notification.crop?.unit} at ₹{notification.crop?.price}/{notification.crop?.unit}
                                            </div>
                                        </div>
                                        {!notification.read && (
                                            <div className={styles.unreadDot}></div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>

                        {selectedNotification && (
                            <div className={styles.previewPanel}>
                                <div className={styles.previewHeader}>
                                    <h3>Preview</h3>
                                    <button
                                        onClick={() => setSelectedNotification(null)}
                                        className={styles.closeBtn}
                                    >
                                        ✕
                                    </button>
                                </div>
                                <div className={styles.previewContent}>
                                    {selectedNotification.type === 'sms' && (
                                        <SMSPreview notification={selectedNotification} />
                                    )}
                                    {selectedNotification.type === 'whatsapp' && (
                                        <WhatsAppPreview notification={selectedNotification} />
                                    )}
                                    {selectedNotification.type === 'email' && (
                                        <div className={styles.emailPreview}>
                                            <div className={styles.emailHeader}>
                                                <strong>Subject:</strong> {selectedNotification.content.subject}
                                            </div>
                                            <div className={styles.emailBody}>
                                                {selectedNotification.content.body}
                                            </div>
                                        </div>
                                    )}
                                    {selectedNotification.type === 'push' && (
                                        <div className={styles.pushPreview}>
                                            <div className={styles.pushIcon}>🔔</div>
                                            <div className={styles.pushTitle}>{selectedNotification.content.title}</div>
                                            <div className={styles.pushBody}>{selectedNotification.content.body}</div>
                                        </div>
                                    )}

                                    <div className={styles.cropDetails}>
                                        <h4>Crop Details</h4>
                                        <div className={styles.detailGrid}>
                                            <div className={styles.detailItem}>
                                                <span className={styles.detailLabel}>Crop Type</span>
                                                <span className={styles.detailValue}>{selectedNotification.crop?.cropType}</span>
                                            </div>
                                            <div className={styles.detailItem}>
                                                <span className={styles.detailLabel}>Quantity</span>
                                                <span className={styles.detailValue}>{selectedNotification.crop?.quantity} {selectedNotification.crop?.unit}</span>
                                            </div>
                                            <div className={styles.detailItem}>
                                                <span className={styles.detailLabel}>Price</span>
                                                <span className={styles.detailValue}>₹{selectedNotification.crop?.price}/{selectedNotification.crop?.unit}</span>
                                            </div>
                                            <div className={styles.detailItem}>
                                                <span className={styles.detailLabel}>Location</span>
                                                <span className={styles.detailValue}>{selectedNotification.crop?.location}</span>
                                            </div>
                                        </div>
                                        <div className={styles.previewActions}>
                                            <button className="btn btn-primary">Contact Farmer</button>
                                            <button className="btn btn-secondary">View Listing</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
