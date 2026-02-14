import { useEffect, useState } from "react";
import axios from "axios";
import LoadingSpinner from "../components/LoadingSpinner";
import { Link } from "react-router-dom";

export default function Bookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch all bookings (Admin endpoint usually, or filter by permission in backend)
        axios.get("http://localhost:8000/api/transport/bookings/")
            .then(res => {
                setBookings(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch bookings", err);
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

    if (loading) return <LoadingSpinner />;

    return (
        <div className="container" style={{ marginTop: '2rem', paddingBottom: '4rem' }}>
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">All Bookings</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Manage and view all customer reservations.</p>
                </div>
                {/* Export or Filter buttons could go here */}
            </div>

            {bookings.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                    <h3>No bookings found</h3>
                    <p style={{ color: 'var(--text-muted)' }}>There are no bookings in the system yet.</p>
                </div>
            ) : (
                <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <div className="table-responsive">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>User</th>
                                    <th>Vehicle</th>
                                    <th>Route</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map(book => (
                                    <tr key={book.id}>
                                        <td>#{book.id}</td>
                                        <td style={{ fontWeight: '500' }}>{book.user_details ? book.user_details.username : 'Unknown'}</td>
                                        <td>{book.vehicle_details ? book.vehicle_details.number_plate : 'N/A'}</td>
                                        <td>
                                            {book.route_details ? (
                                                <span style={{ fontSize: '0.9rem' }}>
                                                    {book.route_details.source} → {book.route_details.destination}
                                                </span>
                                            ) : '-'}
                                        </td>
                                        <td>{book.travel_date}</td>
                                        <td>
                                            <span className={`status-badge ${getStatusClass(book.status)}`}>
                                                {book.status}
                                            </span>
                                        </td>
                                        <td>
                                            <Link to={`/bookings/${book.id}`} className="btn btn-sm btn-secondary">View</Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
