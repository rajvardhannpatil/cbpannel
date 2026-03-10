import { useAdmin } from '../contexts/AdminContext';
import { Link, useNavigate } from 'react-router-dom';
import Table from '../components/ui/Table';
import Button from '../components/ui/Button';
import Toggle from '../components/ui/Toggle';
import { 
  HiPlus, 
  HiPencil, 
  HiTrash, 
  HiEye,
  HiCheckCircle,
  HiXCircle
} from 'react-icons/hi';

const AdminCourses = () => {
  const { courses, deleteCourse, toggleCourseStatus } = useAdmin();
  const navigate = useNavigate();

  const handleAddCourse = () => {
    navigate('/admin/courses/new');
  };

  const handleDeleteCourse = (courseId) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      deleteCourse(courseId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Course Management</h1>
          <p className="text-sm text-gray-600 mt-2">Create and manage your courses</p>
        </div>
        <Button variant="primary" onClick={handleAddCourse} className="flex items-center">
          <HiPlus className="w-4 h-4 mr-2" />
          Add Course
        </Button>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table>
          <Table.Header>
            <Table.Row>
                  <Table.Head>Course</Table.Head>
              <Table.Head>Category</Table.Head>
              <Table.Head>Price</Table.Head>
              <Table.Head>Status</Table.Head>
              <Table.Head>Sections</Table.Head>
              <Table.Head>Enrollments</Table.Head>
              <Table.Head className="text-right">Actions</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {courses.length > 0 ? (
              courses.map((course) => (
                <Table.Row key={course.id}>
                  <Table.Cell>
                    <div>
                      <div className="font-medium text-gray-900">{course.title}</div>
                      <div className="text-sm text-gray-500">{course.level}</div>
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                      {course.category}
                    </span>
                  </Table.Cell>
                  <Table.Cell className="font-medium">${course.price}</Table.Cell>
                  <Table.Cell>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        course.status === 'published'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {course.status === 'published' ? (
                        <>
                          <HiCheckCircle className="w-3 h-3 mr-1" />
                          Published
                        </>
                      ) : (
                        <>
                          <HiXCircle className="w-3 h-3 mr-1" />
                          Draft
                        </>
                      )}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="text-sm text-gray-600">{course.sectionsCount || 0}</span>
                  </Table.Cell>
                  <Table.Cell>{course.enrolledCount}</Table.Cell>
                  <Table.Cell className="text-right">
                    <div className="flex items-center justify-end space-x-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">Publish</span>
                        <Toggle
                          enabled={course.status === 'published'}
                          onChange={() => toggleCourseStatus(course.id)}
                        />
                      </div>
                      <div className="flex items-center space-x-1">
                      <Link to={`/admin/courses/${course.id}/edit`}>
                        <Button variant="outline" size="sm" className="px-2" title="Edit Course">
                          <HiPencil className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Link to={`/admin/course/${course.id}`}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="px-2"
                          title="View Course Builder"
                        >
                          <HiEye className="w-4 h-4" />
                        </Button>
                      </Link>
                        <Button
                          variant="outline"
                          size="sm"
                          className="px-2 text-red-600 hover:text-red-700"
                          onClick={() => handleDeleteCourse(course.id)}
                          title="Delete Course"
                        >
                          <HiTrash className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))
            ) : (
              <Table.Row>
                <Table.Cell colSpan={7} className="text-center py-12">
                  <p className="text-gray-500">No courses found. Create your first course!</p>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

    </div>
  );
};

export default AdminCourses;

