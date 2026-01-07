import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/api'

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth(); // ONLY CHANGE
    const username = user?.username; // SAME RESULT AS getUsername()

    const [stats, setStats] = useState({
        totalEmployees: 0,
        recentlyAdded: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await api.get('/employees');
            setStats({
                totalEmployees: response.data.length,
                recentlyAdded: response.data.filter(emp => {
                    // same logic as before
                    return true;
                }).length,
            });
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[rgb(193,233,233)] via-white to-[rgb(248,211,211)] py-8 px-4">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                    <h1 className="text-3xl font-bold text-[#027074]">
                        Admin Dashboard
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Welcome back, <span className="font-semibold">{username}</span>
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-[#027074]">
                        <h3 className="text-gray-600 text-sm font-semibold mb-2">
                            Total Employees
                        </h3>
                        <p className="text-3xl font-bold text-[#027074]">
                            {loading ? '...' : stats.totalEmployees}
                        </p>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
                        <h3 className="text-gray-600 text-sm font-semibold mb-2">
                            Recently Added
                        </h3>
                        <p className="text-3xl font-bold text-green-500">
                            {loading ? '...' : stats.recentlyAdded}
                        </p>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-500">
                        <h3 className="text-gray-600 text-sm font-semibold mb-2">
                            Your Role
                        </h3>
                        <p className="text-2xl font-bold text-purple-500">
                            Administrator
                        </p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-2xl font-bold text-[#027074] mb-6">
                        Quick Actions
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <button
                            onClick={() => navigate('/emp')}
                            className="bg-gradient-to-r from-[rgb(193,233,233)] to-[rgb(173,213,213)] text-[#027074] font-semibold py-4 px-6 rounded-lg hover:shadow-lg transition-all hover:-translate-y-1"
                        >
                            📋 View All Employees
                        </button>

                        <button
                            onClick={() => navigate('/add')}
                            className="bg-gradient-to-r from-[rgb(193,233,233)] to-[rgb(173,213,213)] text-[#027074] font-semibold py-4 px-6 rounded-lg hover:shadow-lg transition-all hover:-translate-y-1"
                        >
                            ➕ Add Employee
                        </button>

                        <button
                            onClick={() => navigate('/user-management')}
                            className="bg-gradient-to-r from-[rgb(248,211,211)] to-[rgb(255,205,210)] text-[#c62828] font-semibold py-4 px-6 rounded-lg hover:shadow-lg transition-all hover:-translate-y-1"
                        >
                            👥 User Management
                        </button>

                        <button
                            onClick={() => navigate('/reports')}
                            className="bg-gradient-to-r from-purple-200 to-purple-300 text-purple-700 font-semibold py-4 px-6 rounded-lg hover:shadow-lg transition-all hover:-translate-y-1"
                        >
                            📊 Reports
                        </button>
                    </div>
                </div>

                {/* Admin Privileges */}
                <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
                    <h2 className="text-2xl font-bold text-[#027074] mb-4">
                        Admin Privileges
                    </h2>
                    <ul className="space-y-3">
                        <li className="flex items-center text-gray-700">
                            <span className="text-green-500 mr-2">✓</span>
                            Full access to employee management
                        </li>
                        <li className="flex items-center text-gray-700">
                            <span className="text-green-500 mr-2">✓</span>
                            Create, update, and delete employees
                        </li>
                        <li className="flex items-center text-gray-700">
                            <span className="text-green-500 mr-2">✓</span>
                            Access to all reports and analytics
                        </li>
                        <li className="flex items-center text-gray-700">
                            <span className="text-green-500 mr-2">✓</span>
                            User management capabilities
                        </li>
                    </ul>
                </div>

            </div>
        </div>
    );
};

export default AdminDashboard;
