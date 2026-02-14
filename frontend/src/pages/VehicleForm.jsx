import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function VehicleForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: "", vehicle_type: "BUS", capacity: "", plate_number: "", driver_name: "", image_url: "" });

    useEffect(() => {
        if (id) {
            axios.get(`http://localhost:8000/api/transport/vehicles/${id}/`).then(res => setFormData(res.data));
        }
    }, [id]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) await axios.put(`http://localhost:8000/api/transport/vehicles/${id}/`, formData);
            else await axios.post("http://localhost:8000/api/transport/vehicles/", formData);
            navigate("/vehicles");
        } catch (err) {
            alert("Error saving vehicle");
        }
    };

    return (
        <div className="container" style={{ maxWidth: '600px', marginTop: '4rem' }}>
            <div className="card">
                <h2 style={{ marginBottom: '1.5rem', color: 'var(--secondary)' }}>{id ? "Edit Vehicle" : "Add New Vehicle"}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Vehicle Name</label>
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Scania Touring Bus"
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Type</label>
                        <select
                            name="vehicle_type"
                            value={formData.vehicle_type}
                            onChange={handleChange}
                            className="form-input"
                        >
                            <option value="BUS">Bus</option>
                            <option value="MOTO">Motorcycle</option>
                            <option value="TRUCK">Truck</option>
                            <option value="SEDAN">Sedan</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Capacity (Seats/Tons)</label>
                        <input
                            name="capacity"
                            type="number"
                            value={formData.capacity}
                            onChange={handleChange}
                            placeholder="e.g. 50"
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">License Plate Number</label>
                        <input
                            name="plate_number"
                            value={formData.plate_number}
                            onChange={handleChange}
                            placeholder="e.g. ABC 123"
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Driver Name</label>
                        <input
                            name="driver_name"
                            value={formData.driver_name}
                            onChange={handleChange}
                            placeholder="Full Name"
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Image URL (Optional)</label>
                        <input
                            name="image_url"
                            value={formData.image_url}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                            className="form-input"
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                        <button type="submit" className="btn btn-primary btn-block">Save Vehicle</button>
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
