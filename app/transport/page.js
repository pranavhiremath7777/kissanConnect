"use client";
import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './transport.module.css';

export default function Transport() {
    const [selectedTab, setSelectedTab] = useState('available');
    const [userLocation, setUserLocation] = useState('Pune, Maharashtra');
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [filterLocation, setFilterLocation] = useState('All');

    // Cost Calculator States
    const [calcLocality, setCalcLocality] = useState('urban');
    const [calcVehicle, setCalcVehicle] = useState('truck');
    const [calcDistance, setCalcDistance] = useState('10');

    const drivers = [
        {
            id: 1,
            name: "Raju Patil",
            vehicleType: "Mini Truck",
            capacity: "1 Ton",
            rate: 20,
            phone: "9876543210",
            location: "Pune, Maharashtra",
            distance: 2.5,
            rating: 4.8,
            trips: 156,
            available: true,
            vehicleNumber: "MH-12-AB-1234"
        },
        {
            id: 2,
            name: "Singh Transport",
            vehicleType: "Tractor Trolley",
            capacity: "3 Ton",
            rate: 35,
            phone: "9876543211",
            location: "Pune, Maharashtra",
            distance: 4.2,
            rating: 4.6,
            trips: 203,
            available: true,
            vehicleNumber: "MH-12-CD-5678"
        },
        {
            id: 3,
            name: "City Tempo Service",
            vehicleType: "Tempo",
            capacity: "500 kg",
            rate: 15,
            phone: "9876543212",
            location: "Pune, Maharashtra",
            distance: 1.8,
            rating: 4.9,
            trips: 89,
            available: true,
            vehicleNumber: "MH-12-EF-9012"
        },
        {
            id: 4,
            name: "Kumar Logistics",
            vehicleType: "Large Truck",
            capacity: "5 Ton",
            rate: 50,
            phone: "9876543213",
            location: "Mumbai, Maharashtra",
            distance: 8.5,
            rating: 4.7,
            trips: 312,
            available: true,
            vehicleNumber: "MH-01-GH-3456"
        },
        {
            id: 5,
            name: "Deshmukh Transport",
            vehicleType: "Mini Truck",
            capacity: "1.5 Ton",
            rate: 25,
            phone: "9876543214",
            location: "Nashik, Maharashtra",
            distance: 12.3,
            rating: 4.5,
            trips: 178,
            available: false,
            vehicleNumber: "MH-15-IJ-7890",
            nextAvailable: "Tomorrow, 9:00 AM"
        },
        {
            id: 6,
            name: "Sharma Carriers",
            vehicleType: "Tractor Trolley",
            capacity: "2.5 Ton",
            rate: 30,
            phone: "9876543215",
            location: "Satara, Maharashtra",
            distance: 15.7,
            rating: 4.4,
            trips: 145,
            available: false,
            vehicleNumber: "MH-11-KL-2345",
            nextAvailable: "Today, 6:00 PM"
        },
    ];

    // Extract unique locations and vehicle types for filters
    const locations = ['All', ...new Set(drivers.map(d => d.location.split(',')[0].trim()))];
    const vehicleTypes = ['All', ...new Set(drivers.map(d => d.vehicleType))];

    // Filter Logic
    const filteredDrivers = drivers.filter(driver => {
        const matchesSearch = driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            driver.vehicleNumber.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = filterType === 'All' || driver.vehicleType === filterType;
        const matchesLocation = filterLocation === 'All' || driver.location.includes(filterLocation);

        return matchesSearch && matchesType && matchesLocation;
    });

    const availableDrivers = filteredDrivers.filter(d => d.available).sort((a, b) => a.distance - b.distance);
    const unavailableDrivers = filteredDrivers.filter(d => !d.available);
    const nearbyDrivers = availableDrivers.filter(d => d.distance <= 5);

    const displayDrivers = selectedTab === 'available' ? availableDrivers : unavailableDrivers;

    // Cost Calculator Function
    const calculateTransportCost = () => {
        const dist = parseFloat(calcDistance) || 0;
        const rates = {
            truck: { urban: 15, rural: 18 },
            tempo: { urban: 12, rural: 14 },
            miniVan: { urban: 10, rural: 12 },
            tractor: { urban: 20, rural: 22 }
        };
        const baseRate = rates[calcVehicle]?.[calcLocality] || 15;
        return Math.round(baseRate * dist);
    };

    const estimatedCost = calculateTransportCost();

    return (
        <main className={styles.main}>
            <Navbar />
            <div className="container">
                <div className={styles.header}>
                    <h1>🚚 Transport Helper</h1>
                    <p>Find nearby transport vehicles for your produce</p>
                </div>

                {/* Transportation Cost Calculator */}
                <div className="card" style={{ marginBottom: '30px', background: 'linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)', border: '2px solid #2e7d32' }}>
                    <h2 style={{ color: '#2e7d32', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        💰 Transportation Cost Calculator
                    </h2>
                    <p style={{ color: '#666', marginBottom: '20px', fontSize: '0.9rem' }}>
                        Estimate your transport costs based on locality, vehicle type, and distance
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
                        {/* Locality */}
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600', fontSize: '0.9rem', color: '#333' }}>
                                📍 Locality Type
                            </label>
                            <select
                                value={calcLocality}
                                onChange={(e) => setCalcLocality(e.target.value)}
                                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '2px solid #ddd', fontSize: '0.95rem' }}
                            >
                                <option value="urban">Urban Area</option>
                                <option value="rural">Rural Area</option>
                            </select>
                        </div>

                        {/* Vehicle Type */}
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600', fontSize: '0.9rem', color: '#333' }}>
                                🚛 Vehicle Type
                            </label>
                            <select
                                value={calcVehicle}
                                onChange={(e) => setCalcVehicle(e.target.value)}
                                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '2px solid #ddd', fontSize: '0.95rem' }}
                            >
                                <option value="truck">Large Truck (₹15-18/km)</option>
                                <option value="tempo">Tempo (₹12-14/km)</option>
                                <option value="miniVan">Mini Van (₹10-12/km)</option>
                                <option value="tractor">Tractor Trolley (₹20-22/km)</option>
                            </select>
                        </div>

                        {/* Distance */}
                        <div>
                            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600', fontSize: '0.9rem', color: '#333' }}>
                                📏 Distance (km)
                            </label>
                            <input
                                type="number"
                                value={calcDistance}
                                onChange={(e) => setCalcDistance(e.target.value)}
                                min="1"
                                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '2px solid #ddd', fontSize: '0.95rem' }}
                                placeholder="Enter distance"
                            />
                        </div>
                    </div>

                    {/* Cost Display */}
                    <div style={{
                        background: 'white',
                        padding: '20px',
                        borderRadius: '12px',
                        border: '3px solid #2e7d32',
                        textAlign: 'center'
                    }}>
                        <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '5px' }}>Estimated Transport Cost</div>
                        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#2e7d32' }}>₹{estimatedCost}</div>
                        <div style={{ fontSize: '0.85rem', color: '#888', marginTop: '5px' }}>
                            Based on {calcDistance} km in {calcLocality} area
                        </div>
                    </div>
                </div>

                {/* Search and Filter Bar */}
                <div className={styles.filterBar}>
                    <div className={styles.searchBox}>
                        <span className={styles.searchIcon}>🔍</span>
                        <input
                            type="text"
                            placeholder="Search driver or vehicle no..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className={styles.searchInput}
                        />
                    </div>

                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className={styles.filterSelect}
                    >
                        <option value="All">All Vehicle Types</option>
                        {vehicleTypes.filter(t => t !== 'All').map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>

                    <select
                        value={filterLocation}
                        onChange={(e) => setFilterLocation(e.target.value)}
                        className={styles.filterSelect}
                    >
                        <option value="All">All Locations</option>
                        {locations.filter(l => l !== 'All').map(loc => (
                            <option key={loc} value={loc}>{loc}</option>
                        ))}
                    </select>
                </div>

                {/* Location Selector */}
                <div className={styles.locationBar}>
                    <span className={styles.locationIcon}>📍</span>
                    <span className={styles.locationText}>Your Location: <strong>{userLocation}</strong></span>
                    <button className={styles.changeLocationBtn}>Change</button>
                </div>

                {/* Nearby Available Drivers Section */}
                {nearbyDrivers.length > 0 && (
                    <div className={styles.nearbySection}>
                        <h2 className={styles.sectionTitle}>
                            🎯 Nearby Available Drivers ({nearbyDrivers.length})
                        </h2>
                        <p className={styles.sectionSubtitle}>Drivers within 5 km of your location</p>
                        <div className={styles.driversGrid}>
                            {nearbyDrivers.map(driver => (
                                <div key={driver.id} className={`${styles.driverCard} ${styles.nearbyCard}`}>
                                    <div className={styles.cardHeader}>
                                        <div className={styles.driverInfo}>
                                            <h3 className={styles.driverName}>{driver.name}</h3>
                                            <div className={styles.vehicleType}>{driver.vehicleType}</div>
                                        </div>
                                        <div className={styles.availableBadge}>
                                            <span className={styles.availableDot}></span>
                                            Available
                                        </div>
                                    </div>

                                    <div className={styles.cardBody}>
                                        <div className={styles.infoRow}>
                                            <span className={styles.label}>Vehicle No:</span>
                                            <span className={styles.value}>{driver.vehicleNumber}</span>
                                        </div>
                                        <div className={styles.infoRow}>
                                            <span className={styles.label}>Capacity:</span>
                                            <span className={styles.value}>{driver.capacity}</span>
                                        </div>
                                        <div className={styles.infoRow}>
                                            <span className={styles.label}>Rate:</span>
                                            <span className={styles.value}>₹{driver.rate}/km</span>
                                        </div>
                                        <div className={styles.infoRow}>
                                            <span className={styles.label}>Distance:</span>
                                            <span className={`${styles.value} ${styles.distanceNear}`}>
                                                {driver.distance} km away
                                            </span>
                                        </div>
                                        <div className={styles.statsRow}>
                                            <div className={styles.stat}>
                                                <span className={styles.statIcon}>⭐</span>
                                                <span className={styles.statValue}>{driver.rating}</span>
                                            </div>
                                            <div className={styles.stat}>
                                                <span className={styles.statIcon}>🚛</span>
                                                <span className={styles.statValue}>{driver.trips} trips</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className={styles.cardActions}>
                                        <button
                                            className={styles.callBtn}
                                            onClick={() => alert(`Calling ${driver.name} at ${driver.phone}...`)}
                                        >
                                            📞 Call Now
                                        </button>
                                        <button className={styles.bookBtn}>
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* All Drivers Section with Tabs */}
                <div className={styles.allDriversSection}>
                    <h2 className={styles.sectionTitle}>All Drivers</h2>

                    <div className={styles.tabs}>
                        <button
                            className={`${styles.tab} ${selectedTab === 'available' ? styles.tabActive : ''}`}
                            onClick={() => setSelectedTab('available')}
                        >
                            ✅ Available ({availableDrivers.length})
                        </button>
                        <button
                            className={`${styles.tab} ${selectedTab === 'unavailable' ? styles.tabActive : ''}`}
                            onClick={() => setSelectedTab('unavailable')}
                        >
                            ⏰ Unavailable ({unavailableDrivers.length})
                        </button>
                    </div>

                    <div className={styles.driversGrid}>
                        {displayDrivers.length === 0 ? (
                            <div className={styles.noResults}>
                                <p>No drivers found matching your criteria.</p>
                            </div>
                        ) : (
                            displayDrivers.map(driver => (
                                <div key={driver.id} className={styles.driverCard}>
                                    <div className={styles.cardHeader}>
                                        <div className={styles.driverInfo}>
                                            <h3 className={styles.driverName}>{driver.name}</h3>
                                            <div className={styles.vehicleType}>{driver.vehicleType}</div>
                                        </div>
                                        {driver.available ? (
                                            <div className={styles.availableBadge}>
                                                <span className={styles.availableDot}></span>
                                                Available
                                            </div>
                                        ) : (
                                            <div className={styles.unavailableBadge}>
                                                <span className={styles.unavailableDot}></span>
                                                Busy
                                            </div>
                                        )}
                                    </div>

                                    <div className={styles.cardBody}>
                                        <div className={styles.infoRow}>
                                            <span className={styles.label}>Vehicle No:</span>
                                            <span className={styles.value}>{driver.vehicleNumber}</span>
                                        </div>
                                        <div className={styles.infoRow}>
                                            <span className={styles.label}>Capacity:</span>
                                            <span className={styles.value}>{driver.capacity}</span>
                                        </div>
                                        <div className={styles.infoRow}>
                                            <span className={styles.label}>Rate:</span>
                                            <span className={styles.value}>₹{driver.rate}/km</span>
                                        </div>
                                        <div className={styles.infoRow}>
                                            <span className={styles.label}>Distance:</span>
                                            <span className={styles.value}>{driver.distance} km away</span>
                                        </div>
                                        {!driver.available && (
                                            <div className={styles.nextAvailable}>
                                                Next available: {driver.nextAvailable}
                                            </div>
                                        )}
                                        <div className={styles.statsRow}>
                                            <div className={styles.stat}>
                                                <span className={styles.statIcon}>⭐</span>
                                                <span className={styles.statValue}>{driver.rating}</span>
                                            </div>
                                            <div className={styles.stat}>
                                                <span className={styles.statIcon}>🚛</span>
                                                <span className={styles.statValue}>{driver.trips} trips</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className={styles.cardActions}>
                                        {driver.available ? (
                                            <>
                                                <button
                                                    className={styles.callBtn}
                                                    onClick={() => alert(`Calling ${driver.name} at ${driver.phone}...`)}
                                                >
                                                    📞 Call Now
                                                </button>
                                                <button className={styles.bookBtn}>
                                                    Book Now
                                                </button>
                                            </>
                                        ) : (
                                            <button className={styles.notifyBtn}>
                                                🔔 Notify When Available
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
