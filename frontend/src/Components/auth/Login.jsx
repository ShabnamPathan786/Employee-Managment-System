import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import {useAuth} from '../../context/AuthContext';


const Login = ({ onClose }) => {
  const navigate =useNavigate();
  const {login} =useAuth();
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { username, password } = formData;
    if (!username || !password) {
      setError("Both fields are required"
);
      setLoading(false);
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(username)) {
      setError("Invalid email format");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const result = await response.json();

      if (!response.ok) {
        setError("Invalid username or password");
        setLoading(false);
        return;
      }
      const token = result.data.accessToken || result.data.token;
      const refreshToken = result.data.refreshToken;
      login(token, refreshToken);
      setSuccess("Login successful! Redirecting...");
      console.log(result.data);
      
      setFormData({
        username: "",
        password: ""
      })
      
      setTimeout(()=>{
        const decoded = jwtDecode(result.data.token);
        const role = decoded.role || decoded.authorities?.[0]?.authority || decoded.authorities?.[0];

        if(role=='ROLE_ADMIN'){
          navigate('/admin');
        }else{
          navigate('/dashboard');
        }
        onClose();
      },1000);

    }
    catch (error) {
      console.error("Error:", error);
      setError(error.message || "Server error, try again later");
      setLoading(false);
    }
  };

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
        className="relative w-full max-w-md"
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
          Login to your account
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

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            name="username"
            value={formData.username}
            placeholder="Enter username"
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
            value={formData.password}
            placeholder="Your password"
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

          <button
            type="submit"
            disabled={loading}
            className="py-3 rounded-lg border-none cursor-pointer font-bold text-base transition-all mt-2"
            style={{
              background: loading ? '#e0e0e0' : 'linear-gradient(135deg, rgb(193, 233, 233), rgb(173, 213, 213))',
              color: loading ? '#999' : '#027074',
              fontSize: '16px',
              opacity: loading ? 0.6 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 5px 15px rgba(2, 112, 116, 0.3)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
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

export default Login;