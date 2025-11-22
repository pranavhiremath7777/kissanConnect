import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './ai.module.css';

export default function AIFeatures() {
    return (
        <main className={styles.main}>
            <Navbar />
            <div className="container">
                <div className={styles.hero}>
                    <h1>🤖 AI-Powered Features</h1>
                    <p>Intelligent tools to help farmers and buyers make better decisions</p>
                </div>

                <div className={styles.featureGrid}>
                    <div className="card">
                        <div className={styles.featureIcon}>📊</div>
                        <h3>Price Prediction</h3>
                        <p>AI-powered crop price forecasting based on market trends, weather patterns, and historical data.</p>
                        <Link href="/ai-features/price-prediction" className="btn btn-secondary">
                            Try Now
                        </Link>
                    </div>

                    <div className="card">
                        <div className={styles.featureIcon}>🌾</div>
                        <h3>Crop Quality Grading</h3>
                        <p>Upload crop images for instant AI-based quality assessment and grading recommendations.</p>
                        <Link href="/ai-features/quality-grading" className="btn btn-secondary">
                            Try Now
                        </Link>
                    </div>

                    <div className="card">
                        <div className={styles.featureIcon}>🌡️</div>
                        <h3>Crop Health Monitoring</h3>
                        <p>Detect diseases and pests early using AI image analysis to protect your crops.</p>
                        <Link href="/ai-features/health-monitoring" className="btn btn-secondary">
                            Try Now
                        </Link>
                    </div>

                    <div className="card">
                        <div className={styles.featureIcon}>💡</div>
                        <h3>Smart Recommendations</h3>
                        <p>Get personalized crop suggestions based on soil type, climate, and market demand.</p>
                        <Link href="/ai-features/recommendations" className="btn btn-secondary">
                            Try Now
                        </Link>
                    </div>

                    <div className="card">
                        <div className={styles.featureIcon}>📈</div>
                        <h3>Yield Prediction</h3>
                        <p>Estimate your crop yield using AI models trained on weather, soil, and farming practices.</p>
                        <Link href="/ai-features/yield-prediction" className="btn btn-secondary">
                            Try Now
                        </Link>
                    </div>

                    <div className="card">
                        <div className={styles.featureIcon}>🤝</div>
                        <h3>Smart Matching</h3>
                        <p>AI-powered buyer-seller matching based on preferences, location, and requirements.</p>
                        <Link href="/ai-features/smart-matching" className="btn btn-secondary">
                            Try Now
                        </Link>
                    </div>
                </div>

                <div className={styles.comingSoon}>
                    <h2>🚀 Coming Soon</h2>
                    <p>More AI features are in development to revolutionize agriculture</p>
                    <ul>
                        <li>Voice-based crop listing (for farmers with low literacy)</li>
                        <li>Multilingual chatbot support</li>
                        <li>Automated contract generation</li>
                        <li>Fraud detection system</li>
                    </ul>
                </div>
            </div>
            <Footer />
        </main>
    );
}
