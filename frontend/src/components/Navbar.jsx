import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="logo">FastTransport</Link>
                <div className="nav-links">
                    <Link to="/" className={isActive("/")}>Home</Link>
                    <Link to="/vehicles" className={isActive("/vehicles")}>Vehicles</Link>
                    <Link to="/contact" className={isActive("/contact")}>Contact</Link>

                    {user ? (
                        <>
                            {user.role === 'admin' ? (
                                <Link to="/admin" className={isActive("/admin")}>Dashboard</Link>
                            ) : (
                                <Link to="/dashboard" className={isActive("/dashboard")}>Dashboard</Link>
                            )}
                            <Link to="/profile" className={isActive("/profile")}>Profile</Link>
                            <button onClick={logout} className="btn btn-logout" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className={isActive("/login")}>Login</Link>
                            <Link to="/signup" className="btn btn-primary">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
