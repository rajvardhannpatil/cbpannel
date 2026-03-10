import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useStudent } from '../contexts/StudentContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Select from '../components/ui/Select';
import Table from '../components/ui/Table';
import Toast from '../components/ui/Toast';
import Modal from '../components/ui/Modal';
import { 
  HiPlus, 
  HiQuestionMarkCircle,
  HiCheckCircle,
  HiClock,
  HiX,
  HiTag
} from 'react-icons/hi';

const HelpCenter = () => {
  const { user } = useAuth();
  const { tickets, createTicket } = useStudent();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    category: 'course',
    description: '',
    relatedCourseId: '',
    relatedCertificateId: '',
  });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const categories = [
    { value: 'course', label: 'Course Related' },
    { value: 'certificate', label: 'Certificate Related' },
    { value: 'technical', label: 'Technical Issue' },
    { value: 'payment', label: 'Payment Issue' },
    { value: 'other', label: 'Other' },
  ];

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleOpenModal = () => {
    setFormData({
      subject: '',
      category: 'course',
      description: '',
      relatedCourseId: '',
      relatedCertificateId: '',
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormData({
      subject: '',
      category: 'course',
      description: '',
      relatedCourseId: '',
      relatedCertificateId: '',
    });
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }

    try {
      createTicket({
        subject: formData.subject.trim(),
        category: formData.category,
        description: formData.description.trim(),
        relatedCourseId: formData.relatedCourseId || null,
        relatedCertificateId: formData.relatedCertificateId || null,
      });
      showToast('Ticket created successfully! We will get back to you soon.', 'success');
      handleCloseModal();
    } catch (error) {
      showToast('An error occurred. Please try again.', 'error');
      console.error('Error creating ticket:', error);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      open: { bg: 'bg-blue-100', text: 'text-blue-800', icon: HiClock, label: 'Open' },
      in_progress: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: HiClock, label: 'In Progress' },
      resolved: { bg: 'bg-green-100', text: 'text-green-800', icon: HiCheckCircle, label: 'Resolved' },
      closed: { bg: 'bg-gray-100', text: 'text-gray-800', icon: HiX, label: 'Closed' },
    };
    const config = statusConfig[status] || statusConfig.open;
    const Icon = config.icon;
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        <Icon className="w-3 h-3 mr-1" />
        {config.label}
      </span>
    );
  };

  const getCategoryBadge = (category) => {
    const categoryLabels = {
      course: 'Course',
      certificate: 'Certificate',
      technical: 'Technical',
      payment: 'Payment',
      other: 'Other',
    };
    return (
      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-indigo-100 text-indigo-800">
        <HiTag className="w-3 h-3 mr-1" />
        {categoryLabels[category] || category}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ show: false, message: '', type: 'success' })}
        />
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Help Center</h1>
          <p className="text-sm text-gray-600 mt-2">Get support for your courses and certificates</p>
        </div>
        <Button variant="primary" onClick={handleOpenModal} className="flex items-center">
          <HiPlus className="w-4 h-4 mr-2" />
          Create Ticket
        </Button>
      </div>

      {/* Tickets Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Ticket ID</Table.Head>
              <Table.Head>Subject</Table.Head>
              <Table.Head>Category</Table.Head>
              <Table.Head>Status</Table.Head>
              <Table.Head>Created</Table.Head>
              <Table.Head>Last Updated</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {tickets.length > 0 ? (
              tickets.map((ticket) => (
                <Table.Row key={ticket.id}>
                  <Table.Cell>
                    <span className="font-mono text-sm text-gray-600">#{ticket.id.split('-')[1]}</span>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="font-medium text-gray-900">{ticket.subject}</div>
                    <div className="text-sm text-gray-500 mt-1 line-clamp-1">{ticket.description}</div>
                  </Table.Cell>
                  <Table.Cell>{getCategoryBadge(ticket.category)}</Table.Cell>
                  <Table.Cell>{getStatusBadge(ticket.status)}</Table.Cell>
                  <Table.Cell>
                    {new Date(ticket.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </Table.Cell>
                  <Table.Cell>
                    {new Date(ticket.updatedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </Table.Cell>
                </Table.Row>
              ))
            ) : (
              <Table.Row>
                <Table.Cell colSpan={6} className="text-center py-12">
                  <div className="flex flex-col items-center">
                    <HiQuestionMarkCircle className="w-12 h-12 text-gray-400 mb-4" />
                    <p className="text-gray-500 mb-2">No tickets yet</p>
                    <p className="text-sm text-gray-400 mb-4">Create your first support ticket</p>
                    <Button variant="outline" onClick={handleOpenModal}>
                      Create Ticket
                    </Button>
                  </div>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

      {/* Create Ticket Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Create Support Ticket"
        size="xl"
      >
        <div className="space-y-4">
          <Select
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            options={categories}
            required
          />

          <Input
            label="Subject"
            placeholder="Brief description of your issue"
            value={formData.subject}
            onChange={(e) => {
              setFormData({ ...formData, subject: e.target.value });
              if (errors.subject) {
                setErrors({ ...errors, subject: '' });
              }
            }}
            error={errors.subject}
            required
          />

          <Textarea
            label="Description"
            placeholder="Please provide detailed information about your issue..."
            value={formData.description}
            onChange={(e) => {
              setFormData({ ...formData, description: e.target.value });
              if (errors.description) {
                setErrors({ ...errors, description: '' });
              }
            }}
            rows={6}
            error={errors.description}
            required
          />

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> Our support team will review your ticket and respond within 24-48 hours.
            </p>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <Button variant="outline" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmit}>
              Submit Ticket
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default HelpCenter;

