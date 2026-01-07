import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children, allowedRoles }) => {
    const { isAuthenticated, hasRole, loading } = useAuth();

    // Show loading spinner while checking auth
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-xl text-[#027074] font-semibold">Loading...</div>
            </div>
        );
    }

    // Check if user is authenticated
    if (!isAuthenticated()) {
        return <Navigate to="/" replace />;
    }

    // If allowedRoles is specified, check if user has the required role
    if (allowedRoles && allowedRoles.length > 0) {
        if (!hasRole(allowedRoles)) {
            return <Navigate to="/unauthorized" replace />;
        }
    }

    return children;
};

export default PrivateRoute;