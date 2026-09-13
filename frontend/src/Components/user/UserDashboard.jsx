import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/api';

const UserDashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const username = user?.username;

    const [stats, setStats] = useState({ totalEmployees: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await api.get('/employees');
            const total = response.data?.totalElements ?? (Array.isArray(response.data) ? response.data.length : 0);
            setStats({ totalEmployees: total });
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen mt-16 p-6 bg-gradient-to-br from-[rgb(193,233,233)] via-white to-[rgb(248,211,211)]">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* HEADER */}
                <div className="bg-white/80 backdrop-blur border border-[rgb(193,233,233)] rounded-2xl p-8 shadow-md flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-extrabold text-[#027074]">
                            User Dashboard
                        </h1>
                        <p className="text-gray-600 mt-1">
                            Welcome back, <span className="font-semibold">{username}</span>
                        </p>
                    </div>
                    <span className="px-4 py-1 text-xs font-bold rounded-full bg-[rgba(193,233,233,0.6)] text-[#027074]">
                        STANDARD USER
                    </span>
                </div>

                {/* STATS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white/80 backdrop-blur border border-[rgb(193,233,233)] rounded-2xl p-6 shadow-sm">
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                            Network Size
                        </p>
                        <div className="flex items-end gap-2">
                            <h2 className="text-4xl font-black text-[#027074]">
                                {loading ? '...' : stats.totalEmployees}
                            </h2>
                            <span className="text-gray-500 font-medium">Employees</span>
                        </div>
                    </div>

                    <div className="bg-white/80 backdrop-blur border border-[rgb(193,233,233)] rounded-2xl p-6 shadow-sm">
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                            Account Status
                        </p>
                        <h2 className="text-2xl font-bold text-[#027074]">
                            Verified Access
                        </h2>
                        <p className="text-xs text-gray-500 mt-1">
                            Your session is secure
                        </p>
                    </div>
                </div>

                {/* QUICK ACTIONS */}
                <div className="bg-white/80 backdrop-blur border border-[rgb(193,233,233)] rounded-2xl p-8 shadow-sm">
                    <h3 className="text-lg font-bold text-[#027074] mb-6 border-b pb-2">
                        Quick Access
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <button
                            onClick={() => navigate('/emp')}
                            className="flex items-center justify-center gap-3 p-4 rounded-xl border border-[rgb(193,233,233)] bg-[rgba(193,233,233,0.25)]
                         text-[#027074] font-semibold transition-all
                         hover:bg-[#027074] hover:text-white hover:shadow-md"
                        >
                            📋 View Directory
                        </button>

                        <button
                            onClick={() => navigate('/profile')}
                            className="flex items-center justify-center gap-3 p-4 rounded-xl border border-[rgb(193,233,233)] bg-[rgba(193,233,233,0.25)]
                         text-[#027074] font-semibold transition-all
                         hover:bg-[#027074] hover:text-white hover:shadow-md"
                        >
                            👤 My Profile
                        </button>
                    </div>
                </div>

                {/* PERMISSIONS + HELP */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white/80 backdrop-blur border border-[rgb(193,233,233)] rounded-2xl p-8 shadow-sm">
                        <h3 className="text-lg font-bold text-[#027074] mb-4">
                            System Permissions
                        </h3>

                        <div className="inline-flex items-center gap-3 bg-[rgba(193,233,233,0.3)] px-4 py-2 rounded-lg text-[#027074] font-medium">
                            ✓ Read Employee Data
                        </div>
                    </div>

                    <div className="bg-[#027074] rounded-2xl p-8 text-white shadow-lg">
                        <h3 className="text-xl font-bold mb-2">👋 Help Center</h3>
                        <p className="text-sm text-white/80 mb-6">
                            Need a permission upgrade or technical support?
                        </p>
                        <button
                            className="w-full py-3 rounded-lg font-bold transition-all
                         bg-white text-[#027074]
                         hover:bg-[rgb(193,233,233)] hover:shadow-md"
                        >
                            Contact Support
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default UserDashboard;
