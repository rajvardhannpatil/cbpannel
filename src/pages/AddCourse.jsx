import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAdmin } from '../contexts/AdminContext';
import Stepper from '../components/ui/Stepper';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Select from '../components/ui/Select';
import SectionEditor from '../components/admin/SectionEditor';
import QuestionEditor from '../components/admin/QuestionEditor';
import { 
  HiArrowLeft, 
  HiArrowRight, 
  HiCheckCircle,
  HiXCircle,
  HiPlus,
  HiSave,
  HiPhotograph,
  HiX
} from 'react-icons/hi';

const AddCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    courses, 
    addCourse, 
    updateCourse, 
    getCourseFullData,
    saveCourseFullData,
    validateCourseForPublish 
  } = useAdmin();
  
  const isEditMode = !!id;
  const existingCourse = isEditMode ? courses.find((c) => c.id === id) : null;
  const existingFullData = isEditMode ? getCourseFullData(id) : null;

  const [currentStep, setCurrentStep] = useState(1);
  const [courseData, setCourseData] = useState(() => {
    if (isEditMode && existingCourse) {
      const fullData = existingFullData || { sections: [], finalTest: [], passPercentage: 60 };
      return {
        title: existingCourse.title || '',
        description: existingCourse.description || '',
        category: existingCourse.category || 'Web Development',
        level: existingCourse.level || 'Beginner',
        price: existingCourse.price?.toString() || '',
        status: existingCourse.status || 'draft',
        thumbnail: existingCourse.thumbnail || '',
        sections: fullData.sections || [],
        finalTest: fullData.finalTest || [],
        passPercentage: fullData.passPercentage || 60,
      };
    }
    return {
      title: '',
      description: '',
      category: 'Web Development',
      level: 'Beginner',
      price: '',
      status: 'draft',
      thumbnail: '',
      sections: [],
      finalTest: [],
      passPercentage: 60,
    };
  });
  
  const [imagePreview, setImagePreview] = useState(() => {
    if (isEditMode && existingCourse?.thumbnail) {
      return existingCourse.thumbnail;
    }
    return '';
  });

  const [errors, setErrors] = useState({});
  const [validationErrors, setValidationErrors] = useState([]);

  const steps = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'sections', label: 'Sections & Lessons' },
    { id: 'questions', label: 'Practice Questions' },
    { id: 'final', label: 'Final Test' },
    { id: 'pass', label: 'Pass Percentage' },
    { id: 'publish', label: 'Review & Publish' },
  ];

  const categories = [
    { value: 'Web Development', label: 'Web Development' },
    { value: 'Programming', label: 'Programming' },
    { value: 'Design', label: 'Design' },
    { value: 'Data Science', label: 'Data Science' },
    { value: 'Mobile Development', label: 'Mobile Development' },
    { value: 'DevOps', label: 'DevOps' },
  ];

  const levels = [
    { value: 'Beginner', label: 'Beginner' },
    { value: 'Intermediate', label: 'Intermediate' },
    { value: 'Advanced', label: 'Advanced' },
  ];

  const validateStep1 = () => {
    const newErrors = {};
    if (!courseData.title.trim()) {
      newErrors.title = 'Course title is required';
    }
    if (!courseData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!courseData.price || parseFloat(courseData.price) < 0) {
      newErrors.price = 'Valid price is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    if (!courseData.sections || courseData.sections.length === 0) {
      setErrors({ sections: 'At least one section is required' });
      return false;
    }
    for (const section of courseData.sections) {
      if (!section.title?.trim()) {
        setErrors({ sections: 'All sections must have a title' });
        return false;
      }
      if (!section.lessons || section.lessons.length === 0) {
        setErrors({ sections: 'Each section must have at least one lesson' });
        return false;
      }
      for (const lesson of section.lessons) {
        if (!lesson.title?.trim()) {
          setErrors({ sections: 'All lessons must have a title' });
          return false;
        }
        if (!lesson.notes?.trim()) {
          setErrors({ sections: 'All lessons must have notes' });
          return false;
        }
      }
    }
    setErrors({});
    return true;
  };

  const validateStep3 = () => {
    let hasError = false;
    const errorMessages = [];

    courseData.sections.forEach((section, sectionIndex) => {
      section.lessons?.forEach((lesson, lessonIndex) => {
        if (!lesson.practiceQuestions || lesson.practiceQuestions.length !== 4) {
          hasError = true;
          errorMessages.push(
            `Lesson "${lesson.title || lessonIndex + 1}" in section "${section.title || sectionIndex + 1}" must have exactly 4 practice questions`
          );
        } else {
          lesson.practiceQuestions.forEach((q, qIndex) => {
            if (!q.text?.trim()) {
              hasError = true;
              errorMessages.push(
                `Practice question ${qIndex + 1} in lesson "${lesson.title || lessonIndex + 1}" is incomplete`
              );
            }
            if (q.correctAnswer === null || q.correctAnswer === undefined) {
              hasError = true;
              errorMessages.push(
                `Practice question ${qIndex + 1} in lesson "${lesson.title || lessonIndex + 1}" must have a correct answer`
              );
            }
          });
        }
      });
    });

    if (hasError) {
      setErrors({ questions: errorMessages.join('; ') });
      return false;
    }
    setErrors({});
    return true;
  };

  const validateStep4 = () => {
    if (!courseData.finalTest || courseData.finalTest.length === 0) {
      setErrors({ finalTest: 'Final test must have at least one question' });
      return false;
    }
    for (const q of courseData.finalTest) {
      if (!q.text?.trim()) {
        setErrors({ finalTest: 'All final test questions must be complete' });
        return false;
      }
      if (q.correctAnswer === null || q.correctAnswer === undefined) {
        setErrors({ finalTest: 'All final test questions must have a correct answer' });
        return false;
      }
    }
    setErrors({});
    return true;
  };

  const validateStep5 = () => {
    const passPercent = parseFloat(courseData.passPercentage);
    if (isNaN(passPercent) || passPercent < 0 || passPercent > 100) {
      setErrors({ passPercentage: 'Pass percentage must be between 0 and 100' });
      return false;
    }
    setErrors({});
    return true;
  };

  const handleNext = () => {
    let isValid = false;
    
    switch (currentStep) {
      case 1:
        isValid = validateStep1();
        break;
      case 2:
        isValid = validateStep2();
        break;
      case 3:
        isValid = validateStep3();
        break;
      case 4:
        isValid = validateStep4();
        break;
      case 5:
        isValid = validateStep5();
        break;
      default:
        isValid = true;
    }

    if (isValid && currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
      setErrors({});
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    }
  };

  const handleAddSection = () => {
    const newSection = {
      id: `section-${Date.now()}`,
      title: '',
      order: courseData.sections.length + 1,
      lessons: [],
    };
    setCourseData({
      ...courseData,
      sections: [...courseData.sections, newSection],
    });
  };

  const handleUpdateSection = (sectionId, updatedSection) => {
    setCourseData({
      ...courseData,
      sections: courseData.sections.map((s) =>
        s.id === sectionId ? updatedSection : s
      ),
    });
  };

  const handleRemoveSection = (sectionId) => {
    setCourseData({
      ...courseData,
      sections: courseData.sections.filter((s) => s.id !== sectionId),
    });
  };

  const handleMoveSection = (sectionId, direction) => {
    const sections = [...courseData.sections];
    const index = sections.findIndex((s) => s.id === sectionId);
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === sections.length - 1)
    ) {
      return;
    }
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    [sections[index], sections[newIndex]] = [sections[newIndex], sections[index]];
    sections[index].order = index + 1;
    sections[newIndex].order = newIndex + 1;
    setCourseData({ ...courseData, sections });
  };

  const handleUpdateLessonPracticeQuestions = (sectionId, lessonId, questions) => {
    setCourseData({
      ...courseData,
      sections: courseData.sections.map((section) => {
        if (section.id === sectionId) {
          return {
            ...section,
            lessons: section.lessons.map((lesson) =>
              lesson.id === lessonId
                ? { ...lesson, practiceQuestions: questions }
                : lesson
            ),
          };
        }
        return section;
      }),
    });
  };

  const handleAddFinalTestQuestion = () => {
    const newQuestion = {
      id: `final-q-${Date.now()}`,
      text: '',
      options: ['', '', '', ''],
      correctAnswer: null,
      explanation: '',
    };
    setCourseData({
      ...courseData,
      finalTest: [...courseData.finalTest, newQuestion],
    });
  };

  const handleUpdateFinalTestQuestion = (questionId, updatedQuestion) => {
    setCourseData({
      ...courseData,
      finalTest: courseData.finalTest.map((q) =>
        q.id === questionId ? updatedQuestion : q
      ),
    });
  };

  const handleRemoveFinalTestQuestion = (questionId) => {
    setCourseData({
      ...courseData,
      finalTest: courseData.finalTest.filter((q) => q.id !== questionId),
    });
  };

  const handleSaveDraft = () => {
    if (validateStep1()) {
      const courseToSave = {
        ...courseData,
        price: parseFloat(courseData.price),
        status: 'draft',
      };
      
      if (isEditMode) {
        updateCourse(id, courseToSave);
      } else {
        const newCourse = addCourse(courseToSave);
        navigate(`/admin/courses/${newCourse.id}/edit`);
      }
      alert('Course saved as draft!');
    }
  };

  const handlePublish = () => {
    // Validate all steps
    if (!validateStep1() || !validateStep2() || !validateStep3() || !validateStep4() || !validateStep5()) {
      setCurrentStep(1);
      return;
    }

    // Final validation - save temp data first
    const tempCourseId = isEditMode ? id : `temp-${Date.now()}`;
    saveCourseFullData(tempCourseId, {
      sections: courseData.sections,
      finalTest: courseData.finalTest,
      passPercentage: courseData.passPercentage,
    });
    
    const validation = validateCourseForPublish(tempCourseId);
    
    if (!validation.valid) {
      setValidationErrors(validation.errors);
      setCurrentStep(6);
      return;
    }

    const courseToSave = {
      ...courseData,
      price: parseFloat(courseData.price),
      status: 'published',
    };

    if (isEditMode) {
      updateCourse(id, courseToSave);
    } else {
      const newCourse = addCourse(courseToSave);
      navigate(`/admin/courses`);
    }
    
    alert('Course published successfully!');
    navigate('/admin/courses');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Basic Information</h2>
              <p className="text-gray-600">Enter the basic details of your course</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-5">
              <Input
                label="Course Title"
                value={courseData.title}
                onChange={(e) => setCourseData({ ...courseData, title: e.target.value })}
                placeholder="e.g., Introduction to React"
                error={errors.title}
                required
              />

              <Textarea
                label="Description"
                value={courseData.description}
                onChange={(e) => setCourseData({ ...courseData, description: e.target.value })}
                placeholder="Describe what students will learn in this course..."
                rows={6}
                error={errors.description}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Category"
                  value={courseData.category}
                  onChange={(e) => setCourseData({ ...courseData, category: e.target.value })}
                  options={categories}
                  required
                />
                <Select
                  label="Level"
                  value={courseData.level}
                  onChange={(e) => setCourseData({ ...courseData, level: e.target.value })}
                  options={levels}
                  required
                />
              </div>

              <Input
                label="Price"
                type="number"
                value={courseData.price}
                onChange={(e) => setCourseData({ ...courseData, price: e.target.value })}
                placeholder="0.00"
                error={errors.price}
                required
              />

              {/* Cover Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cover Image
                </label>
                <div className="space-y-4">
                  {imagePreview ? (
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Course cover preview"
                        className="w-full h-64 object-cover rounded-lg border border-gray-300"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview('');
                          setCourseData({ ...courseData, thumbnail: '' });
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors"
                        title="Remove image"
                      >
                        <HiX className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-indigo-400 transition-colors">
                      <HiPhotograph className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-sm text-gray-600 mb-2">Upload a cover image for your course</p>
                      <p className="text-xs text-gray-500 mb-4">Recommended: 1200x675px (16:9 ratio)</p>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-4">
                    <label className="flex-1 cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            // Validate file type
                            if (!file.type.startsWith('image/')) {
                              setErrors({ ...errors, thumbnail: 'Please select a valid image file' });
                              return;
                            }
                            
                            // Validate file size (max 5MB)
                            if (file.size > 5 * 1024 * 1024) {
                              setErrors({ ...errors, thumbnail: 'Image size must be less than 5MB' });
                              return;
                            }
                            
                            // Create preview
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              const imageUrl = reader.result;
                              setImagePreview(imageUrl);
                              setCourseData({ ...courseData, thumbnail: imageUrl });
                              setErrors({ ...errors, thumbnail: '' });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                      <div className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                        <HiPhotograph className="w-5 h-5 text-gray-600 mr-2" />
                        <span className="text-sm text-gray-700">
                          {imagePreview ? 'Change Image' : 'Choose Image'}
                        </span>
                      </div>
                    </label>
                    
                    {courseData.thumbnail && (
                      <Input
                        label="Or enter image URL"
                        type="url"
                        value={courseData.thumbnail}
                        onChange={(e) => {
                          setCourseData({ ...courseData, thumbnail: e.target.value });
                          setImagePreview(e.target.value);
                        }}
                        placeholder="https://example.com/image.jpg"
                        className="flex-1"
                      />
                    )}
                  </div>
                  
                  {errors.thumbnail && (
                    <p className="text-sm text-red-600">{errors.thumbnail}</p>
                  )}
                  <p className="text-xs text-gray-500">
                    Upload an image file or paste an image URL. This will be displayed as the course cover.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Sections & Lessons</h2>
                <p className="text-gray-600">Organize your course content into sections and lessons</p>
              </div>
              <Button variant="primary" onClick={handleAddSection} className="flex items-center">
                <HiPlus className="w-4 h-4 mr-2" />
                Add Section
              </Button>
            </div>

            {errors.sections && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-800">{errors.sections}</p>
              </div>
            )}

            <div className="space-y-4">
              {courseData.sections.length > 0 ? (
                courseData.sections.map((section, index) => (
                  <SectionEditor
                    key={section.id}
                    section={section}
                    sectionNumber={index + 1}
                    onUpdate={(updated) => handleUpdateSection(section.id, updated)}
                    onRemove={() => handleRemoveSection(section.id)}
                    onMoveUp={() => handleMoveSection(section.id, 'up')}
                    onMoveDown={() => handleMoveSection(section.id, 'down')}
                    canMoveUp={index > 0}
                    canMoveDown={index < courseData.sections.length - 1}
                  />
                ))
              ) : (
                <div className="bg-white rounded-xl shadow-sm border-2 border-dashed border-gray-200 p-12 text-center">
                  <p className="text-gray-500 mb-4">No sections yet. Add your first section!</p>
                  <Button variant="outline" onClick={handleAddSection}>
                    Add Section
                  </Button>
                </div>
              )}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Practice Questions</h2>
              <p className="text-gray-600">
                Add exactly 4 practice questions for each lesson
              </p>
            </div>

            {errors.questions && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-800 font-medium mb-2">Validation Errors:</p>
                <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                  {errors.questions.split('; ').map((error, idx) => (
                    <li key={idx}>{error}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-8">
              {courseData.sections.map((section, sectionIndex) =>
                section.lessons?.map((lesson, lessonIndex) => {
                  const questionCount = lesson.practiceQuestions?.length || 0;
                  const isComplete = questionCount === 4;
                  
                  return (
                    <div
                      key={lesson.id}
                      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {lesson.title || `Lesson ${lessonIndex + 1}`}
                          </h3>
                          <p className="text-sm text-gray-600">
                            Section: {section.title || `Section ${sectionIndex + 1}`}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          {isComplete ? (
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium flex items-center">
                              <HiCheckCircle className="w-4 h-4 mr-1" />
                              Complete (4/4)
                            </span>
                          ) : (
                            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                              {questionCount}/4 Questions
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-4">
                        {lesson.practiceQuestions?.map((question, qIndex) => (
                          <QuestionEditor
                            key={question.id || qIndex}
                            question={question}
                            questionNumber={qIndex + 1}
                            onUpdate={(updated) => {
                              const updatedQuestions = [...(lesson.practiceQuestions || [])];
                              updatedQuestions[qIndex] = updated;
                              handleUpdateLessonPracticeQuestions(
                                section.id,
                                lesson.id,
                                updatedQuestions
                              );
                            }}
                            onRemove={() => {
                              const updatedQuestions = lesson.practiceQuestions.filter(
                                (_, idx) => idx !== qIndex
                              );
                              handleUpdateLessonPracticeQuestions(
                                section.id,
                                lesson.id,
                                updatedQuestions
                              );
                            }}
                            showRemove={questionCount > 4}
                          />
                        ))}

                        {questionCount < 4 && (
                          <Button
                            variant="outline"
                            onClick={() => {
                              const newQuestion = {
                                id: `q-${Date.now()}-${Math.random()}`,
                                text: '',
                                options: ['', '', '', ''],
                                correctAnswer: null,
                                explanation: '',
                              };
                              const updatedQuestions = [
                                ...(lesson.practiceQuestions || []),
                                newQuestion,
                              ];
                              handleUpdateLessonPracticeQuestions(
                                section.id,
                                lesson.id,
                                updatedQuestions
                              );
                            }}
                            className="w-full flex items-center justify-center"
                          >
                            <HiPlus className="w-4 h-4 mr-2" />
                            Add Question ({questionCount}/4)
                          </Button>
                        )}

                        {questionCount === 0 && (
                          <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
                            <p className="mb-4">No practice questions yet</p>
                            <Button
                              variant="outline"
                              onClick={() => {
                                const newQuestion = {
                                  id: `q-${Date.now()}-${Math.random()}`,
                                  text: '',
                                  options: ['', '', '', ''],
                                  correctAnswer: null,
                                  explanation: '',
                                };
                                handleUpdateLessonPracticeQuestions(
                                  section.id,
                                  lesson.id,
                                  [newQuestion]
                                );
                              }}
                            >
                              Add First Question
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Final Test</h2>
                <p className="text-gray-600">
                  Create the final assessment for your course
                </p>
              </div>
              <Button
                variant="primary"
                onClick={handleAddFinalTestQuestion}
                className="flex items-center"
              >
                <HiPlus className="w-4 h-4 mr-2" />
                Add Question
              </Button>
            </div>

            {errors.finalTest && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-800">{errors.finalTest}</p>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Total Questions:</strong> {courseData.finalTest.length}
              </p>
            </div>

            <div className="space-y-4">
              {courseData.finalTest.length > 0 ? (
                courseData.finalTest.map((question, index) => (
                  <QuestionEditor
                    key={question.id}
                    question={question}
                    questionNumber={index + 1}
                    onUpdate={(updated) =>
                      handleUpdateFinalTestQuestion(question.id, updated)
                    }
                    onRemove={() => handleRemoveFinalTestQuestion(question.id)}
                    showRemove={courseData.finalTest.length > 1}
                  />
                ))
              ) : (
                <div className="bg-white rounded-xl shadow-sm border-2 border-dashed border-gray-200 p-12 text-center">
                  <p className="text-gray-500 mb-4">No final test questions yet</p>
                  <Button variant="outline" onClick={handleAddFinalTestQuestion}>
                    Add First Question
                  </Button>
                </div>
              )}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Pass Percentage</h2>
              <p className="text-gray-600">
                Set the minimum score required to pass the course
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <Input
                label="Pass Percentage"
                type="number"
                value={courseData.passPercentage}
                onChange={(e) =>
                  setCourseData({ ...courseData, passPercentage: e.target.value })
                }
                placeholder="60"
                min="0"
                max="100"
                error={errors.passPercentage}
                required
              />
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  Students must score at least <strong>{courseData.passPercentage || 0}%</strong> on
                  the final test to pass this course and receive a certificate.
                </p>
              </div>
            </div>
          </div>
        );

      case 6:
        // Save temp data for validation
        const tempId = isEditMode ? id : `temp-${Date.now()}`;
        saveCourseFullData(tempId, {
          sections: courseData.sections,
          finalTest: courseData.finalTest,
          passPercentage: courseData.passPercentage,
        });
        const validation = validateCourseForPublish(tempId);
        const isValid = validation.valid;

        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Publish</h2>
              <p className="text-gray-600">
                Review your course and publish when ready
              </p>
            </div>

            {!isValid && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-start">
                  <HiXCircle className="w-6 h-6 text-red-600 flex-shrink-0 mr-3 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-red-900 mb-2">
                      Course validation failed
                    </h3>
                    <p className="text-sm text-red-800 mb-3">
                      Please fix the following issues before publishing:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-red-700">
                      {validation.errors.map((error, idx) => (
                        <li key={idx}>{error}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {isValid && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <div className="flex items-start">
                  <HiCheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mr-3 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-semibold text-green-900 mb-2">
                      Course is ready to publish!
                    </h3>
                    <p className="text-sm text-green-800">
                      All validations passed. You can now publish your course.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
              <h3 className="font-semibold text-gray-900">Course Summary</h3>
              {courseData.thumbnail && (
                <div className="mb-4">
                  <img
                    src={courseData.thumbnail}
                    alt="Course cover"
                    className="w-full h-48 object-cover rounded-lg border border-gray-200"
                  />
                </div>
              )}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Title:</span>
                  <span className="ml-2 font-medium text-gray-900">{courseData.title || 'Untitled'}</span>
                </div>
                <div>
                  <span className="text-gray-600">Category:</span>
                  <span className="ml-2 font-medium text-gray-900">{courseData.category}</span>
                </div>
                <div>
                  <span className="text-gray-600">Level:</span>
                  <span className="ml-2 font-medium text-gray-900">{courseData.level}</span>
                </div>
                <div>
                  <span className="text-gray-600">Price:</span>
                  <span className="ml-2 font-medium text-gray-900">${courseData.price || '0.00'}</span>
                </div>
                <div>
                  <span className="text-gray-600">Sections:</span>
                  <span className="ml-2 font-medium text-gray-900">{courseData.sections.length}</span>
                </div>
                <div>
                  <span className="text-gray-600">Total Lessons:</span>
                  <span className="ml-2 font-medium text-gray-900">
                    {courseData.sections.reduce((sum, s) => sum + (s.lessons?.length || 0), 0)}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Final Test Questions:</span>
                  <span className="ml-2 font-medium text-gray-900">{courseData.finalTest.length}</span>
                </div>
                <div>
                  <span className="text-gray-600">Pass Percentage:</span>
                  <span className="ml-2 font-medium text-gray-900">{courseData.passPercentage}%</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            onClick={() => navigate('/admin/courses')}
            className="flex items-center"
          >
            <HiArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {isEditMode ? 'Edit Course' : 'Create New Course'}
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              {isEditMode ? 'Update your course details' : 'Build your course step by step'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handleSaveDraft} className="flex items-center">
            <HiSave className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
        </div>
      </div>

      {/* Stepper */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <Stepper
          steps={steps}
          currentStep={currentStep}
          onStepClick={(step) => {
            // Allow going back to previous steps
            if (step <= currentStep) {
              setCurrentStep(step);
              setErrors({});
            }
          }}
        />
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        {renderStepContent()}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className="flex items-center"
        >
          <HiArrowLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>
        <div className="flex items-center space-x-2">
          {currentStep < steps.length ? (
            <Button variant="primary" onClick={handleNext} className="flex items-center">
              Next
              <HiArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={handlePublish}
              className="flex items-center"
            >
              <HiCheckCircle className="w-4 h-4 mr-2" />
              Publish Course
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddCourse;

