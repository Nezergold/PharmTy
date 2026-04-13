import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'pharmacy' | 'admin';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'customer' | 'pharmacy' | 'admin') => void;
  signup: (name: string, email: string, password: string, role: 'customer' | 'pharmacy' | 'admin') => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, role: 'customer' | 'pharmacy' | 'admin') => {
    // Mock login
    setUser({
      id: '1',
      name: email.split('@')[0],
      email,
      role,
    });
  };

  const signup = (name: string, email: string, password: string, role: 'customer' | 'pharmacy' | 'admin') => {
    // Mock signup
    setUser({
      id: Math.random().toString(),
      name,
      email,
      role,
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
