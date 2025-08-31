import { useState, useEffect } from 'react';

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      // Fetch user data or perform any necessary actions when token is set
      const fetchUserData = async () => {
        try {
          const response = await fetch('http://localhost:8080/api/user', {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          const data = await response.json();
          if (response.ok) {
            setUser(data.user);
          } else {
            throw new Error(data.error || 'Failed to fetch user data');
          }
        } catch (error) {
          console.error(error);
          logout();
        }
      };

      fetchUserData();
    } else {
      setUser(null);
    }
  }, [token]);

  const login = (userData) => {
    setUser(userData);
    setToken(userData.token);
    localStorage.setItem('token', userData.token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  return { user, token, login, logout };
};

export default useAuth;