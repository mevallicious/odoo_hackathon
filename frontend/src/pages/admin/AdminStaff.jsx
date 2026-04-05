// src/pages/admin/AdminStaff.jsx
import React, { useState, useEffect } from 'react';
import api from '../../api/config'

export default function AdminStaffManagement() {
    const [staff, setStaff] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [newStaff, setNewStaff] = useState({ username: '', email: '', password: '' });

    const fetchStaff = async () => {
        try {
            const res = await api.get('/auth/users'); 
            setStaff(res.data);
        } catch (err) {
            console.error("Fetch Error:", err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchStaff();
    }, []);

    const handleChangeNew = (e) => setNewStaff(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleCreateStaff = async (e) => {
        e.preventDefault();
        try {
            setCreating(true);
            const res = await api.post('/auth/create-staff', newStaff);
            setStaff(prev => [res.data.user, ...prev]);
            setNewStaff({ username: '', email: '', password: '' });
            alert('Staff created');
        } catch (err) {
            console.error('Create staff failed', err);
            alert('Create failed: ' + (err.response?.data?.message || err.message));
        } finally {
            setCreating(false);
        }
    };

    const handleUpdate = async (id, field, value) => {
        try {
            await api.patch(`/auth/update-status/${id}`, { [field]: value });
            setStaff(prev => prev.map(s => s._id === id ? { ...s, [field]: value } : s));
        } catch (err) {
            alert("Update failed: " + err.message);
        }
    };

    if (isLoading) return <div className="admin-loader">Accessing Staff Records...</div>;

    return (
        <div className="admin-staff-wrapper">
            <header className="admin-header">
                <div className="title-area">
                    <h1>Staff Management</h1>
                    <p>Manage permissions and access levels for the terminal.</p>
                </div>
                <button className="add-btn">+ Register New Staff</button>
            </header>
            <div className="create-staff-card">
                <form className="create-staff-form" onSubmit={handleCreateStaff}>
                    <input name="username" placeholder="Username" value={newStaff.username} onChange={handleChangeNew} required />
                    <input name="email" placeholder="Email" value={newStaff.email} onChange={handleChangeNew} required type="email" />
                    <input name="password" placeholder="Password" value={newStaff.password} onChange={handleChangeNew} required type="password" />
                    <button type="submit" disabled={creating}>{creating ? 'Creating...' : 'Create Staff'}</button>
                </form>
            </div>

            <div className="staff-table-card">
                <table className="staff-table">
                    <thead>
                        <tr>
                            <th>USERNAME</th>
                            <th>EMAIL ADDRESS</th>
                            <th>ROLE</th>
                            <th>STATUS</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {staff.map(member => (
                            <tr key={member._id}>
                                <td className="user-cell">
                                    <div className="avatar">{member.username.charAt(0)}</div>
                                    <strong>{member.username}</strong>
                                </td>
                                <td>{member.email}</td>
                                <td>
                                    <select 
                                        value={member.role} 
                                        onChange={(e) => handleUpdate(member._id, 'role', e.target.value)}
                                        className="role-select"
                                    >
                                        <option value="User">User</option>
                                        <option value="Staff">Staff</option>
                                        <option value="Admin">Admin</option>
                                    </select>
                                </td>
                                <td>
                                    <span className={`status-tag ${member.active ? 'active' : 'inactive'}`}>
                                        {member.active ? '● Active' : '○ Inactive'}
                                    </span>
                                </td>
                                <td>
                                    <button 
                                        className={`toggle-btn ${member.active ? 'deactivate' : 'activate'}`}
                                        onClick={() => handleUpdate(member._id, 'active', !member.active)}
                                    >
                                        {member.active ? 'Deactivate' : 'Activate'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
