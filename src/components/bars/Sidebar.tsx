import React from "react";
import { NavLink } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import DashboardIcon from "@mui/icons-material/Dashboard";
import StoreIcon from "@mui/icons-material/Store";
import DataObjectIcon from "@mui/icons-material/DataObject";
import SettingsIcon from "@mui/icons-material/Settings";
import AssessmentIcon from "@mui/icons-material/Assessment";
import PeopleIcon from "@mui/icons-material/People";
import SecurityIcon from "@mui/icons-material/Security";
import LockIcon from "@mui/icons-material/Lock";
import {useAuth} from "../../context/AuthContext";

export const menuItems = [
  { label: "Dashboard", icon: <DashboardIcon fontSize="small" />, to: "/admin-dash",privilege: "view_metrics" },
  { label: "Merchants", icon: <StoreIcon fontSize="small" />, to: "/admin-merchant",privilege: "view_merchants" },
  { label: "Meta Data", icon: <DataObjectIcon fontSize="small" />, to: "/metadata" , privilege: "View Meta Data"},
  { label: "Configurations", icon: <SettingsIcon fontSize="small" />, to: "/configurations" , privilege: "View Configuration"},
  { label: "Report", icon: <AssessmentIcon fontSize="small" />, to: "/report" , privilege: "View Report"},
  { label: "Users", icon: <PeopleIcon fontSize="small" />, to: "/users", privilege: "view_users" },
  { label: "Roles", icon: <SecurityIcon fontSize="small" />, to: "/roles",  privilege: "view_users"  },
  { label: "Permissions", icon: <LockIcon fontSize="small" />, to: "/permissions",privilege: "View Permissions" },
];

// interface SidebarProps {
//   open: boolean;
//   onClose: () => void;
// }

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  const { hasPrivilege, user } = useAuth();

  // Check if user is superadmin
  const isSuperAdmin = user?.role === "SuperAdmin" || user?.role === "superadmin";

  // Filter menu items based on privileges, but show all for superadmin
  const filteredMenu = isSuperAdmin 
    ? menuItems 
    : menuItems.filter((item) => hasPrivilege(item.privilege));

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 h-full bg-white shadow-sm fixed top-0 left-0 rounded-tr-[15px] rounded-br-[15px]">
        <div className="h-16 px-6 flex justify-center items-center">
          <img src="/src/assets/greenlogo.svg" alt="Logo" className="h-8" />
        </div>
        <nav className="p-4 space-y-1">
          {filteredMenu.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center w-[201px] h-[52px] rounded-[8px] px-[16px] pr-[64px] py-[16px] gap-[14px] text-sm font-medium transition ${
                  isActive
                    ? "bg-[#3CA32B] text-white"
                    : "text-gray-500 hover:bg-gray-100"
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Mobile Sidebar */}
      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-opacity-20" onClick={onClose}></div>

          <aside className="absolute left-0 top-0 w-64 h-full bg-white shadow-md z-50 transition-transform rounded-tr-[15px] rounded-br-[15px]">
            <div className="h-16 px-4 flex justify-center items-center border-b relative">
              <img src="/src/assets/greenlogo.svg" alt="Logo" className="h-8 mx-auto" />
              <button className="absolute right-4 text-gray-600" onClick={onClose}   aria-label="close">
                <CloseIcon />
              </button>
            </div>
            <nav className="p-4 space-y-1">
              {filteredMenu.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center w-[201px] h-[52px] rounded-[8px] px-[16px] pr-[64px] py-[16px] gap-[14px] text-sm font-medium transition ${
                      isActive
                        ? "bg-[#3CA32B] text-white"
                        : "text-gray-500 hover:bg-gray-100"
                    }`
                  }
                >
                  {item.icon}
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
};

export default Sidebar;
