import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserProgress, AuthContextType, Badge } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is already logged in (localStorage persistence)
    const savedUser = localStorage.getItem('easymath_user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication - in real app, this would be an API call
    if (email && password) {
      const newUser: User = {
        id: '1',
        name: email.split('@')[0],
        email,
        progress: {
          completedLessons: [],
          lessonScores: {},
          purchasedLessons: [],
          totalScore: 0,
          badges: [],
          stars: 0
        }
      };
      
      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem('easymath_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    // Mock registration - in real app, this would be an API call
    if (name && email && password) {
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
        progress: {
          completedLessons: [],
          lessonScores: {},
          purchasedLessons: [],
          totalScore: 0,
          badges: [],
          stars: 0
        }
      };
      
      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem('easymath_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('easymath_user');
  };

  const updateProgress = (progress: Partial<UserProgress>) => {
    if (user) {
      const updatedUser = {
        ...user,
        progress: {
          ...user.progress,
          ...progress
        }
      };
      setUser(updatedUser);
      localStorage.setItem('easymath_user', JSON.stringify(updatedUser));
    }
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isAuthenticated,
    updateProgress
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};