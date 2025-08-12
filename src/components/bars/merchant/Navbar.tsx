import type { FC } from 'react';
import type { JSX } from 'react';
import { Link } from 'react-router-dom';
import CategoryIcon from '@mui/icons-material/Category';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import QrCodeIcon from '@mui/icons-material/QrCode';
import DashboardIcon from '@mui/icons-material/Dashboard';

interface Step {
  label: string;
  icon: JSX.Element;
  path: string;
}

interface DashNavigationProps {
  currentStep: number;
}

const steps: Step[] = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: '/merchant-dash' },
  { label: 'QR Codes', icon: <QrCodeIcon />, path: '/merchant-qr' },
  { label: 'Categories', icon: <CategoryIcon />, path: '/merchant-categories' },
  { label: 'Manage Menu', icon: <RestaurantMenuIcon />, path: '/merchant-menu' },
];

const DashNavigation: FC<DashNavigationProps> = ({ currentStep }) => {
  return (
    <div className="grid grid-cols-4 gap-2 bg-white rounded-xl shadow p-4 mb-6 text-center">
      {steps.map((step, index) => (
        <Link
          to={step.path}
          key={step.label}
          className={`flex flex-col sm:flex-row items-center justify-center space-x-2 transition-colors duration-200 ${
            currentStep === index ? 'text-green-600 font-semibold' : 'text-gray-500 hover:text-green-600'
          }`}
        >
          <span className="text-xl">{step.icon}</span>
          <span className="hidden md:inline">{step.label}</span>
        </Link>
      ))}
    </div>
  );
};

export default DashNavigation;
