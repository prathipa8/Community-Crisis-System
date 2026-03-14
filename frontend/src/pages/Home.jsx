import React from 'react';
import { Shield, AlertTriangle, Users, HeartHandshake, Zap, Globe, Activity, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="flex flex-col animate-fade-in -mt-4 font-inter">
            {/* Alert Ticker */}
            <div className="w-full bg-amber-100 text-amber-900 py-2.5 overflow-hidden mb-8 rounded-2xl flex items-center shadow-sm border border-amber-200">
                <div className="px-5 font-black text-xs tracking-widest whitespace-nowrap bg-amber-100 z-10 flex items-center gap-2">
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
                    </span>
                    LIVE ALERTS
                </div>
                <div className="w-px h-4 bg-amber-200 mx-2 z-10"></div>
                <div className="flex-1 overflow-hidden relative">
                    <div className="whitespace-nowrap animate-[ticker_30s_linear_infinite] inline-block font-bold text-xs uppercase tracking-tight">
                        <span className="mx-6">Flood in Chennai North - Field units dispatched</span> • 
                        <span className="mx-6">Medical Emergency: Area 12 - Paramedics on site</span> • 
                        <span className="mx-6">120 Certified Volunteers currently Active</span> •
                        <span className="mx-6">Flood in Chennai North - Field units dispatched</span> • 
                        <span className="mx-6">Medical Emergency: Area 12 - Paramedics on site</span> • 
                        <span className="mx-6">120 Certified Volunteers currently Active</span>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-24 shadow-sm mb-12 bg-white border border-slate-200">
                <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-blue-500/5 blur-[100px] z-0"></div>
                <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-[30rem] h-[30rem] rounded-full bg-red-500/5 blur-[120px] z-0"></div>

                <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
                    <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-[1.1] animate-slide-up text-slate-900 uppercase">
                        COMMUNITY CRISIS <span className="text-red-600 underline decoration-red-600/20 underline-offset-8">RESPONSE</span>
                    </h1>

                    <p className="text-lg sm:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed animate-slide-up font-medium">
                        Helping Communities Respond Faster.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center mt-12 animate-slide-up">
                        <Link
                            to="/request"
                            className="bg-red-600 text-white hover:bg-red-700 active:scale-95 transition-all duration-300 font-black group relative inline-flex items-center justify-center gap-3 px-10 py-5 text-lg rounded-2xl shadow-xl shadow-red-600/20"
                        >
                            <AlertTriangle size={24} />
                            REPORT EMERGENCY
                        </Link>

                        <Link
                            to="/register"
                            className="group inline-flex items-center justify-center gap-3 bg-white text-slate-900 hover:bg-slate-50 px-10 py-5 text-lg font-black rounded-2xl shadow-sm transition-all duration-300 active:scale-95 border border-slate-200"
                        >
                            <HeartHandshake className="text-blue-600 group-hover:scale-110 transition-transform duration-300" size={24} />
                            JOIN AS VOLUNTEER
                        </Link>
                    </div>
                </div>
            </section>

            {/* Live Stats Row */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 px-4 animate-slide-up">
                <div className="bg-white border border-slate-200 shadow-sm p-8 rounded-3xl flex flex-col items-center justify-center text-center group hover:border-red-200 transition-all hover:shadow-md">
                    <Activity size={40} className="text-red-500 mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="text-5xl font-black text-slate-900 mb-2">25</h4>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Active Emergencies</p>
                </div>
                <div className="bg-white border border-slate-200 shadow-sm p-8 rounded-3xl flex flex-col items-center justify-center text-center group hover:border-blue-200 transition-all hover:shadow-md">
                    <Users size={40} className="text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="text-5xl font-black text-slate-900 mb-2">120</h4>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Verified Volunteers</p>
                </div>
                <div className="bg-white border border-slate-200 shadow-sm p-8 rounded-3xl flex flex-col items-center justify-center text-center group hover:border-emerald-200 transition-all hover:shadow-md">
                    <CheckCircle size={40} className="text-emerald-500 mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="text-5xl font-black text-slate-900 mb-2">18</h4>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Resolved Cases</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
