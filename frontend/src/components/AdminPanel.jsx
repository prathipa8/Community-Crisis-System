import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, Clock, ShieldCheck, MapPin, AlertCircle, RefreshCw, BarChart2, CheckCircle2, UserPlus } from 'lucide-react';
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

const AdminPanel = () => {
    const [emergencies, setEmergencies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [matchingEmergencyId, setMatchingEmergencyId] = useState(null);
    const [matchedVolunteers, setMatchedVolunteers] = useState([]);
    const [matchingLoading, setMatchingLoading] = useState(false);
    
    // Default India center
    const defaultCenter = [20.5937, 78.9629];

    const fetchEmergencies = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:5000/api/emergencies');
            setEmergencies(res.data.reverse()); // latest first
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmergencies();
        const interval = setInterval(fetchEmergencies, 10000); 
        return () => clearInterval(interval);
    }, []);

    const handleFindMatch = async (id) => {
        if (matchingEmergencyId === id) {
            setMatchingEmergencyId(null);
            setMatchedVolunteers([]);
            return;
        }
        
        try {
            setMatchingLoading(true);
            setMatchingEmergencyId(id);
            const matchRes = await axios.post('http://localhost:5000/api/match-volunteer', {
                emergency_id: id
            });
            setMatchedVolunteers(matchRes.data);
        } catch (err) {
            console.error("Failed to find matches:", err);
        } finally {
            setMatchingLoading(false);
        }
    };

    const handleAssign = async (emergencyId, volunteerId) => {
        try {
            await axios.patch(`http://localhost:5000/api/emergencies/${emergencyId}/assign`, {
                volunteer_id: volunteerId
            });
            fetchEmergencies();
            setMatchingEmergencyId(null);
            setMatchedVolunteers([]);
            alert("Dispatcher: Responder mobilized.");
        } catch (err) {
            console.error("Assignment failed:", err);
            alert("Error sending mobile orders.");
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Pending':
                return <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-[10px] font-black bg-amber-50 text-amber-700 border border-amber-200 uppercase tracking-widest">Needs Dispatch</span>;
            case 'Assigned':
                return <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-[10px] font-black bg-blue-50 text-blue-700 border border-blue-200 uppercase tracking-widest"><Activity size={10} className="animate-pulse" /> Active Mission</span>;
            case 'Resolved':
                return <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase tracking-widest">Stand Down</span>;
            default:
                return null;
        }
    };

    const getUrgencyIcon = (type) => {
        switch (type) {
            case 'Medical': return <div className="p-2 bg-rose-50 text-rose-600 rounded-lg border border-rose-100"><Activity size={18} /></div>;
            case 'Fire': return <div className="p-2 bg-orange-50 text-orange-600 rounded-lg border border-orange-100"><AlertCircle size={18} /></div>;
            case 'Rescue': return <div className="p-2 bg-blue-50 text-blue-600 rounded-lg border border-blue-100"><ShieldCheck size={18} /></div>;
            default: return <div className="p-2 bg-slate-50 text-slate-600 rounded-lg border border-slate-100"><AlertCircle size={18} /></div>;
        }
    }

    return (
        <div className="max-w-7xl mx-auto animate-fade-in py-4 font-inter">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 gap-6 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter flex items-center gap-3 uppercase">
                        Command Center
                    </h1>
                    <p className="text-slate-500 font-medium">Real-time coordinator for RespondNet field operations.</p>
                </div>
                <div className="flex gap-4">
                    <Link to="/verify" className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition-all shadow-lg active:scale-95">
                        <UserPlus size={18} /> Verify Responders
                    </Link>
                    <button onClick={fetchEmergencies} className="p-2.5 bg-white border border-slate-200 text-slate-400 rounded-xl hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm">
                        <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center border border-amber-100">
                        <Clock size={28} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pending SOS</p>
                        <h3 className="text-3xl font-black text-slate-900">{emergencies.filter(e => e.status === 'Pending').length}</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                        <Activity size={28} className="animate-pulse" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Units</p>
                        <h3 className="text-3xl font-black text-slate-900">{emergencies.filter(e => e.status === 'Assigned').length}</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center border border-emerald-100">
                        <ShieldCheck size={28} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resolved</p>
                        <h3 className="text-3xl font-black text-slate-900">{emergencies.filter(e => e.status === 'Resolved').length}</h3>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-12">
                <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
                    <h2 className="text-xs font-black tracking-widest uppercase flex items-center gap-2">
                        <MapPin size={16} className="text-red-500" /> Operational Map
                    </h2>
                    <span className="text-[10px] font-black bg-slate-800 px-2 py-1 rounded">
                        {emergencies.filter(e => e.coordinates && e.status !== 'Resolved').length} Active Signals
                    </span>
                </div>
                <div className="h-[400px] w-full relative z-0">
                    <MapContainer center={defaultCenter} zoom={5} scrollWheelZoom={true} style={{ height: '400px', width: '100%' }}>
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                        {emergencies.map((urgent) => {
                            if (urgent.coordinates?.lat && urgent.status !== 'Resolved') {
                                return (
                                    <Marker key={urgent._id} position={[urgent.coordinates.lat, urgent.coordinates.lng]}>
                                        <Popup>
                                            <div className="font-bold text-slate-900">{urgent.emergency_type}</div>
                                            <div className="text-[10px] text-slate-500 font-medium">{urgent.location?.slice(0, 50)}...</div>
                                        </Popup>
                                    </Marker>
                                );
                            }
                            return null;
                        })}
                    </MapContainer>
                </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="bg-slate-50 px-8 py-4 border-b border-slate-100">
                    <h3 className="text-sm font-black text-slate-900 tracking-widest uppercase">Emergency Manifest</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100 text-slate-400 text-[10px] font-black tracking-widest uppercase">
                                <th className="py-5 px-8">ID / Time</th>
                                <th className="py-5 px-8">Classification</th>
                                <th className="py-5 px-8">Target Area</th>
                                <th className="py-5 px-8">Assigned Responder</th>
                                <th className="py-5 px-8 text-right underline decoration-slate-200">System Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {emergencies.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-8 py-20 text-center text-slate-400 font-bold uppercase tracking-tight text-sm">Waiting for incoming SOS signals...</td>
                                </tr>
                            ) : (
                                emergencies.map((urgent) => (
                                    <tr key={urgent._id} className="hover:bg-slate-50/50 transition-all group">
                                        <td className="px-8 py-6">
                                            <p className="font-mono text-xs text-slate-900 font-black">{urgent._id.slice(-6).toUpperCase()}</p>
                                            <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">{new Date(urgent.createdAt).toLocaleTimeString()}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                {getUrgencyIcon(urgent.emergency_type)}
                                                <span className="font-black text-slate-800 text-xs uppercase tracking-tight">{urgent.emergency_type}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 max-w-xs">
                                            <div className="text-xs text-slate-500 font-medium leading-relaxed truncate group-hover:whitespace-normal group-hover:line-clamp-none transition-all">
                                                {urgent.location}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            {urgent.assignedVolunteer ? (
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-blue-600 shadow-sm shadow-blue-200"></div>
                                                    <span className="text-xs font-black text-slate-900 uppercase tracking-tight">Verified Responder</span>
                                                </div>
                                            ) : (
                                                <div className="relative">
                                                    {urgent.status === 'Pending' && (
                                                        <button 
                                                            onClick={() => handleFindMatch(urgent._id)}
                                                            className={`text-[10px] font-black px-4 py-2 rounded-lg transition-all shadow-sm flex items-center gap-2 uppercase tracking-widest ${matchingEmergencyId === urgent._id ? 'bg-slate-900 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-100'}`}
                                                        >
                                                            <Activity size={14} /> {matchingEmergencyId === urgent._id ? 'Cancel' : 'Dispatch Match'}
                                                        </button>
                                                    )}
                                                    
                                                    {matchingEmergencyId === urgent._id && (
                                                        <div className="absolute top-full left-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-slide-up">
                                                            <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                                                <span>Live Units</span>
                                                                <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded">{matchedVolunteers.length} Active</span>
                                                            </div>
                                                            <div className="max-h-60 overflow-y-auto">
                                                                {matchingLoading ? (
                                                                    <div className="p-8 text-center"><RefreshCw className="animate-spin text-slate-300 mx-auto" /></div>
                                                                ) : matchedVolunteers.length === 0 ? (
                                                                    <div className="p-8 text-center text-[10px] font-black text-red-500 uppercase">Sector Empty</div>
                                                                ) : (
                                                                    <ul className="divide-y divide-slate-50">
                                                                        {matchedVolunteers.map(vol => (
                                                                            <li key={vol._id} className="p-4 hover:bg-slate-50 transition-colors flex justify-between items-center group/item">
                                                                                <div>
                                                                                    <p className="text-xs font-black text-slate-900 uppercase">{vol.name}</p>
                                                                                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{vol.skill.slice(0, 10)} • {vol.area}</p>
                                                                                </div>
                                                                                <button 
                                                                                    onClick={() => handleAssign(urgent._id, vol._id)}
                                                                                    className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-all active:scale-90"
                                                                                    title="Dispatch Unit"
                                                                                >
                                                                                    <Navigation size={14} className="fill-current" />
                                                                                </button>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                )}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            {getStatusBadge(urgent.status)}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
