import React, { useState, useEffect } from 'react';
import { authService } from '../../services/authService';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    password: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const allUsers = authService.getAllUsers();
    setUsers(allUsers);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');

    if (!formData.username || !formData.name) {
      setMessage('Username and name are required');
      return;
    }

    const result = authService.addUser(formData);
    
    if (result.success) {
      setMessage('User added successfully!');
      setFormData({ username: '', name: '', password: '' });
      setShowForm(false);
      loadUsers();
    } else {
      setMessage(result.message);
    }
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const result = authService.deleteUser(userId);
      if (result.success) {
        setMessage('User deleted successfully!');
        loadUsers();
      } else {
        setMessage(result.message);
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="user-management">
      <div className="section-header">
        <h2>User Management</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
          disabled={users.length >= 6}
        >
          {showForm ? 'Cancel' : 'Add New User'}
        </button>
      </div>

      {message && (
        <div className={`message ${message.includes('successfully') ? 'success-message' : 'error-message'}`}>
          {message}
        </div>
      )}

      {users.length >= 6 && (
        <div className="warning-message">
          Maximum user limit reached (5 users + 1 admin)
        </div>
      )}

      {showForm && (
        <div className="user-form-card">
          <h3>Add New User</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username">Username *</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter username"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">
                Password 
                <span className="optional">(optional - defaults to "default123")</span>
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Leave blank for default password"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Add User
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="users-list">
        <h3>System Users ({users.length}/6)</h3>
        <div className="users-grid">
          {users.map(user => (
            <div key={user.id} className="user-card">
              <div className="user-header">
                <div className="user-name">{user.name}</div>
                <div className={`user-role ${user.role}`}>
                  {user.role.toUpperCase()}
                </div>
              </div>
              
              <div className="user-details">
                <div className="user-detail">
                  <strong>Username:</strong> {user.username}
                </div>
                <div className="user-detail">
                  <strong>Created:</strong> {formatDate(user.createdAt)}
                </div>
                <div className="user-detail">
                  <strong>Default Password:</strong> 
                  {user.password === 'admin123' || user.password === 'default123' ? ' Yes' : ' No'}
                </div>
              </div>

              {user.role !== 'admin' && (
                <div className="user-actions">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserManagement;