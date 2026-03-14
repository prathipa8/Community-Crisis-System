import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Shield, MapPin, Check, X, Clock, AlertTriangle, UserCircle, RefreshCcw, Activity } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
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

const VolunteerDashboard = () => {
    // Hardcoded volunteer ID for testing - in real app, get from auth/localStorage
    const VOLUNTEER_ID = '60d0fe4f5311236168a109cb';

    const [emergencies, setEmergencies] = useState([]);
    const [isAvailable, setIsAvailable] = useState(true);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ resolved: 0, active: 0 });

    const fetchEmergencies = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/emergencies');
            const relevant = res.data.filter(e =>
                e.assignedVolunteer && 
                (e.assignedVolunteer === VOLUNTEER_ID || (e.assignedVolunteer._id === VOLUNTEER_ID))
            );
            
            setEmergencies(relevant);
            setStats({
                active: relevant.filter(e => e.status !== 'Resolved').length,
                resolved: relevant.filter(e => e.status === 'Resolved').length
            });
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmergencies();
        const interval = setInterval(fetchEmergencies, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await axios.patch(`http://localhost:5000/api/emergencies/${id}/status`, {
                status: newStatus
            });
            fetchEmergencies();
            if (newStatus === 'Rejected' || newStatus === 'Resolved') {
                setIsAvailable(true);
            }
        } catch (err) {
            console.error(err);
            alert("Signal error. Sync failed.");
        }
    };

    return (
        <div className="max-w-6xl mx-auto animate-fade-in py-4 font-inter text-slate-900">
            {/* Mission Header */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-10 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Shield size={160} />
                </div>
                
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-xl shadow-blue-200">
                            <UserCircle size={48} />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black tracking-tight uppercase">Responder Dashboard</h2>
                            <div className="flex flex-wrap gap-2 mt-2 justify-center md:justify-start">
                                <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-emerald-100 flex items-center gap-1.5">
                                    <Check size={12} /> Verified Operator
                                </span>
                                <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-slate-200">
                                    Unit: {VOLUNTEER_ID.slice(-6).toUpperCase()}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-3">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Operation Status</p>
                        <div className="bg-slate-50 border border-slate-200 p-2 rounded-2xl flex items-center gap-4">
                            <span className={`font-black text-sm uppercase px-2 ${isAvailable ? 'text-emerald-600' : 'text-slate-400'}`}>
                                {isAvailable ? 'Monitoring Sector' : 'Off-Duty / Standby'}
                            </span>
                            <button 
                                onClick={() => setIsAvailable(!isAvailable)}
                                className={`w-12 h-6 rounded-full transition-all relative ${isAvailable ? 'bg-emerald-500' : 'bg-slate-300'}`}
                            >
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isAvailable ? 'right-1' : 'left-1'}`}></div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Left: Mission Queue */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-end justify-between border-b-2 border-slate-100 pb-4">
                        <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                             Active Dispatches <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">{stats.active}</span>
                        </h3>
                        <button onClick={fetchEmergencies} className="text-slate-400 hover:text-blue-600 transition-colors">
                            <RefreshCcw size={18} className={loading ? 'animate-spin' : ''} />
                        </button>
                    </div>

                    {loading ? (
                        <div className="py-20 text-center text-slate-400 font-bold uppercase tracking-widest border-2 border-dashed border-slate-200 rounded-3xl">Connecting to Command...</div>
                    ) : emergencies.length === 0 ? (
                        <div className="py-24 text-center bg-white rounded-3xl border border-slate-200 shadow-sm border-dashed">
                            <Check size={48} className="mx-auto text-emerald-400 mb-4" />
                            <h4 className="text-lg font-black text-slate-800 uppercase">Perimeter Clear</h4>
                            <p className="text-slate-400 text-sm font-medium mt-1">No active dispatches for your sector.</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {emergencies.map((urgent) => (
                                <div key={urgent._id} className={`bg-white rounded-3xl border-2 transition-all overflow-hidden ${urgent.status === 'Assigned' ? 'border-amber-400 shadow-xl shadow-amber-50' : urgent.status === 'Accepted' ? 'border-blue-600 shadow-xl shadow-blue-50' : 'border-slate-100 opacity-60'}`}>
                                    {urgent.status === 'Assigned' && (
                                        <div className="bg-amber-400 px-6 py-2 text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                            <AlertTriangle size={14} /> Critical: High-Priority Mobilization Order
                                        </div>
                                    )}
                                    <div className="p-8">
                                        <div className="flex justify-between items-start mb-6">
                                            <div>
                                                <span className="text-[10px] font-black bg-slate-900 text-white px-2 py-1 rounded uppercase tracking-widest">Code {urgent._id.slice(-6).toUpperCase()}</span>
                                                <h4 className="text-2xl font-black text-slate-900 mt-2 uppercase">{urgent.emergency_type}</h4>
                                            </div>
                                            <div className="text-right">
                                                {urgent.status === 'Assigned' ? <span className="text-amber-600 font-black text-xs uppercase underline underline-offset-4 decoration-2">Immediate Response Needed</span> : <span className="text-blue-600 font-black text-xs uppercase">Mission In Progress</span>}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                            <div className="space-y-6">
                                                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                                        <MapPin size={12} className="text-red-500" /> Target Location
                                                    </p>
                                                    <p className="text-sm font-bold text-slate-800 leading-relaxed">{urgent.location}</p>
                                                </div>
                                                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                                        <Activity size={12} className="text-blue-500" /> Field Intelligence
                                                    </p>
                                                    <p className="text-sm font-medium text-slate-600 leading-relaxed">{urgent.description || "No tactical details available."}</p>
                                                </div>
                                            </div>

                                            <div className="h-full min-h-[200px] rounded-2xl overflow-hidden border border-slate-200">
                                                {urgent.coordinates?.lat && (
                                                    <MapContainer center={[urgent.coordinates.lat, urgent.coordinates.lng]} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                                                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                                        <Marker position={[urgent.coordinates.lat, urgent.coordinates.lng]} />
                                                    </MapContainer>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            {urgent.status === 'Assigned' && (
                                                <>
                                                    <button onClick={() => handleStatusUpdate(urgent._id, 'Accepted')} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-blue-200 transition-all uppercase tracking-widest active:scale-[0.98]">Confirm Mobilization</button>
                                                    <button onClick={() => handleStatusUpdate(urgent._id, 'Rejected')} className="px-8 border-2 border-slate-200 text-slate-400 font-black hover:bg-slate-50 rounded-2xl transition-all uppercase tracking-widest text-[10px]">Reject</button>
                                                </>
                                            )}
                                            {urgent.status === 'Accepted' && (
                                                <button onClick={() => handleStatusUpdate(urgent._id, 'Resolved')} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-emerald-200 transition-all uppercase tracking-widest active:scale-[0.98]">Signal Resolution / Clear Scene</button>
                                            )}
                                            {urgent.status === 'Resolved' && (
                                                <div className="w-full py-4 text-center bg-slate-100 rounded-2xl font-black text-slate-400 uppercase tracking-widest text-sm">Mission Completed</div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right: Personal Log / Stats */}
                <div className="space-y-8">
                    <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl">
                        <h4 className="text-xs font-black uppercase tracking-widest mb-8 text-slate-400">Tactical Summary</h4>
                        <div className="space-y-8">
                            <div>
                                <p className="text-4xl font-black mb-1">{stats.resolved}</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Incidents Resolved</p>
                            </div>
                            <div className="h-px bg-slate-800 w-full"></div>
                            <div>
                                <p className="text-4xl font-black mb-1">08:12</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg Response Time</p>
                            </div>
                            <div className="mt-8">
                                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest">Elite Efficiency</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Command Notifications</h4>
                        <div className="space-y-4">
                            <div className="flex gap-4 pb-4 border-b border-slate-50">
                                <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                                <p className="text-xs font-medium text-slate-600 leading-normal">System Update: verification protocols updated for medical units.</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
                                <p className="text-xs font-medium text-slate-600 leading-normal">Operational Alert: High winds expected in Sector 4.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VolunteerDashboard;
