import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AlertCircle, MapPin, CheckCircle, Navigation } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix Leaflet icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

function LocationMarker({ position, setPosition }) {
    const map = useMapEvents({
        click(e) {
            setPosition(e.latlng);
            map.flyTo(e.latlng, map.getZoom());
        },
    });

    useEffect(() => {
        if (position) {
            map.flyTo(position, map.getZoom());
        }
    }, [position, map]);

    return position === null ? null : (
        <Marker position={position}></Marker>
    );
}

const UserPortal = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        emergency_type: 'Medical',
        requiredSkill: 'First Aid',
        location: '',
        description: '',
        coordinates: null
    });
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    
    // Default to India
    const defaultCenter = [20.5937, 78.9629];
    const [mapCenter, setMapCenter] = useState(defaultCenter);

    const skills = ['Doctor', 'Driver', 'Engineer', 'First Aid', 'Rescue', 'Logistics'];

    const handleDetectLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const newPos = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    setFormData({ ...formData, coordinates: newPos });
                    setMapCenter([newPos.lat, newPos.lng]);
                },
                (error) => {
                    console.error("Error detecting location", error);
                    alert("Could not automatically detect location. Please click on the map.");
                }
            );
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);
        try {
            await axios.post('http://localhost:5000/api/emergencies', formData);
            setStatus({ type: 'success', message: 'SOS Transmitted. Help is being dispatched immediately.' });
            setFormData({ name: '', phone: '', emergency_type: 'Medical', requiredSkill: 'First Aid', location: '', description: '', coordinates: null });
        } catch (err) {
            setStatus({ type: 'error', message: 'Signal failure. Call emergency services directly if possible.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto animate-fade-in py-4 font-inter">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
                {/* Header */}
                <div className="bg-white border-b border-slate-100 px-8 py-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-red-500/5 rounded-full blur-2xl"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl font-black flex items-center gap-3 tracking-tight text-slate-900 uppercase">
                            <AlertCircle size={32} className="text-red-600" />
                            Report Emergency
                        </h2>
                        <p className="text-slate-500 font-medium mt-1">High-priority broadcast to RespondNet command center.</p>
                    </div>
                </div>

                <div className="p-8 sm:p-10">
                    {status && (
                        <div className={`p-5 rounded-2xl mb-8 flex items-center gap-4 animate-slide-up border ${status.type === 'success' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
                            {status.type === 'success' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
                            <span className="font-bold text-sm tracking-tight">{status.message}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase">Emergency Classification</label>
                                <select
                                    value={formData.emergency_type}
                                    onChange={(e) => setFormData({ ...formData, emergency_type: e.target.value })}
                                    className="input-field bg-slate-50 border-slate-200 font-bold"
                                >
                                    <option value="Medical">Medical Emergency</option>
                                    <option value="Fire">Fire / Blast</option>
                                    <option value="Flood">Flood / Natural Disaster</option>
                                    <option value="Rescue">Search & Rescue</option>
                                    <option value="Accident">Road Accident</option>
                                </select>
                            </div>

                            <div className="space-y-3">
                                <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase">Primary Asset Required</label>
                                <div className="flex flex-wrap gap-2">
                                    {skills.map(s => (
                                        <button
                                            key={s}
                                            type="button"
                                            onClick={() => setFormData({...formData, requiredSkill: s})}
                                            className={`px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider uppercase transition-all border ${formData.requiredSkill === s ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'}`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between items-end">
                                <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase flex items-center gap-2">
                                    <MapPin size={14} className="text-red-500" /> Geospatial Location
                                </label>
                                <button 
                                    onClick={handleDetectLocation} 
                                    type="button" 
                                    className="text-[10px] items-center gap-1.5 font-black text-blue-600 uppercase flex hover:text-blue-700 transition-colors"
                                >
                                    <Navigation size={12} /> Auto-Detect
                                </button>
                            </div>
                            
                            <div className="bg-slate-50 p-2 rounded-2xl border border-slate-200 overflow-hidden">
                                <div className="h-[300px] w-full rounded-xl overflow-hidden relative z-0 shadow-inner">
                                    <MapContainer center={mapCenter} zoom={5} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
                                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                        <LocationMarker 
                                            position={formData.coordinates} 
                                            setPosition={(pos) => setFormData({...formData, coordinates: pos})} 
                                        />
                                    </MapContainer>
                                </div>
                                <div className="flex items-center justify-between px-3 py-2 text-[10px] font-bold">
                                    <span className="text-slate-400 uppercase tracking-tighter italic">Tap map to drop pin</span>
                                    {formData.coordinates && (
                                        <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 font-mono">
                                            FIX: {formData.coordinates.lat.toFixed(4)}, {formData.coordinates.lng.toFixed(4)}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <textarea
                                required
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                placeholder="Enter address, landmarks, or floor number..."
                                className="input-field h-20 resize-none pt-4 bg-slate-50/50"
                            ></textarea>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase">Reporting Party Name</label>
                                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="input-field bg-slate-50/50" placeholder="Your full name" />
                            </div>
                            <div className="space-y-3">
                                <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase">Active Field Phone</label>
                                <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required className="input-field bg-slate-50/50" placeholder="+91" />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="block text-[10px] font-black text-slate-400 tracking-widest uppercase">Incident Details</label>
                            <textarea 
                                value={formData.description} 
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
                                className="input-field h-24 resize-none bg-slate-50/50" 
                                placeholder="Number of victims, trapped individuals, observed hazards..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-red-200 transition-all active:scale-[0.98] disabled:opacity-50 text-xl tracking-tight uppercase flex justify-center items-center gap-3"
                        >
                            {loading ? (
                                <>
                                    <RefreshCcw className="animate-spin" size={24} />
                                    TRANSMITTING...
                                </>
                            ) : (
                                <>
                                    <AlertCircle size={24} className="animate-pulse" />
                                    BROADCAST SOS
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UserPortal;
