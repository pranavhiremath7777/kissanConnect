"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { addToUploadQueue, getUploadQueue, processUploadQueue, sendNotifications } from '@/lib/notificationService';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './offline.module.css';

export default function OfflineUpload() {
    const router = useRouter();
    const [isOnline, setIsOnline] = useState(true);
    const [uploadQueue, setUploadQueue] = useState([]);
    const [cropData, setCropData] = useState({
        cropType: '',
        quantity: '',
        unit: 'quintals',
        price: '',
        location: '',
        description: ''
    });

    useEffect(() => {
        // Check online status
        setIsOnline(navigator.onLine);

        // Listen for online/offline events
        const handleOnline = () => {
            setIsOnline(true);
            syncPendingUploads();
        };
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        loadQueue();

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    const loadQueue = () => {
        const queue = getUploadQueue();
        setUploadQueue(queue);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        const crop = {
            ...cropData,
            farmerName: currentUser.name || 'Farmer',
            farmerPhone: currentUser.phone || 'N/A',
            farmerId: currentUser.id
        };

        if (isOnline) {
            // Upload immediately
            const crops = JSON.parse(localStorage.getItem('crops') || '[]');
            const newCrop = {
                ...crop,
                id: Date.now(),
                uploadedAt: new Date().toISOString()
            };
            crops.push(newCrop);
            localStorage.setItem('crops', JSON.stringify(crops));

            // Send notifications
            const result = sendNotifications(newCrop);

            alert(`✅ Crop uploaded successfully!\n${result.buyersNotified} buyers notified with ${result.sent} notifications.`);
        } else {
            // Add to queue for later
            addToUploadQueue(crop);
            loadQueue();
            alert('📱 You\'re offline! Crop saved locally and will upload when you\'re back online.');
        }

        // Reset form
        setCropData({
            cropType: '',
            quantity: '',
            unit: 'quintals',
            price: '',
            location: '',
            description: ''
        });
    };

    const syncPendingUploads = () => {
        const processed = processUploadQueue();
        if (processed > 0) {
            alert(`✅ ${processed} pending crop(s) uploaded successfully!`);
            loadQueue();
        }
    };

    const handleManualSync = () => {
        if (!isOnline) {
            alert('❌ You\'re still offline. Please connect to the internet first.');
            return;
        }
        syncPendingUploads();
    };

    return (
        <div className={styles.page}>
            <Navbar />
            <main className={styles.main}>
                <div className={styles.container}>
                    <div className={styles.header}>
                        <button onClick={() => router.back()} className={styles.backBtn}>
                            ← Back
                        </button>
                        <h1>🌾 Upload Crop (Offline Supported)</h1>
                        <div className={`${styles.statusBadge} ${isOnline ? styles.online : styles.offline}`}>
                            <span className={styles.statusDot}></span>
                            {isOnline ? 'Online' : 'Offline'}
                        </div>
                    </div>

                    {!isOnline && (
                        <div className={styles.offlineAlert}>
                            <div className={styles.alertIcon}>📱</div>
                            <div>
                                <h3>You're Offline</h3>
                                <p>Don't worry! You can still fill out the form. Your crop will be uploaded automatically when you're back online.</p>
                            </div>
                        </div>
                    )}

                    {uploadQueue.length > 0 && (
                        <div className={styles.queueAlert}>
                            <div className={styles.alertHeader}>
                                <div>
                                    <h3>📤 Pending Uploads ({uploadQueue.length})</h3>
                                    <p>These crops are waiting to be uploaded</p>
                                </div>
                                {isOnline && (
                                    <button onClick={handleManualSync} className="btn btn-primary">
                                        Sync Now
                                    </button>
                                )}
                            </div>
                            <div className={styles.queueList}>
                                {uploadQueue.map(item => (
                                    <div key={item.queueId} className={styles.queueItem}>
                                        <div className={styles.queueIcon}>🌾</div>
                                        <div className={styles.queueInfo}>
                                            <div className={styles.queueTitle}>{item.cropType}</div>
                                            <div className={styles.queueDetails}>
                                                {item.quantity} {item.unit} • ₹{item.price}/{item.unit}
                                            </div>
                                        </div>
                                        <div className={styles.queueStatus}>Pending</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="card">
                        <h2>Crop Details</h2>
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.formGrid}>
                                <div className={styles.inputGroup}>
                                    <label>Crop Type *</label>
                                    <select
                                        value={cropData.cropType}
                                        onChange={(e) => setCropData({ ...cropData, cropType: e.target.value })}
                                        className={styles.input}
                                        required
                                    >
                                        <option value="">Select crop</option>
                                        <option value="Rice">Rice</option>
                                        <option value="Wheat">Wheat</option>
                                        <option value="Maize">Maize</option>
                                        <option value="Cotton">Cotton</option>
                                        <option value="Sugarcane">Sugarcane</option>
                                        <option value="Pulses">Pulses</option>
                                        <option value="Vegetables">Vegetables</option>
                                        <option value="Fruits">Fruits</option>
                                        <option value="Spices">Spices</option>
                                    </select>
                                </div>

                                <div className={styles.inputGroup}>
                                    <label>Quantity *</label>
                                    <input
                                        type="number"
                                        placeholder="e.g., 100"
                                        value={cropData.quantity}
                                        onChange={(e) => setCropData({ ...cropData, quantity: e.target.value })}
                                        className={styles.input}
                                        required
                                    />
                                </div>

                                <div className={styles.inputGroup}>
                                    <label>Unit *</label>
                                    <select
                                        value={cropData.unit}
                                        onChange={(e) => setCropData({ ...cropData, unit: e.target.value })}
                                        className={styles.input}
                                        required
                                    >
                                        <option value="quintals">Quintals</option>
                                        <option value="kg">Kilograms</option>
                                        <option value="tons">Tons</option>
                                    </select>
                                </div>

                                <div className={styles.inputGroup}>
                                    <label>Price per Unit (₹) *</label>
                                    <input
                                        type="number"
                                        placeholder="e.g., 2500"
                                        value={cropData.price}
                                        onChange={(e) => setCropData({ ...cropData, price: e.target.value })}
                                        className={styles.input}
                                        required
                                    />
                                </div>

                                <div className={styles.inputGroup}>
                                    <label>Location *</label>
                                    <input
                                        type="text"
                                        placeholder="e.g., Pune, Maharashtra"
                                        value={cropData.location}
                                        onChange={(e) => setCropData({ ...cropData, location: e.target.value })}
                                        className={styles.input}
                                        required
                                    />
                                </div>

                                <div className={`${styles.inputGroup} ${styles.fullWidth}`}>
                                    <label>Description (Optional)</label>
                                    <textarea
                                        placeholder="Additional details about the crop..."
                                        value={cropData.description}
                                        onChange={(e) => setCropData({ ...cropData, description: e.target.value })}
                                        className={styles.textarea}
                                        rows={3}
                                    />
                                </div>
                            </div>

                            <div className={styles.formActions}>
                                <button type="submit" className="btn btn-primary">
                                    {isOnline ? '📤 Upload Crop' : '💾 Save for Later'}
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className={styles.infoBox}>
                        <h3>💡 How Offline Upload Works</h3>
                        <ul>
                            <li><strong>Fill the form anytime:</strong> No internet needed to enter crop details</li>
                            <li><strong>Auto-save:</strong> Data is saved locally on your device</li>
                            <li><strong>Auto-sync:</strong> Uploads automatically when you get internet</li>
                            <li><strong>Buyer notifications:</strong> Buyers get SMS/WhatsApp alerts after upload</li>
                        </ul>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
