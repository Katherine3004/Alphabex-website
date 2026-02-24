'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { User, GradeLevel } from '@/types';
import {
  getCurrentUser,
  setCurrentUser,
  authenticateUser,
  saveUser,
  findUserByEmail,
  updateUser,
  generateId,
  logout as logoutStorage,
} from '@/utils/storage';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

interface RegisterData {
  parentName: string;
  email: string;
  password: string;
  childName: string;
  childGradeLevel: GradeLevel;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setIsLoading(false);
  }, []);

  const login = useCallback(
    async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
      const authenticatedUser = authenticateUser(email, password);
      if (authenticatedUser) {
        setCurrentUser(authenticatedUser);
        setUser(authenticatedUser);
        return { success: true };
      }
      return { success: false, error: 'Invalid email or password' };
    },
    []
  );

  const register = useCallback(
    async (data: RegisterData): Promise<{ success: boolean; error?: string }> => {
      // Check if email already exists
      if (findUserByEmail(data.email)) {
        return { success: false, error: 'Email already registered' };
      }

      const newUser: User = {
        id: generateId(),
        email: data.email,
        password: data.password,
        parentName: data.parentName,
        child: {
          name: data.childName,
          gradeLevel: data.childGradeLevel,
          preferredSubjects: [],
        },
        createdAt: new Date().toISOString(),
      };

      saveUser(newUser);
      setCurrentUser(newUser);
      setUser(newUser);
      return { success: true };
    },
    []
  );

  const logout = useCallback(() => {
    logoutStorage();
    setUser(null);
    router.push('/');
  }, [router]);

  const updateProfile = useCallback(
    (updates: Partial<User>) => {
      if (user) {
        const updatedUser = { ...user, ...updates };
        updateUser(updatedUser);
        setUser(updatedUser);
      }
    },
    [user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
