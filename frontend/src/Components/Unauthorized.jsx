import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Unauthorized = () => {
    const navigate = useNavigate();
    const { logout } = useAuth(); 

    const handleGoHome = () => {
        navigate('/');
    };

    const handleLogout = () => {
        logout(); 
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[rgb(193,233,233)] via-white to-[rgb(248,211,211)] flex items-center justify-center px-4">
            <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full text-center">
                <div className="mb-6">
                    <div className="text-6xl mb-4">🚫</div>
                    <h1 className="text-3xl font-bold text-[#c62828] mb-2">
                        Access Denied
                    </h1>
                    <p className="text-gray-600">
                        You don't have permission to access this page.
                    </p>
                </div>

                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                    <p className="text-sm text-red-700">
                        This page requires special permissions that your account doesn't have.
                        Please contact your administrator if you believe this is a mistake.
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={handleGoHome}
                        className="bg-gradient-to-r from-[rgb(193,233,233)] to-[rgb(173,213,213)] text-[#027074] font-semibold py-3 px-6 rounded-lg hover:shadow-lg transition-all hover:-translate-y-1"
                    >
                        Go to Home
                    </button>

                    <button
                        onClick={handleLogout}
                        className="bg-gradient-to-r from-[rgb(248,211,211)] to-[rgb(255,205,210)] text-[#c62828] font-semibold py-3 px-6 rounded-lg hover:shadow-lg transition-all hover:-translate-y-1"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Unauthorized;
