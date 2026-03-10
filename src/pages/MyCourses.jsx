import { useStudent } from '../contexts/StudentContext';
import CourseCard from '../components/ui/CourseCard';
import EmptyState from '../components/ui/EmptyState';
import { useState } from 'react';
import { HiBookOpen, HiCheckCircle, HiRefresh, HiPlay, HiSearch } from 'react-icons/hi';

const MyCourses = () => {
  const { enrolledCourses, getCourseProgress, removeCourse } = useStudent();
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = enrolledCourses.filter((course) => {
    const progress = getCourseProgress(course.id);
    
    // Filter by status
    let matchesFilter = true;
    if (filter === 'in-progress') {
      matchesFilter = progress.progress > 0 && progress.progress < 100;
    } else if (filter === 'completed') {
      matchesFilter = progress.progress === 100;
    } else if (filter === 'not-started') {
      matchesFilter = progress.progress === 0;
    }
    
    // Filter by search query
    const matchesSearch = searchQuery === '' || 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.category?.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const stats = {
    all: enrolledCourses.length,
    inProgress: enrolledCourses.filter(c => {
      const p = getCourseProgress(c.id);
      return p.progress > 0 && p.progress < 100;
    }).length,
    completed: enrolledCourses.filter(c => getCourseProgress(c.id).progress === 100).length,
    notStarted: enrolledCourses.filter(c => getCourseProgress(c.id).progress === 0).length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Courses</h1>
          <p className="text-sm text-gray-600 mt-2">Manage and track your enrolled courses</p>
        </div>
        <div className="w-full sm:w-64 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <HiSearch className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.all}</p>
            </div>
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
              <HiBookOpen className="w-5 h-5 text-indigo-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">{stats.inProgress}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <HiRefresh className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{stats.completed}</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <HiCheckCircle className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Not Started</p>
              <p className="text-2xl font-bold text-gray-600 mt-1">{stats.notStarted}</p>
            </div>
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <HiPlay className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2 flex flex-wrap gap-2">
        {[
          { value: 'all', label: 'All Courses', count: stats.all },
          { value: 'in-progress', label: 'In Progress', count: stats.inProgress },
          { value: 'completed', label: 'Completed', count: stats.completed },
          { value: 'not-started', label: 'Not Started', count: stats.notStarted },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === tab.value
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            {tab.label}
            {tab.count > 0 && (
              <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                filter === tab.value
                  ? 'bg-white/20 text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              progress={getCourseProgress(course.id)}
              onRemove={removeCourse}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={HiBookOpen}
          title="No courses found"
          description={
            searchQuery
              ? `No courses match "${searchQuery}". Try a different search term.`
              : filter === 'all'
              ? 'You haven\'t enrolled in any courses yet. Start your learning journey today!'
              : `You don't have any ${filter.replace('-', ' ')} courses.`
          }
        />
      )}
    </div>
  );
};

export default MyCourses;
