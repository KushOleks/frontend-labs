import { createContext, useContext, useState } from 'react';
import PropTypes from 'prop-types';

const demoUser = {
  id: 'student',
  username: 'student',
  password: 'traffic',
  name: 'Студент',
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function login({ username, password }) {
    if (username.trim() !== demoUser.username || password !== demoUser.password) return false;
    setUser({ id: demoUser.id, username: demoUser.username, name: demoUser.name });
    return true;
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: user !== null, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

AuthProvider.propTypes = { children: PropTypes.node.isRequired };

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('useAuth requires AuthProvider');
  return auth;
}
