import { useState } from 'react';
import Input from '../ui/Input';
import LessonEditor from './LessonEditor';
import Button from '../ui/Button';
import { HiPlus, HiTrash, HiChevronUp, HiChevronDown } from 'react-icons/hi';

const SectionEditor = ({ 
  section, 
  onUpdate, 
  onRemove,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
  sectionNumber 
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleAddLesson = () => {
    const newLesson = {
      id: `lesson-${Date.now()}`,
      title: '',
      notes: '',
      practiceQuestions: [],
    };
    onUpdate({
      ...section,
      lessons: [...(section.lessons || []), newLesson],
    });
  };

  const handleUpdateLesson = (lessonId, updatedLesson) => {
    const updatedLessons = section.lessons.map((l) =>
      l.id === lessonId ? updatedLesson : l
    );
    onUpdate({ ...section, lessons: updatedLessons });
  };

  const handleRemoveLesson = (lessonId) => {
    const updatedLessons = section.lessons.filter((l) => l.id !== lessonId);
    onUpdate({ ...section, lessons: updatedLessons });
  };

  const handleMoveLesson = (lessonId, direction) => {
    const lessons = [...section.lessons];
    const index = lessons.findIndex((l) => l.id === lessonId);
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === lessons.length - 1)
    ) {
      return;
    }
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    [lessons[index], lessons[newIndex]] = [lessons[newIndex], lessons[index]];
    onUpdate({ ...section, lessons });
  };

  return (
    <div className="border-2 border-gray-200 rounded-xl overflow-hidden bg-white">
      <div className="bg-indigo-50 px-4 py-3 flex items-center justify-between border-b border-gray-200">
        <div className="flex items-center space-x-3 flex-1">
          <span className="text-sm font-medium text-indigo-600">
            Section {sectionNumber}
          </span>
          <Input
            value={section.title}
            onChange={(e) => onUpdate({ ...section, title: e.target.value })}
            placeholder="Section title"
            className="flex-1"
            required
          />
        </div>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={onMoveUp}
            disabled={!canMoveUp}
            className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
            title="Move section up"
          >
            <HiChevronUp className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onMoveDown}
            disabled={!canMoveDown}
            className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
            title="Move section down"
          >
            <HiChevronDown className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="p-1 text-red-400 hover:text-red-600"
            title="Remove section"
          >
            <HiTrash className="w-5 h-5" />
          </button>
        </div>
      </div>
      {isExpanded && (
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-gray-700">
              Lessons ({section.lessons?.length || 0})
            </h4>
            <Button
              variant="outline"
              size="sm"
              onClick={handleAddLesson}
              className="flex items-center"
            >
              <HiPlus className="w-4 h-4 mr-2" />
              Add Lesson
            </Button>
          </div>
          <div className="space-y-3">
            {section.lessons?.map((lesson, index) => (
              <LessonEditor
                key={lesson.id}
                lesson={lesson}
                lessonNumber={index + 1}
                onUpdate={(updated) => handleUpdateLesson(lesson.id, updated)}
                onRemove={() => handleRemoveLesson(lesson.id)}
                onMoveUp={() => handleMoveLesson(lesson.id, 'up')}
                onMoveDown={() => handleMoveLesson(lesson.id, 'down')}
                canMoveUp={index > 0}
                canMoveDown={index < section.lessons.length - 1}
              />
            ))}
            {(!section.lessons || section.lessons.length === 0) && (
              <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
                <p>No lessons yet. Add your first lesson!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SectionEditor;

