"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getBuyerPreferences, saveBuyerPreferences } from '@/lib/notificationService';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './preferences.module.css';

export default function NotificationPreferences() {
    const router = useRouter();
    const [preferences, setPreferences] = useState({
        notificationChannels: {
            sms: true,
            whatsapp: true,
            email: false,
            push: true
        },
        interests: {
            crops: [],
            locations: [],
            maxPrice: '',
            minQuantity: ''
        },
        frequency: 'instant',
        phone: ''
    });
    const [saved, setSaved] = useState(false);

    const cropOptions = [
        'All Crops', 'Rice', 'Wheat', 'Maize', 'Cotton', 'Sugarcane',
        'Pulses', 'Vegetables', 'Fruits', 'Spices'
    ];

    const locationOptions = [
        'Maharashtra', 'Punjab', 'Haryana', 'Uttar Pradesh', 'Karnataka',
        'Tamil Nadu', 'Gujarat', 'Rajasthan', 'Madhya Pradesh', 'West Bengal'
    ];

    useEffect(() => {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        if (!currentUser.id || currentUser.role !== 'buyer') {
            router.push('/login?role=buyer');
            return;
        }

        const savedPrefs = getBuyerPreferences(currentUser.id);
        setPreferences(savedPrefs);
    }, [router]);

    const handleChannelToggle = (channel) => {
        setPreferences(prev => ({
            ...prev,
            notificationChannels: {
                ...prev.notificationChannels,
                [channel]: !prev.notificationChannels[channel]
            }
        }));
    };

    const handleCropToggle = (crop) => {
        setPreferences(prev => {
            const crops = prev.interests.crops.includes(crop)
                ? prev.interests.crops.filter(c => c !== crop)
                : [...prev.interests.crops, crop];
            return {
                ...prev,
                interests: { ...prev.interests, crops }
            };
        });
    };

    const handleLocationToggle = (location) => {
        setPreferences(prev => {
            const locations = prev.interests.locations.includes(location)
                ? prev.interests.locations.filter(l => l !== location)
                : [...prev.interests.locations, location];
            return {
                ...prev,
                interests: { ...prev.interests, locations }
            };
        });
    };

    const handleSave = (e) => {
        e.preventDefault();
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        saveBuyerPreferences(currentUser.id, preferences);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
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
                        <h1>Notification Preferences</h1>
                        <p>Set your preferences to receive alerts about crops that match your interests</p>
                    </div>

                    <form onSubmit={handleSave} className={styles.form}>
                        {/* Notification Channels */}
                        <section className={styles.section}>
                            <h2>📢 Notification Channels</h2>
                            <p className={styles.sectionDesc}>Choose how you want to receive notifications</p>

                            <div className={styles.channelGrid}>
                                <label className={styles.channelCard}>
                                    <input
                                        type="checkbox"
                                        checked={preferences.notificationChannels.sms}
                                        onChange={() => handleChannelToggle('sms')}
                                    />
                                    <div className={styles.channelIcon}>📱</div>
                                    <div className={styles.channelInfo}>
                                        <div className={styles.channelName}>SMS</div>
                                        <div className={styles.channelDesc}>Works offline</div>
                                    </div>
                                </label>

                                <label className={styles.channelCard}>
                                    <input
                                        type="checkbox"
                                        checked={preferences.notificationChannels.whatsapp}
                                        onChange={() => handleChannelToggle('whatsapp')}
                                    />
                                    <div className={styles.channelIcon}>💬</div>
                                    <div className={styles.channelInfo}>
                                        <div className={styles.channelName}>WhatsApp</div>
                                        <div className={styles.channelDesc}>Rich content</div>
                                    </div>
                                </label>

                                <label className={styles.channelCard}>
                                    <input
                                        type="checkbox"
                                        checked={preferences.notificationChannels.email}
                                        onChange={() => handleChannelToggle('email')}
                                    />
                                    <div className={styles.channelIcon}>📧</div>
                                    <div className={styles.channelInfo}>
                                        <div className={styles.channelName}>Email</div>
                                        <div className={styles.channelDesc}>Detailed info</div>
                                    </div>
                                </label>

                                <label className={styles.channelCard}>
                                    <input
                                        type="checkbox"
                                        checked={preferences.notificationChannels.push}
                                        onChange={() => handleChannelToggle('push')}
                                    />
                                    <div className={styles.channelIcon}>🔔</div>
                                    <div className={styles.channelInfo}>
                                        <div className={styles.channelName}>Push</div>
                                        <div className={styles.channelDesc}>Instant alerts</div>
                                    </div>
                                </label>
                            </div>
                        </section>

                        {/* Contact Info */}
                        <section className={styles.section}>
                            <h2>📞 Contact Information</h2>
                            <div className={styles.inputGroup}>
                                <label>Phone Number (for SMS/WhatsApp)</label>
                                <input
                                    type="tel"
                                    placeholder="Enter 10-digit number"
                                    value={preferences.phone}
                                    onChange={(e) => setPreferences(prev => ({ ...prev, phone: e.target.value }))}
                                    maxLength={10}
                                    className={styles.input}
                                />
                            </div>
                        </section>

                        {/* Crop Interests */}
                        <section className={styles.section}>
                            <h2>🌾 Crop Interests</h2>
                            <p className={styles.sectionDesc}>Select crops you're interested in buying</p>

                            <div className={styles.tagGrid}>
                                {cropOptions.map(crop => (
                                    <button
                                        key={crop}
                                        type="button"
                                        className={`${styles.tag} ${preferences.interests.crops.includes(crop) ? styles.tagActive : ''}`}
                                        onClick={() => handleCropToggle(crop)}
                                    >
                                        {crop}
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* Location Preferences */}
                        <section className={styles.section}>
                            <h2>📍 Preferred Locations</h2>
                            <p className={styles.sectionDesc}>Select regions you want to buy from</p>

                            <div className={styles.tagGrid}>
                                {locationOptions.map(location => (
                                    <button
                                        key={location}
                                        type="button"
                                        className={`${styles.tag} ${preferences.interests.locations.includes(location) ? styles.tagActive : ''}`}
                                        onClick={() => handleLocationToggle(location)}
                                    >
                                        {location}
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* Price & Quantity Filters */}
                        <section className={styles.section}>
                            <h2>💰 Price & Quantity Filters</h2>

                            <div className={styles.filterGrid}>
                                <div className={styles.inputGroup}>
                                    <label>Maximum Price (₹/quintal)</label>
                                    <input
                                        type="number"
                                        placeholder="e.g., 3000"
                                        value={preferences.interests.maxPrice}
                                        onChange={(e) => setPreferences(prev => ({
                                            ...prev,
                                            interests: { ...prev.interests, maxPrice: e.target.value }
                                        }))}
                                        className={styles.input}
                                    />
                                </div>

                                <div className={styles.inputGroup}>
                                    <label>Minimum Quantity (quintals)</label>
                                    <input
                                        type="number"
                                        placeholder="e.g., 50"
                                        value={preferences.interests.minQuantity}
                                        onChange={(e) => setPreferences(prev => ({
                                            ...prev,
                                            interests: { ...prev.interests, minQuantity: e.target.value }
                                        }))}
                                        className={styles.input}
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Notification Frequency */}
                        <section className={styles.section}>
                            <h2>⏰ Notification Frequency</h2>

                            <div className={styles.radioGroup}>
                                <label className={styles.radioLabel}>
                                    <input
                                        type="radio"
                                        name="frequency"
                                        value="instant"
                                        checked={preferences.frequency === 'instant'}
                                        onChange={(e) => setPreferences(prev => ({ ...prev, frequency: e.target.value }))}
                                    />
                                    <div>
                                        <div className={styles.radioTitle}>Instant</div>
                                        <div className={styles.radioDesc}>Get notified immediately when crops are listed</div>
                                    </div>
                                </label>

                                <label className={styles.radioLabel}>
                                    <input
                                        type="radio"
                                        name="frequency"
                                        value="daily_digest"
                                        checked={preferences.frequency === 'daily_digest'}
                                        onChange={(e) => setPreferences(prev => ({ ...prev, frequency: e.target.value }))}
                                    />
                                    <div>
                                        <div className={styles.radioTitle}>Daily Digest</div>
                                        <div className={styles.radioDesc}>Receive a summary once per day</div>
                                    </div>
                                </label>
                            </div>
                        </section>

                        {/* Save Button */}
                        <div className={styles.actions}>
                            <button type="submit" className="btn btn-primary">
                                {saved ? '✓ Saved!' : 'Save Preferences'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
}
