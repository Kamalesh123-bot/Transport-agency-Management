import { useEffect, useState, useContext } from "react";
import AuthContext from "../context/AuthContext";
import axios from "axios";
import { Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";

export default function AdminDashboard() {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({ users: 0, vehicles: 0, bookings: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Quick stats fetch
        Promise.all([
            axios.get("http://localhost:8000/api/auth/users/"),
            axios.get("http://localhost:8000/api/transport/vehicles/"),
            axios.get("http://localhost:8000/api/transport/bookings/")
        ]).then(([usersRes, vehiclesRes, bookingsRes]) => {
            setStats({
                users: usersRes.data.length || usersRes.data.count || 0,
                vehicles: vehiclesRes.data.length || vehiclesRes.data.count || 0,
                bookings: bookingsRes.data.length || bookingsRes.data.count || 0
            });
            setLoading(false);
        }).catch(err => {
            console.error("Dashboard stats fetch error:", err);
            setLoading(false);
        });
    }, []);

    if (loading) return <LoadingSpinner />;

    return (
        <div className="container" style={{ marginTop: '2rem', paddingBottom: '4rem' }}>
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">Admin Dashboard</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Overview of system performance and management.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link to="/vehicles/new" className="btn btn-primary">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.5rem' }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        Add Vehicle
                    </Link>
                </div>
            </div>

            <div className="dashboard-grid">
                <div className="stat-card">
                    <div className="stat-value">{stats.users}</div>
                    <span className="stat-label">Registered Users</span>
                    <Link to="/users" style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        Manage Users <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </Link>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.vehicles}</div>
                    <span className="stat-label">Total Vehicles</span>
                    <Link to="/vehicles" style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        Manage Fleet <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </Link>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.bookings}</div>
                    <span className="stat-label">Total Bookings</span>
                    <Link to="/bookings" style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        Manage Bookings <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </Link>
                </div>
            </div>

            <div style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
                <div className="card">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Recent System Activity</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ padding: '0.75rem 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                            <span style={{ color: 'var(--text-main)' }}>New user registration</span>
                            <span style={{ color: 'var(--text-muted)' }}>2 mins ago</span>
                        </li>
                        <li style={{ padding: '0.75rem 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                            <span style={{ color: 'var(--text-main)' }}>Booking #1024 confirmed</span>
                            <span style={{ color: 'var(--text-muted)' }}>15 mins ago</span>
                        </li>
                        <li style={{ padding: '0.75rem 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                            <span style={{ color: 'var(--text-main)' }}>Vehicle "Bus-01" updated</span>
                            <span style={{ color: 'var(--text-muted)' }}>1 hour ago</span>
                        </li>
                        <li style={{ padding: '0.75rem 0', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                            <span style={{ color: 'var(--text-main)' }}>System backup completed</span>
                            <span style={{ color: 'var(--text-muted)' }}>3 hours ago</span>
                        </li>
                    </ul>
                </div>
                <div className="card">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Quick Actions</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <Link to="/vehicles" className="btn btn-secondary" style={{ justifyContent: 'center', textAlign: 'center' }}>
                            View Vehicles
                        </Link>
                        <Link to="/users" className="btn btn-secondary" style={{ justifyContent: 'center', textAlign: 'center' }}>
                            View Users
                        </Link>
                        <Link to="/bookings" className="btn btn-secondary" style={{ justifyContent: 'center', textAlign: 'center' }}>
                            All Bookings
                        </Link>
                        <Link to="/profile" className="btn btn-secondary" style={{ justifyContent: 'center', textAlign: 'center' }}>
                            My Profile
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
