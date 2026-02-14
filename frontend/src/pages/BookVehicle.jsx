import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function BookVehicle() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [vehicle, setVehicle] = useState(null);
    const [routes, setRoutes] = useState([]);
    const [selectedRoute, setSelectedRoute] = useState("");
    const [bookingDate, setBookingDate] = useState("");

    useEffect(() => {
        axios.get(`http://localhost:8000/api/transport/vehicles/${id}/`).then(res => setVehicle(res.data));
        axios.get(`http://localhost:8000/api/transport/routes/`).then(res => setRoutes(res.data));
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (!selectedRoute) return;
            await axios.post("http://localhost:8000/api/transport/bookings/", {
                vehicle: id,
                route: selectedRoute,
                travel_date: bookingDate,
            });
            alert("Booking confirmed!");
            navigate("/dashboard");
        } catch (err) {
            alert("Booking failed");
            console.error(err);
        }
    };

    if (!vehicle) return <div className="container" style={{ marginTop: '2rem' }}>Loading...</div>;

    return (
        <div className="container" style={{ maxWidth: '600px', marginTop: '4rem' }}>
            <div className="card">
                <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '1.8rem', color: 'var(--secondary)' }}>Book {vehicle.name}</h2>
                    <div style={{
                        display: 'inline-block',
                        marginTop: '0.5rem',
                        padding: '0.25rem 0.75rem',
                        backgroundColor: '#f1f5f9',
                        borderRadius: '1rem',
                        fontSize: '0.875rem',
                        color: 'var(--text-muted)'
                    }}>
                        Capacity: {vehicle.capacity} • {vehicle.vehicle_type}
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Select Route</label>
                        <div className="input-group">
                            <select
                                value={selectedRoute}
                                onChange={(e) => setSelectedRoute(e.target.value)}
                                className="form-input"
                                required
                            >
                                <option value="">-- Choose Route --</option>
                                {routes.map(r => (
                                    <option key={r.id} value={r.id}>{r.source} to {r.destination} - ${r.price}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Date of Travel</label>
                        <input
                            type="date"
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            className="form-input"
                            required
                        />
                    </div>

                    <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <button type="submit" className="btn btn-primary btn-block btn-lg">
                            Confirm Booking
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary btn-block"
                            onClick={() => navigate('/vehicles')}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
