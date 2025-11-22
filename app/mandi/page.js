"use client";
import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { mandiPrices } from '@/lib/data';
import styles from './mandi.module.css';

export default function Mandi() {
    const [search, setSearch] = useState('');
    const [selectedLocation, setSelectedLocation] = useState('all');

    // Get unique locations from mandi prices
    const locations = ['all', ...new Set(mandiPrices.map(item => item.market))];

    const filteredPrices = mandiPrices.filter(item => {
        const matchesSearch = item.crop.toLowerCase().includes(search.toLowerCase()) ||
            item.market.toLowerCase().includes(search.toLowerCase());
        const matchesLocation = selectedLocation === 'all' || item.market === selectedLocation;
        return matchesSearch && matchesLocation;
    });

    return (
        <main className={styles.main}>
            <Navbar />
            <div className="container">
                <div className={styles.header}>
                    <h1>Mandi Prices Today</h1>
                    <p>Real-time market prices across India</p>
                </div>

                <div className={styles.filterSection}>
                    <div className={styles.searchBox}>
                        <span className={styles.searchIcon}>🔍</span>
                        <input
                            type="text"
                            placeholder="Search by crop name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className={styles.searchInput}
                        />
                    </div>

                    <div className={styles.filterBox}>
                        <span className={styles.filterIcon}>📍</span>
                        <select
                            value={selectedLocation}
                            onChange={(e) => setSelectedLocation(e.target.value)}
                            className={styles.filterSelect}
                        >
                            <option value="all">All Locations</option>
                            {locations.slice(1).map(location => (
                                <option key={location} value={location}>{location}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr className={styles.headerRow}>
                                <th className={styles.th}>Crop</th>
                                <th className={styles.th}>Market</th>
                                <th className={styles.th}>Today's Price</th>
                                <th className={styles.th}>Yesterday's Price</th>
                                <th className={styles.th}>Trend</th>
                                <th className={styles.th}>Change</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPrices.map(item => (
                                <tr key={item.id} className={styles.row}>
                                    <td className={styles.td}>{item.crop}</td>
                                    <td className={styles.td}>{item.market}</td>
                                    <td className={styles.td}>
                                        <span className={styles.priceValue}>₹{item.todayPrice}</span>
                                    </td>
                                    <td className={styles.td}>
                                        <span className={styles.priceValue}>₹{item.yesterdayPrice}</span>
                                    </td>
                                    <td className={styles.td}>
                                        {item.trend === 'up' && (
                                            <span className={styles.trendUp}>📈</span>
                                        )}
                                        {item.trend === 'down' && (
                                            <span className={styles.trendDown}>📉</span>
                                        )}
                                        {item.trend === 'stable' && (
                                            <span className={styles.trendStable}>➖</span>
                                        )}
                                    </td>
                                    <td className={styles.td}>
                                        <span className={
                                            item.trend === 'up' ? styles.changeUp :
                                                item.trend === 'down' ? styles.changeDown :
                                                    styles.changeStable
                                        }>
                                            {item.change} ({item.changePercent})
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredPrices.length === 0 && (
                    <div className={styles.noResults}>
                        <p>No mandi prices found matching your search.</p>
                    </div>
                )}
            </div>
            <Footer />
        </main>
    );
}
