import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div className="hero" style={{ textAlign: 'center' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h1 style={{
                        fontSize: '3.5rem',
                        fontWeight: '800',
                        marginBottom: '1.5rem',
                        lineHeight: '1.1',
                        background: 'linear-gradient(to right, var(--primary-dark), var(--primary-light))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Move Fast with Confidence
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem', lineHeight: '1.6' }}>
                        Your premium transport solution. Book vehicles, manage routes, and travel in style with our verified fleet and professional drivers.
                    </p>
                    <div className="cta-container">
                        <Link to="/signup" className="btn btn-primary btn-lg">Get Started Now</Link>
                        <Link to="/vehicles" className="btn btn-secondary btn-lg">View Our Fleet</Link>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2rem', color: 'var(--secondary)' }}>Why Choose Us?</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{
                        width: '3rem', height: '3rem', backgroundColor: '#eff6ff', color: 'var(--primary)',
                        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 1.5rem auto'
                    }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                    </div>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--secondary)' }}>Premium Fleet</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Top of the line vehicles for your comfort. From luxury sedans to spacious buses, we have it all.</p>
                </div>

                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{
                        width: '3rem', height: '3rem', backgroundColor: '#f0fdf4', color: 'var(--success)',
                        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 1.5rem auto'
                    }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                    </div>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--secondary)' }}>Reliable Service</h3>
                    <p style={{ color: 'var(--text-muted)' }}>On time, every time. Verified drivers, real-time tracking, and guaranteed satisfaction.</p>
                </div>

                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{
                        width: '3rem', height: '3rem', backgroundColor: '#fef2f2', color: 'var(--danger)',
                        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 1.5rem auto'
                    }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                    </div>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--secondary)' }}>Safe & Secure</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Your safety is our priority. 24/7 customer support and round-the-clock emergency assistance.</p>
                </div>
            </div>
        </div>
    );
}
