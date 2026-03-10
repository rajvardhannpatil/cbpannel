import { useState } from 'react';
import Input from '../ui/Input';
import Textarea from '../ui/Textarea';
import MCQOption from './MCQOption';
import Button from '../ui/Button';
import { HiPlus, HiTrash } from 'react-icons/hi';

const QuestionEditor = ({ 
  question, 
  onUpdate, 
  onRemove, 
  showRemove = true,
  questionNumber 
}) => {
  const [localQuestion, setLocalQuestion] = useState(question || {
    id: `q-${Date.now()}`,
    text: '',
    options: ['', '', '', ''],
    correctAnswer: null,
    explanation: '',
  });

  const handleOptionChange = (index, value) => {
    const newOptions = [...localQuestion.options];
    newOptions[index] = value;
    const updated = { ...localQuestion, options: newOptions };
    setLocalQuestion(updated);
    onUpdate(updated);
  };

  const handleCorrectAnswer = (index) => {
    const updated = {
      ...localQuestion,
      correctAnswer: localQuestion.correctAnswer === index ? null : index,
    };
    setLocalQuestion(updated);
    onUpdate(updated);
  };

  const handleRemoveOption = (index) => {
    if (localQuestion.options.length > 2) {
      const newOptions = localQuestion.options.filter((_, i) => i !== index);
      const updated = {
        ...localQuestion,
        options: newOptions,
        correctAnswer: localQuestion.correctAnswer === index 
          ? null 
          : localQuestion.correctAnswer > index 
          ? localQuestion.correctAnswer - 1 
          : localQuestion.correctAnswer,
      };
      setLocalQuestion(updated);
      onUpdate(updated);
    }
  };

  const handleAddOption = () => {
    if (localQuestion.options.length < 6) {
      const newOptions = [...localQuestion.options, ''];
      const updated = { ...localQuestion, options: newOptions };
      setLocalQuestion(updated);
      onUpdate(updated);
    }
  };

  return (
    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-gray-900">
          {questionNumber ? `Question ${questionNumber}` : 'Question'}
        </h4>
        {showRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="p-1 text-red-400 hover:text-red-600 transition-colors"
          >
            <HiTrash className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="space-y-4">
        <Textarea
          label="Question Text"
          value={localQuestion.text}
          onChange={(e) => {
            const updated = { ...localQuestion, text: e.target.value };
            setLocalQuestion(updated);
            onUpdate(updated);
          }}
          placeholder="Enter your question here..."
          rows={3}
          required
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Options {localQuestion.correctAnswer !== null && (
              <span className="text-green-600 ml-2">✓ Correct answer selected</span>
            )}
          </label>
          <div className="space-y-2">
            {localQuestion.options.map((option, index) => (
              <MCQOption
                key={index}
                option={option}
                index={index}
                isCorrect={localQuestion.correctAnswer === index}
                onTextChange={(value) => handleOptionChange(index, value)}
                onCorrectChange={() => handleCorrectAnswer(index)}
                onRemove={() => handleRemoveOption(index)}
                showRemove={localQuestion.options.length > 2}
              />
            ))}
            {localQuestion.options.length < 6 && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleAddOption}
                className="w-full flex items-center justify-center"
              >
                <HiPlus className="w-4 h-4 mr-2" />
                Add Option
              </Button>
            )}
          </div>
        </div>

        <Textarea
          label="Explanation (Optional)"
          value={localQuestion.explanation}
          onChange={(e) => {
            const updated = { ...localQuestion, explanation: e.target.value };
            setLocalQuestion(updated);
            onUpdate(updated);
          }}
          placeholder="Explain why this answer is correct..."
          rows={2}
        />
      </div>
    </div>
  );
};

export default QuestionEditor;

