"use client";
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './page.module.css';

export default function BuyerDashboard() {
    // Mock user data
    const user = {
        name: "Pranav",
        location: "Haveri, Karnataka",
        phone: "+91 72040 00250",
        email: "pranav@example.com"
    };

    // Mock stats
    const stats = [
        { label: "Total Orders", value: "12", icon: "📦", color: "#eff6ff", textColor: "#2563eb" },
        { label: "Active Orders", value: "2", icon: "🚚", color: "#fefce8", textColor: "#ca8a04" },
        { label: "Delivered", value: "10", icon: "✅", color: "#f0fdf4", textColor: "#16a34a" },
        { label: "Total Spent", value: "₹45k", icon: "💰", color: "#fdf2f8", textColor: "#db2777" }
    ];

    const handleUpdateProfile = () => {
        const newName = prompt("Enter new name:", user.name);
        if (newName) {
            alert("Profile updated successfully!");
            // In a real app, this would update state or backend
        }
    };

    const quickActions = [
        {
            title: "Browse Marketplace",
            desc: "Explore fresh crops from farmers",
            icon: "🛍️",
            link: "/marketplace",
            style: styles.greenCard
        },
        {
            title: "View Cart",
            desc: "Check items in your cart",
            icon: "🛒",
            link: "/cart",
            style: styles.blueCard
        },
        {
            title: "My Orders",
            desc: "Track your order history",
            icon: "📦",
            link: "/buyer/orders",
            style: styles.purpleCard
        },
        {
            title: "Mandi Prices",
            desc: "Check live market prices",
            icon: "📈",
            link: "/mandi",
            style: styles.orangeCard
        },
        {
            title: "Weather",
            desc: "View weather forecasts",
            icon: "🌦️",
            link: "/weather",
            style: styles.cyanCard
        },
        {
            title: "Book Transport",
            desc: "Logistics for your crops",
            icon: "🚛",
            link: "/transport",
            style: styles.redCard
        },
        {
            title: "Track Orders",
            desc: "Live status updates",
            icon: "📍",
            link: "/buyer/orders",
            style: styles.indigoCard
        }
    ];

    return (
        <main className={styles.main}>
            <Navbar />

            <div className={styles.header}>
                <div className={styles.welcomeSection}>
                    <h1 className={styles.welcomeTitle}>Welcome back, {user.name}! 👋</h1>
                    <p className={styles.welcomeSubtitle}>Manage your orders and explore fresh produce</p>
                </div>
            </div>

            <div className={styles.container}>
                {/* Stats Row */}
                <div className={styles.statsRow}>
                    {stats.map((stat, index) => (
                        <div key={index} className={styles.statCard}>
                            <div className={styles.statIcon} style={{ backgroundColor: stat.color, color: stat.textColor }}>
                                {stat.icon}
                            </div>
                            <div className={styles.statInfo}>
                                <h3>{stat.value}</h3>
                                <p>{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.contentGrid}>
                    {/* Profile Section */}
                    <aside>
                        <div className={styles.profileCard}>
                            <div className={styles.avatar}>
                                {user.name.charAt(0)}
                            </div>
                            <h2 className={styles.userName}>{user.name}</h2>
                            <p className={styles.userLocation}>{user.location}</p>

                            <div className={styles.userInfo}>
                                <div className={styles.infoItem}>
                                    <span>📱</span> {user.phone}
                                </div>
                                <div className={styles.infoItem}>
                                    <span>📧</span> {user.email}
                                </div>
                            </div>

                            <button className={styles.updateBtn} onClick={handleUpdateProfile}>
                                Update Profile
                            </button>
                        </div>
                    </aside>

                    {/* Quick Actions */}
                    <section>
                        <h2 className={styles.sectionTitle}>Quick Actions</h2>
                        <div className={styles.actionsGrid}>
                            {quickActions.map((action, index) => (
                                <Link key={index} href={action.link} className={`${styles.actionCard} ${action.style}`}>
                                    <div className={styles.actionIcon}>{action.icon}</div>
                                    <div>
                                        <div className={styles.actionTitle}>{action.title}</div>
                                        <div className={styles.actionDesc}>{action.desc}</div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
            <Footer />
        </main>
    );
}
