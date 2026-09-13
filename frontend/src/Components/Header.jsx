import React, { useState } from 'react';
import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import SignUp from "./auth/SignUp.jsx";
import Login from "./auth/Login.jsx";
import { useAuth } from '../context/AuthContext';

function Header() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const [showSignForm, setShowSignForm] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const getRoleDisplay = () => {
    if (!user?.role) return 'User';
    const role = user.role.toUpperCase();
    if (role.includes('ADMIN')) return 'Admin';
    if (role.includes('HR')) return 'HR';
    if (role.includes('MANAGER')) return 'Manager';
    return 'User';
  };

  const getDashboardLink = () => {
    return user?.role?.includes('ADMIN') ? '/admin' : '/dashboard';
  };

  const canAddEmployee = () => {
    return user?.role && ['ADMIN', 'HR', 'MANAGER'].some(role =>
      user.role.toUpperCase().includes(role)
    );
  };

  return (
    <>
      <nav className="header">
        <div className="logo">Employee-Manager</div>

        <div className="nav-Links">
          

          {isAuthenticated() && (
            <>
              <Link to="/">Home</Link>
              <Link to={getDashboardLink()}>Dashboard</Link>
              <Link to="/emp">Employees</Link>
              {canAddEmployee() && (
                <Link to="/add">Add Employee</Link>
              )}
            </>
          )}
        </div>

        <div className="auth-btn">
          {!isAuthenticated() ? (
            <>
              <button
                onClick={() => setShowSignForm(true)}
                className="sign-btn"
              >
                Sign Up
              </button>
              <button
                onClick={() => setShowLoginForm(true)}
                className="login-btn"
              >
                Login
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <div className="text-sm text-right">
                <div className="font-semibold text-[#027074]">{user?.username}</div>
                <div className="text-xs text-gray-600">{getRoleDisplay()}</div>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors font-medium"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {showSignForm && <SignUp onClose={() => setShowSignForm(false)} />}
      {showLoginForm && <Login onClose={() => setShowLoginForm(false)} />}
    </>
  );
}

export default Header;