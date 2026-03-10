import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useStudent } from '../contexts/StudentContext';
import CourseCard from '../components/ui/CourseCard';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import { 
  HiBookOpen, 
  HiRefresh, 
  HiCheckCircle, 
  HiAcademicCap,
  HiArrowRight,
  HiPlay,
  HiFire,
  HiBookmark
} from 'react-icons/hi';

const StudentDashboard = () => {
  const { user } = useAuth();
  const { 
    enrolledCourses, 
    getCourseProgress, 
    getCompletedCoursesCount, 
    getInProgressCourses,
    lastLesson,
    learningStreak,
    getWeeklyProgress,
    bookmarks
  } = useStudent();
  
  const inProgressCourses = getInProgressCourses();
  const completedCount = getCompletedCoursesCount();
  const enrolledCount = enrolledCourses.length;
  const weeklyProgress = getWeeklyProgress();
  
  // Find course with highest progress for motivational banner
  const highestProgressCourse = enrolledCourses.reduce((max, course) => {
    const progress = getCourseProgress(course.id);
    const maxProgress = getCourseProgress(max?.id || course.id);
    return progress.progress > maxProgress.progress ? course : max;
  }, null);
  const highestProgress = highestProgressCourse ? getCourseProgress(highestProgressCourse.id).progress : 0;

  const KPICard = ({ title, value, icon: Icon, color = 'indigo', subtitle }) => {
    const colorClasses = {
      indigo: 'bg-indigo-500 text-white',
      green: 'bg-green-500 text-white',
      blue: 'bg-blue-500 text-white',
      purple: 'bg-purple-500 text-white',
    };
    
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
          </div>
          <div className={`${colorClasses[color]} rounded-xl p-3`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section with Streak */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-4 mb-3">
              <h1 className="text-3xl font-bold">
                Welcome back, {user?.name || 'Student'}!
              </h1>
              {learningStreak.days > 0 && (
                <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  <HiFire className="w-5 h-5 text-orange-300" />
                  <span className="font-semibold">{learningStreak.days}-day learning streak</span>
                </div>
              )}
            </div>
            <p className="text-indigo-100 text-lg mb-4">
              Continue your learning journey and achieve your goals.
            </p>
            {highestProgressCourse && highestProgress > 0 && highestProgress < 100 && (
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mt-4">
                <p className="text-sm font-medium mb-2">
                  You're {highestProgress}% done with {highestProgressCourse.title} — keep going! 💪
                </p>
                <div className="w-full bg-white/30 rounded-full h-2">
                  <div
                    className="bg-white h-2 rounded-full transition-all"
                    style={{ width: `${highestProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
          <div className="hidden md:block">
            <HiAcademicCap className="w-24 h-24 text-white opacity-20" />
          </div>
        </div>
      </div>

      {/* Resume Last Lesson Card */}
      {lastLesson && (
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-blue-100 mb-1">Resume Learning</p>
              <h3 className="text-xl font-bold mb-1">{lastLesson.courseTitle}</h3>
              <p className="text-blue-100 text-sm mb-4">{lastLesson.lessonTitle}</p>
              <Link to={`/dashboard/course/${lastLesson.courseId}`}>
                <Button variant="secondary" className="bg-white text-indigo-600 hover:bg-gray-100 flex items-center">
                  <HiPlay className="w-4 h-4 mr-2" />
                  Continue Lesson
                </Button>
              </Link>
            </div>
            <div className="hidden md:block">
              <HiBookOpen className="w-16 h-16 text-white opacity-30" />
            </div>
          </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Enrolled Courses"
          value={enrolledCount}
          icon={HiBookOpen}
          color="indigo"
        />
        <KPICard
          title="In Progress"
          value={inProgressCourses.length}
          icon={HiRefresh}
          color="blue"
        />
        <KPICard
          title="Completed"
          value={completedCount}
          icon={HiCheckCircle}
          color="green"
        />
        <KPICard
          title="Certificates"
          value={completedCount}
          icon={HiAcademicCap}
          color="purple"
        />
      </div>

      {/* Weekly Progress Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Weekly Progress</h3>
            <p className="text-sm text-gray-600 mt-1">Lessons completed this week</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">{weeklyProgress.lessonsCompleted}</p>
            <p className="text-xs text-gray-500">of {weeklyProgress.target} target</p>
          </div>
        </div>
        <ProgressBar 
          progress={Math.min(100, (weeklyProgress.lessonsCompleted / weeklyProgress.target) * 100)} 
          showLabel={false}
        />
      </div>

      {/* Saved Lessons */}
      {bookmarks.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <HiBookmark className="w-6 h-6 mr-2 text-indigo-600" />
                Saved Lessons
              </h2>
              <p className="text-sm text-gray-600 mt-1">Your bookmarked lessons</p>
            </div>
            <Link to="/dashboard/courses">
              <Button variant="outline" size="sm" className="flex items-center">
                View All
                <HiArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bookmarks.slice(0, 6).map((bookmark) => {
              const course = enrolledCourses.find((c) => c.id === bookmark.courseId);
              return (
                <Link
                  key={bookmark.id}
                  to={`/dashboard/course/${bookmark.courseId}`}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-xs font-medium text-indigo-600 mb-1">{bookmark.courseTitle}</p>
                      <h4 className="font-semibold text-gray-900 mb-2">{bookmark.lessonTitle}</h4>
                      <p className="text-xs text-gray-500">
                        {new Date(bookmark.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <HiBookmark className="w-5 h-5 text-indigo-600 flex-shrink-0 ml-2" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Continue Learning Section */}
      {inProgressCourses.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Continue Learning</h2>
              <p className="text-sm text-gray-600 mt-1">Pick up where you left off</p>
            </div>
            <Link to="/dashboard/courses">
              <Button variant="outline" size="sm" className="flex items-center">
                View All
                <HiArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inProgressCourses.slice(0, 3).map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                progress={getCourseProgress(course.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Courses Preview */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">My Courses</h2>
            <p className="text-sm text-gray-600 mt-1">All your enrolled courses</p>
          </div>
          <Link to="/dashboard/courses">
            <Button variant="outline" size="sm" className="flex items-center">
              View All
              <HiArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrolledCourses.slice(0, 6).map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              progress={getCourseProgress(course.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
