const AUTH_STORAGE_KEY = 'cattle_herd_auth';
const USERS_STORAGE_KEY = 'cattle_herd_users';

// Default admin user
const defaultAdmin = {
  id: '1',
  username: 'admin',
  password: 'admin123',
  role: 'admin',
  name: 'System Administrator',
  createdAt: new Date().toISOString()
};

// Initialize with admin user if no users exist
const initializeUsers = () => {
  const existingUsers = localStorage.getItem(USERS_STORAGE_KEY);
  if (!existingUsers) {
    const initialUsers = [defaultAdmin];
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(initialUsers));
  }
};

export const authService = {
  login: (username, password) => {
    initializeUsers();
    const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
      const userSession = {
        id: user.id,
        username: user.username,
        role: user.role,
        name: user.name,
        loginTime: new Date().toISOString()
      };
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userSession));
      return { success: true, user: userSession };
    }
    return { success: false, message: 'Invalid username or password' };
  },

  logout: () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem(AUTH_STORAGE_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem(AUTH_STORAGE_KEY);
  },

  isAdmin: () => {
    const user = authService.getCurrentUser();
    return user && user.role === 'admin';
  },

  getAllUsers: () => {
    initializeUsers();
    return JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  },

  addUser: (userData) => {
    const users = authService.getAllUsers();
    
    if (users.find(u => u.username === userData.username)) {
      return { success: false, message: 'Username already exists' };
    }

    if (users.length >= 6) {
      return { success: false, message: 'Maximum user limit reached (5 users + 1 admin)' };
    }

    const newUser = {
      id: Date.now().toString(),
      username: userData.username,
      password: userData.password || 'default123',
      role: 'user',
      name: userData.name,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    return { success: true, user: newUser };
  },

  updateUser: (userId, userData) => {
    const users = authService.getAllUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex !== -1) {
      if (users[userIndex].role === 'admin' && userData.role !== 'admin') {
        return { success: false, message: 'Cannot change admin role' };
      }

      const usernameExists = users.find((u, index) => 
        index !== userIndex && u.username === userData.username
      );
      if (usernameExists) {
        return { success: false, message: 'Username already exists' };
      }

      users[userIndex] = { ...users[userIndex], ...userData };
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      return { success: true, user: users[userIndex] };
    }
    return { success: false, message: 'User not found' };
  },

  deleteUser: (userId) => {
    const users = authService.getAllUsers();
    const currentUser = authService.getCurrentUser();
    
    if (currentUser.id === userId) {
      return { success: false, message: 'Cannot delete your own account' };
    }

    const userToDelete = users.find(u => u.id === userId);
    if (userToDelete && userToDelete.role === 'admin') {
      return { success: false, message: 'Cannot delete admin account' };
    }

    const filteredUsers = users.filter(u => u.id !== userId);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(filteredUsers));
    return { success: true };
  },

  changePassword: (userId, currentPassword, newPassword) => {
    const users = authService.getAllUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex !== -1) {
      if (users[userIndex].password !== currentPassword) {
        return { success: false, message: 'Current password is incorrect' };
      }

      users[userIndex].password = newPassword;
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      return { success: true };
    }
    return { success: false, message: 'User not found' };
  }
};