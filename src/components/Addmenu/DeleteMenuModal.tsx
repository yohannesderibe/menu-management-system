import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

interface DeleteMenuModalProps {
  open: boolean;
  onClose: () => void;
  onDelete: () => void;
}

const DeleteMenuModal: React.FC<DeleteMenuModalProps> = ({ open, onClose, onDelete }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: 4,
          p: 2,
          minWidth: 500,
        },
      }}
    >
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
        <DialogTitle sx={{ fontWeight: "bold", fontSize: "1.1rem" }}>
          Delete Menu Item
        </DialogTitle>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent>
        <Box
          sx={{
            backgroundColor: "#FFF3CD",
            borderRadius: 2,
            p: 2,
            display: "flex",
            gap: 2,
            alignItems: "flex-start",
          }}
        >
          <DeleteOutlineIcon sx={{ color: "#FFC107", mt: 0.5 }} />
          <Box>
            <Typography fontWeight="bold" color="#856404">
              Are you sure you want to delete an item from menu?
            </Typography>
            <Typography variant="body2" color="#856404">
              Are you certain you wish to remove this item from the menu? Please be
              aware that this action will permanently delete the selected item.
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ justifyContent: "flex-end", mt: 2 }}>
        <Button variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" color="error" onClick={onDelete}>
          Delete Menu Item
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteMenuModal;
