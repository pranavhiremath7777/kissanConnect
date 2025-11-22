"use client";
import { useState } from 'react';
import { sendNotifications } from '@/lib/notificationService';
import SMSPreview from '@/components/notifications/SMSPreview';
import WhatsAppPreview from '@/components/notifications/WhatsAppPreview';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './demo.module.css';

export default function NotificationDemo() {
    const [step, setStep] = useState(1);
    const [cropData, setCropData] = useState({
        id: Date.now(),
        cropType: 'Rice',
        quantity: 100,
        unit: 'quintals',
        price: 2500,
        location: 'Pune, Maharashtra',
        farmerName: 'Ramesh Kumar',
        farmerPhone: '+91-9876543210'
    });
    const [notificationResult, setNotificationResult] = useState(null);
    const [sampleNotification, setSampleNotification] = useState(null);

    const handleSimulateCropUpload = () => {
        // Simulate crop upload and trigger notifications
        const result = sendNotifications(cropData);
        setNotificationResult(result);

        // Create sample notifications for preview
        if (result.notifications.length > 0) {
            const smsNotif = result.notifications.find(n => n.type === 'sms');
            const whatsappNotif = result.notifications.find(n => n.type === 'whatsapp');
            setSampleNotification({
                sms: smsNotif,
                whatsapp: whatsappNotif
            });
        }

        setStep(2);
    };

    const resetDemo = () => {
        setStep(1);
        setNotificationResult(null);
        setSampleNotification(null);
    };

    return (
        <div className={styles.page}>
            <Navbar />
            <main className={styles.main}>
                <div className={styles.container}>
                    <div className={styles.hero}>
                        <h1>📢 Offline Notification System Demo</h1>
                        <p>See how buyers get notified even when they're offline</p>
                    </div>

                    {/* Step Indicator */}
                    <div className={styles.steps}>
                        <div className={`${styles.stepItem} ${step >= 1 ? styles.stepActive : ''}`}>
                            <div className={styles.stepNumber}>1</div>
                            <div className={styles.stepLabel}>Farmer Uploads Crop</div>
                        </div>
                        <div className={styles.stepLine}></div>
                        <div className={`${styles.stepItem} ${step >= 2 ? styles.stepActive : ''}`}>
                            <div className={styles.stepNumber}>2</div>
                            <div className={styles.stepLabel}>System Matches Buyers</div>
                        </div>
                        <div className={styles.stepLine}></div>
                        <div className={`${styles.stepItem} ${step >= 3 ? styles.stepActive : ''}`}>
                            <div className={styles.stepNumber}>3</div>
                            <div className={styles.stepLabel}>Buyers Get Notified</div>
                        </div>
                    </div>

                    {/* Step 1: Crop Upload */}
                    {step === 1 && (
                        <div className={styles.section}>
                            <div className="card">
                                <h2>🌾 Farmer Uploads Crop (Even Offline)</h2>
                                <p className={styles.sectionDesc}>
                                    Farmer fills out crop details. If offline, it's saved locally and syncs when online.
                                </p>

                                <div className={styles.cropForm}>
                                    <div className={styles.formGrid}>
                                        <div className={styles.inputGroup}>
                                            <label>Crop Type</label>
                                            <input
                                                type="text"
                                                value={cropData.cropType}
                                                onChange={(e) => setCropData({ ...cropData, cropType: e.target.value })}
                                                className={styles.input}
                                            />
                                        </div>
                                        <div className={styles.inputGroup}>
                                            <label>Quantity</label>
                                            <input
                                                type="number"
                                                value={cropData.quantity}
                                                onChange={(e) => setCropData({ ...cropData, quantity: e.target.value })}
                                                className={styles.input}
                                            />
                                        </div>
                                        <div className={styles.inputGroup}>
                                            <label>Price (₹/quintal)</label>
                                            <input
                                                type="number"
                                                value={cropData.price}
                                                onChange={(e) => setCropData({ ...cropData, price: e.target.value })}
                                                className={styles.input}
                                            />
                                        </div>
                                        <div className={styles.inputGroup}>
                                            <label>Location</label>
                                            <input
                                                type="text"
                                                value={cropData.location}
                                                onChange={(e) => setCropData({ ...cropData, location: e.target.value })}
                                                className={styles.input}
                                            />
                                        </div>
                                    </div>

                                    <div className={styles.offlineIndicator}>
                                        <span className={styles.offlineDot}></span>
                                        <span>Offline Mode - Will sync when online</span>
                                    </div>

                                    <button onClick={handleSimulateCropUpload} className="btn btn-primary">
                                        📤 Upload Crop (Simulate)
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Results */}
                    {step === 2 && notificationResult && (
                        <div className={styles.section}>
                            <div className="card">
                                <h2>✅ Crop Uploaded Successfully!</h2>
                                <div className={styles.resultStats}>
                                    <div className={styles.statCard}>
                                        <div className={styles.statNumber}>{notificationResult.buyersNotified}</div>
                                        <div className={styles.statLabel}>Buyers Matched</div>
                                    </div>
                                    <div className={styles.statCard}>
                                        <div className={styles.statNumber}>{notificationResult.sent}</div>
                                        <div className={styles.statLabel}>Notifications Sent</div>
                                    </div>
                                </div>

                                <div className={styles.infoBox}>
                                    <h3>📱 How Buyers Get Notified (Even Offline)</h3>
                                    <ul>
                                        <li><strong>SMS:</strong> Delivered instantly to phone, works without internet</li>
                                        <li><strong>WhatsApp:</strong> Rich message with crop details and photos</li>
                                        <li><strong>Email:</strong> Detailed information for later review</li>
                                        <li><strong>Push:</strong> In-app notification when buyer comes online</li>
                                    </ul>
                                </div>

                                <button onClick={() => setStep(3)} className="btn btn-primary">
                                    View Notification Previews →
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Notification Previews */}
                    {step === 3 && sampleNotification && (
                        <div className={styles.section}>
                            <h2 className={styles.sectionTitle}>📬 Notification Previews</h2>
                            <p className={styles.sectionDesc}>
                                This is what buyers see on their phones, even when offline
                            </p>

                            <div className={styles.previewGrid}>
                                {sampleNotification.sms && (
                                    <div className={styles.previewCard}>
                                        <h3>📱 SMS Notification</h3>
                                        <p className={styles.previewDesc}>Works without internet</p>
                                        <SMSPreview notification={sampleNotification.sms} />
                                    </div>
                                )}

                                {sampleNotification.whatsapp && (
                                    <div className={styles.previewCard}>
                                        <h3>💬 WhatsApp Notification</h3>
                                        <p className={styles.previewDesc}>Rich content on 2G/3G</p>
                                        <WhatsAppPreview notification={sampleNotification.whatsapp} />
                                    </div>
                                )}
                            </div>

                            <div className={styles.demoActions}>
                                <button onClick={resetDemo} className="btn btn-secondary">
                                    🔄 Try Again
                                </button>
                                <a href="/buyer/preferences" className="btn btn-primary">
                                    Set Your Preferences →
                                </a>
                            </div>
                        </div>
                    )}

                    {/* Info Section */}
                    <div className={styles.infoSection}>
                        <h2>💡 How It Works</h2>
                        <div className={styles.featureGrid}>
                            <div className={styles.featureCard}>
                                <div className={styles.featureIcon}>🌾</div>
                                <h3>Farmer Offline Upload</h3>
                                <p>Farmers can list crops without internet. Data syncs automatically when online.</p>
                            </div>
                            <div className={styles.featureCard}>
                                <div className={styles.featureIcon}>🎯</div>
                                <h3>Smart Matching</h3>
                                <p>System matches crops with buyer preferences (crop type, location, price).</p>
                            </div>
                            <div className={styles.featureCard}>
                                <div className={styles.featureIcon}>📱</div>
                                <h3>Multi-Channel Alerts</h3>
                                <p>Buyers get SMS, WhatsApp, email, and push notifications based on preferences.</p>
                            </div>
                            <div className={styles.featureCard}>
                                <div className={styles.featureIcon}>🌐</div>
                                <h3>Works Offline</h3>
                                <p>SMS and WhatsApp work without internet, ensuring buyers never miss opportunities.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
