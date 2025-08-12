import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import styles from "./EditCategoryModal.module.css";
import { editCategory, setCategoryActiveStatus } from "../../api/admin/categoryApi";

interface Category {
  id?: string;
  name: string;
  description: string;
  addedOn?: string;
  status?: string;
  photo?: string;
}

interface EditCategoryModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (formData: FormData, id: string) => void;
  category: Category | null;
}

const EditCategoryModal: React.FC<EditCategoryModalProps> = ({ open, onClose, onSave, category }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Active");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState("");

  useEffect(() => {
    if (category) {
      setName(category.name || "");
      setDescription(category.description || "");
      setStatus(category.status || "Active");
      setPreviewImage(category.photo || "");
    }
  }, [category]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
      setPreviewImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSave = async  () => {
    if (!category || !category.id) return;

    const formData = new FormData();
    formData.append("Name", name);
    formData.append("Description", description);
    formData.append("isActive", JSON.stringify(status === "Active"));
    if (imageFile) formData.append("ImageFile", imageFile);


const token = localStorage.getItem("token");
  if (!token) {
    alert("🔒 No token found. Please log in again.");
    return;
  }

  try {
    // Update name, description, image
    await editCategory(category.id, formData, token);

    // Update active status separately
    await setCategoryActiveStatus(category.id, status === "Active", token);

    alert("✅ Category updated successfully!");
    onSave(formData, category.id); // Optional for parent refresh
  } catch (error) {
    console.error("❌ Failed to update category:", error);
    alert("❌ Failed to save category. See console for details.");
  }

    onSave(formData, category.id);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Category</DialogTitle>
      <DialogContent dividers className={styles.dialogContent}>
        <TextField
          label="Name"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
          margin="normal"
        />
        <TextField
          label="Description"
          fullWidth
          multiline
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          margin="normal"
        />
        <TextField
          select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          fullWidth
          margin="normal"
        >
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Inactive">Inactive</MenuItem>
        </TextField>

        <div>
          {previewImage && (
            <img
              src={previewImage}
              alt="Preview"
              className={styles.previewImage}
            />
          )}
          <label htmlFor="upload" className={styles.uploadLabel}>
            <ImageIcon /> Browse Image
          </label>
          <input
            type="file"
            id="upload"
            accept="image/*"
            onChange={handleImageChange}
            className={styles.uploadInput}
          />
        </div>
      </DialogContent>
      <DialogActions className={styles.dialogActions}>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained" color="primary">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditCategoryModal;