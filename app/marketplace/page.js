
"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { crops as defaultCrops } from '@/lib/data';
import styles from './page.module.css';

export default function Marketplace() {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [allCrops, setAllCrops] = useState(defaultCrops);

    const [maxDistance, setMaxDistance] = useState(500);

    // Load crops from localStorage on mount
    useEffect(() => {
        const marketplaceCrops = JSON.parse(localStorage.getItem('marketplace_crops') || '[]');
        const mergedCrops = [...marketplaceCrops, ...defaultCrops].map(crop => ({
            ...crop,
            distance: crop.distance || Math.floor(Math.random() * 490) + 10 // Random distance 10-500km
        }));
        setAllCrops(mergedCrops);
    }, []);

    const categories = ['All', 'Grains', 'Vegetables', 'Fruits', 'Cash Crops'];

    const filteredCrops = allCrops.filter(crop => {
        const matchesCategory = selectedCategory === 'All' || crop.type === selectedCategory;
        const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDistance = crop.distance <= maxDistance;
        return matchesCategory && matchesSearch && matchesDistance;
    });

    // Helper to get initials for avatar
    const getInitials = (name) => name ? name.charAt(0).toUpperCase() : 'F';

    return (
        <main className={styles.main}>
            <Navbar />

            <div className={styles.filterBar}>
                <div className={styles.searchContainer}>
                    <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem', color: '#111827' }}>Marketplace</h1>
                    <p style={{ color: '#6b7280', marginBottom: '2rem' }}>Browse {filteredCrops.length} available crops from farmers</p>

                    <div className={styles.searchBox}>
                        <span className={styles.searchIcon}>🔍</span>
                        <input
                            type="text"
                            placeholder="Search by crop name (e.g. Wheat, Cotton)..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className={styles.searchInput}
                        />
                    </div>

                    <div className={styles.filtersRow}>
                        <div className={styles.filterLabel}>
                            <span>⚡ Filters</span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', padding: '5px 15px', borderRadius: '20px', border: '1px solid #e5e7eb' }}>
                            <span style={{ fontSize: '0.9rem', fontWeight: '500', color: '#374151' }}>Max Distance: {maxDistance} km</span>
                            <input
                                type="range"
                                min="10"
                                max="500"
                                value={maxDistance}
                                onChange={(e) => setMaxDistance(Number(e.target.value))}
                                style={{ cursor: 'pointer', accentColor: '#2E7D32' }}
                            />
                        </div>

                        <div className={styles.categoryPills}>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    className={`${styles.pill} ${selectedCategory === cat ? styles.active : ''}`}
                                    onClick={() => setSelectedCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                {filteredCrops.length === 0 ? (
                    <div className={styles.noResults}>
                        <h3>No crops found matching your criteria.</h3>
                        <p>Try increasing the distance or changing the search term.</p>
                    </div>
                ) : (
                    <div className={styles.grid}>
                        {filteredCrops.map(crop => (
                            <div key={crop.id} className={styles.cropCard}>
                                <div className={styles.imageWrapper}>
                                    <img src={crop.image} alt={crop.name} className={styles.cropImage} />
                                    <span className={styles.badge}>Available</span>
                                    <span style={{
                                        position: 'absolute',
                                        bottom: '10px',
                                        right: '10px',
                                        background: 'rgba(0,0,0,0.7)',
                                        color: 'white',
                                        padding: '4px 8px',
                                        borderRadius: '12px',
                                        fontSize: '0.8rem',
                                        backdropFilter: 'blur(4px)'
                                    }}>
                                        📍 {crop.distance} km away
                                    </span>
                                </div>

                                <div className={styles.cardContent}>
                                    <h3 className={styles.cropName}>{crop.name}</h3>
                                    <span className={styles.categoryTag}>{crop.type}</span>

                                    <div className={styles.locationRow}>
                                        <span>📍</span>
                                        <span>{crop.location}</span>
                                    </div>

                                    <div className={styles.priceRow}>
                                        <span className={styles.priceValue}>₹ {crop.price}</span>
                                        <span className={styles.priceUnit}>/ {crop.unit === 'Quintal' ? 'kg' : crop.unit}</span>
                                    </div>

                                    <div className={styles.stockRow}>
                                        <span>Stock: {crop.quantity} {crop.unit}</span>
                                        <span>21/11/2025</span>
                                    </div>

                                    <p className={styles.description}>
                                        Fresh {crop.name.toLowerCase()}, high quality harvest. Directly from the farm to your doorstep.
                                    </p>

                                    <div className={styles.farmerRow}>
                                        <div className={styles.avatar}>{getInitials(crop.farmer)}</div>
                                        <span className={styles.farmerName}>{crop.farmer}</span>
                                    </div>

                                    <button
                                        className={styles.viewBtn}
                                        onClick={() => router.push(`/marketplace/${crop.id}`)}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <Footer />
        </main>
    );
}
