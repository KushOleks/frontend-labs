import { createContext, useContext, useState } from 'react';
import PropTypes from 'prop-types';

const demoUser = {
  id: 'student',
  username: 'student',
  password: 'traffic',
  name: 'Студент',
};

const { password: demoPassword, ...publicUser } = demoUser;
const sessionKey = 'traffic-lights-assessment-user';

function restoreUser() {
  try {
    return localStorage.getItem(sessionKey) === publicUser.id ? publicUser : null;
  } catch {
    return null;
  }
}

function persistUser(user) {
  try {
    if (user) localStorage.setItem(sessionKey, user.id);
    else localStorage.removeItem(sessionKey);
  } catch {
    // Keep the in-memory session usable when browser storage is unavailable.
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(restoreUser);

  function login({ username, password }) {
    if (username.trim() !== demoUser.username || password !== demoPassword) return false;
    persistUser(publicUser);
    setUser(publicUser);
    return true;
  }

  function logout() {
    persistUser(null);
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
