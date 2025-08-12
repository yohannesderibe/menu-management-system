import React from 'react';
import Logo from '../../assets/logo.svg';
import GreenLogo from '../../assets/greenlogo.svg';
import SmallArifLogo from '../../assets/Arif logo.svg';
import styles from './AuthLayout.module.css';


interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row font-inter bg-gray-100 relative">
      
      {/* Background image only on mobile */}
      <div
        className={`absolute inset-0 md:hidden z-0 ${styles.mobileBackground}`}
      />

      {/* Left Panel for desktop */}
      <div
        className={`hidden md:flex md:w-5/12 text-white flex-col justify-between shadow-md rounded-2xl m-4 mr-20 ${styles.desktopPanel}`}
      >
        {/* Logo */}
        <div className="mb-45 -mt-10 -ml-10 ">
          <img src={Logo} alt="Arif Logo" className="w-[200px] h-[80px]" />
        </div>

        {/* Welcome Text */}
        <div className="space-y-4 max-w-[491px] -ml-10">
          <h1 className="text-[30px] leading-[136%] uppercase tracking-[0.02em] font-normal text-white">
            Welcome to <span className="font-bold">Arif Menu</span>
          </h1>
          <p className="text-[15px] leading-[29px] tracking-[0.006em] font-normal text-white">
            Welcome to Arif Menu — where managing menus for all our Merchants becomes simple, 
            organized, and stress-free. Stay focused, stay efficient, and deliver excellence every day.
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-full md:w-[45%] flex items-center justify-center px-3 pt-30 pb-10 md:py-10 md:px-10 min-h-screen relative z-10">
  <div className="w-full max-w-md p-6 md:p-8 bg-white shadow-md rounded-lg relative z-10">
    {/* Show green logo only on small screens */}
    <div className="md:hidden flex justify-center mb-2">
      <img src={GreenLogo} alt="Green Arif Logo" className="w-80 h-15" />
    </div>

    {children}
    <div className="flex justify-center mt-6">
      <img src={SmallArifLogo} alt="Arif Small Logo" className="w-[60px] h-[20px] opacity-100 mb-0" />
    </div>
    <div className="h-px bg-gray-200 my-3" />
    <footer className="text-xs text-center text-gray-500">
      © Arif Financial Technologies — Built by Arif for Arif Financial Technologies.
    </footer>
  </div>
</div>
    </div>
  );
};     