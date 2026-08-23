"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './Navbar.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);
    const router = useRouter();
    const { language, setLanguage, t } = useLanguage();

    useEffect(() => {
        // Check if user is logged in
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (isLoggedIn && currentUser) {
            setUser(currentUser);
        }
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        setUser(null);
        router.push('/');
    };


    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    🌱 KisanConnect
                </Link>

                <div className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
                    <Link href="/marketplace" className={styles.link} onClick={() => setIsOpen(false)}>{t('marketplace')}</Link>
                    <Link href="/mandi" className={styles.link} onClick={() => setIsOpen(false)}>{t('mandi')}</Link>
                    <Link href="/weather" className={styles.link} onClick={() => setIsOpen(false)}>{t('weather')}</Link>
                    <Link href="/transport" className={styles.link} onClick={() => setIsOpen(false)}>{t('transport')}</Link>

                    <div className={styles.dropdown}>
                        <button
                            className={styles.link}
                            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                            onClick={() => setShowSettingsDropdown(!showSettingsDropdown)}
                        >
                            ⚙️ Settings
                        </button>
                        {showSettingsDropdown && (
                            <>
                                <div
                                    style={{
                                        position: 'fixed',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        zIndex: 999
                                    }}
                                    onClick={() => setShowSettingsDropdown(false)}
                                />
                                <div className={styles.dropdownMenu}>
                                    <Link href="/contact" className={styles.dropdownItem} onClick={() => { setIsOpen(false); setShowSettingsDropdown(false); }}>
                                        📧 Contact Us
                                    </Link>
                                    <Link href="/about" className={styles.dropdownItem} onClick={() => { setIsOpen(false); setShowSettingsDropdown(false); }}>
                                        ℹ️ About Us
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>

                    <div className={styles.authButtons}>
                        {user ? (
                            <div className={styles.userProfile}>
                                <Link
                                    href={user.role === 'farmer' ? '/farmer/dashboard' : user.role === 'admin' ? '/admin' : '/buyer/dashboard'}
                                    className={styles.userName}
                                    style={{ textDecoration: 'none', cursor: 'pointer' }}
                                >
                                    👤 {user.name}
                                </Link>
                                <button onClick={handleLogout} className={styles.logoutBtn}>Logout</button>
                            </div>
                        ) : (
                            <Link href="/login" className={styles.loginBtn} onClick={() => setIsOpen(false)}>Login</Link>
                        )}
                    </div>
                </div>

                <div className={styles.hamburger} onClick={() => setIsOpen(!isOpen)}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </nav>
    );
}
