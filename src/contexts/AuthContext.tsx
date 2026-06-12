import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api, User } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const savedUser = localStorage.getItem('auth_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = api.getToken();
      if (token) {
        try {
          const { user } = await api.getProfile();
          localStorage.setItem('auth_user', JSON.stringify(user));
          setUser(user);
        } catch (error: any) {
          // Only clear token if it's explicitly an auth error, not a network error
          if (error?.status === 401 || error?.status === 403 || error?.error === 'Unauthorized' || error?.error === 'User not found') {
            api.clearToken();
            localStorage.removeItem('auth_user');
            setUser(null);
          }
        }
      } else {
        localStorage.removeItem('auth_user');
        setUser(null);
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    const { token, user } = await api.login(email, password);
    api.setToken(token);
    localStorage.setItem('auth_user', JSON.stringify(user));
    setUser(user);
  };

  const register = async (email: string, password: string, name: string) => {
    const { token, user } = await api.register(email, password, name);
    api.setToken(token);
    localStorage.setItem('auth_user', JSON.stringify(user));
    setUser(user);
  };

  const logout = () => {
    api.clearToken();
    localStorage.removeItem('auth_user');
    setUser(null);
  };

  const updateUser = (updatedUser: User) => {
    localStorage.setItem('auth_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
