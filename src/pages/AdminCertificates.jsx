import { useState } from 'react';
import { useAdmin } from '../contexts/AdminContext';
import Table from '../components/ui/Table';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';
import { 
  HiEye, 
  HiXCircle,
  HiCheckCircle,
  HiAcademicCap
} from 'react-icons/hi';

const AdminCertificates = () => {
  const { certificates, students, courses, issueCertificate, revokeCertificate } = useAdmin();
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [issueFormData, setIssueFormData] = useState({
    studentId: '',
    courseId: '',
  });

  const handleViewCertificate = (cert) => {
    setSelectedCertificate(cert);
    setIsViewModalOpen(true);
  };

  const handleIssueCertificate = () => {
    const student = students.find((s) => s.id === issueFormData.studentId);
    const course = courses.find((c) => c.id === issueFormData.courseId);
    
    if (student && course) {
      issueCertificate({
        studentId: student.id,
        studentName: student.name,
        courseId: course.id,
        courseTitle: course.title,
      });
      setIsIssueModalOpen(false);
      setIssueFormData({ studentId: '', courseId: '' });
    }
  };

  const handleRevokeCertificate = (certId) => {
    if (window.confirm('Are you sure you want to revoke this certificate?')) {
      revokeCertificate(certId);
    }
  };

  const studentOptions = students.map((student) => ({
    value: student.id,
    label: `${student.name} (${student.email})`,
  }));

  const courseOptions = courses
    .filter((course) => course.status === 'published')
    .map((course) => ({
      value: course.id,
      label: course.title,
    }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Certificate Management</h1>
          <p className="text-sm text-gray-600 mt-2">Issue and manage certificates</p>
        </div>
        <Button
          variant="primary"
          onClick={() => setIsIssueModalOpen(true)}
          className="flex items-center"
        >
          <HiAcademicCap className="w-4 h-4 mr-2" />
          Issue Certificate
        </Button>
      </div>

      {/* Certificates Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Student</Table.Head>
              <Table.Head>Course</Table.Head>
              <Table.Head>Certificate ID</Table.Head>
              <Table.Head>Issue Date</Table.Head>
              <Table.Head>Status</Table.Head>
              <Table.Head className="text-right">Actions</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {certificates.length > 0 ? (
              certificates.map((cert) => (
                <Table.Row key={cert.id}>
                  <Table.Cell>
                    <div className="font-medium text-gray-900">{cert.studentName}</div>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="text-gray-900">{cert.courseTitle}</div>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="font-mono text-xs text-gray-600">{cert.certificateId}</span>
                  </Table.Cell>
                  <Table.Cell>
                    {new Date(cert.issueDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </Table.Cell>
                  <Table.Cell>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        cert.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {cert.status === 'active' ? (
                        <>
                          <HiCheckCircle className="w-3 h-3 mr-1" />
                          Active
                        </>
                      ) : (
                        <>
                          <HiXCircle className="w-3 h-3 mr-1" />
                          Revoked
                        </>
                      )}
                    </span>
                  </Table.Cell>
                  <Table.Cell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewCertificate(cert)}
                        className="flex items-center"
                      >
                        <HiEye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      {cert.status === 'active' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRevokeCertificate(cert.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          Revoke
                        </Button>
                      )}
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))
            ) : (
              <Table.Row>
                <Table.Cell colSpan={6} className="text-center py-12">
                  <p className="text-gray-500">No certificates issued yet.</p>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

      {/* View Certificate Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Certificate Details"
        size="lg"
      >
        {selectedCertificate && (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-12 text-white text-center">
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <HiAcademicCap className="w-12 h-12 text-white" />
                </div>
              </div>
              <h2 className="text-3xl font-bold mb-4">Certificate of Completion</h2>
              <p className="text-xl text-indigo-100 mb-8">{selectedCertificate.courseTitle}</p>
              <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
                <p className="text-sm text-indigo-100 mb-2">This is to certify that</p>
                <p className="text-2xl font-bold mb-4">{selectedCertificate.studentName}</p>
                <p className="text-sm text-indigo-100 mb-4">
                  has successfully completed the course
                </p>
                <p className="text-lg font-semibold mb-6">{selectedCertificate.courseTitle}</p>
                <div className="flex justify-between text-sm">
                  <div>
                    <p className="text-indigo-100">Date</p>
                    <p className="font-semibold">
                      {new Date(selectedCertificate.issueDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-indigo-100">Certificate ID</p>
                    <p className="font-semibold font-mono">{selectedCertificate.certificateId}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Issue Certificate Modal */}
      <Modal
        isOpen={isIssueModalOpen}
        onClose={() => setIsIssueModalOpen(false)}
        title="Issue Certificate"
      >
        <div className="space-y-4">
          <Select
            label="Student"
            value={issueFormData.studentId}
            onChange={(e) => setIssueFormData({ ...issueFormData, studentId: e.target.value })}
            options={[{ value: '', label: 'Select a student' }, ...studentOptions]}
            required
          />
          <Select
            label="Course"
            value={issueFormData.courseId}
            onChange={(e) => setIssueFormData({ ...issueFormData, courseId: e.target.value })}
            options={[{ value: '', label: 'Select a course' }, ...courseOptions]}
            required
          />
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setIsIssueModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleIssueCertificate}
              disabled={!issueFormData.studentId || !issueFormData.courseId}
            >
              Issue Certificate
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminCertificates;

