import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Placeholder for real authentication
        console.log('Logging in with', formData);
        
        // Let's assume successful login taking us to the volunteer task page or dashboard
        navigate('/volunteer');
    };

    return (
        <div className="max-w-md mx-auto animate-fade-in py-12 px-4 sm:px-6">
            <div className="glass-card overflow-hidden">
                <div className="bg-gradient-to-r from-brand-600 to-indigo-600 px-8 py-8 text-white relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mt-10 -mr-10"></div>
                    <div className="relative z-10 text-center">
                        <div className="mx-auto w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 shadow-inner border border-white/30">
                            <ShieldCheck size={32} className="text-white drop-shadow-md" />
                        </div>
                        <h2 className="text-3xl font-extrabold tracking-tight">Welcome Back</h2>
                        <p className="text-brand-100 mt-2 font-medium">Access your response dashboard.</p>
                    </div>
                </div>

                <div className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700 tracking-wide">EMAIL ADDRESS</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                    <Mail size={20} />
                                </div>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="input-field pl-12"
                                    placeholder="responder@community.org"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="block text-sm font-bold text-slate-700 tracking-wide">PASSWORD</label>
                                <a href="#" className="text-sm font-bold text-brand-600 hover:text-brand-700">Forgot?</a>
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                    <Lock size={20} />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="input-field pl-12"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-4 rounded-xl shadow-lg shadow-brand-500/30 transition-all duration-300 active:scale-[0.98] mt-4 flex justify-center items-center gap-2 group text-lg"
                        >
                            SECURE LOGIN
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                        <p className="text-slate-500 font-medium">
                            Not registered as a volunteer yet? <Link to="/" className="text-brand-600 font-bold hover:underline">Sign up now</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
