import { useGlobalAdmin } from '../contexts/GlobalAdminContext';
import { HiChartBar, HiTrendingUp, HiUsers } from 'react-icons/hi';

const GlobalAnalytics = () => {
  const { analytics } = useGlobalAdmin();

  const SimpleBarChart = ({ title, data, color = 'indigo' }) => {
    const maxValue = Math.max(...data.map((d) => d.value));
    const colorClasses = {
      indigo: 'bg-indigo-500',
      green: 'bg-green-500',
      blue: 'bg-blue-500',
      purple: 'bg-purple-500',
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">{title}</h3>
        <div className="space-y-4">
          {data.map((item, index) => {
            const percentage = (item.value / maxValue) * 100;
            return (
              <div key={index}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-gray-700">{item.label}</span>
                  <span className="text-gray-600">{item.value}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`${colorClasses[color]} h-3 rounded-full transition-all`}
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

  const LineChart = ({ title, data, color = 'indigo' }) => {
    const maxValue = Math.max(...data.map((d) => d.value));
    const colorClasses = {
      indigo: 'bg-indigo-500',
      green: 'bg-green-500',
      blue: 'bg-blue-500',
      purple: 'bg-purple-500',
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">{title}</h3>
        <div className="flex items-end justify-between h-64 space-x-2">
          {data.map((item, index) => {
            const height = (item.value / maxValue) * 100;
            return (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="w-full flex items-end justify-center h-full">
                  <div
                    className={`w-full ${colorClasses[color]} rounded-t transition-all`}
                    style={{ height: `${height}%` }}
                  />
                </div>
                <span className="text-xs text-gray-600 mt-2">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-sm text-gray-600 mt-2">Platform insights and trends</p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart
          title="User Growth"
          data={analytics.userGrowth}
          color="blue"
        />
        <SimpleBarChart
          title="Course Popularity"
          data={analytics.coursePopularity}
          color="indigo"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart
          title="Completion Trends (%)"
          data={analytics.completionTrends}
          color="green"
        />
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Key Metrics</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center">
                <HiUsers className="w-5 h-5 text-blue-600 mr-3" />
                <span className="text-sm font-medium text-gray-700">Total Users</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">400</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center">
                <HiTrendingUp className="w-5 h-5 text-green-600 mr-3" />
                <span className="text-sm font-medium text-gray-700">Growth Rate</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">+25%</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center">
                <HiChartBar className="w-5 h-5 text-purple-600 mr-3" />
                <span className="text-sm font-medium text-gray-700">Avg. Completion</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">48%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalAnalytics;

