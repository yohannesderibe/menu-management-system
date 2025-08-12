// pages/QRCodes.tsx
import React from "react";
import QRCodeBlock from "../../components/QR/QRCodeBlock";
import Top from '../../components/bars/merchant/Navbar';


const QRCodes: React.FC = () => {
  return (
    
    <div className="p-6 bg-[#f9fafb] min-h-screen rounded-t-[20px]">
    <div className="py-4">

      <Top currentStep={1}   />

      </div>
      <QRCodeBlock  />
     </div>



  );
};

export default QRCodes;
