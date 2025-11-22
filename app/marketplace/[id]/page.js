"use client";
import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { crops } from '@/lib/data';
import styles from './page.module.css';

export default function ProductDetails({ params }) {
    const router = useRouter();
    const { id } = use(params);
    const [crop, setCrop] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (id) {
            const foundCrop = crops.find(c => c.id === parseInt(id));
            setCrop(foundCrop);
        }
    }, [id]);

    if (!crop) {
        return <div className={styles.main}>Loading...</div>;
    }

    const handleQuantityChange = (delta) => {
        const newQty = quantity + delta;
        if (newQty >= 1 && newQty <= crop.quantity) {
            setQuantity(newQty);
        }
    };

    const handleContact = () => {
        // Check if user is logged in
        const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
        if (!user) {
            alert('Please login to contact farmer');
            router.push('/login');
            return;
        }

        const phoneNumber = '+91 98123 45678';
        alert(`Calling ${crop.farmer}...\nPhone: ${phoneNumber}`);
        window.location.href = `tel:${phoneNumber}`;
    };

    const handleBid = () => {
        // Check if user is logged in
        const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
        if (!user) {
            alert('Please login to place a bid');
            router.push('/login');
            return;
        }

        const bidAmount = prompt(`Current price: ₹${crop.price}/${crop.unit}\nEnter your bid amount:`);
        if (bidAmount) {
            const bid = parseFloat(bidAmount);
            if (bid < crop.price) {
                alert('Bid amount cannot be less than current price!');
            } else {
                alert(`Bid of ₹${bid} placed successfully!\nFarmer will be notified.`);
            }
        }
    };

    const handleAddToCart = () => {
        // Check if user is logged in
        const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
        if (!user) {
            alert('Please login to add items to cart');
            router.push('/login');
            return;
        }

        const cartItem = {
            id: crop.id,
            name: crop.name,
            price: crop.price,
            quantity: quantity,
            unit: crop.unit,
            image: crop.image,
            farmer: crop.farmer
        };

        const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
        existingCart.push(cartItem);
        localStorage.setItem('cart', JSON.stringify(existingCart));

        alert(`${quantity} ${crop.unit} of ${crop.name} added to cart!`);
    };

    const handleMessage = () => {
        // Check if user is logged in
        const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
        if (!user) {
            alert('Please login to send messages');
            router.push('/login');
            return;
        }

        const msg = prompt(`Send message to ${crop.farmer}:`);
        if (msg) {
            alert(`Message sent to ${crop.farmer}!`);
        }
    };

    const totalPrice = crop.price * quantity;

    return (
        <main className={styles.main}>
            <Navbar />
            <div className={styles.container}>
                <a onClick={() => router.back()} className={styles.backLink}>
                    ← Back to Marketplace
                </a>

                <div className={styles.grid}>
                    {/* Left Column */}
                    <div className={styles.leftCol}>
                        <div className={styles.imageCard}>
                            <img src={crop.image} alt={crop.name} className={styles.cropImage} />
                            <span className={styles.badge}>Available Now</span>
                        </div>

                        <div className={styles.infoCard}>
                            <h3 className={styles.cardTitle}>Crop Information</h3>

                            <div className={styles.infoRow}>
                                <span className={styles.infoLabel}>Type</span>
                                <span className={styles.tag}>{crop.type}</span>
                            </div>
                            <div className={styles.infoRow}>
                                <span className={styles.infoLabel}>Available Quantity</span>
                                <span className={styles.infoValue}>{crop.quantity} {crop.unit}</span>
                            </div>
                            <div className={styles.infoRow}>
                                <span className={styles.infoLabel}>Unit</span>
                                <span className={styles.infoValue}>{crop.unit}</span>
                            </div>
                            <div className={styles.infoRow}>
                                <span className={styles.infoLabel}>Location</span>
                                <span className={styles.infoValue}>📍 {crop.location}</span>
                            </div>
                            <div className={styles.infoRow}>
                                <span className={styles.infoLabel}>Listed On</span>
                                <span className={styles.infoValue}>21/11/2025</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className={styles.rightCol}>
                        <div className={styles.mainCard}>
                            <h1 className={styles.title}>{crop.name}</h1>
                            <div className={styles.price}>
                                ₹ {crop.price} <span className={styles.unit}>/ {crop.unit === 'Quintal' ? 'kg' : crop.unit}</span>
                            </div>

                            <h4 className={styles.sectionTitle}>Description</h4>
                            <p className={styles.description}>
                                Fresh {crop.name.toLowerCase()}, pesticide-free. Harvested daily for maximum freshness.
                                High quality produce directly from the farm.
                            </p>

                            <div className={styles.quantitySection}>
                                <h4 className={styles.sectionTitle}>Select Quantity</h4>
                                <div className={styles.quantityControls}>
                                    <button className={styles.qtyBtn} onClick={() => handleQuantityChange(-1)}>-</button>
                                    <input type="text" value={quantity} readOnly className={styles.qtyInput} />
                                    <button className={styles.qtyBtn} onClick={() => handleQuantityChange(1)}>+</button>
                                    <span className={styles.unit}>{crop.unit === 'Quintal' ? 'kg' : crop.unit}</span>
                                </div>
                                <div className={styles.totalPrice}>
                                    Total: ₹{totalPrice}
                                </div>
                            </div>

                            <div className={styles.actionButtons}>
                                <button className={`${styles.btn} ${styles.primaryBtn}`} onClick={handleContact}>
                                    📞 Contact Farmer
                                </button>
                                <button className={`${styles.btn} ${styles.secondaryBtn}`} onClick={handleBid}>
                                    ₹ Place Bid
                                </button>
                                <button
                                    className={`${styles.btn} ${styles.cartBtn}`}
                                    onClick={handleAddToCart}
                                >
                                    🛒 Add to Cart
                                </button>
                            </div>
                        </div>

                        <div className={styles.farmerCard}>
                            <h3 className={styles.cardTitle}>Farmer Profile</h3>
                            <div className={styles.farmerHeader}>
                                <div className={styles.avatar}>{crop.farmer.charAt(0)}</div>
                                <div className={styles.farmerInfo}>
                                    <h4>{crop.farmer}</h4>
                                    <p>Village Peth</p>
                                </div>
                            </div>

                            <div className={styles.contactInfo}>
                                <div className={styles.contactRow}>
                                    <span>📞</span> +91 98123 45678
                                </div>
                                <div className={styles.contactRow}>
                                    <span>📍</span> {crop.location}
                                </div>
                            </div>

                            <button className={styles.messageBtn} onClick={handleMessage}>
                                💬 Send Message
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
