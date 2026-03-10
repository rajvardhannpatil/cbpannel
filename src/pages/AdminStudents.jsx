import { useAdmin } from '../contexts/AdminContext';
import Table from '../components/ui/Table';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import { useState } from 'react';
import { HiEye, HiMail } from 'react-icons/hi';

const AdminStudents = () => {
  const { students, courses } = useAdmin();
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const getEnrolledCourses = (student) => {
    return student.enrolledCourses
      .map((courseId) => courses.find((c) => c.id === courseId))
      .filter(Boolean);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Student Management</h1>
        <p className="text-sm text-gray-600 mt-2">View and manage enrolled students</p>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Student</Table.Head>
              <Table.Head>Email</Table.Head>
              <Table.Head>Enrolled Courses</Table.Head>
              <Table.Head>Join Date</Table.Head>
              <Table.Head className="text-right">Actions</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {students.length > 0 ? (
              students.map((student) => {
                const enrolledCourses = getEnrolledCourses(student);
                return (
                  <Table.Row key={student.id}>
                    <Table.Cell>
                      <div className="font-medium text-gray-900">{student.name}</div>
                    </Table.Cell>
                    <Table.Cell>
                      <div className="flex items-center text-gray-600">
                        <HiMail className="w-4 h-4 mr-2" />
                        {student.email}
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        {enrolledCourses.length} courses
                      </span>
                    </Table.Cell>
                    <Table.Cell>
                      {new Date(student.joinDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </Table.Cell>
                    <Table.Cell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewStudent(student)}
                        className="flex items-center"
                      >
                        <HiEye className="w-4 h-4 mr-1" />
                        View Details
                      </Button>
                    </Table.Cell>
                  </Table.Row>
                );
              })
            ) : (
              <Table.Row>
                <Table.Cell colSpan={5} className="text-center py-12">
                  <p className="text-gray-500">No students found.</p>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

      {/* Student Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Student Details"
        size="lg"
      >
        {selectedStudent && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Information</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500">Name</label>
                  <p className="text-gray-900 mt-1">{selectedStudent.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <p className="text-gray-900 mt-1">{selectedStudent.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Join Date</label>
                  <p className="text-gray-900 mt-1">
                    {new Date(selectedStudent.joinDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Enrolled Courses</h3>
              {getEnrolledCourses(selectedStudent).length > 0 ? (
                <div className="space-y-2">
                  {getEnrolledCourses(selectedStudent).map((course) => (
                    <div
                      key={course.id}
                      className="p-3 bg-gray-50 rounded-lg border border-gray-200"
                    >
                      <div className="font-medium text-gray-900">{course.title}</div>
                      <div className="text-sm text-gray-600 mt-1">
                        {course.category} • {course.level}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No enrolled courses</p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminStudents;

