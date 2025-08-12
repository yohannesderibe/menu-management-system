import type { FC } from 'react';
import type {JSX} from 'react';
import { Link } from 'react-router-dom';
import BusinessIcon from '@mui/icons-material/Business';
import LocationOnIcon from '@mui/icons-material/LocationOn';
// import CategoryIcon from '@mui/icons-material/Category';
// import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
// import QrCodeIcon from '@mui/icons-material/QrCode';

interface Step {
  label: string;
  icon: JSX.Element;
  path: string;
}

interface StepNavigationProps {
  currentStep: number;
}

const steps: Step[] = [
  { label: 'Business Details', icon: <BusinessIcon />, path: '/business-details' },
  { label: 'Address and Contact', icon: <LocationOnIcon />, path: '/address-and-contact' },
];

const StepNavigation: FC<StepNavigationProps> = ({ currentStep }) => {
  return (
    <div className="grid grid-cols-5 gap-2  bg-white rounded-xl shadow p-4 mb-6">
      {steps.map((step, index) => (
        <Link
          to={step.path}
          key={step.label}
          className={`flex items-center space-x-2 transition-colors duration-200 ${
            currentStep === index ? 'text-green-600 font-semibold' : 'text-gray-500 hover:text-green-600'
          }`}
        >
          <span className="text-xl">{step.icon}</span>
          <span className=" hidden md:inline  ">{step.label}</span>
        </Link>
      ))}
    </div>
  );
};

export default StepNavigation;
