import { createContext, useContext, useState, useEffect } from 'react';

export const USER_ROLES = {
  STUDENT: 'STUDENT',
  ADMIN: 'ADMIN',
  GLOBAL_ADMIN: 'GLOBAL_ADMIN',
};

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for stored auth on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('myCourseBuddy_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem('myCourseBuddy_user');
      }
    }
    setLoading(false);
  }, []);

  const login = (role, email, password) => {
    // Mock authentication - just set the user role
    const mockUser = {
      id: '1',
      role: role,
      email: email || `${role.toLowerCase()}@example.com`,
      name: `${role} User`,
    };
    setUser(mockUser);
    localStorage.setItem('myCourseBuddy_user', JSON.stringify(mockUser));
  };

  const register = (role, userData) => {
    // Mock registration - in real app, this would create a new user
    const mockUser = {
      id: String(Date.now()),
      role: role,
      email: userData.email,
      name: userData.name,
      mobileNumber: userData.mobileNumber || '',
      collegeName: userData.collegeName || '',
      companyName: userData.companyName || '',
    };
    setUser(mockUser);
    localStorage.setItem('myCourseBuddy_user', JSON.stringify(mockUser));
    
    // Also update student profile data if student
    if (role === USER_ROLES.STUDENT) {
      const existingProfile = localStorage.getItem('student_profileData');
      const profileData = existingProfile ? JSON.parse(existingProfile) : {};
      const updatedProfile = {
        ...profileData,
        name: userData.name,
        email: userData.email,
        mobileNumber: userData.mobileNumber || '',
        collegeName: userData.collegeName || '',
        companyName: userData.companyName || '',
      };
      localStorage.setItem('student_profileData', JSON.stringify(updatedProfile));
    }
    
    return mockUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('myCourseBuddy_user');
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

