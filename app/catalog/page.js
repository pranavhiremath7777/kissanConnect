"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { seeds, pesticides } from '@/lib/data';
import styles from './page.module.css';

export default function Catalog() {
    const [activeTab, setActiveTab] = useState('seeds');
    const [isAuthorized, setIsAuthorized] = useState(null); // null = loading
    const router = useRouter();

    useEffect(() => {
        const role = localStorage.getItem('userRole');
        if (role !== 'farmer') {
            alert("Access Denied! This catalog is only for registered farmers.");
            router.push('/');
            setIsAuthorized(false);
        } else {
            setIsAuthorized(true);
        }
    }, [router]);

    if (isAuthorized === null) return null; // Or a loading spinner
    if (isAuthorized === false) return null;

    const items = activeTab === 'seeds' ? seeds : pesticides;

    return (
        <main className={styles.main}>
            <Navbar />
            <div className={styles.header}>
                <div className="container">
                    <h1>📦 Agri-Input Catalog</h1>
                    <p>Quality Seeds & Pesticides at Best Prices</p>
                </div>
            </div>

            <div className="container">
                <div className={styles.tabs}>
                    <button
                        className={`${styles.tab} ${activeTab === 'seeds' ? styles.active : ''}`}
                        onClick={() => setActiveTab('seeds')}
                    >
                        🌱 Seeds
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === 'pesticides' ? styles.active : ''}`}
                        onClick={() => setActiveTab('pesticides')}
                    >
                        🧪 Pesticides
                    </button>
                </div>

                <div className={styles.grid}>
                    {items.map(item => (
                        <div key={item.id} className={styles.card}>
                            <div
                                className={styles.image}
                                style={{ backgroundImage: `url(${item.image})` }}
                            ></div>
                            <div className={styles.cardBody}>
                                <h3 className={styles.title}>{item.name}</h3>
                                <p className={styles.brand}>By {item.brand}</p>
                                <p className={styles.description}>{item.description}</p>
                                <div className={styles.details}>
                                    <span>{activeTab === 'seeds' ? 'Weight' : 'Volume'}: {item.weight || item.volume}</span>
                                </div>
                                <div className={styles.priceContainer}>
                                    <span className={styles.currentPrice}>₹{item.price}</span>
                                    <span className={styles.originalPrice}>₹{item.originalPrice}</span>
                                    <span className={styles.discount}>{item.discount}</span>
                                </div>
                                <button
                                    className="btn btn-primary"
                                    style={{ width: '100%', marginTop: '10px' }}
                                    onClick={() => alert(`Added ${item.name} to cart!`)}
                                >
                                    Buy Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
