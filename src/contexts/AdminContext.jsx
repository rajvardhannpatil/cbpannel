import { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext(null);

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

// Mock data generators
const generateMockCourses = () => [
  {
    id: '1',
    title: 'Introduction to React',
    description: 'Learn the fundamentals of React and build modern web applications.',
    category: 'Web Development',
    price: 49.99,
    status: 'published',
    instructor: 'John Doe',
    thumbnail: 'https://via.placeholder.com/300x200?text=React+Course',
    totalLessons: 24,
    duration: '8 hours',
    level: 'Beginner',
    createdAt: '2024-01-15',
    enrolledCount: 125,
  },
  {
    id: '2',
    title: 'Advanced JavaScript',
    description: 'Master advanced JavaScript concepts including closures, promises, and async/await.',
    category: 'Programming',
    price: 59.99,
    status: 'published',
    instructor: 'Jane Smith',
    thumbnail: 'https://via.placeholder.com/300x200?text=JavaScript+Course',
    totalLessons: 32,
    duration: '12 hours',
    level: 'Intermediate',
    createdAt: '2024-01-20',
    enrolledCount: 89,
  },
  {
    id: '3',
    title: 'Full Stack Development',
    description: 'Build complete web applications with React, Node.js, and MongoDB.',
    category: 'Web Development',
    price: 79.99,
    status: 'draft',
    instructor: 'Mike Johnson',
    thumbnail: 'https://via.placeholder.com/300x200?text=Full+Stack+Course',
    totalLessons: 48,
    duration: '20 hours',
    level: 'Advanced',
    createdAt: '2024-02-01',
    enrolledCount: 0,
  },
  {
    id: '4',
    title: 'UI/UX Design Principles',
    description: 'Learn design thinking and create beautiful user interfaces.',
    category: 'Design',
    price: 39.99,
    status: 'published',
    instructor: 'Sarah Williams',
    thumbnail: 'https://via.placeholder.com/300x200?text=Design+Course',
    totalLessons: 18,
    duration: '6 hours',
    level: 'Beginner',
    createdAt: '2024-01-10',
    enrolledCount: 203,
  },
];

const generateMockStudents = () => [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    enrolledCourses: ['1', '2', '4'],
    joinDate: '2024-01-05',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    enrolledCourses: ['1', '4'],
    joinDate: '2024-01-12',
  },
  {
    id: '3',
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    enrolledCourses: ['2'],
    joinDate: '2024-01-18',
  },
  {
    id: '4',
    name: 'Diana Prince',
    email: 'diana@example.com',
    enrolledCourses: ['1', '2', '4'],
    joinDate: '2024-01-20',
  },
  {
    id: '5',
    name: 'Eve Wilson',
    email: 'eve@example.com',
    enrolledCourses: ['4'],
    joinDate: '2024-02-01',
  },
];

const generateMockCertificates = () => [
  {
    id: 'cert-1',
    studentId: '1',
    studentName: 'Alice Johnson',
    courseId: '4',
    courseTitle: 'UI/UX Design Principles',
    issueDate: '2024-01-15',
    certificateId: 'MCB-2024-001',
    status: 'active',
  },
  {
    id: 'cert-2',
    studentId: '2',
    studentName: 'Bob Smith',
    courseId: '4',
    courseTitle: 'UI/UX Design Principles',
    issueDate: '2024-01-20',
    certificateId: 'MCB-2024-002',
    status: 'active',
  },
  {
    id: 'cert-3',
    studentId: '1',
    studentName: 'Alice Johnson',
    courseId: '1',
    courseTitle: 'Introduction to React',
    issueDate: '2024-02-01',
    certificateId: 'MCB-2024-003',
    status: 'active',
  },
];

const generateMockCategories = () => [
  {
    id: 'cat-1',
    name: 'Web Development',
    description: 'Courses focused on web technologies and frameworks',
    color: '#6366f1',
    createdAt: '2024-01-01',
  },
  {
    id: 'cat-2',
    name: 'Programming',
    description: 'Programming languages and software development',
    color: '#10b981',
    createdAt: '2024-01-01',
  },
  {
    id: 'cat-3',
    name: 'Design',
    description: 'UI/UX design and creative courses',
    color: '#f59e0b',
    createdAt: '2024-01-01',
  },
];

const generateMockCourseContent = (courseId) => {
  return [
    {
      id: 'section-1',
      title: 'Getting Started',
      order: 1,
      lessons: [
        {
          id: 'lesson-1',
          title: 'Introduction to the Course',
          content: 'Welcome to this comprehensive course! In this lesson, we will cover the basics and set up your development environment.',
          duration: '15 min',
          order: 1,
        },
        {
          id: 'lesson-2',
          title: 'Setting Up Your Environment',
          content: 'In this lesson, we will install all necessary tools and configure your workspace.',
          duration: '20 min',
          order: 2,
        },
      ],
    },
    {
      id: 'section-2',
      title: 'Core Concepts',
      order: 2,
      lessons: [
        {
          id: 'lesson-3',
          title: 'Understanding the Fundamentals',
          content: 'This lesson covers the core concepts that form the foundation of everything you will learn.',
          duration: '30 min',
          order: 1,
        },
      ],
    },
  ];
};

export const AdminProvider = ({ children }) => {
  const [courses, setCourses] = useState(() => {
    const stored = localStorage.getItem('admin_courses');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return generateMockCourses();
      }
    }
    return generateMockCourses();
  });

  const [students, setStudents] = useState(() => {
    const stored = localStorage.getItem('admin_students');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return generateMockStudents();
      }
    }
    return generateMockStudents();
  });

  const [certificates, setCertificates] = useState(() => {
    const stored = localStorage.getItem('admin_certificates');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return generateMockCertificates();
      }
    }
    return generateMockCertificates();
  });

  const [courseContent, setCourseContent] = useState(() => {
    const stored = localStorage.getItem('admin_courseContent');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return {};
      }
    }
    return {};
  });

  const [courseFullData, setCourseFullData] = useState(() => {
    const stored = localStorage.getItem('admin_courseFullData');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return {};
      }
    }
    return {};
  });

  const [categories, setCategories] = useState(() => {
    const stored = localStorage.getItem('admin_categories');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return generateMockCategories();
      }
    }
    return generateMockCategories();
  });

  const [tickets, setTickets] = useState(() => {
    const stored = localStorage.getItem('support_tickets');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [];
      }
    }
    return [];
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('admin_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('admin_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('admin_certificates', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem('admin_courseContent', JSON.stringify(courseContent));
  }, [courseContent]);

  useEffect(() => {
    localStorage.setItem('admin_courseFullData', JSON.stringify(courseFullData));
  }, [courseFullData]);

  useEffect(() => {
    localStorage.setItem('admin_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('support_tickets', JSON.stringify(tickets));
  }, [tickets]);

  const getCourseContent = (courseId) => {
    if (courseContent[courseId]) {
      return courseContent[courseId];
    }
    const defaultContent = generateMockCourseContent(courseId);
    setCourseContent((prev) => ({ ...prev, [courseId]: defaultContent }));
    return defaultContent;
  };

  const saveCourseContent = (courseId, content) => {
    setCourseContent((prev) => ({ ...prev, [courseId]: content }));
  };

  const getCourseFullData = (courseId) => {
    return courseFullData[courseId] || null;
  };

  const saveCourseFullData = (courseId, fullData) => {
    setCourseFullData((prev) => ({ ...prev, [courseId]: fullData }));
  };

  const addCourse = (courseData) => {
    const newCourse = {
      ...courseData,
      id: String(Date.now()),
      createdAt: new Date().toISOString().split('T')[0],
      enrolledCount: 0,
      totalLessons: courseData.sections?.reduce((sum, section) => sum + (section.lessons?.length || 0), 0) || 0,
      sectionsCount: courseData.sections?.length || 0,
    };
    setCourses((prev) => [...prev, newCourse]);
    
    // Save full course data
    if (courseData.sections || courseData.finalTest || courseData.passPercentage !== undefined) {
      saveCourseFullData(newCourse.id, {
        sections: courseData.sections || [],
        finalTest: courseData.finalTest || [],
        passPercentage: courseData.passPercentage || 60,
      });
    }
    
    return newCourse;
  };

  const updateCourse = (courseId, updates) => {
    setCourses((prev) =>
      prev.map((course) => {
        if (course.id === courseId) {
          const updated = { ...course, ...updates };
          // Update total lessons count
          if (updates.sections) {
            updated.totalLessons = updates.sections.reduce(
              (sum, section) => sum + (section.lessons?.length || 0),
              0
            );
            updated.sectionsCount = updates.sections.length;
          }
          return updated;
        }
        return course;
      })
    );
    
    // Update full course data if provided
    if (updates.sections || updates.finalTest || updates.passPercentage !== undefined) {
      const existingFullData = courseFullData[courseId] || {};
      saveCourseFullData(courseId, {
        sections: updates.sections || existingFullData.sections || [],
        finalTest: updates.finalTest || existingFullData.finalTest || [],
        passPercentage: updates.passPercentage !== undefined ? updates.passPercentage : existingFullData.passPercentage || 60,
      });
    }
  };

  const deleteCourse = (courseId) => {
    setCourses((prev) => prev.filter((course) => course.id !== courseId));
    setCourseContent((prev) => {
      const updated = { ...prev };
      delete updated[courseId];
      return updated;
    });
    setCourseFullData((prev) => {
      const updated = { ...prev };
      delete updated[courseId];
      return updated;
    });
  };

  const toggleCourseStatus = (courseId) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === courseId
          ? { ...course, status: course.status === 'published' ? 'draft' : 'published' }
          : course
      )
    );
  };

  const issueCertificate = (certificateData) => {
    const newCert = {
      ...certificateData,
      id: `cert-${Date.now()}`,
      issueDate: new Date().toISOString().split('T')[0],
      certificateId: `MCB-${new Date().getFullYear()}-${String(certificates.length + 1).padStart(3, '0')}`,
      status: 'active',
    };
    setCertificates((prev) => [...prev, newCert]);
    return newCert;
  };

  const revokeCertificate = (certificateId) => {
    setCertificates((prev) =>
      prev.map((cert) =>
        cert.id === certificateId ? { ...cert, status: 'revoked' } : cert
      )
    );
  };

  const getStats = () => {
    const totalCourses = courses.length;
    const publishedCourses = courses.filter((c) => c.status === 'published').length;
    const totalStudents = students.length;
    const totalCertificates = certificates.filter((c) => c.status === 'active').length;
    const totalEnrollments = courses.reduce((sum, course) => sum + course.enrolledCount, 0);

    return {
      totalCourses,
      publishedCourses,
      draftCourses: totalCourses - publishedCourses,
      totalStudents,
      totalCertificates,
      totalEnrollments,
    };
  };

  const validateCourseForPublish = (courseId) => {
    const fullData = courseFullData[courseId];
    if (!fullData) return { valid: false, errors: ['Course data not found'] };

    const errors = [];
    
    // Check sections
    if (!fullData.sections || fullData.sections.length === 0) {
      errors.push('Course must have at least 1 section');
    } else {
      // Check each section
      fullData.sections.forEach((section, sectionIndex) => {
        if (!section.lessons || section.lessons.length === 0) {
          errors.push(`Section "${section.title || sectionIndex + 1}" must have at least 1 lesson`);
        } else {
          // Check each lesson
          section.lessons.forEach((lesson, lessonIndex) => {
            if (!lesson.notes || lesson.notes.trim() === '') {
              errors.push(`Lesson "${lesson.title || lessonIndex + 1}" in section "${section.title || sectionIndex + 1}" must have notes`);
            }
            if (!lesson.practiceQuestions || lesson.practiceQuestions.length !== 4) {
              errors.push(`Lesson "${lesson.title || lessonIndex + 1}" in section "${section.title || sectionIndex + 1}" must have exactly 4 practice questions`);
            } else {
              // Validate each question
              lesson.practiceQuestions.forEach((q, qIndex) => {
                if (!q.text || q.text.trim() === '') {
                  errors.push(`Practice question ${qIndex + 1} in lesson "${lesson.title || lessonIndex + 1}" is incomplete`);
                }
                if (!q.options || q.options.length < 2) {
                  errors.push(`Practice question ${qIndex + 1} in lesson "${lesson.title || lessonIndex + 1}" must have at least 2 options`);
                }
                if (q.correctAnswer === null || q.correctAnswer === undefined) {
                  errors.push(`Practice question ${qIndex + 1} in lesson "${lesson.title || lessonIndex + 1}" must have a correct answer selected`);
                }
              });
            }
          });
        }
      });
    }

    // Check final test
    if (!fullData.finalTest || fullData.finalTest.length === 0) {
      errors.push('Course must have at least 1 question in the final test');
    } else {
      fullData.finalTest.forEach((q, qIndex) => {
        if (!q.text || q.text.trim() === '') {
          errors.push(`Final test question ${qIndex + 1} is incomplete`);
        }
        if (!q.options || q.options.length < 2) {
          errors.push(`Final test question ${qIndex + 1} must have at least 2 options`);
        }
        if (q.correctAnswer === null || q.correctAnswer === undefined) {
          errors.push(`Final test question ${qIndex + 1} must have a correct answer selected`);
        }
      });
    }

    // Check pass percentage
    if (fullData.passPercentage === undefined || fullData.passPercentage === null || fullData.passPercentage < 0 || fullData.passPercentage > 100) {
      errors.push('Pass percentage must be set (0-100)');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  };

  const addCategory = (categoryData) => {
    const newCategory = {
      ...categoryData,
      id: `cat-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setCategories((prev) => [...prev, newCategory]);
    return newCategory;
  };

  const updateCategory = (categoryId, updates) => {
    setCategories((prev) =>
      prev.map((category) =>
        category.id === categoryId ? { ...category, ...updates } : category
      )
    );
  };

  const deleteCategory = (categoryId) => {
    setCategories((prev) => prev.filter((category) => category.id !== categoryId));
  };

  const updateTicketStatus = (ticketId, newStatus) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, status: newStatus, updatedAt: new Date().toISOString() }
          : ticket
      )
    );
  };

  const addTicketResponse = (ticketId, response) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId
          ? {
              ...ticket,
              responses: [...(ticket.responses || []), response],
              status: ticket.status === 'open' ? 'in_progress' : ticket.status,
              updatedAt: new Date().toISOString(),
            }
          : ticket
      )
    );
  };

  const value = {
    courses,
    students,
    certificates,
    categories,
    courseContent,
    courseFullData,
    getCourseContent,
    saveCourseContent,
    getCourseFullData,
    saveCourseFullData,
    addCourse,
    updateCourse,
    deleteCourse,
    toggleCourseStatus,
    issueCertificate,
    revokeCertificate,
    getStats,
    validateCourseForPublish,
    addCategory,
    updateCategory,
    deleteCategory,
    tickets,
    updateTicketStatus,
    addTicketResponse,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};

