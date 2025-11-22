"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './page.module.css';

export default function Checkout() {
    const router = useRouter();
    const [cartItems, setCartItems] = useState([]);
    const [totals, setTotals] = useState({ subtotal: 0, tax: 0, delivery: 0, total: 0 });
    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        address: '',
        city: '',
        pincode: ''
    });

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem('cart') || '[]');
        if (items.length === 0) {
            router.push('/cart');
            return;
        }
        setCartItems(items);
        calculateTotals(items);

        // Pre-fill user data if available
        const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
        if (user.name) {
            setFormData(prev => ({
                ...prev,
                name: user.name,
                phone: user.phone || ''
            }));
        }
    }, [router]);

    const calculateTotals = (items) => {
        const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        const tax = Math.round(subtotal * 0.05);
        const delivery = subtotal > 5000 ? 0 : 100;
        const total = subtotal + tax + delivery;
        setTotals({ subtotal, tax, delivery, total });
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const clearCartAndRedirect = () => {
        localStorage.removeItem('cart');
        setTimeout(() => {
            router.push('/buyer/orders');
        }, 1500);
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();

        // Validate form
        if (!formData.name || !formData.phone || !formData.address || !formData.city || !formData.pincode) {
            alert('Please fill in all required fields');
            return;
        }

        // Process payment based on selected method
        if (paymentMethod === 'cod') {
            // Cash on Delivery - Direct order placement
            alert(`Order placed successfully!\n\nOrder Details:\nTotal: ₹${totals.total}\nPayment: Cash on Delivery\n\nYour order will be delivered soon!`);
            clearCartAndRedirect();
        } else if (paymentMethod === 'upi') {
            // UPI Payment
            const upiId = prompt('Enter your UPI ID (e.g., yourname@paytm):');
            if (upiId && upiId.includes('@')) {
                alert(`Processing UPI payment...\n\nUPI ID: ${upiId}\nAmount: ₹${totals.total}\n\n✓ Payment successful!`);
                clearCartAndRedirect();
            } else if (upiId) {
                alert('Invalid UPI ID. Please try again.');
            }
        } else if (paymentMethod === 'card') {
            // Card Payment
            const cardNumber = prompt('Enter Card Number (16 digits):');
            if (cardNumber && cardNumber.length >= 16) {
                const cvv = prompt('Enter CVV (3 digits):');
                if (cvv && cvv.length === 3) {
                    alert(`Processing card payment...\n\nCard: **** **** **** ${cardNumber.slice(-4)}\nAmount: ₹${totals.total}\n\n✓ Payment successful!`);
                    clearCartAndRedirect();
                } else if (cvv) {
                    alert('Invalid CVV. Please try again.');
                }
            } else if (cardNumber) {
                alert('Invalid card number. Please try again.');
            }
        } else if (paymentMethod === 'netbanking') {
            // Net Banking
            const banks = ['SBI', 'HDFC', 'ICICI', 'Axis Bank', 'PNB'];
            const bankChoice = prompt(`Select your bank:\n\n${banks.map((b, i) => `${i + 1}. ${b}`).join('\n')}\n\nEnter number (1-5):`);
            if (bankChoice && bankChoice >= 1 && bankChoice <= 5) {
                alert(`Redirecting to ${banks[bankChoice - 1]} Net Banking...\n\nAmount: ₹${totals.total}\n\n✓ Payment successful!`);
                clearCartAndRedirect();
            } else if (bankChoice) {
                alert('Invalid selection. Please try again.');
            }
        }
    };

    return (
        <main className={styles.main}>
            <Navbar />
            <div className={styles.container}>
                <h1 className={styles.title}>Checkout</h1>

                <div className={styles.checkoutGrid}>
                    {/* Left - Form */}
                    <div>
                        <form onSubmit={handlePlaceOrder}>
                            <div className={styles.formSection}>
                                <h2 className={styles.sectionTitle}>Delivery Information</h2>

                                <div className={styles.formGroup}>
                                    <label>Full Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>Phone Number *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label>Delivery Address *</label>
                                    <textarea
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        rows="3"
                                        required
                                    />
                                </div>

                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>City *</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Pincode *</label>
                                        <input
                                            type="text"
                                            name="pincode"
                                            value={formData.pincode}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className={styles.formSection} style={{ marginTop: '1.5rem' }}>
                                <h2 className={styles.sectionTitle}>Payment Method</h2>
                                <div className={styles.paymentOptions}>
                                    <div
                                        className={`${styles.paymentOption} ${paymentMethod === 'cod' ? styles.selected : ''}`}
                                        onClick={() => setPaymentMethod('cod')}
                                    >
                                        💵 Cash on Delivery
                                    </div>
                                    <div
                                        className={`${styles.paymentOption} ${paymentMethod === 'upi' ? styles.selected : ''}`}
                                        onClick={() => setPaymentMethod('upi')}
                                    >
                                        📱 UPI
                                    </div>
                                    <div
                                        className={`${styles.paymentOption} ${paymentMethod === 'card' ? styles.selected : ''}`}
                                        onClick={() => setPaymentMethod('card')}
                                    >
                                        💳 Card
                                    </div>
                                    <div
                                        className={`${styles.paymentOption} ${paymentMethod === 'netbanking' ? styles.selected : ''}`}
                                        onClick={() => setPaymentMethod('netbanking')}
                                    >
                                        🏦 Net Banking
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Right - Order Summary */}
                    <div className={styles.orderSummary}>
                        <h2 className={styles.sectionTitle}>Order Summary</h2>

                        {cartItems.map((item, index) => (
                            <div key={index} className={styles.summaryItem}>
                                <span className={styles.itemName}>
                                    {item.name} x {item.quantity}
                                </span>
                                <span className={styles.itemPrice}>₹{item.price * item.quantity}</span>
                            </div>
                        ))}

                        <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #e5e7eb' }}>
                            <div className={styles.summaryItem}>
                                <span>Subtotal</span>
                                <span>₹{totals.subtotal}</span>
                            </div>
                            <div className={styles.summaryItem}>
                                <span>Delivery Fee</span>
                                <span>₹{totals.delivery}</span>
                            </div>
                            <div className={styles.summaryItem}>
                                <span>Tax (5%)</span>
                                <span>₹{totals.tax}</span>
                            </div>
                        </div>

                        <div className={styles.totalRow}>
                            <span>Total</span>
                            <span style={{ color: '#10b981' }}>₹{totals.total}</span>
                        </div>

                        <button onClick={handlePlaceOrder} className={styles.placeOrderBtn}>
                            Place Order
                        </button>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
