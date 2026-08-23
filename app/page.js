import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { mandiPrices, weatherData } from '@/lib/data';
import styles from './page.module.css';

export default function Home() {
    return (
        <main className={styles.main}>
            <Navbar />

            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroContent}>
                        <h1>Connecting Farmers and Buyers <span className="text-primary">Directly</span></h1>
                        <p>Sell your crops at best prices. Buy fresh produce directly from farms. No middlemen.</p>
                        <div className={styles.heroButtons}>
                            <Link href="/login?mode=signup" className="btn btn-primary">Enrollment</Link>
                            <Link href="/marketplace" className="btn btn-accent">Explore Marketplace</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className={styles.section}>
                <div className="container">
                    <h2 className="text-center mb-4">How It Works</h2>
                    <div className={styles.stepsGrid}>
                        <div className={styles.stepCard}>
                            <div className={styles.stepIcon}>📝</div>
                            <h3>1. List Your Crop</h3>
                            <p>Farmers upload crop details, photos, and expected price.</p>
                        </div>
                        <div className={styles.stepCard}>
                            <div className={styles.stepIcon}>🤝</div>
                            <h3>2. Connect Directly</h3>
                            <p>Buyers contact farmers via chat or phone to negotiate.</p>
                        </div>
                        <div className={styles.stepCard}>
                            <div className={styles.stepIcon}>🚚</div>
                            <h3>3. Secure Deal</h3>
                            <p>Finalize the deal and arrange transport easily.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Widgets Section */}
            <section className={`${styles.section} ${styles.bgLight}`}>
                <div className="container">
                    <div className={styles.widgetGrid}>
                        {/* Weather Widget */}
                        <div className="card">
                            <h3>🌦️ Today&apos;s Weather</h3>
                            <div className={styles.weatherInfo}>
                                <div className={styles.temp}>{weatherData.temp}°C</div>
                                <div>
                                    <p><strong>{weatherData.location}</strong></p>
                                    <p>{weatherData.condition}</p>
                                    <p>Humidity: {weatherData.humidity}</p>
                                </div>
                            </div>
                            <Link href="/weather" className={styles.linkBtn}>View Full Forecast →</Link>
                        </div>

                        {/* Mandi Prices Widget */}
                        <div className="card">
                            <h3>📈 Mandi Rates (Live)</h3>
                            <table className={styles.priceTable}>
                                <thead>
                                    <tr>
                                        <th>Crop</th>
                                        <th>Price/Qtl</th>
                                        <th>Trend</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mandiPrices.slice(0, 3).map(item => (
                                        <tr key={item.id}>
                                            <td>{item.crop}</td>
                                            <td>₹{item.price}</td>
                                            <td style={{ color: item.trend === 'up' ? 'green' : 'red' }}>
                                                {item.trend === 'up' ? '▲' : '▼'} {item.change}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <Link href="/mandi" className={styles.linkBtn}>View All Prices →</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.cta}>
                <div className="container text-center">
                    <h2>Ready to Start Trading?</h2>
                    <p>Join thousands of farmers and buyers on KisanConnect today.</p>
                    <Link href="/login?mode=signup" className="btn btn-accent mt-4">Start Trading Now</Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
