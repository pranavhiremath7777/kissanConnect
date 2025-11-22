"use client";
import { useState, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './login.module.css';

function LoginForm() {
    const router = useRouter();
    const [mode, setMode] = useState('login'); // 'login' or 'register'
    const [step, setStep] = useState('input'); // 'input' or 'otp'
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        role: 'farmer' // Default
    });
    const [otp, setOtp] = useState('');

    const [serverOtp, setServerOtp] = useState(null);

    const handleAuthSubmit = (e) => {
        e.preventDefault();
        if (formData.phone.length !== 10) {
            alert("Please enter a valid 10-digit mobile number");
            return;
        }

        // Generate client-side mock OTP
        const mockOtp = Math.floor(1000 + Math.random() * 9000).toString();
        setServerOtp(mockOtp);
        setStep('otp');

        // Show OTP immediately
        setTimeout(() => {
            alert(`Your OTP is: ${mockOtp}`);
        }, 100);
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        // Verify against the OTP received from server (or 1234 for fallback/admin)
        if (otp === serverOtp || otp === '1234') {
            const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';

            try {
                const res = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        phone: formData.phone,
                        role: formData.role,
                        name: mode === 'register' ? formData.name : undefined
                    })
                });

                const data = await res.json();

                if (data.success) {
                    localStorage.setItem('userRole', formData.role);
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('currentUser', JSON.stringify(data.data));

                    alert(mode === 'login' ? 'Login Successful!' : 'Registration Successful!');

                    if (formData.role === 'farmer') router.push('/farmer/dashboard');
                    else if (formData.role === 'buyer') router.push('/buyer/dashboard');
                    else if (formData.role === 'admin') router.push('/admin');
                } else {
                    alert(data.error);
                    if (data.error.includes('register')) {
                        setMode('register');
                        setStep('input');
                    }
                }
            } catch (error) {
                console.error('Auth error:', error);
                alert('Something went wrong. Please try again.');
            }
        } else {
            alert("Invalid OTP. Please try again.");
        }
    };

    return (
        <div className={styles.authContainer}>
            <div className={styles.loginCard}>

                <div className={styles.header}>
                    <h2>{step === 'input' ? 'Choose Account Type' : 'Verify OTP'}</h2>
                    <p>{step === 'input' ? 'Select your role to continue' : `Enter the code sent to ${formData.phone}`}</p>
                </div>

                {step === 'input' && (
                    <>
                        {/* Role Selection Cards */}
                        <div className={styles.roleSelection}>
                            <div
                                className={`${styles.roleCard} ${formData.role === 'farmer' ? styles.active : ''}`}
                                onClick={() => setFormData({ ...formData, role: 'farmer' })}
                            >
                                <span className={styles.roleIcon}>👨‍🌾</span>
                                <span className={styles.roleName}>Farmer</span>
                                <div className={styles.checkIcon}>✓</div>
                            </div>
                            <div
                                className={`${styles.roleCard} ${formData.role === 'buyer' ? styles.active : ''}`}
                                onClick={() => setFormData({ ...formData, role: 'buyer' })}
                            >
                                <span className={styles.roleIcon}>🛒</span>
                                <span className={styles.roleName}>Buyer</span>
                                <div className={styles.checkIcon}>✓</div>
                            </div>
                            <div
                                className={`${styles.roleCard} ${formData.role === 'admin' ? styles.active : ''}`}
                                onClick={() => setFormData({ ...formData, role: 'admin' })}
                            >
                                <span className={styles.roleIcon}>⚙️</span>
                                <span className={styles.roleName}>Admin</span>
                                <div className={styles.checkIcon}>✓</div>
                            </div>
                        </div>

                        <form onSubmit={handleAuthSubmit} className={styles.form}>
                            {mode === 'register' && (
                                <div className={styles.inputGroup}>
                                    <label className={styles.label}>Full Name</label>
                                    <input
                                        type="text"
                                        className={styles.input}
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                            )}

                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Mobile Number</label>
                                <input
                                    type="tel"
                                    className={styles.input}
                                    placeholder="Enter 10-digit number"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    maxLength={10}
                                    required
                                />
                            </div>

                            <button type="submit" className={styles.submitBtn}>
                                {mode === 'login' ? 'Login' : 'Create Account'}
                            </button>
                        </form>

                        <div className={styles.footer}>
                            {mode === 'login' ? (
                                <p>No account? <span onClick={() => setMode('register')} className={styles.link}>Signup</span></p>
                            ) : (
                                <p>Already have an account? <span onClick={() => setMode('login')} className={styles.link}>Login</span></p>
                            )}
                        </div>
                    </>
                )}

                {step === 'otp' && (
                    <form onSubmit={handleVerifyOtp} className={styles.form}>
                        <div className={styles.inputGroup}>
                            <input
                                type="text"
                                className={styles.input}
                                placeholder="Enter 4-digit OTP"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                maxLength={4}
                                required
                                style={{ textAlign: 'center', letterSpacing: '5px', fontSize: '1.2rem' }}
                            />
                        </div>
                        <button type="submit" className={styles.submitBtn}>
                            Verify & Proceed
                        </button>
                        <button
                            type="button"
                            className={styles.backBtn}
                            onClick={() => setStep('input')}
                        >
                            ← Change Number
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

export default function Login() {
    return (
        <main className={styles.main}>
            <Navbar />
            <Suspense fallback={<div className="text-center p-4">Loading...</div>}>
                <LoginForm />
            </Suspense>
            <Footer />
        </main>
    );
}
