import { useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function VerifyOTP() {
    const location = useLocation();
    const navigate = useNavigate();
    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const email = location.state?.email || "";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            await axios.post("http://localhost:8000/api/auth/verify-otp/", { email, otp_code: otp });
            navigate("/reset-password", { state: { email, otp_code: otp } });
        } catch (err) {
            console.error(err);
            setError("Invalid OTP code. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (!email) {
        return (
            <div className="container" style={{ marginTop: '4rem', textAlign: 'center' }}>
                <div className="card" style={{ maxWidth: '400px', margin: '0 auto' }}>
                    <h2>Access Denied</h2>
                    <p>Please initiate the process from the forgot password page.</p>
                    <Link to="/forgot-password" className="btn btn-primary btn-block">Go Back</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="split-screen">
            {/* Left Side */}
            <div className="split-left">
                <div className="brand-showcase">
                    <h1 className="brand-title">Identity<br />Verification</h1>
                    <p className="brand-subtitle">
                        Security is our priority. Please enter the verification code sent to your email
                        to verify your identity.
                    </p>
                    <div className="feature-list">
                        <div className="feature-item">
                            <div className="feature-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                            </div>
                            <span>Encrypted Communication</span>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                            </div>
                            <span>Two-Factor Authentication</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side */}
            <div className="split-right">
                <div className="auth-wrapper">
                    <div className="auth-header">
                        <h2 className="auth-title">Verify OTP</h2>
                        <p className="auth-subtitle">Code sent to <strong>{email}</strong></p>
                    </div>

                    {error && (
                        <div style={{
                            backgroundColor: '#fee2e2',
                            color: '#ef4444',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            marginBottom: '1.5rem',
                            fontSize: '0.875rem',
                            textAlign: 'center'
                        }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Verification Code</label>
                            <div className="input-group">
                                <div className="input-icon-wrapper">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" /></svg>
                                </div>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Enter 6-digit code"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    maxLength="6"
                                    required
                                    style={{ letterSpacing: '0.25em', textAlign: 'center', fontWeight: 'bold' }}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-block btn-lg"
                            disabled={loading}
                        >
                            {loading ? "Verifying..." : "Verify Code"}
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>Didn't receive code? <Link to="/forgot-password">Resend</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
