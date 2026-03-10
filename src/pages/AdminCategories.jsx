import { useState } from 'react';
import { useAdmin } from '../contexts/AdminContext';
import Table from '../components/ui/Table';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Toast from '../components/ui/Toast';
import {
  HiPlus,
  HiPencil,
  HiTrash,
} from 'react-icons/hi';
import { HiTag } from 'react-icons/hi2';

const AdminCategories = () => {
  const { categories, courses, addCategory, updateCategory, deleteCategory } = useAdmin();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: '#6366f1', // Default indigo color
  });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const handleOpenAddModal = () => {
    setIsEditMode(false);
    setSelectedCategory(null);
    setFormData({
      name: '',
      description: '',
      color: '#6366f1',
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (category) => {
    setIsEditMode(true);
    setSelectedCategory(category);
    setFormData({
      name: category.name,
      description: category.description || '',
      color: category.color || '#6366f1',
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditMode(false);
    setSelectedCategory(null);
    setFormData({
      name: '',
      description: '',
      color: '#6366f1',
    });
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    const trimmedName = formData.name.trim();
    
    // Validate name
    if (!trimmedName) {
      newErrors.name = 'Category name is required';
    } else if (trimmedName.length < 2) {
      newErrors.name = 'Category name must be at least 2 characters';
    } else if (trimmedName.length > 50) {
      newErrors.name = 'Category name must be less than 50 characters';
    } else {
      // Check for duplicate names (case-insensitive)
      const existingCategory = categories.find(
        (cat) => cat.name.toLowerCase() === trimmedName.toLowerCase() && 
        (!isEditMode || cat.id !== selectedCategory?.id)
      );
      if (existingCategory) {
        newErrors.name = 'A category with this name already exists';
      }
    }
    
    // Validate color format
    const colorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    if (!formData.color || !colorRegex.test(formData.color)) {
      newErrors.color = 'Please enter a valid hex color (e.g., #6366f1)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getCoursesCount = (categoryName) => {
    return courses.filter((c) => c.category === categoryName).length;
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }

    try {
      const categoryData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        color: formData.color.toUpperCase(), // Normalize to uppercase
      };

      if (isEditMode && selectedCategory) {
        updateCategory(selectedCategory.id, categoryData);
        showToast('Category updated successfully!', 'success');
      } else {
        addCategory(categoryData);
        showToast('Category created successfully!', 'success');
      }
      handleCloseModal();
    } catch (error) {
      showToast('An error occurred. Please try again.', 'error');
      console.error('Error saving category:', error);
    }
  };

  const handleDelete = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId);
    const coursesCount = category ? getCoursesCount(category.name) : 0;
    
    const message = coursesCount > 0
      ? `This category has ${coursesCount} course(s) associated with it. Are you sure you want to delete it? This action cannot be undone.`
      : 'Are you sure you want to delete this category? This action cannot be undone.';
    
    if (window.confirm(message)) {
      try {
        deleteCategory(categoryId);
        showToast('Category deleted successfully!', 'success');
      } catch (error) {
        showToast('An error occurred while deleting the category.', 'error');
        console.error('Error deleting category:', error);
      }
    }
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
          <h1 className="text-3xl font-bold text-gray-900">Category Management</h1>
          <p className="text-sm text-gray-600 mt-2">Organize your courses with categories</p>
        </div>
        <Button variant="primary" onClick={handleOpenAddModal} className="flex items-center">
          <HiPlus className="w-4 h-4 mr-2" />
          Add New Category
        </Button>
      </div>

      {/* Categories Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Category</Table.Head>
              <Table.Head>Description</Table.Head>
              <Table.Head>Courses</Table.Head>
              <Table.Head>Created</Table.Head>
              <Table.Head className="text-right">Actions</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {categories.length > 0 ? (
              categories.map((category) => {
                const coursesCount = getCoursesCount(category.name);
                return (
                  <Table.Row key={category.id}>
                    <Table.Cell>
                      <div className="flex items-center">
                        <div
                          className="w-4 h-4 rounded-full mr-3"
                          style={{ backgroundColor: category.color }}
                        />
                        <div className="font-medium text-gray-900">{category.name}</div>
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <div className="text-sm text-gray-600 max-w-md truncate">
                        {category.description || 'No description'}
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        {coursesCount} {coursesCount === 1 ? 'course' : 'courses'}
                      </span>
                    </Table.Cell>
                    <Table.Cell>
                      {new Date(category.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </Table.Cell>
                    <Table.Cell className="text-right">
                      <div className="flex items-center justify-end space-x-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleOpenEditModal(category)}
                          className="px-2"
                          title="Edit Category"
                        >
                          <HiPencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="px-2 text-red-600 hover:text-red-700"
                          onClick={() => handleDelete(category.id)}
                          title="Delete Category"
                        >
                          <HiTrash className="w-4 h-4" />
                        </Button>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                );
              })
            ) : (
              <Table.Row>
                <Table.Cell colSpan={5} className="text-center py-12">
                  <div className="flex flex-col items-center">
                    <HiTag className="w-12 h-12 text-gray-400 mb-4" />
                    <p className="text-gray-500 mb-2">No categories found</p>
                    <p className="text-sm text-gray-400">Create your first category to get started</p>
                  </div>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

      {/* Add/Edit Category Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={isEditMode ? 'Edit Category' : 'Add New Category'}
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Category Name"
            placeholder="e.g., Web Development, Programming, Design"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (errors.name) {
                setErrors({ ...errors, name: '' });
              }
            }}
            error={errors.name}
            required
          />

          <Textarea
            label="Description"
            placeholder="Brief description of this category..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            error={errors.description}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="color"
                value={formData.color}
                onChange={(e) => {
                  setFormData({ ...formData, color: e.target.value });
                  if (errors.color) {
                    setErrors({ ...errors, color: '' });
                  }
                }}
                className="w-16 h-10 border border-gray-300 rounded-lg cursor-pointer"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={formData.color}
                  onChange={(e) => {
                    setFormData({ ...formData, color: e.target.value });
                    if (errors.color) {
                      setErrors({ ...errors, color: '' });
                    }
                  }}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${
                    errors.color ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="#6366f1"
                  pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
                />
              </div>
              <div
                className="w-10 h-10 rounded-lg border border-gray-300"
                style={{ backgroundColor: formData.color || '#6366f1' }}
              />
            </div>
            {errors.color ? (
              <p className="mt-1 text-sm text-red-600">{errors.color}</p>
            ) : (
              <p className="text-xs text-gray-500 mt-1">
                Choose a color to identify this category
              </p>
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <Button variant="outline" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmit}>
              {isEditMode ? 'Update Category' : 'Create Category'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminCategories;

