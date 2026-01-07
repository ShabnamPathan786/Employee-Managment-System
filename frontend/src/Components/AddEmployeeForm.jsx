import React from 'react'
import { useState } from "react";
import {useLocation,useNavigate} from 'react-router-dom';
import "./AddEmployeeForm.css";
import api from "../api/api"; // ✅ Import your configured api

function AddEmployeeForm() {
    const location=useLocation();
    const navigate=useNavigate();
    const isEdit=location.state?.isEdit||false;
    const existingEmp=location.state?.employee || null;

    const [formData, setformData] = useState({
        name: existingEmp?.name || "",
        phone: existingEmp?.phone || "",
        email: existingEmp?.email || "",
        department: existingEmp?.department || "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const handleChange = (e) => {
        setError("");
        const { name, value } = e.target;
        setformData({ ...formData, [name]: value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError("invalid email format");
            setLoading(false);
            return; // Don't clear form on validation error
        }

        try {
            if(isEdit){
                await api.put(`/employees/${existingEmp.id}`,formData);
                alert("Employee added successfully!");
            }else{
                const response = await api.post("/employees", formData);

                alert("Employee added successfully");
            }
            navigate("/emp");
            setformData({ name: "", phone: "", email: "", department: "" });

        } catch (error) {
            console.error("Error:", error);

            // Better error handling
            if (error.response?.status === 401) {
                setError("Unauthorized. Please login again.");
            } else if (error.response?.status === 403) {
                setError("Access denied. You don't have permission.");
            } else if (error.response?.data?.message) {
                setError(error.response.data.message);
            } else {
                setError("Server error while adding employee");
            }
        } finally {
            setLoading(false);
        }
    };

    const isFormIncomplete = Object.values(formData).some((value) => value.trim() === "");

    return (
        <div className="form-container">

            <form className="form" onSubmit={handleSubmit}>
                <button className="close-btn" type="button" onClick={() => window.history.back()}>
                    ×
                </button>
                <div className='w-full text-center px-1'>
                    <span className="text-red-500 ">{error}</span>
                </div>

                <h6 className="text-center">Add Employee Details</h6>
                <input
                    type="text"
                    placeholder='enter Name'
                    name="name"
                    value={formData.name}
                    readOnly={isEdit}
                    onChange={handleChange}
                    required
                />
                <input
                    type="number"
                    placeholder='enter mobileNo'
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />
                <input
                    type="email"
                    placeholder='Email'
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    placeholder="Department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                />
                <button type="submit" disabled={isFormIncomplete || loading}>
                    {loading ? "saving..." : "save"}
                </button>
            </form>
        </div>
    )
}

export default AddEmployeeForm