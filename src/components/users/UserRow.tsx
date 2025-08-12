// src/components/users/UserRow.tsx
import React, { useState } from "react";
// import { TableRow, TableCell, Avatar } from "@mui/material";
// import type { User, fullName } from "../../types/user";
// import type User from "@/types/user";
import { TableRow, TableCell, Avatar, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button } from "@mui/material";
import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline'; 
// import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';  
import DisabledByDefaultIcon from '@mui/icons-material/DisabledByDefault'; 
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'; 
import MoreVertIcon from '@mui/icons-material/MoreVert';

  interface User {
  id: string;
  firstName: string;
  lastName: string;
  username?: string;
  email: string;
  phone: string;
  role: string;
  status: "Active" | "Inactive";
  createdAt: string; // ISO
  avatarUrl?: string;
  address?: string;
}

 const fullName = (u: User) => `${u.firstName} ${u.lastName}`;

interface Props {
  user: User;
  index: number;
  onEdit: (u: User) => void;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

const UserRow: React.FC<Props> = ({ user, onEdit, onToggleStatus, onDelete }) => {
  const [openMenu, setOpenMenu] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

     const handleDeleteClick = () => {
    setIsDeleteDialogOpen(true);
    setOpenMenu(false);
  };

  const handleConfirmDelete = () => {
    setIsDeleteDialogOpen(false);
    onDelete(user.id);
  };



  return (
    <>
    <TableRow hover key={user.id} className="align-middle">
      <TableCell>
        <div className="flex items-center gap-3">
          <Avatar alt={user.firstName} src={user.avatarUrl} />
          <div>
            <div className="font-semibold">{fullName(user)}</div>
            <div className="text-xs text-gray-500">{user.username}</div>
          </div>
        </div>
      </TableCell>

      <TableCell>{user.role}</TableCell>
      <TableCell>{user.phone}</TableCell>
      <TableCell>{user.email}</TableCell>
      <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
      <TableCell>
        <span className={`px-2 py-1 rounded text-xs ${user.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-700"}`}>
          {user.status}
        </span>
      </TableCell>

      <TableCell align="right">
        <div className="relative inline-block text-left">
          <button
            onClick={() => setOpenMenu((s) => !s)}
            className="p-1 rounded hover:bg-gray-100"
            aria-label="actions"
          >
           <MoreVertIcon fontSize="medium"/>
          </button>

          {openMenu && (
            <div className="absolute right-0 mt-2 w-44 bg-white  rounded shadow-md z-10">
              <button
                onClick={() => { setOpenMenu(false); onEdit(user); }}
                className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-500 "
              >
                <DriveFileRenameOutlineIcon fontSize="small"/>
                Edit User
              </button>
              <button
          
                onClick={() => { setOpenMenu(false); onToggleStatus(user.id); }}
                className="w-full text-left px-4 py-2 hover:bg-gray-50 text-yellow-500"
              >
                < DisabledByDefaultIcon  fontSize="small"/>
                {user.status === "Active" ? "Mark as Inactive" : "Mark as Active"}
              </button>
              <button
                // onClick={() => { setOpenMenu(false); onDelete(user.id); }}
               onClick={handleDeleteClick}
                className="w-full text-left px-4 py-2 hover:bg-gray-50 text-red-600"
              > 
              <DeleteOutlineIcon fontSize="small" />
                Delete User
              </button>
            </div>
          )}
        </div>
      </TableCell>
    </TableRow>

        {/* Delete Confirmation Dialog */}
      <Dialog
        open={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          Confirm Delete
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to delete {fullName(user)}? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default UserRow;
