import React, { useState, useEffect } from 'react';
import Login from './components/auth/Login';
import UserManagement from './components/auth/UserManagement';
import ChangePassword from './components/auth/ChangePassword';
import CowForm from './components/CowForm';
import CowList from './components/CowList';
import { authService } from './services/authService';
import { cowService } from './services/cowService';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [cows, setCows] = useState([]);
  const [editingCow, setEditingCow] = useState(null);
  const [activeTab, setActiveTab] = useState('herd');

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
    loadCows();
  }, []);

  const loadCows = () => {
    const allCows = cowService.getAllCows();
    setCows(allCows);
  };

  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
    setActiveTab('herd');
  };

  const handleAddCow = (cowData) => {
    if (editingCow) {
      cowService.updateCow(editingCow.id, cowData);
      setEditingCow(null);
    } else {
      cowService.addCow(cowData);
    }
    loadCows();
  };

  const handleEditCow = (cow) => {
    setEditingCow(cow);
  };

  const handleDeleteCow = (cowId) => {
    if (window.confirm('Are you sure you want to remove this cow from the herd?')) {
      cowService.deleteCow(cowId);
      loadCows();
    }
  };

  const handleCancelEdit = () => {
    setEditingCow(null);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <div className="header-content">
            <div className="header-title">
              <h1>🐄 Cattle Herd Manager</h1>
              <p>Welcome back, {currentUser.name}!</p>
            </div>
            <div className="header-actions">
              <span className="user-info">
                Logged in as: <strong>{currentUser.username}</strong> 
                ({currentUser.role})
              </span>
              <button className="btn btn-secondary logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </header>

        <nav className="app-nav">
          <button 
            className={`nav-btn ${activeTab === 'herd' ? 'active' : ''}`}
            onClick={() => setActiveTab('herd')}
          >
            🐮 Herd Management
          </button>
          
          <button 
            className={`nav-btn ${activeTab === 'password' ? 'active' : ''}`}
            onClick={() => setActiveTab('password')}
          >
            🔒 Change Password
          </button>
          
          {authService.isAdmin() && (
            <button 
              className={`nav-btn ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              👥 User Management
            </button>
          )}
        </nav>

        <div className="app-content">
          {activeTab === 'herd' && (
            <>
              <div className="form-section">
                <CowForm
                  onSubmit={handleAddCow}
                  editingCow={editingCow}
                  onCancel={handleCancelEdit}
                />
              </div>

              <div className="list-section">
                <CowList
                  cows={cows}
                  onEdit={handleEditCow}
                  onDelete={handleDeleteCow}
                />
              </div>
            </>
          )}

          {activeTab === 'password' && (
            <div className="full-width-section">
              <ChangePassword />
            </div>
          )}

          {activeTab === 'users' && authService.isAdmin() && (
            <div className="full-width-section">
              <UserManagement />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;