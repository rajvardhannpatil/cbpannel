import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useStudent } from '../contexts/StudentContext';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import ToggleSwitch from '../components/ui/ToggleSwitch';
import Select from '../components/ui/Select';
import Input from '../components/ui/Input';
import { 
  HiUser, 
  HiPencil, 
  HiLockClosed, 
  HiLogout, 
  HiCog,
  HiPhone,
  HiAcademicCap,
  HiOfficeBuilding,
  HiLocationMarker
} from 'react-icons/hi';

const Profile = () => {
  const { user, logout } = useAuth();
  const { preferences, updatePreferences, profileData, updateProfileData } = useStudent();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profileData);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  useEffect(() => {
    setFormData(profileData);
  }, [profileData]);

  const handleSave = () => {
    updateProfileData(formData);
    alert('Profile updated successfully!');
    setIsEditing(false);
  };

  const handlePasswordChange = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }
    // Mock password change - in real app, this would update the password
    alert('Password changed successfully!');
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  const tabs = [
    { id: 'profile', label: 'Profile Info', icon: <HiUser className="w-4 h-4" /> },
    { id: 'security', label: 'Security', icon: <HiLockClosed className="w-4 h-4" /> },
    { id: 'preferences', label: 'Preferences', icon: <HiCog className="w-4 h-4" /> },
  ];

  const renderTabContent = (activeTab) => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <HiUser className="w-5 h-5 mr-2 text-indigo-600" />
                Profile Information
              </h2>
              {!isEditing && (
                <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="flex items-center">
                  <HiPencil className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              )}
            </div>

            {/* Avatar with First Letter */}
            <div className="flex items-center space-x-6 mb-6">
              <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold text-indigo-600">
                  {formData.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Profile Avatar</p>
                <p className="text-xs text-gray-500">Avatar is generated from your name</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={!isEditing}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Mobile Number"
                  type="tel"
                  value={formData.mobileNumber}
                  onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                  placeholder="+1 234 567 8900"
                  disabled={!isEditing}
                />
                <Input
                  label="College Name"
                  value={formData.collegeName}
                  onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
                  placeholder="Enter your college/university name"
                  disabled={!isEditing}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Company Name"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="Enter your company name"
                  disabled={!isEditing}
                />
                <Input
                  label="Designation"
                  value={formData.designation}
                  onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                  placeholder="e.g., Software Engineer, Student"
                  disabled={!isEditing}
                />
              </div>

              <div>
                <Input
                  label="Address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Street address"
                  disabled={!isEditing}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="City"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="City"
                  disabled={!isEditing}
                />
                <Input
                  label="State"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  placeholder="State/Province"
                  disabled={!isEditing}
                />
                <Input
                  label="Zip Code"
                  value={formData.zipCode}
                  onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                  placeholder="Zip/Postal code"
                  disabled={!isEditing}
                />
              </div>

              <div>
                <Select
                  label="Country"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  disabled={!isEditing}
                  options={[
                    { value: '', label: 'Select Country' },
                    { value: 'US', label: 'United States' },
                    { value: 'CA', label: 'Canada' },
                    { value: 'UK', label: 'United Kingdom' },
                    { value: 'IN', label: 'India' },
                    { value: 'AU', label: 'Australia' },
                    { value: 'DE', label: 'Germany' },
                    { value: 'FR', label: 'France' },
                    { value: 'ES', label: 'Spain' },
                    { value: 'IT', label: 'Italy' },
                    { value: 'BR', label: 'Brazil' },
                    { value: 'MX', label: 'Mexico' },
                    { value: 'JP', label: 'Japan' },
                    { value: 'CN', label: 'China' },
                    { value: 'KR', label: 'South Korea' },
                  ]}
                />
              </div>

              {isEditing && (
                <div className="flex gap-3 pt-4">
                  <Button variant="primary" onClick={handleSave}>
                    Save Changes
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsEditing(false);
                      setFormData(profileData);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <HiLockClosed className="w-5 h-5 mr-2 text-indigo-600" />
              Change Password
            </h2>
            <div className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) =>
                  setPasswordData({ ...passwordData, currentPassword: e.target.value })
                }
              />
              <Input
                label="New Password"
                type="password"
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData({ ...passwordData, newPassword: e.target.value })
                }
              />
              <Input
                label="Confirm New Password"
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                }
              />
              <div className="pt-4">
                <Button variant="primary" onClick={handlePasswordChange}>
                  Update Password
                </Button>
              </div>
            </div>
          </div>
        );

      case 'preferences':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <HiCog className="w-5 h-5 mr-2 text-indigo-600" />
                Preferences
              </h2>
              <div className="space-y-6">
                <ToggleSwitch
                  label="Dark Mode"
                  description="Switch to dark theme"
                  enabled={preferences.darkMode}
                  onChange={(enabled) => updatePreferences({ ...preferences, darkMode: enabled })}
                />
                <ToggleSwitch
                  label="Email Notifications"
                  description="Receive email updates about your courses"
                  enabled={preferences.emailNotifications}
                  onChange={(enabled) => updatePreferences({ ...preferences, emailNotifications: enabled })}
                />
                <Select
                  label="Language"
                  value={preferences.language}
                  onChange={(e) => updatePreferences({ ...preferences, language: e.target.value })}
                  options={[
                    { value: 'en', label: 'English' },
                    { value: 'es', label: 'Spanish' },
                    { value: 'fr', label: 'French' },
                    { value: 'de', label: 'German' },
                  ]}
                />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Account Actions</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                  <div>
                    <h3 className="font-medium text-gray-900 flex items-center">
                      <HiLogout className="w-5 h-5 mr-2 text-red-600" />
                      Logout
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">Sign out of your account</p>
                  </div>
                  <Button variant="danger" onClick={logout} className="flex items-center">
                    <HiLogout className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
        <p className="text-sm text-gray-600 mt-2">Manage your account information and preferences</p>
      </div>

      <Tabs tabs={tabs} defaultTab="profile">
        {renderTabContent}
      </Tabs>
    </div>
  );
};

export default Profile;
