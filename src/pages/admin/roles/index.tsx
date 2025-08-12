import React, { useEffect, useState } from "react";
import ReusableTable from "../../../components/table/table";
import roleApi from "../../../api/admin/Roles/roles";
// import { Role } from "../../../types/Role";
import DeleteRoleModal from "../../../components/Roles/DeleteRoleModal";
import AddRoleModal from "../../../components/Roles/AddRoleModal";
import EditRoleModal from "../../../components/Roles/EditRoleModal";
import {
  Button,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  InputBase,
  InputAdornment
 
} from "@mui/material";

import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  Search as SearchIcon,
} from "@mui/icons-material";

const Roles = () => {
  const [roles, setRoles] = useState<Role>([]);
  const [filteredRoles, setFilteredRoles] = useState<Role>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editRoleData, setEditRoleData] = useState<Role | null>(null);

//    interface Role {
//   id: number;
//   name: string;
//   description: string;
//   createdAt: string;
//   status?: string; // Add optional 'status' if you want to use it
//   privileges?: string[];
// }

// /**
//  * @typedef {Object} Role
//  * @property {number} id
//  * @property {string} name
//  * @property {string} description
//  * @property {string} createdAt
//  * @property {string=} status
//  * @property {string[]=} privileges
//  */
  // Fetch roles
  useEffect(() => {
    roleApi.getRoles().then((data) => {
      setRoles(data);
      setFilteredRoles(data);
    });
  }, []);

  // Filter roles
  useEffect(() => {
    const lower = searchTerm.toLowerCase();
    setFilteredRoles(
      roles.filter(
        (role) =>
          role.name.toLowerCase().includes(lower) ||
          role.description.toLowerCase().includes(lower) ||
          (role.status?.toLowerCase().includes(lower) ?? false)
      )
    );
  }, [searchTerm, roles]);

  // Menu handlers
  const handleMenuOpen = (event, id) => {
    setMenuAnchor(event.currentTarget);
    setSelectedRoleId(id);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    // setSelectedRoleId(null);
  };

const handleEdit = () => {
    const roleToEdit = roles.find((r) => r.id === selectedRoleId);
    if (roleToEdit) {
      setEditRoleData(roleToEdit);
      setEditDialogOpen(true);
    }
    handleMenuClose();
  };
  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
    handleMenuClose();
     setMenuAnchor(null); 
  };

// const handleConfirmDelete = async () => {
//   if (selectedRoleId) {
//     try {
//       await authApi.deleteRole(selectedRoleId);
//       const updatedRoles = await authApi.getRoles();
//       setRoles(updatedRoles);
//       setFilteredRoles(updatedRoles);
//     } catch (error) {
//       console.error("Failed to delete role:", error);
//       alert("Failed to delete role. Please try again.");
//     } finally {
//       setDeleteDialogOpen(false);
//       setSelectedRoleId(null);
//     }
//   }
// };

const handleConfirmDelete = () => {
  if (selectedRoleId) {
    setRoles((prev) => prev.filter((role) => role.id !== selectedRoleId));
    setFilteredRoles((prev) => prev.filter((role) => role.id !== selectedRoleId));
  }
  setDeleteDialogOpen(false);
  setSelectedRoleId(null); // ✅ clear only after finishing
};



  // Add Role Handlers
  // const handleAddNewRole = async () => {
  //   if (!roleName.trim()) {
  //     alert("Role name is required");
  //     return;
  //   }

  //   try {
  //     const newRole: Role = {
  //       id: Date.now(),
  //       name: roleName,
  //       description,
  //       createdAt: new Date().toISOString(),
  //     };

  //     await roleApi.addRole(newRole);
  //     setRoles((prev) => [newRole, ...prev]);
  //     setRoleName("");
  //     setDescription("");
  //     setAddDialogOpen(false);
  //   } catch (error) {
  //     console.error("Failed to add role", error);
  //     alert("Failed to add role.");
  //   }
  // };

  return (
    <div className="p-6">
      {/* Top Controls */}
      <div className="flex justify-between items-center mb-4">
        {/* Search */}
        <InputBase
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search roles..."
          startAdornment={
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "#9CA3AF", marginRight: "0.25rem" }} />
            </InputAdornment>
          }
         sx={{
            width: "33%",
            height: "48px",
            border: "1px solid #3CA32B",
            borderRadius: "8px",
            px: 2,
            fontSize: "0.875rem",
            fontFamily: "'Inter Tight', sans-serif",
            color: "#000",
            backgroundColor: "#fff",
            "& input::placeholder": {
              color: "#9CA3AF",
              opacity: 1,
            },
            "&:focus-within": {
              boxShadow: "0px 0px 0px 4px rgba(60, 163, 43, 0.25)",
              borderColor: "#3CA32B",
            },
            transition: "box-shadow 0.2s ease, border-color 0.2s ease",
          }}
        />

        {/* Add New Role Button */}
        <Button
          variant="contained"
          onClick={() => setAddDialogOpen(true)}
          startIcon={<AddIcon />}
          sx={{
            backgroundColor: "#3CA32B",
            color: "#fff",
            fontFamily: "'Inter Tight', sans-serif",
            borderRadius: "0.5rem",
            textTransform: "none",
            "&:hover": {
              backgroundColor: "#349826",
            },
          }}
        >
          Add New Role
        </Button>
      </div>

      {/* Table */}
      <ReusableTable
        columns={[
          { label: "#", key: "id" },
          { label: "Role Title", key: "name" },
          { label: "Remark", key: "description" },
          { label: "Privileges", key: "privileges" },
          { label: "Added on", key: "createdAt" },
          { label: "Actions", key: "actions", align: "center" },
        ]}
        data={filteredRoles}
        renderRow={(row, index) => (
          <tr key={row.id}>
            <td className="px-4 py-2">{index + 1}</td>
            <td className="px-4 py-2">{row.name}</td>
            <td className="px-4 py-2">{row.description}</td>
            <td className="px-4 py-2">
              {Array.isArray(row.privileges) && row.privileges.length > 0
                ? row.privileges.join(", ")
                : <span className="text-gray-400 text-sm italic">No privileges</span>}
            </td>
            <td className="px-4 py-2">{row.createdAt}</td>
            <td className="px-4 py-2 text-center">
              <IconButton onClick={(e) => handleMenuOpen(e, row.id)}>
                <MoreVertIcon />
              </IconButton>
            </td>
          </tr>
        )}
      />


      {/* Menu */}
      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleMenuClose}>
        <MenuItem onClick={handleEdit}>
          <ListItemIcon><EditIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Edit Role</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDeleteClick} sx={{ color: "#DC2626" }}>
          <ListItemIcon><DeleteIcon fontSize="small" sx={{ color: "#DC2626" }} /></ListItemIcon>
          <ListItemText>Delete Role</ListItemText>
        </MenuItem>
      </Menu>

      {/* Delete Role Modal */}
      <DeleteRoleModal
        open={deleteDialogOpen}
        onClose={() => {
          setDeleteDialogOpen(false);
          setSelectedRoleId(null); // clear selection if user cancels
        }}
        onDeleted={handleConfirmDelete}
        roleId={selectedRoleId}
      />

 {/* Add Role Modal */}
      <AddRoleModal
        open={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        onSubmit={(data) => {
          const newRole = {
            id: Date.now(),
            name: data.name,
            description: data.description,
            createdAt: new Date().toLocaleDateString(),
            privileges: data.privileges,
          };

          setRoles((prev) => [newRole, ...prev]);
          setFilteredRoles((prev) => [newRole, ...prev]);
        }}
      />

      {/* Edit Role Modal */}
      <EditRoleModal
        open={editDialogOpen}
        onClose={() => {
          setEditDialogOpen(false);
          setEditRoleData(null);
        }}
        role={editRoleData}
        onSubmit={(updatedData) => {
          if (!editRoleData) return;

          const updatedRole = {
            ...editRoleData,
            ...updatedData, // name, description, privileges
            // keep createdAt from editRoleData
          };

          setRoles((prev) =>
            prev.map((role) =>
              role.id === updatedRole.id ? updatedRole : role
            )
          );

          setFilteredRoles((prev) =>
            prev.map((role) =>
              role.id === updatedRole.id ? updatedRole : role
            )
          );

          setEditDialogOpen(false);
          setEditRoleData(null);
        }}
      />
    </div>
  );
};


export default Roles; 