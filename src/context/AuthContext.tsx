import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';
import { dummyUsers } from '../data/dummyData';
import type { User } from '../types';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, role: 'admin' | 'employee') => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = (email: string, role: 'admin' | 'employee'): boolean => {
    const user = dummyUsers.find(u => u.email === email && u.role === role);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
