import { useEffect, useState, useContext } from "react";
import AuthContext from "../context/AuthContext";
import axios from "axios";
import { Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";

export default function UserDashboard() {
    const { user } = useContext(AuthContext);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get("http://localhost:8000/api/transport/bookings/")
            .then(res => {
                setBookings(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const getStatusClass = (status) => {
        switch (status?.toLowerCase()) {
            case 'confirmed': return 'status-confirmed';
            case 'pending': return 'status-pending';
            case 'completed': return 'status-completed';
            case 'cancelled': return 'status-cancelled';
            default: return 'status-pending';
        }
    };

    return (
        <div className="container" style={{ marginTop: '2rem', paddingBottom: '4rem' }}>
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">Welcome back, {user?.username}</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Here's what's happening with your shipments.</p>
                </div>
                <Link to="/vehicles" className="btn btn-primary btn-lg">Book New Shipment</Link>
            </div>

            {/* Quick Stats Grid */}
            <div className="dashboard-grid">
                <div className="stat-card">
                    <div className="stat-value">{bookings.length}</div>
                    <span className="stat-label">Total Bookings</span>
                </div>
                <div className="stat-card">
                    <div className="stat-value">
                        {bookings.filter(b => b.status === 'Confirmed' || b.status === 'confirmed').length}
                    </div>
                    <span className="stat-label">Active Shipments</span>
                </div>
                <div className="stat-card">
                    <div className="stat-value">
                        {bookings.filter(b => b.status === 'Completed' || b.status === 'completed').length}
                    </div>
                    <span className="stat-label">Completed</span>
                </div>
            </div>

            <h2 style={{ marginTop: '3rem', fontSize: '1.5rem', fontWeight: '700' }}>Recent Activity</h2>

            {loading ? (
                <LoadingSpinner />
            ) : bookings.length === 0 ? (
                <div className="card" style={{ marginTop: '1rem', textAlign: 'center', padding: '3rem' }}>
                    <h3>No bookings yet</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>You haven't made any transport bookings yet.</p>
                    <Link to="/vehicles" className="btn btn-primary">Browse Vehicles</Link>
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Booking ID</th>
                                <th>Route</th>
                                <th>Vehicle</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(book => (
                                <tr key={book.id}>
                                    <td>#{book.id}</td>
                                    <td>
                                        {book.route_details ? (
                                            <div>
                                                <span style={{ fontWeight: '500' }}>{book.route_details.source}</span>
                                                <span style={{ margin: '0 0.5rem', color: 'var(--text-muted)' }}>→</span>
                                                <span style={{ fontWeight: '500' }}>{book.route_details.destination}</span>
                                            </div>
                                        ) : 'Route N/A'}
                                    </td>
                                    <td>{book.vehicle_details ? book.vehicle_details.number_plate : 'N/A'}</td>
                                    <td>{book.travel_date}</td>
                                    <td>
                                        <span className={`status-badge ${getStatusClass(book.status)}`}>
                                            {book.status}
                                        </span>
                                    </td>
                                    <td>
                                        <Link to={`/bookings/${book.id}`} style={{ color: 'var(--primary)', fontWeight: '600' }}>View Details</Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
