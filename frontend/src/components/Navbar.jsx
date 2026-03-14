import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Shield, AlertTriangle, Users, BarChart3, Activity } from 'lucide-react';

const Navbar = () => {
    return (
    <header className="sticky top-0 z-50 border-b border-white/5" style={{ backgroundColor: 'rgba(17, 19, 24, 0.8)', backdropFilter: 'blur(16px)' }}>
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row justify-between items-center gap-6">

            {/* Logo/Brand */}
            <Link to="/" className="flex items-center gap-3 group">
                <h1 className="text-3xl font-bebas text-white tracking-widest flex items-center gap-2">
                    <span style={{ color: '#ff2d3b' }}>⚡</span> RESPOND<span style={{ color: '#ff2d3b' }}>NET</span>
                </h1>
            </Link>

            {/* Navigation Links */}
            <nav className="flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl border border-white/5" style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)' }}>
                <NavLink
                    to="/"
                    className={({ isActive }) => `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${isActive ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                    style={({ isActive }) => isActive ? { backgroundColor: '#ff2d3b', boxShadow: '0 4px 15px rgba(255, 45, 59, 0.3)' } : {}}
                >
                    Home
                </NavLink>

                <NavLink
                    to="/request"
                    className={({ isActive }) => `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${isActive ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                    style={({ isActive }) => isActive ? { backgroundColor: '#ff2d3b', boxShadow: '0 4px 15px rgba(255, 45, 59, 0.3)' } : {}}
                >
                    <AlertTriangle size={16} />
                    Report Emergency
                </NavLink>

                <NavLink
                    to="/volunteer"
                    className={({ isActive }) => `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${isActive ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                    style={({ isActive }) => isActive ? { backgroundColor: '#00e87a', color: '#0a0c10', boxShadow: '0 4px 15px rgba(0, 232, 122, 0.2)' } : {}}
                >
                    <Shield size={16} />
                    Volunteers
                </NavLink>
                
                <div className="hidden sm:block w-px h-10 bg-white/10 mx-2"></div>

                <NavLink
                    to="/login"
                    className={({ isActive }) => `px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 ${isActive ? 'text-white' : 'text-slate-300 hover:text-white hover:bg-white/10'}`}
                >
                    Login
                </NavLink>
            </nav>
        </div>
    </header>
    );
};

export default Navbar;
