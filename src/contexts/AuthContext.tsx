import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'teacher' | 'parent' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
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
  login: (email: string, password: string, role: UserRole) => boolean;
  signup: (name: string, email: string, password: string, role: UserRole) => boolean;
  logout: () => void;
  marks: StudentMarks[];
  addMarks: (marksData: StudentMarks) => void;
  getMarksForStudent: (studentEmail: string) => StudentMarks | undefined;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users storage
const mockUsers: User[] = [];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [marks, setMarks] = useState<StudentMarks[]>([]);

  const login = (email: string, password: string, role: UserRole): boolean => {
    // Simple mock login - in production, validate against backend
    const existingUser = mockUsers.find(u => u.email === email && u.role === role);
    if (existingUser) {
      setUser(existingUser);
      return true;
    }
    // For demo, create user on login if doesn't exist
    const newUser: User = {
      id: `user_${Date.now()}`,
      name: email.split('@')[0],
      email,
      role,
    };
    mockUsers.push(newUser);
    setUser(newUser);
    return true;
  };

  const signup = (name: string, email: string, password: string, role: UserRole): boolean => {
    const existingUser = mockUsers.find(u => u.email === email);
    if (existingUser) {
      return false;
    }
    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      email,
      role,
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

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        marks,
        addMarks,
        getMarksForStudent,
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
