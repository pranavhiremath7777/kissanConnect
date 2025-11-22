"use client";
import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function AITools() {
    const [activeTool, setActiveTool] = useState('prediction');
    const [gradingResult, setGradingResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleGrading = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setGradingResult({
                grade: 'A',
                quality: 'Premium',
                confidence: '98%',
                details: 'Uniform size, good color, no defects.'
            });
            setLoading(false);
        }, 2000);
    };

    return (
        <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <div className="container" style={{ padding: '40px 20px' }}>
                <h1 className="mb-4">🧠 AI Agriculture Tools</h1>

                <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                    <div
                        className="card"
                        style={{ flex: 1, cursor: 'pointer', border: activeTool === 'prediction' ? '2px solid var(--primary)' : '1px solid #eee' }}
                        onClick={() => setActiveTool('prediction')}
                    >
                        <h3>📈 Price Prediction</h3>
                        <p>Forecast future crop prices using AI.</p>
                    </div>
                    <div
                        className="card"
                        style={{ flex: 1, cursor: 'pointer', border: activeTool === 'grading' ? '2px solid var(--primary)' : '1px solid #eee' }}
                        onClick={() => setActiveTool('grading')}
                    >
                        <h3>🔍 Crop Grading</h3>
                        <p>Analyze crop quality from images.</p>
                    </div>
                </div>

                <div className="card">
                    {activeTool === 'prediction' ? (
                        <div>
                            <h2 className="mb-4">Wheat Price Forecast (Next 6 Months)</h2>
                            <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', gap: '20px', padding: '20px', border: '1px solid #eee', borderRadius: '8px' }}>
                                {/* Mock Graph Bars */}
                                {[2200, 2300, 2250, 2400, 2550, 2600].map((price, i) => (
                                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                        <div style={{ width: '100%', height: `${(price / 3000) * 100}%`, background: 'var(--primary-light)', borderRadius: '4px 4px 0 0', position: 'relative' }}>
                                            <span style={{ position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', fontWeight: 'bold' }}>₹{price}</span>
                                        </div>
                                        <span style={{ marginTop: '10px', color: '#666' }}>{['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'][i]}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-4 text-muted">AI Analysis: Prices are expected to rise by 15% in April due to high demand.</p>
                        </div>
                    ) : (
                        <div>
                            <h2 className="mb-4">Smart Crop Grading</h2>
                            <div style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
                                {!gradingResult && !loading && (
                                    <form onSubmit={handleGrading} style={{ border: '2px dashed #ccc', padding: '40px', borderRadius: '8px' }}>
                                        <p className="mb-4">Upload a photo of your crop (e.g. Apple, Tomato)</p>
                                        <input type="file" accept="image/*" required style={{ marginBottom: '20px' }} />
                                        <br />
                                        <button type="submit" className="btn btn-primary">Analyze Quality</button>
                                    </form>
                                )}

                                {loading && (
                                    <div style={{ padding: '40px' }}>
                                        <h3>🤖 AI is analyzing your crop...</h3>
                                        <p>Checking size, color, and defects.</p>
                                    </div>
                                )}

                                {gradingResult && (
                                    <div style={{ background: '#f0f9f0', padding: '30px', borderRadius: '8px' }}>
                                        <div style={{ fontSize: '4rem', marginBottom: '10px' }}>🏆</div>
                                        <h2 style={{ color: 'var(--primary)' }}>Grade {gradingResult.grade}</h2>
                                        <h3>{gradingResult.quality}</h3>
                                        <p>Confidence: {gradingResult.confidence}</p>
                                        <p className="mt-4"><strong>Analysis:</strong> {gradingResult.details}</p>
                                        <button
                                            className="btn btn-secondary mt-4"
                                            onClick={() => setGradingResult(null)}
                                        >
                                            Analyze Another
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </main>
    );
}
