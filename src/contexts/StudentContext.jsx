import { createContext, useContext, useState, useEffect } from 'react';

const StudentContext = createContext(null);

export const useStudent = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within a StudentProvider');
  }
  return context;
};

// Mock data generators
const generateMockCourses = () => [
  {
    id: '1',
    title: 'Introduction to React',
    description: 'Learn the fundamentals of React and build modern web applications.',
    instructor: 'John Doe',
    thumbnail: 'https://via.placeholder.com/300x200?text=React+Course',
    totalLessons: 24,
    duration: '8 hours',
    level: 'Beginner',
    category: 'Web Development',
  },
  {
    id: '2',
    title: 'Advanced JavaScript',
    description: 'Master advanced JavaScript concepts including closures, promises, and async/await.',
    instructor: 'Jane Smith',
    thumbnail: 'https://via.placeholder.com/300x200?text=JavaScript+Course',
    totalLessons: 32,
    duration: '12 hours',
    level: 'Intermediate',
    category: 'Programming',
  },
  {
    id: '3',
    title: 'Full Stack Development',
    description: 'Build complete web applications with React, Node.js, and MongoDB.',
    instructor: 'Mike Johnson',
    thumbnail: 'https://via.placeholder.com/300x200?text=Full+Stack+Course',
    totalLessons: 48,
    duration: '20 hours',
    level: 'Advanced',
    category: 'Web Development',
  },
  {
    id: '4',
    title: 'UI/UX Design Principles',
    description: 'Learn design thinking and create beautiful user interfaces.',
    instructor: 'Sarah Williams',
    thumbnail: 'https://via.placeholder.com/300x200?text=Design+Course',
    totalLessons: 18,
    duration: '6 hours',
    level: 'Beginner',
    category: 'Design',
  },
];

const generateMockCourseContent = (courseId) => {
  const sections = [
    {
      id: 'section-1',
      title: 'Getting Started',
      lessons: [
        {
          id: 'lesson-1',
          title: 'Introduction to the Course',
          content: 'Welcome to this comprehensive course! In this lesson, we will cover the basics and set up your development environment. This course is designed to take you from beginner to advanced level.',
          duration: '15 min',
        },
        {
          id: 'lesson-2',
          title: 'Setting Up Your Environment',
          content: 'In this lesson, we will install all necessary tools and configure your workspace. We will cover Node.js installation, package managers, and IDE setup.',
          duration: '20 min',
        },
        {
          id: 'lesson-3',
          title: 'First Steps',
          content: 'Let\'s create your first project and understand the project structure. We will explore the file system and learn about best practices.',
          duration: '25 min',
        },
      ],
    },
    {
      id: 'section-2',
      title: 'Core Concepts',
      lessons: [
        {
          id: 'lesson-4',
          title: 'Understanding the Fundamentals',
          content: 'This lesson covers the core concepts that form the foundation of everything you will learn. We will dive deep into the theory and practical applications.',
          duration: '30 min',
        },
        {
          id: 'lesson-5',
          title: 'Practical Examples',
          content: 'Now let\'s apply what we learned with hands-on examples. We will build small projects to reinforce your understanding.',
          duration: '35 min',
        },
      ],
    },
    {
      id: 'section-3',
      title: 'Advanced Topics',
      lessons: [
        {
          id: 'lesson-6',
          title: 'Advanced Techniques',
          content: 'In this section, we explore advanced techniques and patterns. These concepts will help you build more sophisticated applications.',
          duration: '40 min',
        },
        {
          id: 'lesson-7',
          title: 'Best Practices',
          content: 'Learn industry best practices and how to write maintainable, scalable code. We will cover code organization, testing, and deployment strategies.',
          duration: '45 min',
        },
      ],
    },
  ];
  return sections;
};

export const StudentProvider = ({ children }) => {
  const [enrolledCourses, setEnrolledCourses] = useState(() => {
    const stored = localStorage.getItem('student_enrolledCourses');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return generateMockCourses();
      }
    }
    return generateMockCourses();
  });

  const [courseProgress, setCourseProgress] = useState(() => {
    const stored = localStorage.getItem('student_courseProgress');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return {
          '1': { completedLessons: ['lesson-1', 'lesson-2'], progress: 25 },
          '2': { completedLessons: ['lesson-4'], progress: 15 },
          '3': { completedLessons: [], progress: 0 },
          '4': { completedLessons: ['lesson-1', 'lesson-2', 'lesson-3', 'lesson-4', 'lesson-5'], progress: 100 },
        };
      }
    }
    return {
      '1': { completedLessons: ['lesson-1', 'lesson-2'], progress: 25 },
      '2': { completedLessons: ['lesson-4'], progress: 15 },
      '3': { completedLessons: [], progress: 0 },
      '4': { completedLessons: ['lesson-1', 'lesson-2', 'lesson-3', 'lesson-4', 'lesson-5'], progress: 100 },
    };
  });

  const [certificates, setCertificates] = useState(() => {
    const stored = localStorage.getItem('student_certificates');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [
          {
            id: 'cert-1',
            courseId: '4',
            courseTitle: 'UI/UX Design Principles',
            completionDate: '2024-01-15',
            certificateId: 'MCB-2024-001',
          },
        ];
      }
    }
    return [
      {
        id: 'cert-1',
        courseId: '4',
        courseTitle: 'UI/UX Design Principles',
        completionDate: '2024-01-15',
        certificateId: 'MCB-2024-001',
      },
    ];
  });

  const [notes, setNotes] = useState(() => {
    const stored = localStorage.getItem('student_notes');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return {};
      }
    }
    return {};
  });

  const [bookmarks, setBookmarks] = useState(() => {
    const stored = localStorage.getItem('student_bookmarks');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [lastLesson, setLastLesson] = useState(() => {
    const stored = localStorage.getItem('student_lastLesson');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return null;
      }
    }
    return null;
  });

  const [learningStreak, setLearningStreak] = useState(() => {
    const stored = localStorage.getItem('student_learningStreak');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return { days: 5, lastDate: new Date().toISOString().split('T')[0] };
      }
    }
    return { days: 5, lastDate: new Date().toISOString().split('T')[0] };
  });

  const [preferences, setPreferences] = useState(() => {
    const stored = localStorage.getItem('student_preferences');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return {
          darkMode: false,
          emailNotifications: true,
          language: 'en',
        };
      }
    }
    return {
      darkMode: false,
      emailNotifications: true,
      language: 'en',
    };
  });

  const [profileData, setProfileData] = useState(() => {
    const stored = localStorage.getItem('student_profileData');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return {
          name: 'Student User',
          email: 'student@example.com',
          mobileNumber: '',
          collegeName: '',
          companyName: '',
          designation: '',
          address: '',
          city: '',
          state: '',
          country: '',
          zipCode: '',
        };
      }
    }
    return {
      name: 'Student User',
      email: 'student@example.com',
      mobileNumber: '',
      collegeName: '',
      companyName: '',
      designation: '',
      address: '',
      city: '',
      state: '',
      country: '',
      zipCode: '',
    };
  });

  // Tickets are shared with admin, stored in a common location
  const [tickets, setTickets] = useState(() => {
    const stored = localStorage.getItem('support_tickets');
    if (stored) {
      try {
        const allTickets = JSON.parse(stored);
        // Filter tickets for current student (by email)
        return allTickets.filter(t => t.studentEmail === profileData.email);
      } catch {
        return [];
      }
    }
    return [];
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('student_enrolledCourses', JSON.stringify(enrolledCourses));
  }, [enrolledCourses]);

  useEffect(() => {
    localStorage.setItem('student_courseProgress', JSON.stringify(courseProgress));
  }, [courseProgress]);

  useEffect(() => {
    localStorage.setItem('student_certificates', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem('student_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('student_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    if (lastLesson) {
      localStorage.setItem('student_lastLesson', JSON.stringify(lastLesson));
    }
  }, [lastLesson]);

  useEffect(() => {
    localStorage.setItem('student_learningStreak', JSON.stringify(learningStreak));
  }, [learningStreak]);

  useEffect(() => {
    localStorage.setItem('student_preferences', JSON.stringify(preferences));
  }, [preferences]);

  useEffect(() => {
    localStorage.setItem('student_profileData', JSON.stringify(profileData));
  }, [profileData]);

  // Sync tickets - update local state when shared tickets change
  useEffect(() => {
    const handleStorageChange = () => {
      const stored = localStorage.getItem('support_tickets');
      if (stored) {
        try {
          const allTickets = JSON.parse(stored);
          setTickets(allTickets.filter(t => t.studentEmail === profileData.email));
        } catch {
          setTickets([]);
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    handleStorageChange(); // Initial load
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [profileData.email]);

  const getCourseContent = (courseId) => {
    // Try to get from admin course data first
    const adminCourses = JSON.parse(localStorage.getItem('admin_courses') || '[]');
    const adminCourseFullData = JSON.parse(localStorage.getItem('admin_courseFullData') || '{}');
    
    const adminCourse = adminCourses.find(c => c.id === courseId);
    if (adminCourse && adminCourseFullData[courseId]) {
      return adminCourseFullData[courseId].sections || [];
    }
    
    // Fallback to mock data
    return generateMockCourseContent(courseId);
  };

  const getCourseFullData = (courseId) => {
    const adminCourseFullData = JSON.parse(localStorage.getItem('admin_courseFullData') || '{}');
    return adminCourseFullData[courseId] || null;
  };

  const markLessonComplete = (courseId, lessonId) => {
    setCourseProgress((prev) => {
      const course = prev[courseId] || { completedLessons: [], progress: 0 };
      if (!course.completedLessons.includes(lessonId)) {
        const updated = {
          ...prev,
          [courseId]: {
            ...course,
            completedLessons: [...course.completedLessons, lessonId],
          },
        };
        
        // Calculate progress
        const courseContent = generateMockCourseContent(courseId);
        const totalLessons = courseContent.reduce((acc, section) => acc + section.lessons.length, 0);
        const completedCount = updated[courseId].completedLessons.length;
        updated[courseId].progress = Math.round((completedCount / totalLessons) * 100);

        // Update learning streak
        const today = new Date().toISOString().split('T')[0];
        if (learningStreak.lastDate === today) {
          // Already updated today
        } else if (learningStreak.lastDate === new Date(Date.now() - 86400000).toISOString().split('T')[0]) {
          // Consecutive day
          setLearningStreak({ days: learningStreak.days + 1, lastDate: today });
        } else {
          // Reset streak
          setLearningStreak({ days: 1, lastDate: today });
        }

        // Check if course is completed
        if (updated[courseId].progress === 100 && !certificates.find(c => c.courseId === courseId)) {
          const course = enrolledCourses.find(c => c.id === courseId);
          if (course) {
            setCertificates((prev) => [
              ...prev,
              {
                id: `cert-${Date.now()}`,
                courseId,
                courseTitle: course.title,
                completionDate: new Date().toISOString().split('T')[0],
                certificateId: `MCB-${new Date().getFullYear()}-${String(prev.length + 1).padStart(3, '0')}`,
              },
            ]);
          }
        }

        return updated;
      }
      return prev;
    });
  };

  const saveNote = (courseId, lessonId, noteText) => {
    setNotes((prev) => ({
      ...prev,
      [`${courseId}-${lessonId}`]: noteText,
    }));
  };

  const getNote = (courseId, lessonId) => {
    return notes[`${courseId}-${lessonId}`] || '';
  };

  const toggleBookmark = (courseId, lessonId, lessonTitle) => {
    setBookmarks((prev) => {
      const bookmarkKey = `${courseId}-${lessonId}`;
      const exists = prev.find((b) => b.id === bookmarkKey);
      if (exists) {
        return prev.filter((b) => b.id !== bookmarkKey);
      }
      return [
        ...prev,
        {
          id: bookmarkKey,
          courseId,
          lessonId,
          lessonTitle,
          courseTitle: enrolledCourses.find((c) => c.id === courseId)?.title || 'Unknown Course',
          createdAt: new Date().toISOString(),
        },
      ];
    });
  };

  const isBookmarked = (courseId, lessonId) => {
    return bookmarks.some((b) => b.id === `${courseId}-${lessonId}`);
  };

  const updateLastLesson = (courseId, lessonId, courseTitle, lessonTitle) => {
    setLastLesson({
      courseId,
      lessonId,
      courseTitle,
      lessonTitle,
      accessedAt: new Date().toISOString(),
    });
  };

  const getWeeklyProgress = () => {
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay());
    weekStart.setHours(0, 0, 0, 0);

    // Mock: Count completed lessons this week
    const completedThisWeek = Object.values(courseProgress).reduce((sum, progress) => {
      return sum + progress.completedLessons.length;
    }, 0);

    return {
      lessonsCompleted: completedThisWeek,
      target: 10, // Mock target
    };
  };

  const removeCourse = (courseId) => {
    setEnrolledCourses((prev) => prev.filter((course) => course.id !== courseId));
    setCourseProgress((prev) => {
      const updated = { ...prev };
      delete updated[courseId];
      return updated;
    });
  };

  const getCourseProgress = (courseId) => {
    return courseProgress[courseId] || { completedLessons: [], progress: 0 };
  };

  const getCompletedCoursesCount = () => {
    return Object.values(courseProgress).filter((progress) => progress.progress === 100).length;
  };

  const getInProgressCourses = () => {
    return enrolledCourses.filter((course) => {
      const progress = getCourseProgress(course.id);
      return progress.progress > 0 && progress.progress < 100;
    });
  };

  const createTicket = (ticketData) => {
    const newTicket = {
      id: `ticket-${Date.now()}`,
      subject: ticketData.subject,
      category: ticketData.category,
      description: ticketData.description,
      relatedCourseId: ticketData.relatedCourseId || null,
      relatedCertificateId: ticketData.relatedCertificateId || null,
      studentName: profileData.name || 'Student',
      studentEmail: profileData.email || 'student@example.com',
      status: 'open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      responses: [],
    };

    // Get all tickets from shared storage
    const stored = localStorage.getItem('support_tickets');
    const allTickets = stored ? JSON.parse(stored) : [];
    const updatedTickets = [...allTickets, newTicket];
    localStorage.setItem('support_tickets', JSON.stringify(updatedTickets));
    
    // Update local state
    setTickets([...tickets, newTicket]);
    
    return newTicket;
  };

  const value = {
    enrolledCourses,
    courseProgress,
    certificates,
    notes,
    bookmarks,
    lastLesson,
    learningStreak,
    preferences,
    profileData,
    getCourseContent,
    markLessonComplete,
    removeCourse,
    getCourseProgress,
    getCompletedCoursesCount,
    getInProgressCourses,
    saveNote,
    getNote,
    toggleBookmark,
    isBookmarked,
    updateLastLesson,
    getWeeklyProgress,
    updatePreferences: setPreferences,
    updateProfileData: setProfileData,
    tickets,
    createTicket,
    getCourseFullData,
  };

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
};

