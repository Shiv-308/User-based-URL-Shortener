import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await axios.get('http://localhost:3001/check-auth', {
        withCredentials: true
      });
      if (response.data.user) {
        setUser(response.data.user);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const response = await axios.post('http://localhost:3001/users/login', 
      { email, password },
      { withCredentials: true }
    );
    if (response.data.user) {
      setUser(response.data.user);
    }
    return response.data;
  };

  const signup = async (name, email, password) => {
    const response = await axios.post('http://localhost:3001/users',
      { name, email, password },
      { withCredentials: true }
    );
    return response.data;
  };

  const logout = async () => {
    await axios.get('http://localhost:3001/users/logout', {
      withCredentials: true
    });
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
