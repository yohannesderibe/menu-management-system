// import React from "react";
// import { Menu, MenuItem } from "@mui/material";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import QrCode2Icon from "@mui/icons-material/QrCode2";
// import EditIcon from "@mui/icons-material/Edit";
// import CategoryIcon from "@mui/icons-material/Category";
// import MenuBookIcon from "@mui/icons-material/MenuBook";
// import BlockIcon from "@mui/icons-material/Block";

// interface Props {
//   anchorEl: HTMLElement | null;
//   onClose: () => void;
//   onView: () => void;
//   onQRManage: () => void;
//   onEdit: () => void;
//   onCategory: () => void;
//   onMenuManage: () => void;
//   onDisable: () => void;
// }

// const DropdownMenu: React.FC<Props> = ({
//   anchorEl,
//   onClose,
//   onView,
//   onQRManage,
//   onEdit,
//   onCategory,
//   onMenuManage,
//   onDisable
// }) => {
//   const open = Boolean(anchorEl);

//   return (
//     <Menu anchorEl={anchorEl} open={open} onClose={onClose} className="shadow-xl">
//       <MenuItem onClick={onView}>
//         <VisibilityIcon fontSize="small" className="mr-2 text-gray-500" /> View Detail
//       </MenuItem>
//       <MenuItem onClick={onQRManage}>
//         <QrCode2Icon fontSize="small" className="mr-2 text-gray-500" /> QR Code Management
//       </MenuItem>
//       <MenuItem onClick={onEdit}>
//         <EditIcon fontSize="small" className="mr-2 text-gray-500" /> Edit Information
//       </MenuItem>
//       <MenuItem onClick={onCategory}>
//         <CategoryIcon fontSize="small" className="mr-2 text-gray-500" /> Categories
//       </MenuItem>
//       <MenuItem onClick={onMenuManage}>
//         <MenuBookIcon fontSize="small" className="mr-2 text-gray-500" /> Manage Menu
//       </MenuItem>
//       <MenuItem onClick={onDisable} className="text-red-500">
//         <BlockIcon fontSize="small" className="mr-2 text-red-500" /> Delete item 
//       </MenuItem>
//     </Menu>
//   );
// };

// export default DropdownMenu;
