import { useContext, useState, useEffect } from "react";
import AuthContext from "../context/AuthContext";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Profile() {
    const { user, login } = useContext(AuthContext); // Re-login to refresh user context if needed, or use a refresh function
    const [isEditing, setIsEditing] = useState(false);
    const [previewUrl, setPreviewUrl] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user?.profile_picture) {
            // Handle both full URLs (if already absolute) and relative paths from Django
            const avatarRaw = user.profile_picture;
            const avatar = avatarRaw.startsWith('http') ? avatarRaw : `http://localhost:8000${avatarRaw}`;
            setPreviewUrl(avatar);
        }
    }, [user]);

    if (!user) {
        return (
            <div className="container" style={{ marginTop: '4rem', textAlign: 'center' }}>
                <div className="card" style={{ maxWidth: '400px', margin: '0 auto' }}>
                    <h2>Guest User</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                        Please log in to view your profile information.
                    </p>
                    <Link to="/login" className="btn btn-primary btn-block">Log In</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ marginTop: '2rem', maxWidth: '800px' }}>
            <h1 style={{ marginBottom: '2rem', color: 'var(--secondary)' }}>My Profile</h1>

            <div className="card" style={{ padding: '3rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            width: '8rem',
                            height: '8rem',
                            backgroundColor: '#eff6ff',
                            color: 'var(--primary)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '1rem',
                            border: '4px solid #bfdbfe',
                            overflow: 'hidden'
                        }}>
                            {previewUrl ? (
                                <img src={previewUrl} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                            )}
                        </div>
                    </div>


                    <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>{user.username}</h2>
                    <span className="status-badge status-confirmed" style={{ fontSize: '0.875rem' }}>
                        {user.role === 'admin' ? 'Administrator' : 'Standard User'}
                    </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--text-muted)' }}>Username</label>
                        <div style={{
                            padding: '0.75rem 1rem',
                            backgroundColor: '#f8fafc',
                            border: '1px solid var(--border)',
                            borderRadius: '0.5rem',
                            fontWeight: '500'
                        }}>
                            {user.username}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--text-muted)' }}>Email Address</label>
                        <div style={{
                            padding: '0.75rem 1rem',
                            backgroundColor: '#f8fafc',
                            border: '1px solid var(--border)',
                            borderRadius: '0.5rem',
                            fontWeight: '500'
                        }}>
                            {user.email}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--text-muted)' }}>Account ID</label>
                        <div style={{
                            padding: '0.75rem 1rem',
                            backgroundColor: '#f8fafc',
                            border: '1px solid var(--border)',
                            borderRadius: '0.5rem',
                            fontWeight: '500',
                            fontFamily: 'monospace'
                        }}>
                            #{user.id}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--text-muted)' }}>Account Type</label>
                        <div style={{
                            padding: '0.75rem 1rem',
                            backgroundColor: '#f8fafc',
                            border: '1px solid var(--border)',
                            borderRadius: '0.5rem',
                            fontWeight: '500'
                        }}>
                            {user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'User'}
                        </div>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid var(--border)', marginTop: '2rem', paddingTop: '2rem' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Security Settings</h3>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <button className="btn btn-secondary">Change Password</button>
                        <button className="btn btn-secondary" style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}>Deactivate Account</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
