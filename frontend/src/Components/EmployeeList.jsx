import React, { useEffect, useState } from "react";
import "./EmployeeList.css";
import api from "../api/api";
import { useNavigate } from 'react-router-dom';

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [totalElements, setTotalElements] = useState(0);
    const pageSize = 8;
    const navigate = useNavigate();

    useEffect(() => {
        fetchEmployees(page, search);
    }, [page]);

    const fetchEmployees = async (currentPage = 0, query = "") => {
        setLoading(true);
        try {
            const params = {
                page: currentPage,
                size: pageSize,
                sortBy: "id",
                sortDir: "desc"
            };
            if (query && query.trim()) {
                params.search = query.trim();
            }

            const response = await api.get("/employees", { params });
            if (response.data && response.data.content) {
                setEmployees(response.data.content);
                setTotalPages(response.data.totalPages || 1);
                setTotalElements(response.data.totalElements || 0);
            } else if (Array.isArray(response.data)) {
                setEmployees(response.data);
            }
        } catch (e) {
            console.error("Error fetching employees:", e);
            if (e.response?.status === 403) {
                alert("Access denied: You do not have permission");
            } else if (e.response?.status === 401) {
                alert("Session expired. Please login again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setPage(0);
        fetchEmployees(0, search);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this employee?")) {
            try {
                await api.delete(`/employees/${id}`);
                fetchEmployees(page, search);
            } catch (e) {
                alert("Delete failed. You might not have permission.");
            }
        }
    };

    const handleUpdate = (emp) => {
        navigate("/add", { state: { employee: emp, isEdit: true } });
    };

    return (
        <div className="employee-table-container">
            {/* Search Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
                <h2 style={{ color: '#027074', margin: 0 }}>Employee Directory ({totalElements})</h2>
                <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '8px' }}>
                    <input
                        type="text"
                        placeholder="Search by name, email, department..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', minWidth: '250px' }}
                    />
                    <button type="submit" style={{ padding: '8px 16px', background: '#027074', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
                        Search
                    </button>
                </form>
            </div>

            {loading ? (
                <p className="loading">Loading employees...</p>
            ) : employees.length === 0 ? (
                <p className="no-employees">No employees found</p>
            ) : (
                <>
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
                                        <button onClick={() => handleDelete(emp.id)} className="delete-btn">Delete</button>
                                        <button onClick={() => handleUpdate(emp)} className="update-btn">Update</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Pagination Controls */}
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginTop: '20px' }}>
                        <button
                            disabled={page === 0}
                            onClick={() => setPage(prev => Math.max(0, prev - 1))}
                            style={{
                                padding: '6px 14px',
                                background: page === 0 ? '#ddd' : '#027074',
                                color: page === 0 ? '#888' : '#fff',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: page === 0 ? 'not-allowed' : 'pointer'
                            }}
                        >
                            Previous
                        </button>
                        <span>Page {page + 1} of {Math.max(1, totalPages)}</span>
                        <button
                            disabled={page + 1 >= totalPages}
                            onClick={() => setPage(prev => prev + 1)}
                            style={{
                                padding: '6px 14px',
                                background: page + 1 >= totalPages ? '#ddd' : '#027074',
                                color: page + 1 >= totalPages ? '#888' : '#fff',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: page + 1 >= totalPages ? 'not-allowed' : 'pointer'
                            }}
                        >
                            Next
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default EmployeeList;
