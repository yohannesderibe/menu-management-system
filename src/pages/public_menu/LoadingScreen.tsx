import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SmallArifLogo from '../../assets/Small logo.svg';
import "./food-catagory.css"
import "./font.css"
const LoadingScreen: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/menu_dashboard");
    }, 10000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-4 relative ">
      <div className="w-full ">
        {/* <img
        src="https://leapintowellness.com/wp-content/uploads/2024/02/Online-Food-Order.gif"
          alt="Loading Illustration"
          className="w-full h-full object-contain"
        /> */}

        <video
        src="/Female Online Food Order.mp4"
        className="w-full h-full object-contain"
           autoPlay
          loop
          muted
          playsInline
        />

      </div>
      <p className="mt-4 text-lg text-gray-600 font-medium mb-50">Loading...</p>


          <div className="flex justify-center mt-6">
      <img src={SmallArifLogo} alt="Arif Small Logo" className="w-[90px] h-[40px] opacity-100 mb-0" />
    </div>
<div
  className="w-[344px] h-0 border opacity-10 my-3 mx-auto  divider-custom "
></div>

<footer
  className="w-[233px] h-[17px] text-sm font-normal leading-[145%] tracking-normal text-center opacity-20 mx-auto footer-custom"
>
  Powered by ArifPay Financial Technologies.
</footer>

    </div>
  );
};

export default LoadingScreen;
