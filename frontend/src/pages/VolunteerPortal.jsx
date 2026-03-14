import React, { useState } from 'react';
import axios from 'axios';
import { UserPlus, Shield, MapPin, Mail, Phone, Users, ChevronRight, ChevronLeft, UploadCloud, CheckCircle, AlertCircle } from 'lucide-react';

const VolunteerPortal = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        area: '',
        skill: 'First Aid',
        registerAs: 'Individual',
        teamName: '',
        idType: 'Aadhar Card',
        idNumber: '',
        idDocUrl: '',
        certDocUrl: '',
        photoUrl: ''
    });
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleNext = () => setStep(prev => Math.min(prev + 1, 4));
    const handlePrev = () => setStep(prev => Math.max(prev - 1, 1));

    const handleSubmit = async () => {
        setLoading(true);
        setStatus(null);
        try {
            await axios.post('http://localhost:5000/api/volunteers', formData);
            setStatus({ type: 'success', message: 'Verification Pending! Welcome to RESPONDNET.' });
            setStep(5);
        } catch (err) {
            setStatus({ type: 'error', message: 'Registration failed. Check your connection or fields.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto animate-fade-in py-4">
            <div className="glass-card overflow-hidden border border-slate-200 shadow-xl bg-white">
                <div className="bg-white px-8 py-8 text-slate-800 relative overflow-hidden border-b border-slate-100 shadow-sm">
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-blue-500/5 rounded-full blur-2xl"></div>
                    <div className="relative z-10 flex justify-between items-center font-inter">
                        <div>
                            <h2 className="text-3xl font-extrabold flex items-center gap-3 tracking-tight text-slate-900">
                                <UserPlus size={28} className="text-blue-600" />
                                VOLUNTEER REGISTRATION
                            </h2>
                            <p className="text-slate-500 text-sm mt-1 font-medium">Join RespondNet's certified elite responders.</p>
                        </div>
                        {step <= 4 && (
                            <div className="text-right">
                                <span className="text-3xl font-black text-slate-900">0{step}</span>
                                <span className="text-sm font-bold text-slate-400">/04</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-8 sm:p-10 bg-white">
                    {status && status.type === 'error' && (
                        <div className="p-4 rounded-xl mb-6 bg-red-50 border border-red-100 text-red-600 flex items-center gap-3">
                            <AlertCircle size={20} />
                            <span className="font-bold text-sm tracking-tight">{status.message}</span>
                        </div>
                    )}

                    {step === 1 && (
                        <div className="space-y-6 animate-slide-up">
                            <h3 className="text-xl font-bold text-slate-900 mb-6 tracking-tight border-b border-slate-50 pb-2 flex items-center gap-2">
                                <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px]">1</span>
                                Personal Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase">Full Name</label>
                                    <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" placeholder="Full legal name" />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase">Phone Number</label>
                                    <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="input-field" placeholder="+91 00000 00000" />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase">Email address</label>
                                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input-field" placeholder="name@respondnet.org" />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase">Base Location</label>
                                    <input type="text" value={formData.area} onChange={(e) => setFormData({ ...formData, area: e.target.value })} className="input-field" placeholder="City or District" />
                                </div>
                            </div>
                            
                            <div className="space-y-4 pt-4 border-t border-slate-50">
                                <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase mb-2">Registration Mode</label>
                                <div className="flex gap-6">
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <input type="radio" value="Individual" checked={formData.registerAs === 'Individual'} onChange={(e) => setFormData({ ...formData, registerAs: e.target.value })} className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500" />
                                        <span className="text-slate-700 font-medium transition-colors">Individual</span>
                                    </label>
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <input type="radio" value="Team Member" checked={formData.registerAs === 'Team Member'} onChange={(e) => setFormData({ ...formData, registerAs: e.target.value })} className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500" />
                                        <span className="text-slate-700 font-medium transition-colors">Team Participant</span>
                                    </label>
                                </div>
                                {formData.registerAs === 'Team Member' && (
                                    <input type="text" value={formData.teamName} onChange={(e) => setFormData({ ...formData, teamName: e.target.value })} className="input-field mt-4 animate-slide-up" placeholder="Affiliated Team Name" />
                                )}
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6 animate-slide-up">
                            <h3 className="text-xl font-bold text-slate-900 mb-6 tracking-tight border-b border-slate-50 pb-2 flex items-center gap-2">
                                <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px]">2</span>
                                Skills & Specialization
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {['Doctor', 'Driver', 'Engineer', 'First Aid', 'Rescue', 'Logistics'].map(skill => (
                                    <div
                                        key={skill}
                                        onClick={() => setFormData({ ...formData, skill })}
                                        className={`cursor-pointer p-4 rounded-xl border transition-all duration-200 text-center font-bold tracking-tight ${formData.skill === skill ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-white hover:border-slate-300'}`}
                                    >
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6 animate-slide-up">
                            <h3 className="text-xl font-bold text-slate-900 mb-6 tracking-tight border-b border-slate-50 pb-2 flex items-center gap-2">
                                <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px]">3</span>
                                Verification Proof
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div className="space-y-2">
                                    <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase">Gov ID Type</label>
                                    <select 
                                        value={formData.idType} 
                                        onChange={(e) => setFormData({ ...formData, idType: e.target.value })}
                                        className="input-field"
                                    >
                                        <option value="Aadhar Card">Aadhar Card</option>
                                        <option value="Pan Card">Pan Card</option>
                                        <option value="Passport">Passport</option>
                                        <option value="Driving License">Driving License</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-xs font-bold text-slate-500 tracking-wider uppercase">ID Number</label>
                                    <input 
                                        type="text" 
                                        value={formData.idNumber} 
                                        onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })} 
                                        className="input-field" 
                                        placeholder="Enter ID digits" 
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="border border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 transition-colors cursor-pointer group flex flex-col items-center">
                                    <UploadCloud size={32} className="text-slate-400 group-hover:text-blue-600 mb-3 transition-colors" />
                                    <span className="text-sm font-bold text-slate-800 mb-1">Gov ID File</span>
                                    <span className="text-[10px] text-slate-400 uppercase tracking-tighter">Required</span>
                                </div>
                                <div className="border border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 transition-colors cursor-pointer group flex flex-col items-center">
                                    <UploadCloud size={32} className="text-slate-400 group-hover:text-blue-600 mb-3 transition-colors" />
                                    <span className="text-sm font-bold text-slate-800 mb-1">Certificate</span>
                                    <span className="text-[10px] text-slate-400 uppercase tracking-tighter">For Skilled</span>
                                </div>
                                <div className="border border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 transition-colors cursor-pointer group flex flex-col items-center">
                                    <UploadCloud size={32} className="text-slate-400 group-hover:text-blue-600 mb-3 transition-colors" />
                                    <span className="text-sm font-bold text-slate-800 mb-1">Profile Photo</span>
                                    <span className="text-[10px] text-slate-400 uppercase tracking-tighter">High Res</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="space-y-6 animate-slide-up">
                            <h3 className="text-xl font-bold text-slate-900 mb-6 tracking-tight border-b border-slate-50 pb-2 flex items-center gap-2">
                                <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px]">4</span>
                                Review Application
                            </h3>
                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-inner">
                                <div className="grid grid-cols-2 gap-y-6 gap-x-8 text-sm">
                                    <div><span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-1">Name</span><span className="text-slate-900 font-bold">{formData.name || 'MISSING'}</span></div>
                                    <div><span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-1">Sector Area</span><span className="text-slate-900 font-bold">{formData.area || 'MISSING'}</span></div>
                                    <div><span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-1">ID Type & Num</span><span className="text-slate-900 font-bold">{formData.idType} : {formData.idNumber || 'MISSING'}</span></div>
                                    <div><span className="block text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-1">Role Classification</span><span className="text-blue-600 font-black uppercase text-base">{formData.skill}</span></div>
                                    <div className="col-span-2 pt-4 border-t border-slate-200">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
                                                <Shield size={18} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800 tracking-tight">Status: Submission Ready</p>
                                                <p className="text-xs text-slate-500">I verify all information provided is accurate and authentic.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 5 && (
                        <div className="text-center py-16 animate-slide-up font-inter">
                            <div className="inline-flex w-24 h-24 rounded-full bg-emerald-50 text-emerald-500 items-center justify-center mb-6 border border-emerald-100 shadow-sm ring-8 ring-emerald-50/50">
                                <CheckCircle size={48} />
                            </div>
                            <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight uppercase">REGISTRATION SECURED</h2>
                            <p className="text-slate-500 font-medium max-w-sm mx-auto leading-relaxed">Your profile is now in the <span className="text-blue-600 font-bold">verification queue</span>. Commanding officers will review your documents within 24 hours.</p>
                            <button 
                                onClick={() => setStep(1)}
                                className="mt-10 text-slate-400 font-bold hover:text-slate-600 text-sm tracking-tight border-b border-transparent hover:border-slate-300 transition-all uppercase"
                            >
                                Register another responder
                            </button>
                        </div>
                    )}

                    {step <= 4 && (
                        <div className="flex justify-between items-center mt-12 pt-8 border-t border-slate-100">
                            <button
                                type="button"
                                onClick={handlePrev}
                                className={`flex items-center gap-2 font-bold tracking-tight text-sm uppercase transition-all ${step === 1 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:text-slate-900 group'}`}
                                disabled={step === 1}
                            >
                                <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> BACK
                            </button>
                            
                            <div className="flex gap-4">
                                {step < 4 ? (
                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        className="bg-slate-900 text-white font-bold px-8 py-3.5 rounded-xl flex items-center gap-2 tracking-tight text-sm uppercase hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 active:scale-95 group"
                                        disabled={(!formData.name || !formData.phone || !formData.area) && step === 1}
                                    >
                                        PROCEED <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleSubmit}
                                        disabled={loading}
                                        className="bg-blue-600 text-white font-black px-10 py-4 rounded-2xl flex items-center gap-2 tracking-tight text-base uppercase hover:bg-blue-500 transition-all shadow-xl shadow-blue-200 active:scale-95 group"
                                    >
                                        {loading ? <RefreshCcw size={20} className="animate-spin" /> : <Shield size={20} />}
                                        {loading ? 'PROCESSING...' : 'SUBMIT REGISTRATION' }
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VolunteerPortal;
