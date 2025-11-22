"use client";
import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { crops as initialCrops } from '@/lib/data';
import styles from './admin.module.css';

export default function Admin() {
    const [activeTab, setActiveTab] = useState('listings');
    const [listings, setListings] = useState(initialCrops);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await fetch('/api/users');
            const data = await res.json();
            if (data.success) {
                setUsers(data.data);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteListing = (id) => {
        if (confirm('Are you sure you want to delete this listing?')) {
            setListings(listings.filter(l => l.id !== id));
        }
    };

    const handleDeleteUser = async (id) => {
        if (confirm('Are you sure you want to ban this user?')) {
            try {
                const res = await fetch(`/api/users?id=${id}`, { method: 'DELETE' });
                const data = await res.json();
                if (data.success) {
                    setUsers(users.filter(u => u._id !== id));
                } else {
                    alert('Failed to delete user');
                }
            } catch (error) {
                console.error('Error deleting user:', error);
            }
        }
    };

    // Stats Calculation
    const stats = [
        { title: 'Total Users', value: users.length, icon: '👥', color: 'iconBlue' },
        { title: 'Active Listings', value: listings.length, icon: '📦', color: 'iconGreen' },
        { title: 'Total Farmers', value: users.filter(u => u.role === 'farmer').length, icon: '👨‍🌾', color: 'iconPurple' },
        { title: 'Total Buyers', value: users.filter(u => u.role === 'buyer').length, icon: '🛒', color: 'iconOrange' },
    ];

    // Filtered Data
    const filteredListings = listings.filter(l =>
        l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.farmer.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredUsers = users.filter(u =>
        u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.role?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <main className={styles.main}>
            <Navbar />
            <div className={styles.container}>
                <div className={styles.header}>
                    <h1>⚙️ Admin Dashboard</h1>
                    <p>Manage your platform, users, and listings efficiently.</p>
                </div>

                {/* Stats Grid */}
                <div className={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <div key={index} className={styles.statCard}>
                            <div className={`${styles.statIcon} ${styles[stat.color]}`}>
                                {stat.icon}
                            </div>
                            <div className={styles.statInfo}>
                                <h3>{stat.title}</h3>
                                <p>{stat.value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main Content */}
                <div className={styles.contentArea}>
                    <div className={styles.tabs}>
                        <button
                            className={`${styles.tab} ${activeTab === 'listings' ? styles.activeTab : ''}`}
                            onClick={() => { setActiveTab('listings'); setSearchTerm(''); }}
                        >
                            Manage Listings
                        </button>
                        <button
                            className={`${styles.tab} ${activeTab === 'users' ? styles.activeTab : ''}`}
                            onClick={() => { setActiveTab('users'); setSearchTerm(''); }}
                        >
                            Manage Users
                        </button>
                    </div>

                    <div className={styles.searchBar}>
                        <input
                            type="text"
                            placeholder={`Search ${activeTab}...`}
                            className={styles.searchInput}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className={styles.tableContainer}>
                        {activeTab === 'listings' ? (
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Crop Name</th>
                                        <th>Farmer</th>
                                        <th>Price / Quintal</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredListings.map(l => (
                                        <tr key={l.id}>
                                            <td>#{l.id}</td>
                                            <td style={{ fontWeight: '600' }}>{l.name}</td>
                                            <td>{l.farmer}</td>
                                            <td>₹{l.price}</td>
                                            <td><span className={`${styles.badge} ${styles.badgeActive}`}>Active</span></td>
                                            <td>
                                                <button
                                                    onClick={() => handleDeleteListing(l.id)}
                                                    className={styles.deleteBtn}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredListings.length === 0 && (
                                        <tr>
                                            <td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>No listings found</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        ) : (
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Role</th>
                                        <th>Phone</th>
                                        <th>Joined</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading ? (
                                        <tr><td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>Loading users...</td></tr>
                                    ) : filteredUsers.map(u => (
                                        <tr key={u._id}>
                                            <td>#{u._id.slice(-6)}</td>
                                            <td style={{ fontWeight: '600' }}>{u.name}</td>
                                            <td>
                                                <span className={`${styles.badge} ${u.role === 'farmer' ? styles.badgeFarmer : styles.badgeBuyer}`}>
                                                    {u.role}
                                                </span>
                                            </td>
                                            <td>{u.phone}</td>
                                            <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <button
                                                    onClick={() => handleDeleteUser(u._id)}
                                                    className={styles.deleteBtn}
                                                >
                                                    Ban User
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {!loading && filteredUsers.length === 0 && (
                                        <tr>
                                            <td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>No users found</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
