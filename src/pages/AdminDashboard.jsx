import React, { useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Shield, ShieldAlert, UserCog, User, Trash2 } from 'lucide-react';
import './AdminDashboard.scss';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(true); // Default to true or check localstorage
  
  const [users, setUsers] = useState([
    { id: 1, name: 'Alice Walker', email: 'alice@cafe.com', role: 'admin' },
    { id: 2, name: 'Bob Barista', email: 'bob@cafe.com', role: 'barista' },
    { id: 3, name: 'Charlie Chef', email: 'charlie@cafe.com', role: 'kitchen' },
    { id: 4, name: 'Diana Manager', email: 'diana@cafe.com', role: 'manager' }
  ]);

  useEffect(() => {
    // Basic auth check
    const role = localStorage.getItem('userRole');
    // If we want strict check:
    if (role && role !== 'admin') {
      setIsAdmin(false);
    }
    // Note: if no role is set or just testing, we default to showing it for demo purposes,
    // but in a real app would redirect.
  }, []);

  const handleRoleChange = (userId, newRole) => {
    setUsers(users.map(u => 
      u.id === userId ? { ...u, role: newRole } : u
    ));
  };

  const handleDeleteUser = (userId) => {
    if(window.confirm('Are you sure you want to remove this user?')) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  if (!isAdmin) {
    return (
      <div className="unauthorized-container">
        <ShieldAlert size={64} className="error-icon" />
        <h2>Access Denied</h2>
        <p>You do not have administrator privileges to view this page.</p>
        <button className="back-btn" onClick={() => navigate('/home')}>Return to Home</button>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <nav className="admin-nav">
        <div className="nav-header">
          <Shield className="shield-icon" size={24} />
          <h1>Admin Control Center</h1>
        </div>
        <button className="back-btn" onClick={() => navigate('/home')}>Back to POS</button>
      </nav>

      <main className="admin-main">
        <div className="users-card">
          <div className="card-header">
            <UserCog size={20} />
            <h2>User Role Management</h2>
          </div>
          
          <div className="users-table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email / Username</th>
                  <th>Current Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>
                      <div className="user-name">
                        <User size={16} />
                        {user.name}
                      </div>
                    </td>
                    <td className="user-email">{user.email}</td>
                    <td>
                      <select 
                        className={`role-select role-${user.role}`}
                        value={user.role} 
                        onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      >
                        <option value="admin">Admin</option>
                        <option value="manager">Manager</option>
                        <option value="barista">Barista</option>
                        <option value="kitchen">Kitchen Staff</option>
                      </select>
                    </td>
                    <td>
                      <button className="delete-btn" onClick={() => handleDeleteUser(user.id)}>
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan="4" className="no-users">No users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
