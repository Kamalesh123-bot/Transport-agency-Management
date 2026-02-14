import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [msg, setMsg] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMsg("");
        setLoading(true);
        try {
            const res = await axios.post("http://localhost:8000/api/auth/forgot-password/", { email });
            setMsg(`OTP sent to ${email}`);
            // For demo/testing, if backend sends OTP in response, log it or show it (optional)
            console.log("OTP:", res.data.otp);
            setTimeout(() => navigate("/verify-otp", { state: { email } }), 2000);
        } catch (err) {
            console.error(err);
            setError("Failed to send OTP. Please check the email address.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="split-screen">
            {/* Left Side */}
            <div className="split-left">
                <div className="brand-showcase">
                    <h1 className="brand-title">Account<br />Recovery</h1>
                    <p className="brand-subtitle">
                        Don't worry, we've got you covered.
                        Enter your email to reset your password and regain access to your dashboard.
                    </p>
                    <div className="feature-list">
                        <div className="feature-item">
                            <div className="feature-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" /></svg>
                            </div>
                            <span>Secure Verification Process</span>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
                            </div>
                            <span>Instant OTP Delivery</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side */}
            <div className="split-right">
                <div className="auth-wrapper">
                    <div className="auth-header">
                        <h2 className="auth-title">Forgot Password?</h2>
                        <p className="auth-subtitle">Enter your email to receive a verification code</p>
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

                    {msg && (
                        <div style={{
                            backgroundColor: '#dcfce7',
                            color: '#166534',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            marginBottom: '1.5rem',
                            fontSize: '0.875rem',
                            textAlign: 'center'
                        }}>
                            {msg}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <div className="input-group">
                                <div className="input-icon-wrapper">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                                </div>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-input"
                                    placeholder="Enter your registered email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-block btn-lg"
                            disabled={loading}
                        >
                            {loading ? "Sending OTP..." : "Send Verification Code"}
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>Remember your password? <Link to="/login">Back to Login</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
