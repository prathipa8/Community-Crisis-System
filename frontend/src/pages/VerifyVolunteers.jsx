import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShieldCheck, User, MapPin, Clock, CheckCircle, XCircle, FileText, AlertCircle, RefreshCcw } from 'lucide-react';

const VerifyVolunteers = () => {
    const [volunteers, setVolunteers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusMessage, setStatusMessage] = useState(null);

    const fetchPendingVolunteers = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:5000/api/volunteers?status=Pending');
            setVolunteers(res.data);
        } catch (err) {
            console.error('Failed to fetch pending volunteers:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPendingVolunteers();
    }, []);

    const handleVerify = async (id, action) => {
        try {
            await axios.put(`http://localhost:5000/api/volunteers/${id}/verify`, { action });
            setStatusMessage({ type: 'success', message: `Volunteer ${action}ed successfully.` });
            fetchPendingVolunteers();
            setTimeout(() => setStatusMessage(null), 3000);
        } catch (err) {
            console.error(`Failed to ${action} volunteer:`, err);
            setStatusMessage({ type: 'error', message: `Failed to ${action} volunteer.` });
        }
    };

    return (
        <div className="max-w-6xl mx-auto py-8 px-4 animate-fade-in">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                        <ShieldCheck size={32} className="text-blue-600" />
                        VERIFY RESPONDERS
                    </h1>
                    <p className="text-slate-500 font-medium mt-1">Review credentials and activate RespondNet field units.</p>
                </div>
                <button 
                    onClick={fetchPendingVolunteers}
                    className="p-3 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-all shadow-sm"
                >
                    <RefreshCcw size={20} className={loading ? 'animate-spin' : ''} />
                </button>
            </div>

            {statusMessage && (
                <div className={`p-4 rounded-xl mb-8 flex items-center gap-3 font-bold text-sm tracking-tight ${statusMessage.type === 'success' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                    {statusMessage.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                    {statusMessage.message}
                </div>
            )}

            {loading ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-100 border-t-blue-600 mx-auto"></div>
                    <p className="mt-4 text-slate-400 font-bold uppercase tracking-widest text-xs">Scanning Pending Dossiers...</p>
                </div>
            ) : volunteers.length === 0 ? (
                <div className="bg-white rounded-3xl py-24 text-center border border-slate-200 shadow-sm">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-50 text-slate-300 mb-6">
                        <ShieldCheck size={40} />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">QUIET SECTOR</h3>
                    <p className="text-slate-500 mt-2 font-medium">No pending volunteer applications for review.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {volunteers.map(vol => (
                        <div key={vol._id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
                            <div className="p-6 flex-grow">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                                        <User size={28} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 text-lg leading-tight">{vol.name}</h3>
                                        <span className="text-blue-600 font-extrabold text-[10px] uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded border border-blue-100">{vol.skill}</span>
                                    </div>
                                </div>

                                <div className="space-y-4 mb-6">
                                    <div className="flex items-center gap-3 text-sm">
                                        <MapPin size={16} className="text-slate-400" />
                                        <span className="font-medium text-slate-600">{vol.area}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <FileText size={16} className="text-slate-400" />
                                        <span className="text-slate-400 font-bold uppercase tracking-tighter text-[10px]">{vol.idType}:</span>
                                        <span className="font-mono text-slate-600 font-bold">{vol.idNumber}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <Clock size={16} className="text-slate-400" />
                                        <span className="text-slate-400 text-xs">Applied {new Date(vol.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>

                                <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Verification Assets</p>
                                    <div className="flex gap-2">
                                        <div className="flex-grow bg-white border border-slate-200 p-2 rounded-lg text-center cursor-pointer hover:border-blue-300 transition-colors">
                                            <span className="text-[10px] font-bold text-slate-600">VIEW ID</span>
                                        </div>
                                        <div className="flex-grow bg-white border border-slate-200 p-2 rounded-lg text-center cursor-pointer hover:border-blue-300 transition-colors">
                                            <span className="text-[10px] font-bold text-slate-600">CERT</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 bg-slate-50 border-t border-slate-200 flex gap-3">
                                <button 
                                    onClick={() => handleVerify(vol._id, 'Approve')}
                                    className="flex-grow bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 group"
                                >
                                    <CheckCircle size={18} className="group-hover:scale-110 transition-transform" /> APPROVE
                                </button>
                                <button 
                                    onClick={() => handleVerify(vol._id, 'Reject')}
                                    className="flex-grow bg-white border border-slate-200 text-slate-500 hover:text-red-500 hover:border-red-200 font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 group"
                                >
                                    <XCircle size={18} className="group-hover:scale-110 transition-transform" /> REJECT
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default VerifyVolunteers;
