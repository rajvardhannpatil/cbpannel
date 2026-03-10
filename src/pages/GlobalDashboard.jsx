import { useGlobalAdmin } from '../contexts/GlobalAdminContext';
import { 
  HiBookOpen, 
  HiUsers, 
  HiCurrencyDollar,
  HiChartBar,
  HiUserGroup,
  HiTrendingUp
} from 'react-icons/hi';

const GlobalDashboard = () => {
  const { getStats } = useGlobalAdmin();
  const stats = getStats();

  const KPICard = ({ title, value, icon: Icon, color = 'indigo', subtitle, prefix = '' }) => {
    const colorClasses = {
      indigo: 'bg-indigo-500 text-white',
      green: 'bg-green-500 text-white',
      blue: 'bg-blue-500 text-white',
      purple: 'bg-purple-500 text-white',
      orange: 'bg-orange-500 text-white',
      pink: 'bg-pink-500 text-white',
    };
    
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
            <p className="text-3xl font-bold text-gray-900">
              {prefix}{typeof value === 'number' && value >= 1000 ? (value / 1000).toFixed(1) + 'K' : value}
            </p>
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

  const SimpleChart = ({ title, data, color = 'indigo' }) => {
    const maxValue = Math.max(...data.map((d) => d.value));
    const colorClasses = {
      indigo: 'bg-indigo-500',
      green: 'bg-green-500',
      blue: 'bg-blue-500',
      purple: 'bg-purple-500',
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <div className="space-y-3">
          {data.map((item, index) => {
            const percentage = (item.value / maxValue) * 100;
            return (
              <div key={index}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{item.label}</span>
                  <span className="font-medium text-gray-900">{item.value}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${colorClasses[color]} h-2 rounded-full transition-all`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const revenueData = [
    { label: 'Mon', value: 1200 },
    { label: 'Tue', value: 1900 },
    { label: 'Wed', value: 1500 },
    { label: 'Thu', value: 2100 },
    { label: 'Fri', value: 1800 },
    { label: 'Sat', value: 1400 },
    { label: 'Sun', value: 1600 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Global Dashboard</h1>
        <p className="text-sm text-gray-600 mt-2">Platform overview and business metrics</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Courses"
          value={stats.totalCourses}
          icon={HiBookOpen}
          color="indigo"
        />
        <KPICard
          title="Total Admins"
          value={stats.totalAdmins}
          icon={HiUsers}
          color="blue"
          subtitle={`${stats.activeAdmins} active`}
        />
        <KPICard
          title="Total Students"
          value={stats.totalStudents}
          icon={HiUserGroup}
          color="green"
        />
        <KPICard
          title="Paid Users"
          value={stats.paidUsers}
          icon={HiTrendingUp}
          color="purple"
        />
      </div>

      {/* Revenue Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <KPICard
          title="Today's Income"
          value={stats.todayIncome}
          icon={HiCurrencyDollar}
          color="green"
          prefix="$"
        />
        <KPICard
          title="Monthly Revenue"
          value={stats.monthlyRevenue}
          icon={HiCurrencyDollar}
          color="purple"
          prefix="$"
        />
        <KPICard
          title="Active Users Today"
          value={stats.activeUsersToday}
          icon={HiChartBar}
          color="orange"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SimpleChart
          title="Daily Revenue (Last 7 Days)"
          data={revenueData.map((d) => ({ label: d.label, value: d.value }))}
          color="green"
        />
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Health</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">System Status</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                Operational
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">Payment Gateway</span>
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                Active
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">API Status</span>
              <span className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-medium">
                Healthy
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalDashboard;

