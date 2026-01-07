import React, { useEffect, useState } from "react";
import "./EmployeeList.css";
import api from "../api/api";
import { useNavigate } from 'react-router-dom';

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate=useNavigate();

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await api.get("/employees");
            console.log("Employees:", response.data);
            setEmployees(response.data);
        } catch (e) {
            console.error("Error fetching employees:", e);

            if (e.response?.status === 403) {
                alert("Access denied: You do not have permission");
            } else if (e.response?.status === 401) {
                alert("Session expired. Please login again.");
            } else {
                alert("Unable to connect to server");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleDelete= async(id)=>{
        if(window.confirm("Are you sure you want to delete this employee")){
            try{
                await api.delete(`/employees/${id}`);
                setEmployees(employees.filter(emp =>emp.id!==id))
            }catch(e){
                alert("Delete failed. You might not have permission.");
            }
        }
    };
 const handleUpdate=async(emp)=>{
     navigate("/add", {state:{ employee:emp,isEdit:true }});
 };
    if (loading) {
        return <p className="loading">Loading employees...</p>;
    }

    return (
        <div className="employee-table-container">
            {employees.length === 0 ? (
                <p className="no-employees">No employees found</p>
            ) : (
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Department</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(emp => (
                            <tr key={emp.id}>
                                <td>{emp.name}</td>
                                <td>{emp.phone}</td>
                                <td>{emp.email}</td>
                                <td>{emp.department}</td>
                                <td>
                                    <button onClick={()=>handleDelete(emp.id)} className="delete-btn">Delete</button>
                                    <button  onClick={()=>handleUpdate(emp)} className="update-btn">Update</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default EmployeeList;
