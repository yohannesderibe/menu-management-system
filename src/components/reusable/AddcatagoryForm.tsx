import React, { useState } from 'react';
import { addCategory } from '../../api/admin/categoryApi';
import { Button } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

interface Props {
  onCategoryAdded: () => void;
}

const AddCategoryForm: React.FC<Props> = ({ onCategoryAdded }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !description || !photo) {
      alert('Please fill in all fields and select a photo.');
      return;
    }

    const formData = new FormData();
    formData.append('categoryName', name);
    formData.append('categoryDescription', description);
    formData.append('categoryImage', photo);

    setLoading(true);

    try {
      await addCategory(formData, token || '');
      alert('✅ Category added!');
      setName('');
      setDescription('');
      setPhoto(null);
      onCategoryAdded();
    } catch (err) {
      console.error('❌ Error adding category:', err);
      alert('Failed to add category. Check the console.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow mb-6 space-y-4">
      <h2 className="text-xl font-semibold text-gray-700">➕ Add New Category</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-4 py-2 rounded"
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhoto(e.target.files?.[0] || null)}
          className="border px-4 py-2 rounded"
          required
          aria-label="image"
        />
      </div>

      <textarea
        placeholder="Category Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border px-4 py-2 rounded"
        rows={3}
        required
      />

      <Button type="submit" variant="contained" color="primary" disabled={loading}>
        {loading ? 'Adding...' : 'Add Category'}
      </Button>
    </form>
  );
};

export default AddCategoryForm;
