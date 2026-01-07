import { createContext, useContext, useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';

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

        if (!token) {
            setLoading(false);
            return;
        }

        try {
            const decoded = jwtDecode(token);

            // Check if token is expired
            if (decoded.exp * 1000 < Date.now()) {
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
            console.error("Invalid token", error);
            logout();
        } finally {
            setLoading(false);
        }
    };

    const login = (token) => {
        localStorage.setItem('token', token);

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

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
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