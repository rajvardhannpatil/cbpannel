import { Link } from 'react-router-dom';
import ProgressBar from './ProgressBar';
import Button from './Button';
import { HiCheckCircle, HiRefresh, HiX, HiClock, HiBookOpen, HiPlay } from 'react-icons/hi';

const CourseCard = ({ course, progress, onRemove }) => {
  const progressData = progress || { progress: 0 };
  const isCompleted = progressData.progress === 100;
  const isInProgress = progressData.progress > 0 && progressData.progress < 100;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group">
      <div className="relative overflow-hidden">
        <img
          src={course.thumbnail || 'https://via.placeholder.com/400x225?text=Course+Image'}
          alt={course.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        {isCompleted && (
          <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center shadow-lg">
            <HiCheckCircle className="w-3 h-3 mr-1" />
            Completed
          </div>
        )}
        {isInProgress && (
          <div className="absolute top-3 right-3 bg-blue-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center shadow-lg">
            <HiRefresh className="w-3 h-3 mr-1" />
            {progressData.progress}% Complete
          </div>
        )}
        {!isInProgress && !isCompleted && (
          <div className="absolute top-3 right-3 bg-indigo-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center shadow-lg">
            <HiPlay className="w-3 h-3 mr-1" />
            Not Started
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            {course.category || 'Course'}
          </span>
          <span className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded">
            {course.level || 'Beginner'}
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">{course.title}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 min-h-[2.5rem]">{course.description}</p>
        
        {isInProgress && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
              <span>Progress</span>
              <span className="font-semibold">{progressData.progress}%</span>
            </div>
            <ProgressBar progress={progressData.progress} showLabel={false} size="sm" />
          </div>
        )}
        
        <div className="flex items-center justify-between text-xs text-gray-500 mb-4 pb-4 border-b border-gray-100">
          <div className="flex items-center">
            <HiBookOpen className="w-4 h-4 mr-1" />
            <span>{course.totalLessons || 0} lessons</span>
          </div>
          {course.duration && (
            <div className="flex items-center">
              <HiClock className="w-4 h-4 mr-1" />
              <span>{course.duration}</span>
            </div>
          )}
        </div>
        
        <div className="flex gap-2">
          <Link to={`/dashboard/course/${course.id}`} className="flex-1">
            <Button 
              variant="primary" 
              size="sm" 
              className="w-full flex items-center justify-center"
            >
              {isInProgress ? (
                <>
                  <HiPlay className="w-4 h-4 mr-1" />
                  Continue Learning
                </>
              ) : isCompleted ? (
                <>
                  <HiCheckCircle className="w-4 h-4 mr-1" />
                  Review Course
                </>
              ) : (
                <>
                  <HiPlay className="w-4 h-4 mr-1" />
                  Start Course
                </>
              )}
            </Button>
          </Link>
          {onRemove && (
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                if (window.confirm('Are you sure you want to remove this course?')) {
                  onRemove(course.id);
                }
              }}
              className="px-3 text-red-600 hover:text-red-700 hover:border-red-300"
              title="Remove course"
            >
              <HiX className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
