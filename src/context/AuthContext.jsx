import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for an active session (e.g., in localStorage or Firebase)
    const storedUser = localStorage.getItem('ipredict_adminUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulate API/Firebase call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'admin@ipredict.com') {
          const user = {
            id: 'admin_123',
            email,
            name: 'System Admin',
            role: 'Super Admin'
          };
          setCurrentUser(user);
          localStorage.setItem('ipredict_adminUser', JSON.stringify(user));
          resolve(user);
        } else {
          reject('Invalid credentials');
        }
      }, 800);
    });
  };

  const logout = async () => {
    // Simulate logout
    return new Promise((resolve) => {
      setTimeout(() => {
        setCurrentUser(null);
        localStorage.removeItem('ipredict_adminUser');
        resolve();
      }, 500);
    });
  };

  const value = {
    currentUser,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
