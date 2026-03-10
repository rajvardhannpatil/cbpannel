import { HiX, HiCheckCircle } from 'react-icons/hi';
import Input from '../ui/Input';

const MCQOption = ({ 
  option, 
  index, 
  isCorrect, 
  onTextChange, 
  onCorrectChange, 
  onRemove,
  showRemove = true 
}) => {
  return (
    <div className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:border-indigo-300 transition-colors">
      <button
        type="button"
        onClick={onCorrectChange}
        className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
          isCorrect
            ? 'bg-green-500 border-green-500 text-white'
            : 'border-gray-300 hover:border-green-400'
        }`}
        title={isCorrect ? 'Correct answer' : 'Mark as correct'}
      >
        {isCorrect && <HiCheckCircle className="w-4 h-4" />}
      </button>
      <div className="flex-1">
        <div className="flex items-center space-x-2 mb-1">
          <span className="text-xs font-medium text-gray-500">Option {String.fromCharCode(65 + index)}</span>
          {isCorrect && (
            <span className="text-xs px-2 py-0.5 bg-green-100 text-green-800 rounded-full font-medium">
              Correct
            </span>
          )}
        </div>
        <input
          type="text"
          value={option}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder={`Enter option ${String.fromCharCode(65 + index)}`}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
      {showRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="mt-1 flex-shrink-0 p-1 text-red-400 hover:text-red-600 transition-colors"
          title="Remove option"
        >
          <HiX className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default MCQOption;

