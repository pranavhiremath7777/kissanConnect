"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './Navbar.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [showAIDropdown, setShowAIDropdown] = useState(false);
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

        // Initialize Google Translate
        window.googleTranslateElementInit = () => {
            new window.google.translate.TranslateElement({
                pageLanguage: 'en',
                includedLanguages: 'en,hi,bn,mr,te,ta,gu,ur,kn,or,ml,pa,as',
                autoDisplay: false
            }, 'google_translate_element');
        };

        // Load Google Translate Script
        const script = document.createElement('script');
        script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        script.async = true;
        document.body.appendChild(script);
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        setUser(null);
        router.push('/');
    };

    const handleLanguageClick = (langCode) => {
        const select = document.querySelector('.goog-te-combo');
        if (select) {
            select.value = langCode;
            select.dispatchEvent(new Event('change'));
        }
    };

    const languages = [
        { name: 'English', code: 'en' },
        { name: 'Hindi', code: 'hi' },
        { name: 'Bengali', code: 'bn' },
        { name: 'Marathi', code: 'mr' },
        { name: 'Telugu', code: 'te' },
        { name: 'Tamil', code: 'ta' },
        { name: 'Gujarati', code: 'gu' },
        { name: 'Urdu', code: 'ur' },
        { name: 'Kannada', code: 'kn' },
        { name: 'Odia', code: 'or' },
        { name: 'Malayalam', code: 'ml' },
        { name: 'Punjabi', code: 'pa' },
        { name: 'Assamese', code: 'as' }
    ];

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
                    {user && user.role === 'farmer' && (
                        <Link href="/ai-features" className={styles.link} onClick={() => setIsOpen(false)}>🤖 AI Features</Link>
                    )}

                    {/* Settings Dropdown */}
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

                                    <div style={{ padding: '10px 15px', borderTop: '1px solid #eee' }}>
                                        <p style={{ margin: '0 0 8px 0', fontSize: '0.85rem', color: '#666', fontWeight: '600' }}>Select Language</p>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px' }}>
                                            {languages.map((lang) => (
                                                <button
                                                    key={lang.code}
                                                    onClick={() => handleLanguageClick(lang.code)}
                                                    style={{
                                                        background: 'none',
                                                        border: '1px solid #eee',
                                                        borderRadius: '4px',
                                                        padding: '4px',
                                                        fontSize: '0.8rem',
                                                        cursor: 'pointer',
                                                        textAlign: 'left',
                                                        color: '#333'
                                                    }}
                                                >
                                                    {lang.name}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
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
            <div id="google_translate_element" style={{ position: 'absolute', top: '-9999px', left: '-9999px', height: 0, width: 0, overflow: 'hidden' }}></div>
        </nav>
    );
}
