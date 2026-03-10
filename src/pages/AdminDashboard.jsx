import { useAdmin } from '../contexts/AdminContext';
import { 
  HiBookOpen, 
  HiUsers, 
  HiAcademicCap,
  HiChartBar
} from 'react-icons/hi';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const AdminDashboard = () => {
  const { getStats } = useAdmin();
  const stats = getStats();

  const KPICard = ({ title, value, icon: Icon, color = 'indigo', subtitle }) => {
    const colorClasses = {
      indigo: 'bg-indigo-500 text-white',
      green: 'bg-green-500 text-white',
      blue: 'bg-blue-500 text-white',
      purple: 'bg-purple-500 text-white',
      orange: 'bg-orange-500 text-white',
    };
    
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            {subtitle && (
              <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
            )}
          </div>
          <div className={`${colorClasses[color]} rounded-xl p-3`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </div>
    );
  };

  const SimpleChart = ({ title, published, draft, total }) => {
    const publishedPercent = total > 0 ? (published / total) * 100 : 0;
    const draftPercent = total > 0 ? (draft / total) * 100 : 0;

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Published</span>
              <span className="font-medium text-gray-900">{published}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all"
                style={{ width: `${publishedPercent}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Draft</span>
              <span className="font-medium text-gray-900">{draft}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gray-400 h-2 rounded-full transition-all"
                style={{ width: `${draftPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-sm text-gray-600 mt-2">Overview of your platform</p>
        </div>
        <Link to="/admin/courses">
          <Button variant="primary" className="flex items-center">
            <HiBookOpen className="w-4 h-4 mr-2" />
            Manage Courses
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Courses"
          value={stats.totalCourses}
          icon={HiBookOpen}
          color="indigo"
          subtitle={`${stats.publishedCourses} published`}
        />
        <KPICard
          title="Total Students"
          value={stats.totalStudents}
          icon={HiUsers}
          color="blue"
        />
        <KPICard
          title="Certificates Issued"
          value={stats.totalCertificates}
          icon={HiAcademicCap}
          color="purple"
        />
        <KPICard
          title="Total Enrollments"
          value={stats.totalEnrollments}
          icon={HiChartBar}
          color="green"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SimpleChart
          title="Course Status"
          published={stats.publishedCourses}
          draft={stats.draftCourses}
          total={stats.totalCourses}
        />
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link to="/admin/courses">
              <Button variant="outline" className="w-full justify-start">
                <HiBookOpen className="w-4 h-4 mr-2" />
                Create New Course
              </Button>
            </Link>
            <Link to="/admin/students">
              <Button variant="outline" className="w-full justify-start">
                <HiUsers className="w-4 h-4 mr-2" />
                View All Students
              </Button>
            </Link>
            <Link to="/admin/certificates">
              <Button variant="outline" className="w-full justify-start">
                <HiAcademicCap className="w-4 h-4 mr-2" />
                Manage Certificates
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
