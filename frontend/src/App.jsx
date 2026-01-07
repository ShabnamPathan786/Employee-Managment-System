import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './Components/Header.jsx';
import EmployeeList from './Components/EmployeeList.jsx';
import AddEmployeeForm from './Components/AddEmployeeForm.jsx';
import Home from './Components/Home.jsx';
import AdminDashboard from './Components/admin/AdminDashboard.jsx';
import UserDashboard from './Components/user/UserDashboard.jsx';
import Unauthorized from './Components/Unauthorized.jsx';
import PrivateRoute from './routes/PrivateRoute.jsx';


function App() {
  return (
    
    <BrowserRouter>
      <Header />
      <div className="content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Admin Only Routes */}
          <Route
            path="/admin"
            element={
              <PrivateRoute allowedRoles={['ROLE_ADMIN']}>
                <AdminDashboard />
              </PrivateRoute>
            }
          />

          {/* User, HR, Manager Routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute allowedRoles={['ROLE_USER', 'ROLE_HR', 'ROLE_MANAGER']}>
                <UserDashboard />
              </PrivateRoute>
            }
          />

          {/* Protected Routes - All Authenticated Users */}
          <Route
            path="/emp"
            element={
              <PrivateRoute allowedRoles={['ROLE_ADMIN', 'ROLE_USER', 'ROLE_HR', 'ROLE_MANAGER']}>
                <EmployeeList />
              </PrivateRoute>
            }
          />

          {/* Add Employee - Admin, HR, Manager Only */}
          <Route
            path="/add"
            element={
              <PrivateRoute allowedRoles={['ROLE_ADMIN', 'ROLE_HR', 'ROLE_MANAGER']}>
                <AddEmployeeForm />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
    
  );
}

export default App;