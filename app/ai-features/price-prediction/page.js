"use client";
import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './prediction.module.css';

export default function PricePrediction() {
    const [formData, setFormData] = useState({
        crop: '',
        variety: '',
        location: '',
        date: ''
    });
    const [loading, setLoading] = useState(false);
    const [prediction, setPrediction] = useState(null);

    const crops = ['Rice', 'Wheat', 'Onion', 'Potato', 'Tomato', 'Cotton', 'Soybean', 'Sugarcane'];
    const locations = ['Pune, Maharashtra', 'Nashik, Maharashtra', 'Nagpur, Maharashtra', 'Indore, Madhya Pradesh', 'Bhopal, Madhya Pradesh', 'Karnal, Haryana', 'Ludhiana, Punjab'];

    const handlePredict = (e) => {
        e.preventDefault();
        setLoading(true);
        setPrediction(null);

        // Simulate AI processing time
        setTimeout(() => {
            const basePrice = Math.floor(Math.random() * 2000) + 1000;
            const trend = Math.random() > 0.5 ? 'up' : 'down';
            const change = Math.floor(Math.random() * 10) + 2;

            setPrediction({
                price: basePrice,
                trend: trend,
                change: change,
                confidence: 85 + Math.floor(Math.random() * 10),
                forecast: [
                    { day: 'Day 1', price: basePrice },
                    { day: 'Day 2', price: basePrice + (trend === 'up' ? 50 : -50) },
                    { day: 'Day 3', price: basePrice + (trend === 'up' ? 120 : -80) },
                    { day: 'Day 4', price: basePrice + (trend === 'up' ? 180 : -110) },
                    { day: 'Day 5', price: basePrice + (trend === 'up' ? 250 : -150) },
                ],
                factors: [
                    { name: 'Weather Conditions', impact: 'Positive', description: 'Favorable monsoon expected' },
                    { name: 'Market Demand', impact: 'High', description: 'Wedding season increasing demand' },
                    { name: 'Supply Chain', impact: 'Neutral', description: 'Normal transport availability' }
                ]
            });
            setLoading(false);
        }, 2000);
    };

    return (
        <main className={styles.main}>
            <Navbar />
            <div className="container">
                <div className={styles.header}>
                    <h1>📊 AI Price Predictor</h1>
                    <p>Forecast crop prices with advanced machine learning models</p>
                </div>

                <div className={styles.contentGrid}>
                    {/* Input Form */}
                    <div className={styles.formCard}>
                        <h2>Enter Details</h2>
                        <form onSubmit={handlePredict}>
                            <div className={styles.formGroup}>
                                <label>Select Crop</label>
                                <select
                                    required
                                    value={formData.crop}
                                    onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
                                    className={styles.select}
                                >
                                    <option value="">-- Select Crop --</option>
                                    {crops.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>

                            <div className={styles.formGroup}>
                                <label>Variety (Optional)</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Basmati, Sharbati"
                                    value={formData.variety}
                                    onChange={(e) => setFormData({ ...formData, variety: e.target.value })}
                                    className={styles.input}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label>Market / Location</label>
                                <select
                                    required
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    className={styles.select}
                                >
                                    <option value="">-- Select Location --</option>
                                    {locations.map(l => <option key={l} value={l}>{l}</option>)}
                                </select>
                            </div>

                            <div className={styles.formGroup}>
                                <label>Prediction Date</label>
                                <input
                                    type="date"
                                    required
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    className={styles.input}
                                />
                            </div>

                            <button type="submit" className={styles.predictBtn} disabled={loading}>
                                {loading ? 'Analyzing...' : '🔮 Predict Price'}
                            </button>
                        </form>
                    </div>

                    {/* Results Section */}
                    <div className={styles.resultSection}>
                        {loading ? (
                            <div className={styles.loadingState}>
                                <div className={styles.spinner}></div>
                                <p>Crunching market data...</p>
                                <p className={styles.subText}>Analyzing historical prices, weather patterns, and demand trends.</p>
                            </div>
                        ) : prediction ? (
                            <div className={styles.predictionCard}>
                                <div className={styles.predictionHeader}>
                                    <div>
                                        <h3>Predicted Price for {formData.crop}</h3>
                                        <p className={styles.locationText}>📍 {formData.location}</p>
                                    </div>
                                    <div className={styles.confidenceBadge}>
                                        🎯 {prediction.confidence}% Confidence
                                    </div>
                                </div>

                                <div className={styles.priceDisplay}>
                                    <span className={styles.currency}>₹</span>
                                    <span className={styles.price}>{prediction.price}</span>
                                    <span className={styles.unit}>/ Quintal</span>
                                    <span className={`${styles.trend} ${prediction.trend === 'up' ? styles.trendUp : styles.trendDown}`}>
                                        {prediction.trend === 'up' ? '▲' : '▼'} {prediction.change}%
                                    </span>
                                </div>

                                <div className={styles.chartContainer}>
                                    <h4>5-Day Forecast Trend</h4>
                                    <div className={styles.chart}>
                                        {prediction.forecast.map((day, index) => (
                                            <div key={index} className={styles.barGroup}>
                                                <div
                                                    className={styles.bar}
                                                    style={{ height: `${(day.price / (prediction.price + 300)) * 100}%` }}
                                                ></div>
                                                <span className={styles.dayLabel}>{day.day}</span>
                                                <span className={styles.priceLabel}>₹{day.price}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className={styles.factors}>
                                    <h4>Key Influencing Factors</h4>
                                    <div className={styles.factorGrid}>
                                        {prediction.factors.map((factor, idx) => (
                                            <div key={idx} className={styles.factorCard}>
                                                <div className={styles.factorHeader}>
                                                    <span className={styles.factorName}>{factor.name}</span>
                                                    <span className={`${styles.impactBadge} ${factor.impact === 'Positive' ? styles.impactPos :
                                                            factor.impact === 'High' ? styles.impactHigh : styles.impactNeu
                                                        }`}>
                                                        {factor.impact}
                                                    </span>
                                                </div>
                                                <p>{factor.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className={styles.placeholderState}>
                                <div className={styles.placeholderIcon}>🤖</div>
                                <h3>Ready to Predict</h3>
                                <p>Enter crop details and location to get AI-powered price forecasts.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
