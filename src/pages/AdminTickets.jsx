import { useState } from 'react';
import { useAdmin } from '../contexts/AdminContext';
import Table from '../components/ui/Table';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';
import Modal from '../components/ui/Modal';
import Textarea from '../components/ui/Textarea';
import Toast from '../components/ui/Toast';
import { 
  HiEye,
  HiCheckCircle,
  HiClock,
  HiXCircle,
  HiTag,
  HiUser,
  HiMail
} from 'react-icons/hi';

const AdminTickets = () => {
  const { tickets, updateTicketStatus, addTicketResponse } = useAdmin();
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isResponseModalOpen, setIsResponseModalOpen] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const statusOptions = [
    { value: 'all', label: 'All Tickets' },
    { value: 'open', label: 'Open' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'closed', label: 'Closed' },
  ];

  const filteredTickets = filterStatus === 'all' 
    ? tickets 
    : tickets.filter(ticket => ticket.status === filterStatus);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleViewTicket = (ticket) => {
    setSelectedTicket(ticket);
    setIsViewModalOpen(true);
  };

  const handleCloseViewModal = () => {
    setIsViewModalOpen(false);
    setSelectedTicket(null);
  };

  const handleOpenResponseModal = (ticket) => {
    setSelectedTicket(ticket);
    setResponseText('');
    setIsResponseModalOpen(true);
  };

  const handleCloseResponseModal = () => {
    setIsResponseModalOpen(false);
    setSelectedTicket(null);
    setResponseText('');
  };

  const handleUpdateStatus = (ticketId, newStatus) => {
    try {
      updateTicketStatus(ticketId, newStatus);
      showToast(`Ticket status updated to ${newStatus.replace('_', ' ')}`, 'success');
    } catch (error) {
      showToast('An error occurred. Please try again.', 'error');
      console.error('Error updating ticket status:', error);
    }
  };

  const handleSubmitResponse = () => {
    if (!responseText.trim()) {
      showToast('Please enter a response', 'error');
      return;
    }

    try {
      addTicketResponse(selectedTicket.id, {
        text: responseText.trim(),
        adminName: 'Admin',
        createdAt: new Date().toISOString(),
      });
      showToast('Response added successfully!', 'success');
      handleCloseResponseModal();
    } catch (error) {
      showToast('An error occurred. Please try again.', 'error');
      console.error('Error adding response:', error);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      open: { bg: 'bg-blue-100', text: 'text-blue-800', icon: HiClock, label: 'Open' },
      in_progress: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: HiClock, label: 'In Progress' },
      resolved: { bg: 'bg-green-100', text: 'text-green-800', icon: HiCheckCircle, label: 'Resolved' },
      closed: { bg: 'bg-gray-100', text: 'text-gray-800', icon: HiXCircle, label: 'Closed' },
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

  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    in_progress: tickets.filter(t => t.status === 'in_progress').length,
    resolved: tickets.filter(t => t.status === 'resolved').length,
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
          <h1 className="text-3xl font-bold text-gray-900">Support Tickets</h1>
          <p className="text-sm text-gray-600 mt-2">Manage student support tickets</p>
        </div>
        <div className="flex items-center space-x-4">
          <Select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            options={statusOptions}
            className="w-48"
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Tickets</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
              <HiTag className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Open</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">{stats.open}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <HiClock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-2xl font-bold text-yellow-600 mt-1">{stats.in_progress}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <HiClock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Resolved</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{stats.resolved}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <HiCheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Tickets Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Ticket ID</Table.Head>
              <Table.Head>Student</Table.Head>
              <Table.Head>Subject</Table.Head>
              <Table.Head>Category</Table.Head>
              <Table.Head>Status</Table.Head>
              <Table.Head>Created</Table.Head>
              <Table.Head className="text-right">Actions</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {filteredTickets.length > 0 ? (
              filteredTickets.map((ticket) => (
                <Table.Row key={ticket.id}>
                  <Table.Cell>
                    <span className="font-mono text-sm text-gray-600">#{ticket.id.split('-')[1]}</span>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-2">
                        <HiUser className="w-4 h-4 text-indigo-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{ticket.studentName}</div>
                        <div className="text-xs text-gray-500 flex items-center">
                          <HiMail className="w-3 h-3 mr-1" />
                          {ticket.studentEmail}
                        </div>
                      </div>
                    </div>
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
                  <Table.Cell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewTicket(ticket)}
                        className="px-2"
                        title="View Ticket"
                      >
                        <HiEye className="w-4 h-4" />
                      </Button>
                      <select
                        value={ticket.status}
                        onChange={(e) => handleUpdateStatus(ticket.id, e.target.value)}
                        className="text-xs border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      >
                        <option value="open">Open</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))
            ) : (
              <Table.Row>
                <Table.Cell colSpan={7} className="text-center py-12">
                  <p className="text-gray-500">No tickets found</p>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

      {/* View Ticket Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={handleCloseViewModal}
        title={selectedTicket ? `Ticket #${selectedTicket.id.split('-')[1]}` : 'View Ticket'}
        size="lg"
      >
        {selectedTicket && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <div className="mt-1">{getStatusBadge(selectedTicket.status)}</div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Category</p>
                <div className="mt-1">{getCategoryBadge(selectedTicket.category)}</div>
              </div>
              <div>
                <p className="text-sm text-gray-600">Student</p>
                <p className="text-sm font-medium text-gray-900 mt-1">{selectedTicket.studentName}</p>
                <p className="text-xs text-gray-500">{selectedTicket.studentEmail}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Created</p>
                <p className="text-sm font-medium text-gray-900 mt-1">
                  {new Date(selectedTicket.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Subject</p>
              <p className="text-base font-medium text-gray-900">{selectedTicket.subject}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Description</p>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-900 whitespace-pre-wrap">{selectedTicket.description}</p>
              </div>
            </div>

            {selectedTicket.responses && selectedTicket.responses.length > 0 && (
              <div>
                <p className="text-sm text-gray-600 mb-2">Responses</p>
                <div className="space-y-3">
                  {selectedTicket.responses.map((response, idx) => (
                    <div key={idx} className="bg-indigo-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium text-gray-900">{response.adminName}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(response.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <p className="text-sm text-gray-700">{response.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <Button variant="outline" onClick={handleCloseViewModal}>
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  handleCloseViewModal();
                  handleOpenResponseModal(selectedTicket);
                }}
              >
                Add Response
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Response Modal */}
      <Modal
        isOpen={isResponseModalOpen}
        onClose={handleCloseResponseModal}
        title="Add Response"
        size="md"
      >
        {selectedTicket && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-2">Ticket Subject</p>
              <p className="text-base font-medium text-gray-900">{selectedTicket.subject}</p>
            </div>

            <Textarea
              label="Response"
              placeholder="Enter your response to the student..."
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              rows={6}
              required
            />

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <Button variant="outline" onClick={handleCloseResponseModal}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSubmitResponse}>
                Send Response
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminTickets;

