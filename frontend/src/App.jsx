import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import UserPortal from './components/UserPortal';
import AdminPanel from './components/AdminPanel';
import VolunteerDashboard from './components/VolunteerDashboard';
import Login from './pages/Login';
import VolunteerPortal from './pages/VolunteerPortal';

import VerifyVolunteers from './pages/VerifyVolunteers';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col text-slate-800 bg-slate-50">
        <Navbar />

        <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/request" element={<UserPortal />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/verify" element={<VerifyVolunteers />} />
            <Route path="/volunteer" element={<VolunteerDashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<VolunteerPortal />} />
          </Routes>
        </main>

        <footer className="text-slate-500 py-8 text-center text-sm border-t border-slate-200 mt-10 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <p>&copy; {new Date().getFullYear()} RESPONDNET System. Built for speed. Built for lives.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
