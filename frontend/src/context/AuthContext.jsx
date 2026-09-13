import { createContext, useContext, useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = () => {
        const token = localStorage.getItem('token');
        const refreshToken = localStorage.getItem('refreshToken');

        if (!token) {
            setLoading(false);
            return;
        }

        try {
            const decoded = jwtDecode(token);

            // If access token is expired but refresh token exists, we keep user info and let axios interceptor refresh it on next request
            if (decoded.exp * 1000 < Date.now() && !refreshToken) {
                logout();
                setLoading(false);
                return;
            }

            setUser({
                username: decoded.sub,
                role: decoded.role || decoded.authorities?.[0]?.authority || decoded.authorities?.[0],
                token: token
            });
        } catch (error) {
            console.error("Invalid token during checkAuth", error);
            logout();
        } finally {
            setLoading(false);
        }
    };

    const login = (token, refreshToken) => {
        localStorage.setItem('token', token);
        if (refreshToken) {
            localStorage.setItem('refreshToken', refreshToken);
        }

        try {
            const decoded = jwtDecode(token);
            setUser({
                username: decoded.sub,
                role: decoded.role || decoded.authorities?.[0]?.authority || decoded.authorities?.[0],
                token: token
            });
        } catch (error) {
            console.error("Error decoding token during login", error);
        }
    };

    const logout = async () => {
        const currentUsername = user?.username;
        try {
            if (currentUsername) {
                await axios.post(
                    `${import.meta.env.VITE_API_URL || "http://localhost:8080/api"}/auth/logout`,
                    { username: currentUsername }
                );
            }
        } catch (err) {
            console.warn("Error calling backend logout:", err);
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('refreshToken');
            setUser(null);
        }
    };

    const hasRole = (roles) => {
        if (!user) return false;

        if (Array.isArray(roles)) {
            return roles.includes(user.role);
        }

        return user.role === roles;
    };

    const canEdit = () => {
        return hasRole(['ROLE_ADMIN', 'ROLE_HR', 'ROLE_MANAGER']);
    };

    const canView = () => {
        return hasRole(['ROLE_ADMIN', 'ROLE_USER', 'ROLE_HR', 'ROLE_MANAGER']);
    };

    const isAuthenticated = () => {
        return user !== null;
    };

    return (
        <AuthContext.Provider value={{
            user,              // Current user info
            login,             // Login function
            logout,            // Logout function
            hasRole,           // Role check function
            canEdit,           // Edit permission check
            canView,           // View permission check
            isAuthenticated,   // Check if user is logged in
            loading            // Loading state
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;