import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
}

export interface StudentMarks {
  studentId: string;
  studentName: string;
  grade: string;
  subjects: {
    name: string;
    marks: number;
    maxMarks: number;
  }[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  marks: StudentMarks[];
  addMarks: (marksData: StudentMarks) => void;
  getMarksForStudent: (studentEmail: string) => StudentMarks | undefined;
  getAllMarks: () => StudentMarks[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users storage
const mockUsers: User[] = [];

// Admin credentials
const ADMIN_EMAIL = 'admin@chaitanyagurukula.edu';
const ADMIN_PASSWORD = 'admin123';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [marks, setMarks] = useState<StudentMarks[]>([]);

  const login = (email: string, password: string): boolean => {
    // Check for admin login
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const adminUser: User = {
        id: 'admin_001',
        name: 'Administrator',
        email: ADMIN_EMAIL,
        isAdmin: true,
      };
      setUser(adminUser);
      return true;
    }

    // Regular user login
    const existingUser = mockUsers.find(u => u.email === email);
    if (existingUser) {
      setUser(existingUser);
      return true;
    }
    
    // For demo, create user on login if doesn't exist
    const newUser: User = {
      id: `user_${Date.now()}`,
      name: email.split('@')[0],
      email,
      isAdmin: false,
    };
    mockUsers.push(newUser);
    setUser(newUser);
    return true;
  };

  const signup = (name: string, email: string, password: string): boolean => {
    const existingUser = mockUsers.find(u => u.email === email);
    if (existingUser) {
      return false;
    }
    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      email,
      isAdmin: false,
    };
    mockUsers.push(newUser);
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const addMarks = (marksData: StudentMarks) => {
    setMarks(prev => {
      const existingIndex = prev.findIndex(m => m.studentId === marksData.studentId);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = marksData;
        return updated;
      }
      return [...prev, marksData];
    });
  };

  const getMarksForStudent = (studentEmail: string): StudentMarks | undefined => {
    return marks.find(m => m.studentId === studentEmail);
  };

  const getAllMarks = (): StudentMarks[] => {
    return marks;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.isAdmin || false,
        login,
        signup,
        logout,
        marks,
        addMarks,
        getMarksForStudent,
        getAllMarks,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
