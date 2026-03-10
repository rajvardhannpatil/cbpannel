import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAdmin } from '../contexts/AdminContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Modal from '../components/ui/Modal';
import { 
  HiPlus, 
  HiTrash, 
  HiPencil,
  HiChevronUp,
  HiChevronDown,
  HiArrowLeft
} from 'react-icons/hi';

const CourseBuilder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, getCourseContent, saveCourseContent } = useAdmin();
  
  const course = courses.find((c) => c.id === id);
  const [sections, setSections] = useState([]);
  const [selectedSection, setSelectedSection] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [isSectionModalOpen, setIsSectionModalOpen] = useState(false);
  const [isLessonModalOpen, setIsLessonModalOpen] = useState(false);
  const [sectionFormData, setSectionFormData] = useState({ title: '' });
  const [lessonFormData, setLessonFormData] = useState({ title: '', content: '', duration: '' });

  useEffect(() => {
    if (course) {
      const content = getCourseContent(id);
      setSections(content);
      if (content.length > 0 && !selectedSection) {
        setSelectedSection(content[0].id);
      }
    }
  }, [course, id, getCourseContent, selectedSection]);

  if (!course) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h2>
        <Button onClick={() => navigate('/admin/courses')}>Back to Courses</Button>
      </div>
    );
  }

  const handleAddSection = () => {
    setSectionFormData({ title: '' });
    setIsSectionModalOpen(true);
  };

  const handleSaveSection = () => {
    const newSection = {
      id: `section-${Date.now()}`,
      title: sectionFormData.title,
      order: sections.length + 1,
      lessons: [],
    };
    const updated = [...sections, newSection];
    setSections(updated);
    saveCourseContent(id, updated);
    setIsSectionModalOpen(false);
    setSelectedSection(newSection.id);
  };

  const handleDeleteSection = (sectionId) => {
    if (window.confirm('Are you sure you want to delete this section? All lessons will be deleted.')) {
      const updated = sections.filter((s) => s.id !== sectionId);
      setSections(updated);
      saveCourseContent(id, updated);
      if (selectedSection === sectionId && updated.length > 0) {
        setSelectedSection(updated[0].id);
      }
    }
  };

  const handleAddLesson = () => {
    if (!selectedSection) return;
    setLessonFormData({ title: '', content: '', duration: '' });
    setIsLessonModalOpen(true);
  };

  const handleSaveLesson = () => {
    if (!selectedSection) return;
    const section = sections.find((s) => s.id === selectedSection);
    if (!section) return;

    const newLesson = {
      id: `lesson-${Date.now()}`,
      title: lessonFormData.title,
      content: lessonFormData.content,
      duration: lessonFormData.duration,
      order: section.lessons.length + 1,
    };

    const updated = sections.map((s) =>
      s.id === selectedSection
        ? { ...s, lessons: [...s.lessons, newLesson] }
        : s
    );

    setSections(updated);
    saveCourseContent(id, updated);
    setIsLessonModalOpen(false);
    setSelectedLesson(newLesson.id);
  };

  const handleDeleteLesson = (lessonId) => {
    if (window.confirm('Are you sure you want to delete this lesson?')) {
      const updated = sections.map((section) => ({
        ...section,
        lessons: section.lessons.filter((l) => l.id !== lessonId),
      }));
      setSections(updated);
      saveCourseContent(id, updated);
      if (selectedLesson === lessonId) {
        setSelectedLesson(null);
      }
    }
  };

  const handleMoveSection = (sectionId, direction) => {
    const index = sections.findIndex((s) => s.id === sectionId);
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === sections.length - 1)
    ) {
      return;
    }

    const newIndex = direction === 'up' ? index - 1 : index + 1;
    const updated = [...sections];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    updated[index].order = index + 1;
    updated[newIndex].order = newIndex + 1;

    setSections(updated);
    saveCourseContent(id, updated);
  };

  const currentSection = sections.find((s) => s.id === selectedSection);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={() => navigate('/admin/courses')} className="flex items-center">
            <HiArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
            <p className="text-sm text-gray-600 mt-1">Course Builder</p>
          </div>
        </div>
        <Button variant="primary" onClick={handleAddSection} className="flex items-center">
          <HiPlus className="w-4 h-4 mr-2" />
          Add Section
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Sections */}
        <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Sections</h2>
          <div className="space-y-2">
            {sections.map((section, index) => (
              <div
                key={section.id}
                className={`p-3 rounded-lg border-2 transition-colors ${
                  selectedSection === section.id
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <button
                    onClick={() => setSelectedSection(section.id)}
                    className="flex-1 text-left font-medium text-gray-900"
                  >
                    {section.title}
                  </button>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => handleMoveSection(section.id, 'up')}
                      disabled={index === 0}
                      className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                    >
                      <HiChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleMoveSection(section.id, 'down')}
                      disabled={index === sections.length - 1}
                      className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                    >
                      <HiChevronDown className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteSection(section.id)}
                      className="p-1 text-red-400 hover:text-red-600"
                    >
                      <HiTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-gray-500">{section.lessons.length} lessons</p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Panel - Lessons */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          {currentSection ? (
            <>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{currentSection.title}</h2>
                  <p className="text-sm text-gray-600 mt-1">
                    {currentSection.lessons.length} lessons
                  </p>
                </div>
                <Button variant="primary" onClick={handleAddLesson} className="flex items-center">
                  <HiPlus className="w-4 h-4 mr-2" />
                  Add Lesson
                </Button>
              </div>

              <div className="space-y-3">
                {currentSection.lessons.length > 0 ? (
                  currentSection.lessons.map((lesson, index) => (
                    <div
                      key={lesson.id}
                      className={`p-4 rounded-lg border-2 transition-colors ${
                        selectedLesson === lesson.id
                          ? 'border-indigo-500 bg-indigo-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-sm font-medium text-gray-500">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <h3 className="font-medium text-gray-900">{lesson.title}</h3>
                          </div>
                          <p className="text-sm text-gray-600 line-clamp-2">{lesson.content}</p>
                          <p className="text-xs text-gray-500 mt-2">Duration: {lesson.duration}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteLesson(lesson.id)}
                          className="p-2 text-red-400 hover:text-red-600"
                        >
                          <HiTrash className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <p>No lessons yet. Add your first lesson!</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p>Select a section to manage lessons</p>
            </div>
          )}
        </div>
      </div>

      {/* Section Modal */}
      <Modal
        isOpen={isSectionModalOpen}
        onClose={() => setIsSectionModalOpen(false)}
        title="Add Section"
      >
        <div className="space-y-4">
          <Input
            label="Section Title"
            value={sectionFormData.title}
            onChange={(e) => setSectionFormData({ title: e.target.value })}
            placeholder="Enter section title"
            required
          />
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setIsSectionModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveSection}>
              Add Section
            </Button>
          </div>
        </div>
      </Modal>

      {/* Lesson Modal */}
      <Modal
        isOpen={isLessonModalOpen}
        onClose={() => setIsLessonModalOpen(false)}
        title="Add Lesson"
        size="lg"
      >
        <div className="space-y-4">
          <Input
            label="Lesson Title"
            value={lessonFormData.title}
            onChange={(e) => setLessonFormData({ ...lessonFormData, title: e.target.value })}
            placeholder="Enter lesson title"
            required
          />
          <Textarea
            label="Content"
            value={lessonFormData.content}
            onChange={(e) => setLessonFormData({ ...lessonFormData, content: e.target.value })}
            placeholder="Enter lesson content"
            rows={8}
            required
          />
          <Input
            label="Duration"
            value={lessonFormData.duration}
            onChange={(e) => setLessonFormData({ ...lessonFormData, duration: e.target.value })}
            placeholder="e.g., 15 min"
            required
          />
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setIsLessonModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveLesson}>
              Add Lesson
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CourseBuilder;

