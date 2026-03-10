import { createContext, useContext, useState, useEffect } from 'react';

const GlobalAdminContext = createContext(null);

export const useGlobalAdmin = () => {
  const context = useContext(GlobalAdminContext);
  if (!context) {
    throw new Error('useGlobalAdmin must be used within a GlobalAdminProvider');
  }
  return context;
};

// Mock data generators
const generateMockAdmins = () => [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    status: 'active',
    role: 'ADMIN',
    permissions: ['courses', 'students', 'certificates'],
    createdAt: '2024-01-01',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    status: 'active',
    role: 'ADMIN',
    permissions: ['courses', 'students'],
    createdAt: '2024-01-15',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    status: 'disabled',
    role: 'ADMIN',
    permissions: ['courses'],
    createdAt: '2024-02-01',
  },
];

const generateMockTransactions = () => [
  {
    id: '1',
    studentId: '1',
    studentName: 'Alice Johnson',
    courseId: '1',
    courseName: 'Introduction to React',
    amount: 49.99,
    status: 'success',
    date: '2024-02-05',
    transactionId: 'TXN-2024-001',
  },
  {
    id: '2',
    studentId: '2',
    studentName: 'Bob Smith',
    courseId: '4',
    courseName: 'UI/UX Design Principles',
    amount: 39.99,
    status: 'success',
    date: '2024-02-05',
    transactionId: 'TXN-2024-002',
  },
  {
    id: '3',
    studentId: '3',
    studentName: 'Charlie Brown',
    courseId: '2',
    courseName: 'Advanced JavaScript',
    amount: 59.99,
    status: 'failed',
    date: '2024-02-04',
    transactionId: 'TXN-2024-003',
  },
  {
    id: '4',
    studentId: '1',
    studentName: 'Alice Johnson',
    courseId: '2',
    courseName: 'Advanced JavaScript',
    amount: 59.99,
    status: 'success',
    date: '2024-02-03',
    transactionId: 'TXN-2024-004',
  },
  {
    id: '5',
    studentId: '4',
    studentName: 'Diana Prince',
    courseId: '1',
    courseName: 'Introduction to React',
    amount: 49.99,
    status: 'success',
    date: '2024-02-02',
    transactionId: 'TXN-2024-005',
  },
];

const generateMockPlatformCourses = () => [
  {
    id: '1',
    title: 'Introduction to React',
    adminId: '1',
    adminName: 'John Doe',
    category: 'Web Development',
    enrollments: 125,
    completions: 45,
    completionRate: 36,
    revenue: 6248.75,
  },
  {
    id: '2',
    title: 'Advanced JavaScript',
    adminId: '1',
    adminName: 'John Doe',
    category: 'Programming',
    enrollments: 89,
    completions: 23,
    completionRate: 26,
    revenue: 5339.11,
  },
  {
    id: '3',
    title: 'Full Stack Development',
    adminId: '2',
    adminName: 'Jane Smith',
    category: 'Web Development',
    enrollments: 0,
    completions: 0,
    completionRate: 0,
    revenue: 0,
  },
  {
    id: '4',
    title: 'UI/UX Design Principles',
    adminId: '2',
    adminName: 'Jane Smith',
    category: 'Design',
    enrollments: 203,
    completions: 156,
    completionRate: 77,
    revenue: 8117.97,
  },
];

const generateMockAnalytics = () => ({
  userGrowth: [
    { month: 'Jan', users: 50 },
    { month: 'Feb', users: 120 },
    { month: 'Mar', users: 180 },
    { month: 'Apr', users: 250 },
    { month: 'May', users: 320 },
    { month: 'Jun', users: 400 },
  ],
  coursePopularity: [
    { course: 'UI/UX Design', enrollments: 203 },
    { course: 'Introduction to React', enrollments: 125 },
    { course: 'Advanced JavaScript', enrollments: 89 },
    { course: 'Full Stack Dev', enrollments: 0 },
  ],
  completionTrends: [
    { month: 'Jan', rate: 25 },
    { month: 'Feb', rate: 32 },
    { month: 'Mar', rate: 38 },
    { month: 'Apr', rate: 42 },
    { month: 'May', rate: 45 },
    { month: 'Jun', rate: 48 },
  ],
});

export const GlobalAdminProvider = ({ children }) => {
  const [admins, setAdmins] = useState(() => {
    const stored = localStorage.getItem('global_admin_admins');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return generateMockAdmins();
      }
    }
    return generateMockAdmins();
  });

  const [transactions, setTransactions] = useState(() => {
    const stored = localStorage.getItem('global_admin_transactions');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return generateMockTransactions();
      }
    }
    return generateMockTransactions();
  });

  const [platformCourses, setPlatformCourses] = useState(() => {
    const stored = localStorage.getItem('global_admin_platformCourses');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return generateMockPlatformCourses();
      }
    }
    return generateMockPlatformCourses();
  });

  const [analytics, setAnalytics] = useState(() => {
    const stored = localStorage.getItem('global_admin_analytics');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return generateMockAnalytics();
      }
    }
    return generateMockAnalytics();
  });

  const [settings, setSettings] = useState(() => {
    const stored = localStorage.getItem('global_admin_settings');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return {
          platformName: 'MyCourseBuddy',
          platformLogo: '',
          certificateTemplate: 'default',
          paymentEnabled: true,
          platformStatus: 'active',
        };
      }
    }
    return {
      platformName: 'MyCourseBuddy',
      platformLogo: '',
      certificateTemplate: 'default',
      paymentEnabled: true,
      platformStatus: 'active',
    };
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('global_admin_admins', JSON.stringify(admins));
  }, [admins]);

  useEffect(() => {
    localStorage.setItem('global_admin_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('global_admin_platformCourses', JSON.stringify(platformCourses));
  }, [platformCourses]);

  useEffect(() => {
    localStorage.setItem('global_admin_analytics', JSON.stringify(analytics));
  }, [analytics]);

  useEffect(() => {
    localStorage.setItem('global_admin_settings', JSON.stringify(settings));
  }, [settings]);

  const addAdmin = (adminData) => {
    const newAdmin = {
      ...adminData,
      id: String(Date.now()),
      createdAt: new Date().toISOString().split('T')[0],
      status: 'active',
    };
    setAdmins((prev) => [...prev, newAdmin]);
    return newAdmin;
  };

  const updateAdmin = (adminId, updates) => {
    setAdmins((prev) =>
      prev.map((admin) => (admin.id === adminId ? { ...admin, ...updates } : admin))
    );
  };

  const toggleAdminStatus = (adminId) => {
    setAdmins((prev) =>
      prev.map((admin) =>
        admin.id === adminId
          ? { ...admin, status: admin.status === 'active' ? 'disabled' : 'active' }
          : admin
      )
    );
  };

  const updateSettings = (updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  const getStats = () => {
    const totalCourses = platformCourses.length;
    const totalAdmins = admins.length;
    const activeAdmins = admins.filter((a) => a.status === 'active').length;
    const totalStudents = 400; // Mock
    const paidUsers = transactions.filter((t) => t.status === 'success').length;
    
    const today = new Date().toISOString().split('T')[0];
    const todayIncome = transactions
      .filter((t) => t.date === today && t.status === 'success')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const currentMonth = new Date().toISOString().slice(0, 7);
    const monthlyRevenue = transactions
      .filter((t) => t.date.startsWith(currentMonth) && t.status === 'success')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const activeUsersToday = 45; // Mock

    return {
      totalCourses,
      totalAdmins,
      activeAdmins,
      totalStudents,
      paidUsers,
      todayIncome,
      monthlyRevenue,
      activeUsersToday,
    };
  };

  const value = {
    admins,
    transactions,
    platformCourses,
    analytics,
    settings,
    addAdmin,
    updateAdmin,
    toggleAdminStatus,
    updateSettings,
    getStats,
  };

  return <GlobalAdminContext.Provider value={value}>{children}</GlobalAdminContext.Provider>;
};

