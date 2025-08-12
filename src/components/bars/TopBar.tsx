import type { FC } from "react";
import { useState, useRef, useEffect } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import { menuItems } from "./Sidebar";
import greenLogo from "../../assets/greenlogo.svg";

interface TopBarProps {
  onMenuClick: () => void;
  style?: React.CSSProperties;
}

const TopBar: FC<TopBarProps> = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const merchantRoutes = [
    "/merchant-dash",
    "/merchant-qr",
    "/merchant-categories",
    "/merchant-menu",
  ];
  const isMerchantStyle = merchantRoutes.includes(location.pathname);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const currentLabel =
    menuItems.find((item) => item.to === location.pathname)?.label ?? "Dashboard";

  return (
    <header
      className={`h-17 bg-white px-4 sm:px-6 md:pr-16 flex items-center justify-between shadow-sm z-20 
        mt-2 rounded-[15px]
        ${isMerchantStyle ? "mx-2 sm:mx-4" : "w-full md:ml-72"}
      `}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        {isMerchantStyle ? (
          <img src={greenLogo} alt="Green Logo" className="h-8 sm:h-9 w-auto sm:ml-2" />
        ) : (
          <>
            <button
              onClick={onMenuClick}
              className="block md:hidden"
              aria-label="menu icon"
            >
              <MenuIcon fontSize="medium" className="text-gray-600" />
            </button>
            <h1 className="text-base sm:text-lg md:text-xl font-semibold text-green-600">
              {currentLabel}
            </h1>
          </>
        )}
      </div>

      <div className="flex items-center gap-2 sm:gap-3 relative" ref={dropdownRef}>
        <img
          src="https://i.pravatar.cc/40"
          className="w-9 h-9 rounded-full object-cover"
          alt="User Avatar"
        />

        <span className="text-gray-800 text-xs sm:text-sm font-medium hidden sm:inline">
          {user?.name ?? "User unknown"}
        </span>

        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="text-gray-500 hover:text-gray-700 focus:outline-none"
          aria-label="dropdown"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {isDropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-40 sm:w-48 bg-white rounded-md shadow-lg py-1 z-30 border border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 focus:outline-none"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default TopBar;
