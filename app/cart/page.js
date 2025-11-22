"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './page.module.css';

export default function Cart() {
    const router = useRouter();
    const [cartItems, setCartItems] = useState([]);
    const [totals, setTotals] = useState({ subtotal: 0, tax: 0, delivery: 0, total: 0 });

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem('cart') || '[]');
        setCartItems(items);
        calculateTotals(items);
    }, []);

    const calculateTotals = (items) => {
        const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        const tax = Math.round(subtotal * 0.05); // 5% Tax
        const delivery = subtotal > 5000 ? 0 : 100; // Free delivery over 5000
        const total = subtotal + tax + delivery;

        setTotals({ subtotal, tax, delivery, total });
    };

    const updateQuantity = (index, delta) => {
        const newItems = [...cartItems];
        const item = newItems[index];
        const newQty = item.quantity + delta;

        if (newQty >= 1) {
            item.quantity = newQty;
            setCartItems(newItems);
            localStorage.setItem('cart', JSON.stringify(newItems));
            calculateTotals(newItems);
        }
    };

    const removeItem = (index) => {
        if (confirm('Are you sure you want to remove this item?')) {
            const newItems = [...cartItems];
            newItems.splice(index, 1);
            setCartItems(newItems);
            localStorage.setItem('cart', JSON.stringify(newItems));
            calculateTotals(newItems);
        }
    };

    const handleCheckout = () => {
        if (cartItems.length === 0) return;
        router.push('/checkout');
    };

    return (
        <main className={styles.main}>
            <Navbar />
            <div className={styles.container}>
                <div className={styles.header}>
                    <h1 className={styles.title}>Shopping Cart</h1>
                    <p className={styles.itemCount}>{cartItems.length} item(s) in your cart</p>
                </div>

                {cartItems.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem' }}>
                        <h2>Your cart is empty</h2>
                        <Link href="/marketplace" className={styles.checkoutBtn} style={{ maxWidth: '200px', margin: '2rem auto' }}>
                            Browse Marketplace
                        </Link>
                    </div>
                ) : (
                    <div className={styles.cartGrid}>
                        {/* Left Column - Items */}
                        <div className={styles.cartItems}>
                            {cartItems.map((item, index) => (
                                <div key={index} className={styles.cartItem}>
                                    <img src={item.image} alt={item.name} className={styles.itemImage} />

                                    <div className={styles.itemContent}>
                                        <div className={styles.itemHeader}>
                                            <div>
                                                <h3 className={styles.itemName}>{item.name}</h3>
                                                <p className={styles.itemFarmer}>By {item.farmer}</p>
                                                <p className={styles.itemLocation}>{item.location || 'Nashik, Maharashtra'}</p>
                                            </div>
                                            <button onClick={() => removeItem(index)} className={styles.deleteBtn}>
                                                🗑️
                                            </button>
                                        </div>

                                        <div className={styles.itemFooter}>
                                            <div className={styles.quantityControls}>
                                                <button className={styles.qtyBtn} onClick={() => updateQuantity(index, -1)}>-</button>
                                                <span className={styles.qtyValue}>{item.quantity}</span>
                                                <button className={styles.qtyBtn} onClick={() => updateQuantity(index, 1)}>+</button>
                                                <span className={styles.qtyUnit}>{item.unit}</span>
                                            </div>

                                            <div className={styles.priceCalculation}>
                                                <div className={styles.unitPrice}>₹{item.price} × {item.quantity}</div>
                                                <div className={styles.totalItemPrice}>₹{item.price * item.quantity}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <button className={styles.addMoreBtn} onClick={() => router.push('/marketplace')}>
                                + Add More Items
                            </button>
                        </div>

                        {/* Right Column - Summary */}
                        <div className={styles.summaryCard}>
                            <h3 className={styles.summaryTitle}>Order Summary</h3>

                            <div className={styles.summaryRow}>
                                <span>Subtotal</span>
                                <span>₹{totals.subtotal}</span>
                            </div>
                            <div className={styles.summaryRow}>
                                <span>Delivery Fee</span>
                                <span>₹{totals.delivery}</span>
                            </div>
                            <div className={styles.summaryRow}>
                                <span>Tax (5%)</span>
                                <span>₹{totals.tax}</span>
                            </div>

                            <div className={styles.totalRow}>
                                <span>Total</span>
                                <span style={{ color: '#2563eb' }}>₹{totals.total}</span>
                            </div>

                            <div className={styles.freeDelivery}>
                                {totals.subtotal < 5000
                                    ? `Add ₹${5000 - totals.subtotal} more for free delivery!`
                                    : '🎉 You are eligible for Free Delivery!'
                                }
                            </div>

                            <button onClick={handleCheckout} className={styles.checkoutBtn}>
                                Proceed to Checkout →
                            </button>

                            <button onClick={() => router.push('/marketplace')} className={styles.continueBtn}>
                                Continue Shopping
                            </button>

                            <div className={styles.secureCheckout}>
                                🔒 Secure checkout
                                <p>Multiple payment options available</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </main>
    );
}
