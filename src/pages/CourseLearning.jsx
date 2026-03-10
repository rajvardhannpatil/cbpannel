import { useParams, useNavigate, Link } from 'react-router-dom';
import { useStudent } from '../contexts/StudentContext';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import Toast from '../components/ui/Toast';
import Textarea from '../components/ui/Textarea';
import Modal from '../components/ui/Modal';
import { useState, useEffect } from 'react';
import { 
  HiCheckCircle, 
  HiChevronLeft, 
  HiChevronRight, 
  HiClock,
  HiBookmark,
  HiLockClosed,
  HiHome,
  HiPlay,
  HiQuestionMarkCircle,
  HiLightBulb,
  HiX,
  HiArrowRight
} from 'react-icons/hi';

const CourseLearning = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    enrolledCourses, 
    getCourseContent, 
    getCourseFullData,
    getCourseProgress, 
    markLessonComplete,
    updateLastLesson,
    toggleBookmark,
    isBookmarked,
    saveNote,
    getNote
  } = useStudent();
  
  const course = enrolledCourses.find((c) => c.id === id);
  const courseContent = course ? getCourseContent(id) : [];
  const courseFullData = course ? getCourseFullData(id) : null;
  const progress = getCourseProgress(id);
  
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [selectedSection, setSelectedSection] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showNotes, setShowNotes] = useState(true);
  const [noteText, setNoteText] = useState('');
  const [showPracticeQuestions, setShowPracticeQuestions] = useState(false);
  const [practiceAnswers, setPracticeAnswers] = useState({});
  const [showPracticeResults, setShowPracticeResults] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (courseContent.length > 0 && !selectedLesson) {
      const firstSection = courseContent[0];
      const firstLesson = firstSection.lessons?.[0];
      if (firstLesson) {
        setSelectedSection(firstSection.id);
        setSelectedLesson(firstLesson.id);
      }
    }
  }, [courseContent, selectedLesson]);

  useEffect(() => {
    if (selectedLesson && id) {
      const note = getNote(id, selectedLesson);
      setNoteText(note);
      const currentLesson = getAllLessons().find(l => l.id === selectedLesson);
      if (currentLesson && course) {
        updateLastLesson(id, selectedLesson, course.title || '', currentLesson.title || '');
      }
      setPracticeAnswers({});
      setShowPracticeResults(false);
    }
  }, [selectedLesson, id, getNote, updateLastLesson, course]);

  if (!course) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h2>
        <Button onClick={() => navigate('/dashboard/courses')}>Back to Courses</Button>
      </div>
    );
  }

  const getAllLessons = () => {
    return courseContent.flatMap((section) =>
      (section.lessons || []).map((lesson) => ({ ...lesson, sectionId: section.id, sectionTitle: section.title }))
    );
  };

  const allLessons = getAllLessons();
  const currentLesson = allLessons.find((lesson) => lesson.id === selectedLesson);
  const currentSection = courseContent.find(s => s.id === selectedSection);
  const currentIndex = allLessons.findIndex((l) => l.id === selectedLesson);

  const isLessonComplete = (lessonId) => {
    return progress.completedLessons.includes(lessonId);
  };

  const isLessonLocked = (lessonIndex) => {
    if (lessonIndex === 0) return false;
    const prevLesson = allLessons[lessonIndex - 1];
    return !isLessonComplete(prevLesson.id);
  };

  const handleMarkComplete = () => {
    if (selectedLesson && !isLessonComplete(selectedLesson)) {
      markLessonComplete(id, selectedLesson);
      setToastMessage('Lesson completed! Great job! 🎉');
      setShowToast(true);
    }
  };

  const handleSaveNote = () => {
    if (selectedLesson && id) {
      saveNote(id, selectedLesson, noteText);
      setToastMessage('Note saved successfully!');
      setShowToast(true);
    }
  };

  const handlePracticeAnswer = (questionIndex, answerIndex) => {
    setPracticeAnswers({
      ...practiceAnswers,
      [questionIndex]: answerIndex,
    });
  };

  const handleSubmitPractice = () => {
    if (!currentLesson?.practiceQuestions) return;
    
    const allAnswered = currentLesson.practiceQuestions.every((_, idx) => 
      practiceAnswers[idx] !== undefined
    );
    
    if (!allAnswered) {
      setToastMessage('Please answer all questions');
      setShowToast(true);
      return;
    }
    
    setShowPracticeResults(true);
  };

  const getPracticeScore = () => {
    if (!currentLesson?.practiceQuestions) return { correct: 0, total: 0 };
    
    const correct = currentLesson.practiceQuestions.filter((q, idx) => 
      practiceAnswers[idx] === q.correctAnswer
    ).length;
    
    return { correct, total: currentLesson.practiceQuestions.length };
  };

  const getNextLesson = () => {
    if (currentIndex < allLessons.length - 1) {
      const next = allLessons[currentIndex + 1];
      setSelectedSection(next.sectionId);
      setSelectedLesson(next.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getPrevLesson = () => {
    if (currentIndex > 0) {
      const prev = allLessons[currentIndex - 1];
      setSelectedSection(prev.sectionId);
      setSelectedLesson(prev.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const totalLessons = allLessons.length;
  const completedLessons = progress.completedLessons.length;
  const progressPercentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
        <Link 
          to="/dashboard" 
          className="hover:text-indigo-600 flex items-center transition-colors duration-200"
        >
          <HiHome className="w-4 h-4 mr-1" />
          Dashboard
        </Link>
        <span className="text-gray-400">/</span>
        <Link 
          to="/dashboard/courses" 
          className="hover:text-indigo-600 transition-colors duration-200"
        >
          My Courses
        </Link>
        <span className="text-gray-400">/</span>
        <span className="text-gray-900 font-medium truncate max-w-xs">{course.title}</span>
      </nav>

      {/* Course Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-3">
              <span className="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                {course.category}
              </span>
              <span className="text-sm text-gray-500">{course.level}</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">{course.title}</h1>
            <p className="text-gray-600 mb-4">{course.description}</p>
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center">
                <HiClock className="w-4 h-4 mr-1" />
                <span>{totalLessons} Lessons</span>
              </div>
              <div className="flex items-center">
                <HiCheckCircle className="w-4 h-4 mr-1" />
                <span>{completedLessons} Completed</span>
              </div>
            </div>
          </div>
          <div className="ml-6">
            <div className="text-right mb-2">
              <p className="text-sm text-gray-600">Course Progress</p>
              <p className="text-2xl font-bold text-indigo-600">{progressPercentage}%</p>
            </div>
            <ProgressBar progress={progressPercentage} showLabel={false} size="lg" />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar - Course Navigation */}
        <div className={`w-full lg:w-80 bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-fit lg:sticky lg:top-6 transition-all ${sidebarOpen ? 'block' : 'hidden lg:block'}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Course Content</h3>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              <HiX className="w-5 h-5" />
            </button>
          </div>
          
          <div className="space-y-6 max-h-[calc(100vh-300px)] overflow-y-auto">
            {courseContent.map((section, sectionIdx) => (
              <div key={section.id} className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
                    Section {sectionIdx + 1}: {section.title}
                  </h4>
                  <span className="text-xs text-gray-500">
                    {section.lessons?.length || 0} lessons
                  </span>
                </div>
                <div className="space-y-1">
                  {section.lessons?.map((lesson, lessonIdx) => {
                    const globalIndex = allLessons.findIndex(l => l.id === lesson.id);
                    const isActive = lesson.id === selectedLesson;
                    const isCompleted = isLessonComplete(lesson.id);
                    const isLocked = isLessonLocked(globalIndex);
                    
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => {
                          if (!isLocked) {
                            setSelectedSection(section.id);
                            setSelectedLesson(lesson.id);
                            setSidebarOpen(false);
                          }
                        }}
                        disabled={isLocked}
                        className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all ${
                          isLocked
                            ? 'opacity-50 cursor-not-allowed bg-gray-50'
                            : isActive
                            ? 'bg-indigo-50 text-indigo-700 border-l-4 border-indigo-600 font-medium shadow-sm'
                            : 'text-gray-700 hover:bg-gray-50 border-l-4 border-transparent hover:border-gray-200'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center mb-1">
                              {isLocked ? (
                                <HiLockClosed className="w-4 h-4 mr-2 text-gray-400 flex-shrink-0" />
                              ) : (
                                <span className="text-xs font-medium text-gray-400 mr-2 w-6">
                                  {String(lessonIdx + 1).padStart(2, '0')}
                                </span>
                              )}
                              <span className="truncate font-medium">{lesson.title}</span>
                            </div>
                            {lesson.duration && (
                              <div className="flex items-center text-xs text-gray-500 mt-1 ml-8">
                                <HiClock className="w-3 h-3 mr-1" />
                                {lesson.duration}
                              </div>
                            )}
                          </div>
                          {isCompleted && (
                            <HiCheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 ml-2" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 space-y-6">
          {currentLesson ? (
            <>
              {/* Lesson Content */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                        <span className="font-medium text-indigo-600">{currentSection?.title}</span>
                        <span>•</span>
                        <span>Lesson {currentIndex + 1} of {totalLessons}</span>
                      </div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-3">
                        {currentLesson.title}
                      </h2>
                      {currentLesson.duration && (
                        <div className="flex items-center text-sm text-gray-500">
                          <HiClock className="w-4 h-4 mr-1" />
                          <span>{currentLesson.duration}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      <button
                        onClick={() => toggleBookmark(id, currentLesson.id, currentLesson.title)}
                        className={`p-2 rounded-lg transition-colors ${
                          isBookmarked(id, currentLesson.id)
                            ? 'bg-indigo-100 text-indigo-600'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                        title="Bookmark lesson"
                      >
                        <HiBookmark className="w-5 h-5" />
                      </button>
                      {isLessonComplete(currentLesson.id) && (
                        <span className="px-3 py-1.5 bg-green-100 text-green-800 rounded-full text-sm font-medium flex items-center">
                          <HiCheckCircle className="w-4 h-4 mr-1" />
                          Completed
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Lesson Notes Content */}
                {currentLesson.notes && (
                  <div className="prose max-w-none mb-8">
                    <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                      <div className="flex items-center mb-4">
                        <HiLightBulb className="w-5 h-5 text-indigo-600 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-900">Lesson Content</h3>
                      </div>
                      <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {currentLesson.notes}
                      </div>
                    </div>
                  </div>
                )}

                {/* Practice Questions */}
                {currentLesson.practiceQuestions && currentLesson.practiceQuestions.length > 0 && (
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <HiQuestionMarkCircle className="w-5 h-5 text-indigo-600 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-900">Practice Questions</h3>
                      </div>
                      {!showPracticeQuestions && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowPracticeQuestions(true)}
                        >
                          Show Questions
                        </Button>
                      )}
                    </div>

                    {showPracticeQuestions && (
                      <div className="bg-indigo-50 rounded-lg p-6 border border-indigo-200">
                        {currentLesson.practiceQuestions.map((question, qIdx) => (
                          <div key={qIdx} className="mb-6 last:mb-0">
                            <div className="flex items-start mb-3">
                              <span className="flex-shrink-0 w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-3 mt-1">
                                {qIdx + 1}
                              </span>
                              <div className="flex-1">
                                <p className="text-base font-medium text-gray-900 mb-3">
                                  {question.text}
                                </p>
                                <div className="space-y-2">
                                  {question.options?.map((option, optIdx) => {
                                    const isSelected = practiceAnswers[qIdx] === optIdx;
                                    const isCorrect = optIdx === question.correctAnswer;
                                    const showResult = showPracticeResults;
                                    
                                    return (
                                      <button
                                        key={optIdx}
                                        onClick={() => !showResult && handlePracticeAnswer(qIdx, optIdx)}
                                        disabled={showResult}
                                        className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                                          showResult
                                            ? isCorrect
                                              ? 'bg-green-100 border-green-500 text-green-900'
                                              : isSelected && !isCorrect
                                              ? 'bg-red-100 border-red-500 text-red-900'
                                              : 'bg-gray-50 border-gray-200 text-gray-700'
                                            : isSelected
                                            ? 'bg-indigo-50 border-indigo-500 text-indigo-900'
                                            : 'bg-white border-gray-200 text-gray-700 hover:border-indigo-300'
                                        }`}
                                      >
                                        <div className="flex items-center">
                                          <span className="font-medium mr-2">
                                            {String.fromCharCode(65 + optIdx)}.
                                          </span>
                                          <span>{option}</span>
                                          {showResult && isCorrect && (
                                            <HiCheckCircle className="w-5 h-5 text-green-600 ml-auto" />
                                          )}
                                        </div>
                                      </button>
                                    );
                                  })}
                                </div>
                                {showResult && question.explanation && (
                                  <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                                    <p className="text-sm text-blue-900">
                                      <strong>Explanation:</strong> {question.explanation}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}

                        {!showPracticeResults ? (
                          <div className="mt-6">
                            <Button
                              variant="primary"
                              onClick={handleSubmitPractice}
                              className="w-full"
                            >
                              Submit Answers
                            </Button>
                          </div>
                        ) : (
                          <div className="mt-6 p-4 bg-white rounded-lg border border-indigo-200">
                            <div className="text-center">
                              <p className="text-lg font-semibold text-gray-900 mb-2">
                                Your Score: {getPracticeScore().correct} / {getPracticeScore().total}
                              </p>
                              <p className="text-sm text-gray-600">
                                {getPracticeScore().correct === getPracticeScore().total
                                  ? 'Perfect! Great job! 🎉'
                                  : `You got ${getPracticeScore().correct} out of ${getPracticeScore().total} correct. Keep practicing!`}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Navigation */}
                <div className="border-t pt-6 mt-8 flex items-center justify-between">
                  <Button
                    variant="outline"
                    onClick={getPrevLesson}
                    disabled={currentIndex === 0}
                    className="flex items-center"
                  >
                    <HiChevronLeft className="w-4 h-4 mr-1" />
                    Previous
                  </Button>
                  
                  <div className="flex gap-2">
                    {!isLessonComplete(currentLesson.id) && (
                      <Button 
                        variant="primary" 
                        onClick={handleMarkComplete} 
                        className="flex items-center"
                      >
                        <HiCheckCircle className="w-4 h-4 mr-1" />
                        Mark Complete
                      </Button>
                    )}
                    {currentIndex < allLessons.length - 1 && (
                      <Button
                        variant="primary"
                        onClick={getNextLesson}
                        className="flex items-center"
                      >
                        Next Lesson
                        <HiChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    )}
                    {currentIndex === allLessons.length - 1 && isLessonComplete(currentLesson.id) && (
                      <div className="px-4 py-2 bg-green-50 text-green-800 rounded-lg text-sm font-medium flex items-center">
                        <HiCheckCircle className="w-4 h-4 mr-1" />
                        Course Completed!
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Notes Panel */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <HiLightBulb className="w-5 h-5 text-indigo-600 mr-2" />
                    <h3 className="text-lg font-semibold text-gray-900">My Notes</h3>
                  </div>
                  <button
                    onClick={() => setShowNotes(!showNotes)}
                    className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    {showNotes ? 'Hide' : 'Show'} Notes
                  </button>
                </div>
                {showNotes && (
                  <div className="space-y-3">
                    <Textarea
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      placeholder="Write your personal notes about this lesson..."
                      rows={6}
                    />
                    <Button variant="primary" onClick={handleSaveNote} size="sm">
                      Save Note
                    </Button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <HiPlay className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg mb-2">Ready to start learning?</p>
              <p className="text-gray-500 text-sm">Select a lesson from the sidebar to begin</p>
            </div>
          )}
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
};

export default CourseLearning;
