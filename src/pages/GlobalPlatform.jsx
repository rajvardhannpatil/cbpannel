import { useState } from 'react';
import { useGlobalAdmin } from '../contexts/GlobalAdminContext';
import Table from '../components/ui/Table';
import Select from '../components/ui/Select';
import Input from '../components/ui/Input';
import { HiBookOpen } from 'react-icons/hi';

const GlobalPlatform = () => {
  const { platformCourses, admins } = useGlobalAdmin();
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterAdmin, setFilterAdmin] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['all', ...new Set(platformCourses.map((c) => c.category))];
  const adminOptions = [
    { value: 'all', label: 'All Admins' },
    ...admins.map((admin) => ({ value: admin.id, label: admin.name })),
  ];

  const filteredCourses = platformCourses.filter((course) => {
    const matchesCategory = filterCategory === 'all' || course.category === filterCategory;
    const matchesAdmin = filterAdmin === 'all' || course.adminId === filterAdmin;
    const matchesSearch =
      searchQuery === '' ||
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.adminName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesAdmin && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Platform Overview</h1>
        <p className="text-sm text-gray-600 mt-2">View all courses across the platform</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses or admins..."
          />
          <Select
            label="Category"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            options={categories.map((cat) => ({
              value: cat,
              label: cat === 'all' ? 'All Categories' : cat,
            }))}
          />
          <Select
            label="Admin"
            value={filterAdmin}
            onChange={(e) => setFilterAdmin(e.target.value)}
            options={adminOptions}
          />
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Course</Table.Head>
              <Table.Head>Admin</Table.Head>
              <Table.Head>Category</Table.Head>
              <Table.Head>Enrollments</Table.Head>
              <Table.Head>Completions</Table.Head>
              <Table.Head>Completion Rate</Table.Head>
              <Table.Head>Revenue</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <Table.Row key={course.id}>
                  <Table.Cell>
                    <div className="font-medium text-gray-900">{course.title}</div>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="text-gray-600">{course.adminName}</div>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                      {course.category}
                    </span>
                  </Table.Cell>
                  <Table.Cell className="font-medium">{course.enrollments}</Table.Cell>
                  <Table.Cell className="font-medium">{course.completions}</Table.Cell>
                  <Table.Cell>
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className={`h-2 rounded-full ${
                            course.completionRate >= 70
                              ? 'bg-green-500'
                              : course.completionRate >= 40
                              ? 'bg-yellow-500'
                              : 'bg-red-500'
                          }`}
                          style={{ width: `${course.completionRate}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">{course.completionRate}%</span>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="font-medium">${course.revenue.toFixed(2)}</Table.Cell>
                </Table.Row>
              ))
            ) : (
              <Table.Row>
                <Table.Cell colSpan={7} className="text-center py-12">
                  <p className="text-gray-500">No courses found.</p>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>
    </div>
  );
};

export default GlobalPlatform;

