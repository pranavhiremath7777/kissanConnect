"use client";
import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './weather.module.css';

export default function Weather() {
    const [selectedAlert, setSelectedAlert] = useState(null);
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedLocation, setSelectedLocation] = useState('pune');

    // Indian cities with coordinates
    const indianLocations = {
        pune: { name: 'Pune, Maharashtra', lat: 18.5204, lon: 73.8567 },
        mumbai: { name: 'Mumbai, Maharashtra', lat: 19.0760, lon: 72.8777 },
        delhi: { name: 'Delhi', lat: 28.6139, lon: 77.2090 },
        bangalore: { name: 'Bangalore, Karnataka', lat: 12.9716, lon: 77.5946 },
        chennai: { name: 'Chennai, Tamil Nadu', lat: 13.0827, lon: 80.2707 },
        kolkata: { name: 'Kolkata, West Bengal', lat: 22.5726, lon: 88.3639 },
        hyderabad: { name: 'Hyderabad, Telangana', lat: 17.3850, lon: 78.4867 },
        ahmedabad: { name: 'Ahmedabad, Gujarat', lat: 23.0225, lon: 72.5714 },
        jaipur: { name: 'Jaipur, Rajasthan', lat: 26.9124, lon: 75.7873 },
        lucknow: { name: 'Lucknow, Uttar Pradesh', lat: 26.8467, lon: 80.9462 },
        chandigarh: { name: 'Chandigarh', lat: 30.7333, lon: 76.7794 },
        bhopal: { name: 'Bhopal, Madhya Pradesh', lat: 23.2599, lon: 77.4126 },
        patna: { name: 'Patna, Bihar', lat: 25.5941, lon: 85.1376 },
        nagpur: { name: 'Nagpur, Maharashtra', lat: 21.1458, lon: 79.0882 },
        indore: { name: 'Indore, Madhya Pradesh', lat: 22.7196, lon: 75.8577 }
    };

    // Fetch real weather data
    useEffect(() => {
        async function fetchWeather() {
            setLoading(true);
            setError(null);
            try {
                const location = indianLocations[selectedLocation];
                const response = await fetch(`/api/weather?latitude=${location.lat}&longitude=${location.lon}`);
                const result = await response.json();

                if (result.success && result.data) {
                    setWeatherData(result.data);
                } else {
                    setError('Failed to fetch weather data');
                }
            } catch (err) {
                console.error('Weather fetch error:', err);
                setError('Unable to load weather data');
            } finally {
                setLoading(false);
            }
        }
        fetchWeather();
    }, [selectedLocation]);

    const alerts = [
        {
            id: 1,
            type: 'warning',
            severity: 'high',
            title: 'Heavy Rainfall Warning',
            message: 'Heavy rainfall expected in the next 48 hours. Farmers are advised to postpone harvesting activities.',
            icon: '🌧️',
            validUntil: '23 Nov 2025, 6:00 PM',
            recommendations: [
                'Postpone harvesting of mature crops',
                'Ensure proper drainage in fields',
                'Protect stored grains from moisture',
                'Check irrigation channels for blockages'
            ]
        },
        {
            id: 2,
            type: 'advisory',
            severity: 'medium',
            title: 'High Temperature Alert',
            message: 'Temperature expected to rise above 35°C. Take precautions for heat-sensitive crops.',
            icon: '🌡️',
            validUntil: '22 Nov 2025, 8:00 PM',
            recommendations: [
                'Increase irrigation frequency',
                'Apply mulch to retain soil moisture',
                'Provide shade for sensitive plants',
                'Avoid spraying pesticides during peak heat'
            ]
        },
        {
            id: 3,
            type: 'info',
            severity: 'low',
            title: 'Favorable Sowing Conditions',
            message: 'Weather conditions are ideal for sowing winter crops in the next 5 days.',
            icon: '🌱',
            validUntil: '26 Nov 2025, 6:00 AM',
            recommendations: [
                'Prepare soil for winter crop sowing',
                'Check seed quality and availability',
                'Plan irrigation schedule',
                'Apply basal fertilizers'
            ]
        }
    ];

    // Helper function to convert Kelvin to Celsius
    const kelvinToCelsius = (kelvin) => Math.round(kelvin - 273.15);

    // Helper function to get weather icon
    const getWeatherIcon = (description) => {
        const desc = description?.toLowerCase() || '';
        if (desc.includes('rain')) return '🌧️';
        if (desc.includes('cloud')) return '⛅';
        if (desc.includes('clear') || desc.includes('sun')) return '☀️';
        if (desc.includes('storm')) return '⛈️';
        if (desc.includes('snow')) return '❄️';
        return '🌤️';
    };

    return (
        <main className={styles.main}>
            <Navbar />
            <div className="container">
                <h1 className={styles.pageTitle}>🌦️ Weather Forecast</h1>

                {/* Location Selector */}
                <div style={{ marginBottom: '30px', textAlign: 'center' }}>
                    <label style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        marginRight: '15px',
                        color: '#1f2937'
                    }}>
                        📍 Select Location:
                    </label>
                    <select
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        style={{
                            padding: '12px 20px',
                            fontSize: '15px',
                            borderRadius: '10px',
                            border: '2px solid #10b981',
                            background: 'white',
                            cursor: 'pointer',
                            fontWeight: '500',
                            minWidth: '250px',
                            boxShadow: '0 2px 8px rgba(16, 185, 129, 0.1)'
                        }}
                    >
                        {Object.entries(indianLocations).map(([key, location]) => (
                            <option key={key} value={key}>{location.name}</option>
                        ))}
                    </select>
                </div>

                {/* Weather Alerts Section */}
                <div className={styles.alertsSection}>
                    <h2 className={styles.sectionTitle}>⚠️ Weather Alerts & Advisories</h2>
                    <div className={styles.alertsGrid}>
                        {alerts.map(alert => (
                            <div
                                key={alert.id}
                                className={`${styles.alertCard} ${styles[alert.type]}`}
                                onClick={() => setSelectedAlert(alert)}
                            >
                                <div className={styles.alertHeader}>
                                    <span className={styles.alertIcon}>{alert.icon}</span>
                                    <div className={styles.alertBadge}>
                                        {alert.severity === 'high' && '🔴 High'}
                                        {alert.severity === 'medium' && '🟡 Medium'}
                                        {alert.severity === 'low' && '🟢 Low'}
                                    </div>
                                </div>
                                <h3 className={styles.alertTitle}>{alert.title}</h3>
                                <p className={styles.alertMessage}>{alert.message}</p>
                                <div className={styles.alertFooter}>
                                    <span className={styles.validUntil}>Valid until: {alert.validUntil}</span>
                                    <button className={styles.viewDetailsBtn}>View Details →</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Alert Details Modal */}
                {selectedAlert && (
                    <div className={styles.modal} onClick={() => setSelectedAlert(null)}>
                        <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                            <button className={styles.closeBtn} onClick={() => setSelectedAlert(null)}>×</button>
                            <div className={styles.modalHeader}>
                                <span className={styles.modalIcon}>{selectedAlert.icon}</span>
                                <h2>{selectedAlert.title}</h2>
                            </div>
                            <p className={styles.modalMessage}>{selectedAlert.message}</p>
                            <div className={styles.recommendations}>
                                <h3>📋 Recommended Actions:</h3>
                                <ul>
                                    {selectedAlert.recommendations.map((rec, idx) => (
                                        <li key={idx}>{rec}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className={styles.modalFooter}>
                                <span>Valid until: {selectedAlert.validUntil}</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Current Weather - Real API Data */}
                <div className={styles.currentWeather}>
                    <h2 className={styles.sectionTitle}>Current Weather - {indianLocations[selectedLocation].name}</h2>
                    {loading ? (
                        <div className={styles.weatherCard}>
                            <p style={{ textAlign: 'center', padding: '40px' }}>Loading weather data...</p>
                        </div>
                    ) : error ? (
                        <div className={styles.weatherCard}>
                            <p style={{ textAlign: 'center', padding: '40px', color: '#e74c3c' }}>{error}</p>
                        </div>
                    ) : weatherData?.list?.[0] ? (
                        <div className={styles.weatherCard}>
                            <div className={styles.weatherMain}>
                                <h2>{indianLocations[selectedLocation].name}</h2>
                                <div className={styles.temperature}>
                                    {kelvinToCelsius(weatherData.list[0].main.temp)}°C
                                </div>
                                <p className={styles.condition}>
                                    {getWeatherIcon(weatherData.list[0].weather[0].description)} {weatherData.list[0].weather[0].description}
                                </p>
                            </div>

                            <div className={styles.weatherDetails}>
                                <div className={styles.detailItem}>
                                    <p className={styles.detailLabel}>Humidity</p>
                                    <h3>{weatherData.list[0].main.humidity}%</h3>
                                </div>
                                <div className={styles.detailItem}>
                                    <p className={styles.detailLabel}>Wind Speed</p>
                                    <h3>{weatherData.list[0].wind.speed} m/s</h3>
                                </div>
                                <div className={styles.detailItem}>
                                    <p className={styles.detailLabel}>Feels Like</p>
                                    <h3>{kelvinToCelsius(weatherData.list[0].main.feels_like)}°C</h3>
                                </div>
                                <div className={styles.detailItem}>
                                    <p className={styles.detailLabel}>Pressure</p>
                                    <h3>{weatherData.list[0].main.pressure} hPa</h3>
                                </div>
                            </div>
                        </div>
                    ) : null}
                </div>

                {/* 5-Day Forecast - Real API Data */}
                <div className={styles.forecastSection}>
                    <h2 className={styles.sectionTitle}>5-Day Forecast</h2>
                    <div className={styles.forecastGrid}>
                        {weatherData?.list?.slice(0, 5).map((forecast, i) => {
                            const date = new Date(forecast.dt * 1000);
                            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });

                            return (
                                <div key={i} className={styles.forecastCard}>
                                    <p className={styles.dayLabel}>{dayName}</p>
                                    <div className={styles.weatherIcon}>
                                        {getWeatherIcon(forecast.weather[0].description)}
                                    </div>
                                    <p className={styles.forecastTemp}>
                                        <strong>{kelvinToCelsius(forecast.main.temp)}°C</strong>
                                    </p>
                                    <p className={styles.forecastCondition}>
                                        {forecast.weather[0].description}
                                    </p>
                                    <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '5px' }}>
                                        💧 {forecast.main.humidity}%
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
