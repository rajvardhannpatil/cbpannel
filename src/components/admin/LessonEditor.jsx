import { useState } from 'react';
import Input from '../ui/Input';
import NotesEditor from './NotesEditor';
import Button from '../ui/Button';
import { HiTrash, HiChevronUp, HiChevronDown } from 'react-icons/hi';

const LessonEditor = ({ 
  lesson, 
  onUpdate, 
  onRemove, 
  onMoveUp, 
  onMoveDown,
  canMoveUp,
  canMoveDown,
  lessonNumber 
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <div className="bg-gray-50 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1">
          <span className="text-sm font-medium text-gray-500">
            Lesson {lessonNumber}
          </span>
          <Input
            value={lesson.title}
            onChange={(e) => onUpdate({ ...lesson, title: e.target.value })}
            placeholder="Lesson title"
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
            title="Move up"
          >
            <HiChevronUp className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onMoveDown}
            disabled={!canMoveDown}
            className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
            title="Move down"
          >
            <HiChevronDown className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="p-1 text-red-400 hover:text-red-600"
            title="Remove lesson"
          >
            <HiTrash className="w-5 h-5" />
          </button>
        </div>
      </div>
      {isExpanded && (
        <div className="p-4 bg-white">
          <NotesEditor
            value={lesson.notes}
            onChange={(e) => onUpdate({ ...lesson, notes: e.target.value })}
            label="Lesson Notes"
            required
          />
        </div>
      )}
    </div>
  );
};

export default LessonEditor;

