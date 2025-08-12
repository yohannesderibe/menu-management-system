import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
} from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';
import styles from './EditModalcat.module.css';

interface Category {
  id?: string;
  name: string;
  description: string;
  addedOn?: string;
  status?: string;
  photo?: string;
  image?: string;
}

interface EditModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (updatedCategory: FormData, id: string) => void;
  category: Category | null;
}

const EditModalcat: React.FC<EditModalProps> = ({ 
  open, 
  onClose, 
  onSave, 
  category 
}) => {
  const [name, setName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [status, setStatus] = useState<string>('Active');
  const [createdAt, setCreatedAt] = useState<string>('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string>('');

  useEffect(() => {
    if (category) {
      setName(category.name || '');
      setDescription(category.description || '');
      setStatus(category.status || 'Active');
      setCreatedAt(category.addedOn || '');
      setPreviewImage(category.photo || '');
      setImageFile(null);
    }
  }, [category]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSave = () => {
    if (!category?.id) return;

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    if (imageFile) {
      formData.append('image', imageFile);
    }
    formData.append('status', status);
    formData.append('addedOn', createdAt);

    onSave(formData, category.id);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Category</DialogTitle>
      <DialogContent dividers className={styles.container}>
        <TextField
          label="Category Name"
          fullWidth
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <TextField
          label="Description"
          fullWidth
          margin="normal"
          multiline
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <div className={styles.row}>
          <TextField
            select
            label="Status"
            fullWidth
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </TextField>
        </div>

        <div className={styles.imageUploadContainer} aria-label="Add category">
          <label className={styles.imageLabel}>Category Image</label>

          {previewImage && (
            <img
              src={previewImage}
              alt="Preview"
              className={styles.previewImage}
            />
          )}

          <label htmlFor="file-upload" className={styles.uploadButton}>
            <ImageIcon />
            Browse image…
          </label>
          <input
            id="file-upload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className={styles.fileInput}
          />
        </div>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          className={styles.saveButton}
          disabled={!name || !description}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditModalcat;
