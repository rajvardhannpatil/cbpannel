import { useState } from 'react';
import { useGlobalAdmin } from '../contexts/GlobalAdminContext';
import Table from '../components/ui/Table';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Toggle from '../components/ui/Toggle';
import Input from '../components/ui/Input';
import { 
  HiPlus, 
  HiCheckCircle,
  HiXCircle,
  HiCog
} from 'react-icons/hi';

const GlobalAdmins = () => {
  const { admins, addAdmin, updateAdmin, toggleAdminStatus } = useGlobalAdmin();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    permissions: [],
  });

  const permissionOptions = [
    { id: 'courses', label: 'Manage Courses' },
    { id: 'students', label: 'Manage Students' },
    { id: 'certificates', label: 'Manage Certificates' },
  ];

  const handleAddAdmin = () => {
    setFormData({ name: '', email: '', permissions: [] });
    setIsModalOpen(true);
  };

  const handleSaveAdmin = () => {
    addAdmin({
      ...formData,
      role: 'ADMIN',
    });
    setIsModalOpen(false);
    setFormData({ name: '', email: '', permissions: [] });
  };

  const handleTogglePermission = (permissionId) => {
    setFormData((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(permissionId)
        ? prev.permissions.filter((p) => p !== permissionId)
        : [...prev.permissions, permissionId],
    }));
  };

  const getPermissionLabel = (permissionId) => {
    return permissionOptions.find((p) => p.id === permissionId)?.label || permissionId;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Management</h1>
          <p className="text-sm text-gray-600 mt-2">Create and manage platform administrators</p>
        </div>
        <Button variant="primary" onClick={handleAddAdmin} className="flex items-center">
          <HiPlus className="w-4 h-4 mr-2" />
          Create Admin
        </Button>
      </div>

      {/* Admins Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Admin</Table.Head>
              <Table.Head>Email</Table.Head>
              <Table.Head>Permissions</Table.Head>
              <Table.Head>Status</Table.Head>
              <Table.Head>Created</Table.Head>
              <Table.Head className="text-right">Actions</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {admins.length > 0 ? (
              admins.map((admin) => (
                <Table.Row key={admin.id}>
                  <Table.Cell>
                    <div className="font-medium text-gray-900">{admin.name}</div>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="text-gray-600">{admin.email}</div>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="flex flex-wrap gap-1">
                      {admin.permissions.map((perm) => (
                        <span
                          key={perm}
                          className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800"
                        >
                          {getPermissionLabel(perm)}
                        </span>
                      ))}
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        admin.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {admin.status === 'active' ? (
                        <>
                          <HiCheckCircle className="w-3 h-3 mr-1" />
                          Active
                        </>
                      ) : (
                        <>
                          <HiXCircle className="w-3 h-3 mr-1" />
                          Disabled
                        </>
                      )}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    {new Date(admin.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </Table.Cell>
                  <Table.Cell className="text-right">
                    <div className="flex items-center justify-end space-x-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">Status</span>
                        <Toggle
                          enabled={admin.status === 'active'}
                          onChange={() => toggleAdminStatus(admin.id)}
                        />
                      </div>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))
            ) : (
              <Table.Row>
                <Table.Cell colSpan={6} className="text-center py-12">
                  <p className="text-gray-500">No admins found. Create your first admin!</p>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

      {/* Create Admin Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Admin"
      >
        <div className="space-y-4">
          <Input
            label="Admin Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter admin name"
            required
          />
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Enter email address"
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Permissions
            </label>
            <div className="space-y-2">
              {permissionOptions.map((option) => (
                <label
                  key={option.id}
                  className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={formData.permissions.includes(option.id)}
                    onChange={() => handleTogglePermission(option.id)}
                    className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                  />
                  <span className="ml-3 text-sm text-gray-700">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSaveAdmin}
              disabled={!formData.name || !formData.email}
            >
              Create Admin
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default GlobalAdmins;

