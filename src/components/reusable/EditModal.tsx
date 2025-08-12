// src/components/reusable/EditModal.tsx
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

interface MenuItem {
  id: number;
  name: string;
  ingredients: string;
  category: string;
  price: number;
  status: "Available" | "Unavailable";
  photo: string;
}

interface EditModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (updatedItem: MenuItem) => void;
  item: MenuItem | null;
}

const EditModal: React.FC<EditModalProps> = ({ open, onClose, onSave, item }) => {
  const [edited, setEdited] = useState<MenuItem | null>(null);

  useEffect(() => {
    if (item) {
      setEdited({ ...item });
    }
  }, [item]);

  const handleChange = (field: keyof MenuItem, value: string) => {
    if (edited) {
      setEdited({ ...edited, [field]: value });
    }
  };

  const handleSave = () => {
    if (edited) {
      onSave(edited);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Menu Item</DialogTitle>
      <DialogContent dividers>
        <TextField
          label="Item Name"
          fullWidth
          margin="normal"
          value={edited?.name || ""}
          onChange={(e) => handleChange("name", e.target.value)}
        />
        <TextField
          label="Ingredients"
          fullWidth
          margin="normal"
          value={edited?.ingredients || ""}
          onChange={(e) => handleChange("ingredients", e.target.value)}
        />
        <TextField
          label="Category"
          fullWidth
          margin="normal"
          value={edited?.category || ""}
          onChange={(e) => handleChange("category", e.target.value)}
        />
        <TextField
          label="Price"
          fullWidth
          margin="normal"
          value={edited?.price || ""}
          onChange={(e) => handleChange("price", e.target.value)}
        />
        <TextField
          label="Status"
          fullWidth
          margin="normal"
          value={edited?.status || ""}
          onChange={(e) => handleChange("status", e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="inherit">Cancel</Button>
        <Button onClick={handleSave} variant="contained" color="primary">Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditModal;
