"use client";
import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { crops as initialCrops } from '@/lib/data';
import offlineSyncService from '@/lib/offlineSync';
import styles from './dashboard.module.css';

export default function FarmerDashboard() {
    const [activeTab, setActiveTab] = useState('listings');
    const [myListings, setMyListings] = useState([]);
    const [showCamera, setShowCamera] = useState(false);
    const [newListing, setNewListing] = useState({
        name: '',
        price: '',
        quantity: '',
        location: '',
        image: ''
    });

    // Initialize offline sync service
    useEffect(() => {
        offlineSyncService.init();

        return () => {
            offlineSyncService.destroy();
        };
    }, []);

    // Load farmer's listings from localStorage
    useEffect(() => {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser) {
            const marketplaceCrops = JSON.parse(localStorage.getItem('marketplace_crops') || '[]');
            // Filter crops uploaded by this farmer
            const farmerCrops = marketplaceCrops.filter(crop => crop.farmer === currentUser.name);
            setMyListings(farmerCrops);
        }
    }, []);

    // Mock orders data
    const [orders, setOrders] = useState([
        { id: 1234, crop: 'Tomato', quantity: '50kg', buyer: 'BigBasket', status: 'Pending', date: '2025-11-20', amount: 2500, address: 'Village Peth, Maharashtra', phone: '+91 98123 45678' },
        { id: 1230, crop: 'Wheat', quantity: '10 Quintal', buyer: 'Local Trader', status: 'Completed', date: '2025-11-15', amount: 25000, address: 'Pune, Maharashtra', phone: '+91 98765 43210' },
        { id: 1225, crop: 'Onion', quantity: '100kg', buyer: 'Reliance Fresh', status: 'Shipped', date: '2025-11-18', amount: 4000, address: 'Mumbai, Maharashtra', phone: '+91 99887 76655' }
    ]);

    // Modal states
    const [showViewModal, setShowViewModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [editForm, setEditForm] = useState({ address: '', phone: '' });

    const handleViewOrder = (orderId) => {
        const order = orders.find(o => o.id === orderId);
        setSelectedOrder(order);
        setShowViewModal(true);
    };

    const handleTrackOrder = (orderId) => {
        window.location.href = `/track/${orderId}`;
    };

    const handleCancelOrder = (orderId) => {
        const order = orders.find(o => o.id === orderId);

        if (order.status === 'Completed' || order.status === 'Cancelled') {
            alert('Cannot cancel this order. Order is already ' + order.status);
            return;
        }

        setSelectedOrder(order);
        setShowCancelModal(true);
    };

    const confirmCancelOrder = () => {
        setOrders(orders.map(o =>
            o.id === selectedOrder.id ? { ...o, status: 'Cancelled' } : o
        ));
        setShowCancelModal(false);
        setSelectedOrder(null);
        alert('Order cancelled successfully!');
    };

    const handleEditOrder = (orderId) => {
        const order = orders.find(o => o.id === orderId);

        // Can only edit if order is Pending or Confirmed (not shipped/completed/cancelled)
        if (order.status === 'Shipped' || order.status === 'Completed' || order.status === 'Cancelled') {
            alert(`Cannot edit order. Order is already ${order.status}`);
            return;
        }

        setSelectedOrder(order);
        setEditForm({
            address: order.address || 'Village Peth, Maharashtra',
            phone: order.phone || '+91 98123 45678'
        });
        setShowEditModal(true);
    };

    const saveEditOrder = () => {
        // Validate phone number
        if (editForm.phone && !/^\+?[\d\s-]{10,15}$/.test(editForm.phone)) {
            alert('Invalid phone number format. Please enter a valid number.');
            return;
        }

        // Update order
        setOrders(orders.map(o =>
            o.id === selectedOrder.id ? { ...o, address: editForm.address, phone: editForm.phone } : o
        ));

        setShowEditModal(false);
        setSelectedOrder(null);
        alert('Order details updated successfully!');
    };

    const handleTakePhoto = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment' }
            });
            setShowCamera(true);

            // Set up video element
            setTimeout(() => {
                const video = document.getElementById('cameraVideo');
                if (video) {
                    video.srcObject = stream;
                }
            }, 100);
        } catch (err) {
            alert('Camera access denied. Please allow camera permissions or use "Choose File" option.');
            console.error('Camera error:', err);
        }
    };

    const capturePhoto = () => {
        const video = document.getElementById('cameraVideo');
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);

        const imageData = canvas.toDataURL('image/jpeg');
        setNewListing({ ...newListing, image: imageData });

        // Stop camera
        const stream = video.srcObject;
        const tracks = stream.getTracks();
        tracks.forEach(track => track.stop());
        setShowCamera(false);
    };

    const closeCamera = () => {
        const video = document.getElementById('cameraVideo');
        if (video && video.srcObject) {
            const stream = video.srcObject;
            const tracks = stream.getTracks();
            tracks.forEach(track => track.stop());
        }
        setShowCamera(false);
    };

    const handleAddListing = (e) => {
        e.preventDefault();

        // Get current user
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        const farmerName = currentUser ? currentUser.name : 'Anonymous Farmer';

        const listing = {
            id: Date.now(),
            ...newListing,
            unit: 'Quintal', // Default
            farmer: farmerName,
            type: 'Vegetables' // Default
        };

        // Add to my listings
        setMyListings([listing, ...myListings]);

        // Save to marketplace (localStorage)
        const existingCrops = JSON.parse(localStorage.getItem('marketplace_crops') || '[]');
        const updatedCrops = [listing, ...existingCrops];
        localStorage.setItem('marketplace_crops', JSON.stringify(updatedCrops));

        // Check if online or offline for sync
        if (navigator.onLine) {
            offlineSyncService.saveCropOffline(listing);
            offlineSyncService.syncPendingData(); // Immediate sync
            alert('Listing added and synced successfully! Now visible in marketplace.');
        } else {
            offlineSyncService.saveCropOffline(listing);
            alert('Listing saved offline. Will sync when internet is available. Already visible in marketplace.');
        }

        setNewListing({ name: '', price: '', quantity: '', location: '', image: '' });
        setActiveTab('listings');
    };

    return (
        <main className={styles.main}>
            <Navbar />
            <div className="container">
                <div className={styles.dashboardHeader}>
                    <h1>👨‍🌾 Farmer Dashboard</h1>
                    <p>Welcome back, Ramesh Kumar</p>
                </div>

                <div className={styles.dashboardGrid}>
                    {/* Sidebar / Tabs */}
                    <aside className={styles.sidebar}>
                        <button
                            className={`${styles.tabBtn} ${activeTab === 'listings' ? styles.active : ''}`}
                            onClick={() => setActiveTab('listings')}
                        >
                            📦 My Listings
                        </button>
                        <button
                            className={`${styles.tabBtn} ${activeTab === 'add' ? styles.active : ''}`}
                            onClick={() => setActiveTab('add')}
                        >
                            ➕ Add New Crop
                        </button>
                        <button
                            className={`${styles.tabBtn} ${activeTab === 'orders' ? styles.active : ''}`}
                            onClick={() => setActiveTab('orders')}
                        >
                            📝 Orders (2)
                        </button>
                        <button
                            className={`${styles.tabBtn} ${activeTab === 'requirements' ? styles.active : ''}`}
                            onClick={() => setActiveTab('requirements')}
                        >
                            📢 Buyer Requirements
                        </button>
                    </aside>

                    {/* Main Content */}
                    <section className={styles.content}>
                        {activeTab === 'listings' && (
                            <div>
                                <h2 className="mb-4">My Active Listings</h2>
                                <div className={styles.listingsGrid}>
                                    {myListings.map(crop => (
                                        <div key={crop.id} className="card">
                                            <div className={styles.cardImage} style={{ backgroundImage: `url(${crop.image || 'https://via.placeholder.com/400'})` }}></div>
                                            <div className={styles.cardBody}>
                                                <h3>{crop.name}</h3>
                                                <p className="text-primary"><strong>₹{crop.price}/{crop.unit}</strong></p>
                                                <p>{crop.quantity} {crop.unit} • {crop.location}</p>
                                                <div className={styles.cardActions}>
                                                    <button className="btn btn-secondary" style={{ fontSize: '0.8rem' }}>Edit</button>
                                                    <button className="btn btn-secondary" style={{ fontSize: '0.8rem', color: 'red' }}>Delete</button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'add' && (
                            <div className="card">
                                <h2 className="mb-4">Add New Crop Listing</h2>
                                <form onSubmit={handleAddListing} className={styles.form}>
                                    <div className={styles.formGroup}>
                                        <label>Crop Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="e.g. Wheat, Tomato"
                                            value={newListing.name}
                                            onChange={(e) => setNewListing({ ...newListing, name: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className={styles.row}>
                                        <div className={styles.formGroup}>
                                            <label>Price (₹)</label>
                                            <input
                                                type="number"
                                                name="price"
                                                placeholder="Price per unit"
                                                value={newListing.price}
                                                onChange={(e) => setNewListing({ ...newListing, price: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>Quantity</label>
                                            <input
                                                type="text"
                                                name="quantity"
                                                placeholder="Available quantity"
                                                value={newListing.quantity}
                                                onChange={(e) => setNewListing({ ...newListing, quantity: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Location</label>
                                        <input
                                            type="text"
                                            name="location"
                                            placeholder="Village/City"
                                            value={newListing.location}
                                            onChange={(e) => setNewListing({ ...newListing, location: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Upload Image</label>
                                        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                                            <button
                                                type="button"
                                                className="btn btn-secondary"
                                                onClick={handleTakePhoto}
                                                style={{ flex: 1 }}
                                            >
                                                📷 Take Photo
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-secondary"
                                                onClick={() => document.getElementById('fileInput').click()}
                                                style={{ flex: 1 }}
                                            >
                                                📁 Choose File
                                            </button>
                                        </div>
                                        <input
                                            id="cameraInput"
                                            type="file"
                                            accept="image/*"
                                            capture="environment"
                                            style={{ display: 'none' }}
                                            onChange={(e) => {
                                                const file = e.target.files[0];
                                                if (file) {
                                                    const reader = new FileReader();
                                                    reader.onloadend = () => {
                                                        setNewListing({ ...newListing, image: reader.result });
                                                    };
                                                    reader.readAsDataURL(file);
                                                }
                                            }}
                                        />
                                        <input
                                            id="fileInput"
                                            type="file"
                                            accept="image/*"
                                            style={{ display: 'none' }}
                                            onChange={(e) => {
                                                const file = e.target.files[0];
                                                if (file) {
                                                    const reader = new FileReader();
                                                    reader.onloadend = () => {
                                                        setNewListing({ ...newListing, image: reader.result });
                                                    };
                                                    reader.readAsDataURL(file);
                                                }
                                            }}
                                        />
                                        {newListing.image && (
                                            <div style={{ marginTop: '10px' }}>
                                                <img src={newListing.image} alt="Preview" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
                                            </div>
                                        )}
                                    </div>
                                    <button type="submit" className="btn btn-primary">Publish Listing</button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'orders' && (
                            <div>
                                <h2 className="mb-4">Recent Orders</h2>
                                {orders.map(order => (
                                    <div key={order.id} className="card" style={{ marginBottom: '15px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                                            <div>
                                                <h4 style={{ margin: '0 0 5px 0' }}>Order #{order.id}</h4>
                                                <p style={{ margin: '3px 0', color: '#666' }}>
                                                    {order.quantity} {order.crop} • {order.buyer}
                                                </p>
                                                <p style={{ margin: '3px 0', fontSize: '0.9rem', color: '#888' }}>
                                                    {order.date}
                                                </p>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <span style={{
                                                    padding: '4px 12px',
                                                    borderRadius: '12px',
                                                    fontSize: '0.85rem',
                                                    fontWeight: '600',
                                                    background: order.status === 'Completed' ? '#d4edda' :
                                                        order.status === 'Cancelled' ? '#f8d7da' :
                                                            order.status === 'Shipped' ? '#d1ecf1' : '#fff3cd',
                                                    color: order.status === 'Completed' ? '#155724' :
                                                        order.status === 'Cancelled' ? '#721c24' :
                                                            order.status === 'Shipped' ? '#0c5460' : '#856404'
                                                }}>
                                                    {order.status}
                                                </span>
                                                <p style={{ margin: '8px 0 0 0', fontWeight: '600', fontSize: '1.1rem' }}>
                                                    ₹{order.amount}
                                                </p>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                                            <button
                                                className="btn btn-secondary"
                                                style={{ flex: 1, fontSize: '0.85rem', padding: '8px' }}
                                                onClick={() => handleViewOrder(order.id)}
                                            >
                                                📄 View Details
                                            </button>
                                            <button
                                                className="btn btn-secondary"
                                                style={{ flex: 1, fontSize: '0.85rem', padding: '8px' }}
                                                onClick={() => handleTrackOrder(order.id)}
                                            >
                                                📍 Track Order
                                            </button>
                                            {(order.status === 'Pending' || order.status === 'Confirmed') && (
                                                <button
                                                    className="btn btn-secondary"
                                                    style={{ flex: 1, fontSize: '0.85rem', padding: '8px', color: '#000' }}
                                                    onClick={() => handleEditOrder(order.id)}
                                                >
                                                    ✏️ Edit Details
                                                </button>
                                            )}
                                            {order.status !== 'Completed' && order.status !== 'Cancelled' && (
                                                <button
                                                    className="btn btn-secondary"
                                                    style={{ flex: 1, fontSize: '0.85rem', padding: '8px', color: '#dc2626' }}
                                                    onClick={() => handleCancelOrder(order.id)}
                                                >
                                                    ✖ Cancel
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'requirements' && (
                            <div>
                                <h2 className="mb-4">Buyer Requirements</h2>
                                <div className="card mb-4">
                                    <h4>Need 500kg Onions</h4>
                                    <p>Buyer: BigBasket • Location: Mumbai</p>
                                    <p className="text-primary">Expected Price: ₹15/kg</p>
                                    <button className="btn btn-secondary mt-4">Contact Buyer</button>
                                </div>
                                <div className="card">
                                    <h4>Need 100 Quintal Cotton</h4>
                                    <p>Buyer: Textile Co • Location: Surat</p>
                                    <p className="text-primary">Expected Price: ₹5800/Qtl</p>
                                    <button className="btn btn-secondary mt-4">Contact Buyer</button>
                                </div>
                            </div>
                        )}
                    </section>
                </div>
            </div>

            {/* Camera Modal */}
            {showCamera && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.9)',
                    zIndex: 9999,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <video
                        id="cameraVideo"
                        autoPlay
                        playsInline
                        style={{
                            maxWidth: '90%',
                            maxHeight: '70vh',
                            borderRadius: '12px'
                        }}
                    />
                    <div style={{ marginTop: '20px', display: 'flex', gap: '15px' }}>
                        <button
                            onClick={capturePhoto}
                            className="btn btn-primary"
                            style={{ fontSize: '1.2rem', padding: '12px 30px' }}
                        >
                            📸 Capture
                        </button>
                        <button
                            onClick={closeCamera}
                            className="btn btn-secondary"
                            style={{ fontSize: '1.2rem', padding: '12px 30px' }}
                        >
                            ✖ Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* View Order Details Modal */}
            {showViewModal && selectedOrder && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 10000
                }}>
                    <div style={{
                        background: 'white',
                        borderRadius: '12px',
                        padding: '30px',
                        maxWidth: '500px',
                        width: '90%',
                        maxHeight: '80vh',
                        overflow: 'auto'
                    }}>
                        <h2 style={{ marginBottom: '20px', color: '#2E7D32' }}>📦 Order Details</h2>
                        <div style={{ marginBottom: '15px' }}>
                            <p style={{ margin: '8px 0', fontSize: '0.9rem', color: '#666' }}>
                                <strong>Order ID:</strong> #{selectedOrder.id}
                            </p>
                            <p style={{ margin: '8px 0', fontSize: '0.9rem', color: '#666' }}>
                                <strong>Crop:</strong> {selectedOrder.crop}
                            </p>
                            <p style={{ margin: '8px 0', fontSize: '0.9rem', color: '#666' }}>
                                <strong>Quantity:</strong> {selectedOrder.quantity}
                            </p>
                            <p style={{ margin: '8px 0', fontSize: '0.9rem', color: '#666' }}>
                                <strong>Buyer:</strong> {selectedOrder.buyer}
                            </p>
                            <p style={{ margin: '8px 0', fontSize: '0.9rem', color: '#666' }}>
                                <strong>Status:</strong> <span style={{
                                    padding: '2px 8px',
                                    borderRadius: '8px',
                                    background: selectedOrder.status === 'Completed' ? '#d4edda' :
                                        selectedOrder.status === 'Cancelled' ? '#f8d7da' :
                                            selectedOrder.status === 'Shipped' ? '#d1ecf1' : '#fff3cd',
                                    color: selectedOrder.status === 'Completed' ? '#155724' :
                                        selectedOrder.status === 'Cancelled' ? '#721c24' :
                                            selectedOrder.status === 'Shipped' ? '#0c5460' : '#856404'
                                }}>{selectedOrder.status}</span>
                            </p>
                            <p style={{ margin: '8px 0', fontSize: '0.9rem', color: '#666' }}>
                                <strong>Date:</strong> {selectedOrder.date}
                            </p>
                            <p style={{ margin: '8px 0', fontSize: '0.9rem', color: '#666' }}>
                                <strong>Amount:</strong> ₹{selectedOrder.amount}
                            </p>
                            <p style={{ margin: '8px 0', fontSize: '0.9rem', color: '#666' }}>
                                <strong>Delivery Address:</strong> {selectedOrder.address}
                            </p>
                            <p style={{ margin: '8px 0', fontSize: '0.9rem', color: '#666' }}>
                                <strong>Contact Phone:</strong> {selectedOrder.phone}
                            </p>
                        </div>
                        <button
                            className="btn btn-primary"
                            onClick={() => setShowViewModal(false)}
                            style={{ width: '100%', marginTop: '10px' }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* Edit Order Details Modal */}
            {showEditModal && selectedOrder && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 10000
                }}>
                    <div style={{
                        background: 'white',
                        borderRadius: '12px',
                        padding: '30px',
                        maxWidth: '500px',
                        width: '90%'
                    }}>
                        <h2 style={{ marginBottom: '20px', color: '#2563eb' }}>✏️ Edit Order Details</h2>
                        <p style={{ marginBottom: '20px', fontSize: '0.9rem', color: '#666' }}>
                            Order #{selectedOrder.id} - {selectedOrder.crop}
                        </p>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                                📍 Delivery Address
                            </label>
                            <textarea
                                value={editForm.address}
                                onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                                style={{
                                    width: '100%',
                                    padding: '10px',
                                    borderRadius: '8px',
                                    border: '1px solid #ddd',
                                    fontSize: '0.95rem',
                                    minHeight: '80px'
                                }}
                                placeholder="Enter delivery address"
                            />
                        </div>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>
                                📱 Contact Phone
                            </label>
                            <input
                                type="tel"
                                value={editForm.phone}
                                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                style={{
                                    width: '100%',
                                    padding: '10px',
                                    borderRadius: '8px',
                                    border: '1px solid #ddd',
                                    fontSize: '0.95rem'
                                }}
                                placeholder="+91 XXXXX XXXXX"
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button
                                className="btn btn-secondary"
                                onClick={() => setShowEditModal(false)}
                                style={{ flex: 1 }}
                            >
                                Cancel
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={saveEditOrder}
                                style={{ flex: 1 }}
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Cancel Order Confirmation Modal */}
            {showCancelModal && selectedOrder && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 10000
                }}>
                    <div style={{
                        background: 'white',
                        borderRadius: '12px',
                        padding: '30px',
                        maxWidth: '450px',
                        width: '90%'
                    }}>
                        <h2 style={{ marginBottom: '15px', color: '#dc2626' }}>⚠️ Cancel Order</h2>
                        <p style={{ marginBottom: '20px', fontSize: '0.95rem', color: '#666' }}>
                            Are you sure you want to cancel this order?
                        </p>
                        <div style={{ background: '#f9fafb', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
                            <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>
                                <strong>Order ID:</strong> #{selectedOrder.id}
                            </p>
                            <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>
                                <strong>Crop:</strong> {selectedOrder.quantity} {selectedOrder.crop}
                            </p>
                            <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>
                                <strong>Buyer:</strong> {selectedOrder.buyer}
                            </p>
                            <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>
                                <strong>Amount:</strong> ₹{selectedOrder.amount}
                            </p>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: '#dc2626', marginBottom: '20px' }}>
                            ⚠️ This action cannot be undone.
                        </p>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button
                                className="btn btn-secondary"
                                onClick={() => setShowCancelModal(false)}
                                style={{ flex: 1 }}
                            >
                                Keep Order
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={confirmCancelOrder}
                                style={{ flex: 1, background: '#dc2626' }}
                            >
                                Yes, Cancel Order
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </main>
    );
}
