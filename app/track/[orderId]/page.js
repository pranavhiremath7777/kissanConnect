"use client";
import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './page.module.css';

export default function TrackOrder({ params }) {
    const router = useRouter();
    const { orderId } = use(params);
    const [orderStatus, setOrderStatus] = useState('packed');
    const [isCancelled, setIsCancelled] = useState(false);
    const [progress, setProgress] = useState(35); // Initial progress
    const [driverLocation, setDriverLocation] = useState('Hub, Mumbai');

    const handleCancelOrder = () => {
        // Only allow cancellation if order is not shipped or delivered
        if (orderStatus === 'shipped' || orderStatus === 'delivered') {
            alert('Cannot cancel order. Order is already shipped or delivered.');
            return;
        }

        const confirmCancel = confirm(
            'Are you sure you want to cancel this order?\n\nThis action cannot be undone.'
        );

        if (confirmCancel) {
            setIsCancelled(true);

            // Save cancelled status to localStorage
            const cancelledOrders = JSON.parse(localStorage.getItem('cancelledOrders') || '[]');
            if (!cancelledOrders.includes(orderId)) {
                cancelledOrders.push(orderId);
                localStorage.setItem('cancelledOrders', JSON.stringify(cancelledOrders));
            }

            alert('Order cancelled successfully!\n\nRefund will be processed within 5-7 business days.');
            setTimeout(() => {
                router.push('/buyer/orders');
            }, 1500);
        }
    };

    // Simulate real-time tracking updates
    useEffect(() => {
        if (orderStatus === 'delivered' || isCancelled) return;

        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    setOrderStatus('delivered');
                    setDriverLocation('Delivered at your doorstep');
                    clearInterval(timer);
                    return 100;
                }
                // Update status based on progress
                if (prev > 80) setOrderStatus('delivered'); // Changed to delivered at end
                else if (prev > 70) setOrderStatus('shipped');
                else if (prev > 30) setOrderStatus('packed');

                // Update location simulation
                if (prev > 90) setDriverLocation('Near your location');
                else if (prev > 60) setDriverLocation('Highway NH48');
                else if (prev > 40) setDriverLocation('Crossing Pune');

                return prev + 1; // Increment progress
            });
        }, 2000); // Update every 2 seconds for demo

        return () => clearInterval(timer);
    }, [orderStatus, isCancelled]);

    // Mock order data - in real app, fetch from backend
    const orderData = {
        id: orderId,
        status: orderStatus, // order_placed, confirmed, packed, shipped, delivered
        items: [
            {
                name: "Organic Tomatoes",
                farmer: "Suresh Patil",
                quantity: "1 kg × 45",
                price: 45,
                image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80"
            }
        ],
        deliveryAddress: {
            name: "Pranav",
            phone: "09920198679",
            address: "priya k e main road kadar, kadar, 581116"
        },
        estimatedDelivery: "3-5 business days",
        orderPlaced: "22/11/2025"
    };

    const trackingSteps = [
        { id: 'order_placed', icon: '📦', label: 'Order Placed', desc: 'We have received your order' },
        { id: 'confirmed', icon: '✓', label: 'Confirmed', desc: 'Farmer confirmed your order' },
        { id: 'packed', icon: '📦', label: 'Packed', desc: 'Your order is packed and ready' },
        { id: 'shipped', icon: '🚚', label: 'Shipped', desc: 'Order is on the way' },
        { id: 'delivered', icon: '🏠', label: 'Delivered', desc: 'Order delivered successfully' }
    ];

    const getStepStatus = (stepId) => {
        const statusOrder = ['order_placed', 'confirmed', 'packed', 'shipped', 'delivered'];
        const currentIndex = statusOrder.indexOf(orderData.status);
        const stepIndex = statusOrder.indexOf(stepId);

        if (stepIndex < currentIndex) return 'completed';
        if (stepIndex === currentIndex) return 'active';
        return 'pending';
    };

    const getCurrentStatusMessage = () => {
        const messages = {
            order_placed: { title: 'Order Placed', desc: 'We have received your order' },
            confirmed: { title: 'Order Confirmed', desc: 'Farmer has confirmed your order' },
            packed: { title: 'Order Packed', desc: 'Your order is packed and ready for shipment' },
            shipped: { title: 'Order Shipped', desc: 'Your order is on the way to you' },
            delivered: { title: 'Order Delivered', desc: 'Your order has been delivered successfully' }
        };
        return messages[orderData.status] || messages.order_placed;
    };

    return (
        <main className={styles.main}>
            <Navbar />
            <div className={styles.container}>
                <div className={styles.trackingCard}>
                    <div className={styles.header}>
                        <h1 className={styles.title}>Order Tracking</h1>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span className={styles.liveBadge}>🔴 LIVE</span>
                            <p className={styles.orderId}>Order ID: ORD{orderId}</p>
                        </div>
                    </div>

                    {/* Live Map Simulation */}
                    <div className={styles.mapContainer}>
                        <div className={styles.mapOverlay}>
                            <div className={styles.routeLine}>
                                <div className={styles.routeProgress} style={{ width: `${progress}%` }}></div>
                            </div>
                            <div className={styles.truckIcon} style={{ left: `${progress}%` }}>
                                🚚
                                <div className={styles.tooltip}>{driverLocation}</div>
                            </div>
                            <div className={styles.mapPoints}>
                                <span className={styles.point} style={{ left: '0%' }}>🏭 Farmer</span>
                                <span className={styles.point} style={{ left: '100%' }}>🏠 You</span>
                            </div>
                        </div>
                        <img
                            src="https://img.freepik.com/free-vector/city-map-navigation-gps-coordinates-concept_1017-27046.jpg"
                            alt="Live Map"
                            className={styles.mapImage}
                        />
                    </div>

                    {/* Driver Details */}
                    {orderStatus !== 'order_placed' && orderStatus !== 'confirmed' && (
                        <div className={styles.driverCard}>
                            <div className={styles.driverInfo}>
                                <div className={styles.driverAvatar}>R</div>
                                <div>
                                    <h3>Ramesh Kumar</h3>
                                    <p>Vehicle: MH 12 AB 1234</p>
                                </div>
                            </div>
                            <div className={styles.driverActions}>
                                <button className={styles.callBtn}>📞 Call Driver</button>
                            </div>
                        </div>
                    )}

                    {/* Timeline */}
                    <div className={styles.timeline}>
                        {trackingSteps.map((step) => (
                            <div
                                key={step.id}
                                className={`${styles.timelineStep} ${styles[getStepStatus(step.id)]}`}
                            >
                                <div className={styles.stepIcon}>{step.icon}</div>
                                <div className={styles.stepLabel}>{step.label}</div>
                                <div className={styles.stepDesc}>{step.desc}</div>
                            </div>
                        ))}
                    </div>

                    {/* Info Cards */}
                    <div className={styles.infoGrid}>
                        <div className={`${styles.infoCard} ${styles.address}`}>
                            <div className={styles.infoTitle}>
                                📍 Delivery Address
                            </div>
                            <div className={styles.infoContent}>
                                <strong>{orderData.deliveryAddress.name}</strong>
                                {orderData.deliveryAddress.phone}<br />
                                {orderData.deliveryAddress.address}
                            </div>
                        </div>

                        <div className={`${styles.infoCard} ${styles.delivery}`}>
                            <div className={styles.infoTitle}>
                                🕒 Delivery Information
                            </div>
                            <div className={styles.infoContent}>
                                <strong>Estimated Delivery</strong>
                                {orderData.estimatedDelivery}<br />
                                <strong>Order Placed</strong>
                                {orderData.orderPlaced}
                            </div>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className={styles.orderItems}>
                        <h2 className={styles.sectionTitle}>Order Items</h2>
                        {orderData.items.map((item, index) => (
                            <div key={index} className={styles.itemCard}>
                                <img src={item.image} alt={item.name} className={styles.itemImage} />
                                <div className={styles.itemDetails}>
                                    <div className={styles.itemName}>{item.name}</div>
                                    <div className={styles.itemFarmer}>By {item.farmer}</div>
                                    <div className={styles.itemFarmer}>{item.quantity}</div>
                                </div>
                                <div className={styles.itemPrice}>₹{item.price}</div>
                            </div>
                        ))}
                    </div>

                    {/* Current Status */}
                    <div className={styles.currentStatus}>
                        <div className={styles.statusIcon}>📦</div>
                        <div className={styles.statusText}>
                            <h3>{getCurrentStatusMessage().title}</h3>
                            <p>{getCurrentStatusMessage().desc}</p>
                        </div>
                    </div>

                    {/* Cancel Order Button */}
                    {!isCancelled && (
                        <button
                            onClick={handleCancelOrder}
                            className={styles.cancelBtn}
                            disabled={orderStatus === 'shipped' || orderStatus === 'delivered'}
                        >
                            {orderStatus === 'shipped' || orderStatus === 'delivered'
                                ? 'Cannot Cancel (Order Shipped/Delivered)'
                                : 'Cancel Order'}
                        </button>
                    )}

                    {isCancelled && (
                        <div style={{
                            padding: '1rem',
                            background: '#fee2e2',
                            color: '#991b1b',
                            borderRadius: '12px',
                            marginTop: '1rem',
                            textAlign: 'center',
                            fontWeight: '600'
                        }}>
                            ❌ Order Cancelled - Refund will be processed within 5-7 business days
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </main>
    );
}
