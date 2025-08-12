import React from "react";
import { Menu, MenuItem } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import BlockIcon from "@mui/icons-material/Block";

interface Props {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onEdit: () => void;
  onDisable: () => void;
}

const MerchantDropdownMenu: React.FC<Props> = ({
  anchorEl,
  onClose,
  onEdit,
  onDisable,
}) => {
  const open = Boolean(anchorEl);

  return (
    <Menu anchorEl={anchorEl} open={open} onClose={onClose} className="shadow-xl">
      <MenuItem onClick={onEdit}>
        <EditIcon fontSize="small" className="mr-2 text-gray-500" /> Edit
      </MenuItem>
      <MenuItem onClick={onDisable} className="text-red-500">
        <BlockIcon fontSize="small" className="mr-2 text-red-500" /> Disable
      </MenuItem>
    </Menu>
  );
};

export default MerchantDropdownMenu;
