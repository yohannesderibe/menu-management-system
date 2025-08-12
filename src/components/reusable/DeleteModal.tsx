// src/components/reusable/DeleteModal.tsx
import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

interface DeleteModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  open,
  onClose,
  onConfirm,
  title = "Are you sure you want to delete this item from menu?",
  description = "Are you certain you wish to remove this item from the menu? Please be aware that this action affects menu items in the menu sections.",
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth className="rounded-[15px]">
      <DialogTitle className="text-lg font-semibold text-gray-800 px-6 pt-6">
        Delete Menu Item
      </DialogTitle>
      <DialogContent className="bg-yellow-100 rounded-md px-6 py-4 m-6 text-sm">
        <div className="flex gap-2 items-start">
          <WarningAmberIcon className="text-yellow-500 mt-1" />
          <div>
            <p className="font-bold text-yellow-800">{title}</p>
            <p className="text-gray-700 mt-1">{description}</p>
          </div>
        </div>
      </DialogContent>
      <DialogActions className="px-6 pb-4">
        <Button onClick={onClose} variant="outlined" color="inherit">
          Cancel
        </Button>
        <Button onClick={onConfirm} variant="contained" color="error">
          Delete Item
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteModal;
