import { useState } from 'react';
import { useGlobalAdmin } from '../contexts/GlobalAdminContext';
import Input from '../components/ui/Input';
import Toggle from '../components/ui/Toggle';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { HiAcademicCap, HiCog, HiSave } from 'react-icons/hi';

const GlobalSettings = () => {
  const { settings, updateSettings } = useGlobalAdmin();
  const [localSettings, setLocalSettings] = useState(settings);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const handleChange = (key, value) => {
    setLocalSettings((prev) => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const handleSave = () => {
    updateSettings(localSettings);
    setHasChanges(false);
    alert('Settings saved successfully!');
  };

  const certificateTemplates = [
    { value: 'default', label: 'Default Template' },
    { value: 'modern', label: 'Modern Template' },
    { value: 'classic', label: 'Classic Template' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Platform Settings</h1>
          <p className="text-sm text-gray-600 mt-2">Configure platform-wide settings</p>
        </div>
        {hasChanges && (
          <Button variant="primary" onClick={handleSave} className="flex items-center">
            <HiSave className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        )}
      </div>

      {/* Platform Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
          <HiCog className="w-5 h-5 mr-2 text-indigo-600" />
          Platform Information
        </h2>
        <div className="space-y-4">
          <Input
            label="Platform Name"
            value={localSettings.platformName}
            onChange={(e) => handleChange('platformName', e.target.value)}
            placeholder="Enter platform name"
          />
          <Input
            label="Platform Logo URL"
            value={localSettings.platformLogo}
            onChange={(e) => handleChange('platformLogo', e.target.value)}
            placeholder="https://example.com/logo.png"
          />
        </div>
      </div>

      {/* Certificate Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <HiAcademicCap className="w-5 h-5 mr-2 text-indigo-600" />
            Certificate Settings
          </h2>
          <Button variant="outline" onClick={() => setIsPreviewOpen(true)}>
            Preview Template
          </Button>
        </div>
        <div className="space-y-4">
          <Select
            label="Certificate Template"
            value={localSettings.certificateTemplate}
            onChange={(e) => handleChange('certificateTemplate', e.target.value)}
            options={certificateTemplates}
          />
        </div>
      </div>

      {/* Payment Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Payment Settings</h2>
        <div className="space-y-4">
          <Toggle
            label="Enable Payments"
            description="Allow students to purchase courses"
            enabled={localSettings.paymentEnabled}
            onChange={(enabled) => handleChange('paymentEnabled', enabled)}
          />
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">
              Payment gateway configuration is managed through your payment provider dashboard.
            </p>
          </div>
        </div>
      </div>

      {/* Platform Status */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Platform Status</h2>
        <div className="space-y-4">
          <Toggle
            label="Platform Active"
            description="Enable or disable the entire platform"
            enabled={localSettings.platformStatus === 'active'}
            onChange={(enabled) => handleChange('platformStatus', enabled ? 'active' : 'inactive')}
          />
          {localSettings.platformStatus === 'inactive' && (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                Platform is currently inactive. Students will not be able to access the platform.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <Modal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        title="Certificate Template Preview"
        size="lg"
      >
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-12 text-white text-center">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <HiAcademicCap className="w-12 h-12 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4">Certificate of Completion</h2>
            <p className="text-xl text-indigo-100 mb-8">Course Name</p>
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <p className="text-sm text-indigo-100 mb-2">This is to certify that</p>
              <p className="text-2xl font-bold mb-4">Student Name</p>
              <p className="text-sm text-indigo-100 mb-4">
                has successfully completed the course
              </p>
              <p className="text-lg font-semibold mb-6">Course Name</p>
              <div className="flex justify-between text-sm">
                <div>
                  <p className="text-indigo-100">Date</p>
                  <p className="font-semibold">January 1, 2024</p>
                </div>
                <div>
                  <p className="text-indigo-100">Certificate ID</p>
                  <p className="font-semibold font-mono">MCB-2024-001</p>
                </div>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-600 text-center">
            Template: {localSettings.certificateTemplate}
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default GlobalSettings;

