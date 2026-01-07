import React from 'react'
import { useState } from "react";

const SignUp = ({ onClose }) => {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [userData, setUserData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    role: "ROLE_USER",
    accessCode: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { username, password, confirmPassword, role, accessCode } = userData;

    if (!username || !password || !confirmPassword || !role) {
      setError("All fields are required!");
      return;
    }

    if ((role === "ROLE_HR" || role === "ROLE_MANAGER") && !accessCode) {
      setError("Access code is required for HR and Manager roles!");
      return;
    }

    if (password.length < 6) {
      setError("Password must have atleast 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(username)) {
      setError("Invalid email format");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username,
          password: password,
          role: role,
          accessCode: accessCode
        })
      });
      const data = await response.json();

      if (response.ok) {
        console.log(data.data);
        setError("");
        setSuccess(data.message);
        setUserData({
          username: "",
          password: "",
          confirmPassword: "",
          role: "ROLE_USER",
          accessCode: ""
        })
        setTimeout(onClose, 800);
      } else {
        setError(data.message || "Error during sign-up. Try again.");
      }
    }
    catch (error) {
      setError(error.message || "Server error. Please try again later.");
    }
  }

  const showCode = userData.role === "ROLE_HR" || userData.role === "ROLE_MANAGER";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 flex justify-center items-center z-50 p-4"
      style={{
        background: 'linear-gradient(to bottom right, rgb(193, 233, 233), white, rgb(248, 211, 211))',
        animation: 'fadeIn 0.5s ease-in-out'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md max-h-[90vh] overflow-y-auto"
        style={{
          background: 'linear-gradient(135deg, rgba(193, 233, 233, 0.95), rgba(248, 211, 211, 0.95))',
          border: '2px solid rgb(193, 233, 233)',
          borderRadius: '15px',
          boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
          padding: '40px',
          animation: 'fadeIn 0.5s ease-in-out'
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-3xl font-bold leading-none transition-all w-10 h-10 flex items-center justify-center rounded-full"
          style={{
            color: '#027074',
            backgroundColor: 'transparent'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(193, 233, 233, 0.3)'}
          onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
        >
          ×
        </button>

        <h6
          className="text-2xl font-bold mb-6 text-center"
          style={{ color: '#027074' }}
        >
          Sign Up
        </h6>

        {error && (
          <div
            className="px-4 py-3 rounded-lg mb-4 text-sm font-medium border-2"
            style={{
              backgroundColor: 'rgba(248, 211, 211, 0.5)',
              borderColor: 'rgb(248, 211, 211)',
              color: '#c53030'
            }}
          >
            {error}
          </div>
        )}

        {success && (
          <div
            className="px-4 py-3 rounded-lg mb-4 text-sm font-medium border-2"
            style={{
              backgroundColor: 'rgba(193, 233, 233, 0.5)',
              borderColor: 'rgb(193, 233, 233)',
              color: '#027074'
            }}
          >
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            name="username"
            value={userData.username}
            placeholder="Enter Email"
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border-2 text-base transition-all"
            style={{
              borderColor: '#ddd',
              fontSize: '15px',
              backgroundColor: 'white'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'rgb(193, 233, 233)';
              e.target.style.boxShadow = '0 0 0 3px rgba(193, 233, 233, 0.2)';
              e.target.style.outline = 'none';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#ddd';
              e.target.style.boxShadow = 'none';
            }}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={userData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border-2 text-base transition-all"
            style={{
              borderColor: '#ddd',
              fontSize: '15px',
              backgroundColor: 'white'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'rgb(193, 233, 233)';
              e.target.style.boxShadow = '0 0 0 3px rgba(193, 233, 233, 0.2)';
              e.target.style.outline = 'none';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#ddd';
              e.target.style.boxShadow = 'none';
            }}
          />

          <input
            type="password"
            name="confirmPassword"
            value={userData.confirmPassword}
            placeholder="Confirm Password"
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border-2 text-base transition-all"
            style={{
              borderColor: '#ddd',
              fontSize: '15px',
              backgroundColor: 'white'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'rgb(193, 233, 233)';
              e.target.style.boxShadow = '0 0 0 3px rgba(193, 233, 233, 0.2)';
              e.target.style.outline = 'none';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#ddd';
              e.target.style.boxShadow = 'none';
            }}
          />

          <div>
            <select
              name="role"
              value={userData.role}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border-2 bg-white transition-all cursor-pointer"
              style={{
                borderColor: '#ddd',
                fontSize: '15px',
                color: '#333',
                backgroundColor: 'white'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'rgb(193, 233, 233)';
                e.target.style.boxShadow = '0 0 0 3px rgba(193, 233, 233, 0.2)';
                e.target.style.outline = 'none';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ddd';
                e.target.style.boxShadow = 'none';
              }}
            >
              <option value="ROLE_USER">User</option>
              <option value="ROLE_HR">HR</option>
              <option value="ROLE_MANAGER">Manager</option>
            </select>
            <p className="text-xs mt-2 ml-1" style={{ color: '#666' }}>
              * HR and Manager roles require an access code
            </p>
          </div>

          {showCode && (
            <div
              className="p-4 rounded-lg border-2"
              style={{
                backgroundColor: 'rgba(248, 211, 211, 0.3)',
                borderColor: 'rgb(248, 211, 211)'
              }}
            >
              <input
                type="text"
                name="accessCode"
                value={userData.accessCode}
                placeholder="Enter Access Code"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border-2 transition-all"
                style={{
                  borderColor: 'rgb(248, 211, 211)',
                  fontSize: '15px',
                  backgroundColor: 'white'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgb(193, 233, 233)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(193, 233, 233, 0.2)';
                  e.target.style.outline = 'none';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgb(248, 211, 211)';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <p className="text-xs mt-2 flex items-center" style={{ color: '#666' }}>
                <span className="mr-1">🔒</span> Contact your administrator for the access code
              </p>
            </div>
          )}

          <button
            type="submit"
            className="py-3 rounded-lg border-none cursor-pointer font-bold text-base transition-all mt-2"
            style={{
              background: 'linear-gradient(135deg, rgb(193, 233, 233), rgb(173, 213, 213))',
              color: '#027074',
              fontSize: '16px'
            }}
            onMouseEnter={(e) => {
              if (!e.target.disabled) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 5px 15px rgba(2, 112, 116, 0.3)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            Create Account
          </button>
        </form>

        <style>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    </div>
  );
};

export default SignUp;