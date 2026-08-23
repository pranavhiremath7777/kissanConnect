import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContent}`}>
                <div className={styles.column}>
                    <h3>🌱 KisanConnect</h3>
                    <p>Connecting Farmers & Buyers directly. No middlemen, better prices.</p>
                </div>
                <div className={styles.column}>
                    <h4>Quick Links</h4>
                    <Link href="/marketplace">Marketplace</Link>
                    <Link href="/mandi">Mandi Prices</Link>
                    <Link href="/weather">Weather Info</Link>
                </div>
                <div className={styles.column}>
                    <h4>Contact</h4>
                    <p>Support: +91 98765 43210</p>
                    <p>Email: help@kisanconnect.com</p>
                </div>
            </div>
            <div className={styles.copyright}>
                <p>© 2024 KisanConnect. All rights reserved.</p>
            </div>
        </footer>
    );
}
