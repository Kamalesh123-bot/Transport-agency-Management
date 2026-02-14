import { useEffect, useState } from "react";
import axios from "axios";
import LoadingSpinner from "../components/LoadingSpinner";
import { Link } from "react-router-dom";

export default function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch all users (Admin endpoint)
        axios.get("http://localhost:8000/api/auth/users/")
            .then(res => {
                setUsers(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch users", err);
                setLoading(false);
            });
    }, []);

    const getRoleClass = (role) => {
        return role === 'admin' ? 'status-confirmed' : 'status-completed'; // Reusing confirmation class for admin role badge
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="container" style={{ marginTop: '2rem', paddingBottom: '4rem' }}>
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">User Management</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Manage registered accounts and roles.</p>
                </div>
                {/* Search or Invite buttons could go here */}
            </div>

            {users.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                    <h3>No users found</h3>
                    <p style={{ color: 'var(--text-muted)' }}>There are no registered users except you.</p>
                </div>
            ) : (
                <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <div className="table-responsive">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Profile</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Phone</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user.id}>
                                        <td>#{user.id}</td>
                                        <td>
                                            <div style={{
                                                width: '2rem', height: '2rem', backgroundColor: '#e2e8f0', borderRadius: '50%', overflow: 'hidden',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                                            }}>
                                                {user.profile_picture ? (
                                                    <img src={user.profile_picture.startsWith('http') ? user.profile_picture : `http://localhost:8000${user.profile_picture}`} alt={user.username} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                ) : (
                                                    <span style={{ fontSize: '0.9rem', color: '#64748b' }}>{user.username.charAt(0).toUpperCase()}</span>
                                                )}
                                            </div>
                                        </td>
                                        <td style={{ fontWeight: '500' }}>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            <span className={`status-badge ${getRoleClass(user.role)}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td>{user.phone || '-'}</td>
                                        <td>
                                            <Link to={`/admin/users/${user.id}`} className="btn btn-sm btn-secondary">Edit</Link>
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
