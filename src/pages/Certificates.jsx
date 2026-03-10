import { useState, useMemo } from 'react';
import { useStudent } from '../contexts/StudentContext';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import Select from '../components/ui/Select';
import { 
  HiAcademicCap, 
  HiDownload, 
  HiBookOpen,
  HiShieldCheck
} from 'react-icons/hi';
import { FaLinkedin } from 'react-icons/fa';

const Certificates = () => {
  const { certificates, enrolledCourses } = useStudent();
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState('latest');

  const sortedCertificates = useMemo(() => {
    const sorted = [...certificates];
    if (sortBy === 'latest') {
      return sorted.sort((a, b) => 
        new Date(b.completionDate) - new Date(a.completionDate)
      );
    }
    return sorted;
  }, [certificates, sortBy]);

  const handleViewCertificate = (cert) => {
    setSelectedCertificate(cert);
    setIsModalOpen(true);
  };

  const handleDownload = () => {
    // Mock download - in real app, this would download the certificate PDF
    alert('Certificate download would be triggered here');
  };

  const handleShareLinkedIn = () => {
    // Mock LinkedIn share - in real app, this would open LinkedIn share dialog
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Certificates</h1>
          <p className="text-sm text-gray-600 mt-2">
            View and download your earned certificates
          </p>
        </div>
        {certificates.length > 0 && (
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            options={[
              { value: 'latest', label: 'Latest First' },
              { value: 'oldest', label: 'Oldest First' },
            ]}
            className="w-48"
          />
        )}
      </div>

      {sortedCertificates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedCertificates.map((cert) => {
            const course = enrolledCourses.find((c) => c.id === cert.courseId);
            
            return (
              <div
                key={cert.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow relative"
              >
                {/* Verified Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center">
                    <HiShieldCheck className="w-3 h-3 mr-1" />
                    Verified
                  </div>
                </div>

                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-8 text-white text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <HiAcademicCap className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Certificate of Completion</h3>
                  <p className="text-indigo-100">{course?.title || cert.courseTitle}</p>
                </div>
                <div className="p-6">
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Completion Date:</span>
                      <span className="font-medium text-gray-900">
                        {new Date(cert.completionDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Certificate ID:</span>
                      <span className="font-medium text-gray-900 font-mono text-xs">
                        {cert.certificateId}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleViewCertificate(cert)}
                    >
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleDownload}
                      className="flex items-center"
                    >
                      <HiDownload className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={HiAcademicCap}
          title="No certificates yet"
          description="Complete courses to earn certificates and showcase your achievements."
          action={() => window.location.href = '/dashboard/courses'}
          actionLabel="Browse Courses"
        />
      )}

      {/* Certificate Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Certificate of Completion"
        size="lg"
      >
        {selectedCertificate && (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-12 text-white text-center relative">
              {/* Verified Badge */}
              <div className="absolute top-4 right-4">
                <div className="bg-green-500 text-white px-3 py-1.5 rounded-full text-sm font-semibold flex items-center">
                  <HiShieldCheck className="w-4 h-4 mr-1" />
                  Verified
                </div>
              </div>

              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <HiAcademicCap className="w-12 h-12 text-white" />
                </div>
              </div>
              <h2 className="text-3xl font-bold mb-4">Certificate of Completion</h2>
              <p className="text-xl text-indigo-100 mb-8">
                {selectedCertificate.courseTitle}
              </p>
              <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
                <p className="text-sm text-indigo-100 mb-2">This is to certify that</p>
                <p className="text-2xl font-bold mb-4">Student Name</p>
                <p className="text-sm text-indigo-100 mb-4">
                  has successfully completed the course
                </p>
                <p className="text-lg font-semibold mb-6">
                  {selectedCertificate.courseTitle}
                </p>
                <div className="flex justify-between text-sm">
                  <div>
                    <p className="text-indigo-100">Date</p>
                    <p className="font-semibold">
                      {new Date(selectedCertificate.completionDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-indigo-100">Certificate ID</p>
                    <p className="font-semibold font-mono">
                      {selectedCertificate.certificateId}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="primary" onClick={handleDownload} className="flex-1 flex items-center justify-center">
                <HiDownload className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
              <Button variant="outline" onClick={handleShareLinkedIn} className="flex-1 flex items-center justify-center">
                <FaLinkedin className="w-4 h-4 mr-2" />
                Share on LinkedIn
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Certificates;
