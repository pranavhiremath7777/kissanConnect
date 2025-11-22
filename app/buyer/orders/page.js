"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './page.module.css';

export default function MyOrders() {
    const router = useRouter();
    const [cancelledOrders, setCancelledOrders] = useState([]);

    useEffect(() => {
        // Load cancelled orders from localStorage
        const cancelled = JSON.parse(localStorage.getItem('cancelledOrders') || '[]');
        setCancelledOrders(cancelled);
    }, []);

    const orders = [
        {
            id: "ORD-2025-001",
            date: "20 Nov 2025",
            status: "Delivered",
            items: [
                { name: "Wheat (Sharbati)", quantity: "50 kg", price: 2200, image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400&q=80" }
            ],
            total: 2250
        },
        {
            id: "ORD-2025-002",
            date: "21 Nov 2025",
            status: "Processing",
            items: [
                { name: "Organic Tomatoes", quantity: "20 kg", price: 300, image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80" }
            ],
            total: 350
        }
    ];

    const handleTrackOrder = (orderId) => {
        router.push(`/track/${orderId}`);
    };

    return (
        <main className={styles.main}>
            <Navbar />
            <div className={styles.container}>
                <h1 className={styles.title}>My Orders</h1>

                <div className={styles.ordersList}>
                    {orders.map(order => (
                        <div key={order.id} className={styles.orderCard}>
                            <div className={styles.orderHeader}>
                                <span className={styles.orderId}>#{order.id}</span>
                                <span className={styles.orderDate}>{order.date}</span>
                            </div>
                            <div className={styles.orderBody}>
                                {order.items.map((item, idx) => (
                                    <div key={idx} className={styles.productInfo}>
                                        <img src={item.image} alt={item.name} className={styles.productImage} />
                                        <div className={styles.productDetails}>
                                            <h3>{item.name}</h3>
                                            <p>Qty: {item.quantity}</p>
                                            <p>₹{item.price}</p>
                                        </div>
                                    </div>
                                ))}
                                <div className={styles.orderStatus}>
                                    <span className={`${styles.statusBadge} ${cancelledOrders.includes(order.id)
                                            ? styles.cancelled
                                            : order.status === 'Delivered' ? styles.delivered : styles.processing
                                        }`}>
                                        {cancelledOrders.includes(order.id) ? 'Cancelled' : order.status}
                                    </span>
                                    <div style={{ fontWeight: '700', marginBottom: '0.5rem' }}>
                                        Total: ₹{order.total}
                                    </div>
                                    {!cancelledOrders.includes(order.id) && (
                                        <button
                                            onClick={() => handleTrackOrder(order.id)}
                                            className={styles.trackBtn}
                                            style={{ background: 'none', border: 'none', padding: 0, textDecoration: 'underline' }}
                                        >
                                            Track Order
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
