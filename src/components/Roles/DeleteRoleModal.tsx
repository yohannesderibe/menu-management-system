// // src/components/reusable/DeleteRoleModal.tsx
// import React from "react";
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button,
// } from "@mui/material";
// import WarningAmberIcon from "@mui/icons-material/WarningAmber";
// import authApi from "../../api/admin/Roles/roles";

// interface DeleteRoleModalProps {
//   open: boolean;
//   roleId: number | null;
//   onClose: () => void;
//   onDeleted: () => void;
// }

// // const DeleteRoleModal: React.FC<DeleteRoleModalProps> = ({
// //   open,
// //   roleId,
// //   onClose,
// //   onDeleted,
// // }) => {
// //   const handleConfirm = async () => {
// //     if (!roleId) return;

// //     try {
// //       await authApi.deleteRole(roleId);
// //       onDeleted();
// //       onClose();
// //     } catch (error) {
// //       console.error("Error deleting role:", error);
// //     }
// //   };
// const DeleteRoleModal: React.FC<DeleteRoleModalProps> = ({
//   open,
//   roleId,
//   onClose,
//   onDeleted,
// }) => {
//   const handleConfirm = () => {
//     onDeleted(); // <-- This calls the parent's delete handler
//     onClose();
//   };
  
//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth className="rounded-[15px]">
//       <DialogTitle className="text-lg font-semibold text-gray-800 px-6 pt-6">
//         Delete Role
//       </DialogTitle>

//       <DialogContent className="bg-yellow-100 rounded-md px-6 py-4 m-6 text-sm">
//         <div className="flex gap-2 items-start">
//           <WarningAmberIcon className="text-yellow-500 mt-1" />
//           <div>
//             <p className="font-bold text-yellow-800">
//               Are you sure you want to delete this role?
//             </p>
//             <p className="text-gray-700 mt-1">
//               Deleting this role will remove all permissions associated with it.
//               This action cannot be undone.
//             </p>
//           </div>
//         </div>
//       </DialogContent>

//       <DialogActions className="px-6 pb-4">
//         <Button onClick={onClose} variant="outlined" color="inherit">
//           Cancel
//         </Button>
//         <Button onClick={handleConfirm} variant="contained" color="error">
//           Delete Role
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

// export default DeleteRoleModal;
// src/components/Roles/DeleteRoleModal.tsx
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

interface DeleteRoleModalProps {
  open: boolean;
  onClose: () => void;
  onDeleted: () => void; // just call this to delete from state
  roleId: number | null;
}

const DeleteRoleModal: React.FC<DeleteRoleModalProps> = ({
  open,
  onClose,
  onDeleted,
  roleId,
}) => {
  if (!roleId) return null; // nothing to show if no role selected

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: "12px" },
      }}
    >
      {/* Title */}
      <Box sx={{ px: 3, pt: 3, fontWeight: "bold", fontSize: "1rem" }}>
        Delete Role
      </Box>

      {/* Warning Content */}
      <DialogContent>
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            gap: 2,
            bgcolor: "#FEF3C7", // pale yellow
            p: 2,
            borderRadius: "8px",
          }}
        >
          <DeleteOutlineIcon sx={{ color: "#D97706", fontSize: 28 }} />
          <Box>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: "#B45309" }}
            >
              Are you sure you want to delete this role?
            </Typography>
            <Typography variant="body2" sx={{ color: "#92400E" }}>
              This action will permanently remove the role from the system. Any
              permissions or assignments related to this role will be lost.
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      {/* Actions */}
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            textTransform: "none",
            borderRadius: "8px",
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={() => {
            onDeleted();
          }}
          variant="contained"
          sx={{
            backgroundColor: "#DC2626",
            color: "#fff",
            textTransform: "none",
            borderRadius: "8px",
            "&:hover": { backgroundColor: "#B91C1C" },
          }}
        >
          Delete Role
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteRoleModal;
