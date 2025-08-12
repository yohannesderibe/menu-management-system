// import React, { useState, useRef, useEffect } from "react";
// import { AuthLayout } from "../../components/LeftBox/Authlayout";
// import { useNavigate, useLocation } from "react-router-dom";
// import authApi from "../../api/auth";

// const OTPForm: React.FC = () => {
//   const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
//   const [error, setError] = useState("");
//   const [inputError, setInputError] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [timer, setTimer] = useState(59);
//   const [resendDisabled, setResendDisabled] = useState(true);
//   const navigate = useNavigate();
//   const location = useLocation();
//   const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

//   const { email } = (location.state || {}) as { email?: string };

//   useEffect(() => {
//     if (!email) {
//       navigate("/forgot-password", { replace: true });
//     }
//   }, [email, navigate]);

//   useEffect(() => {
//     if (inputRefs.current[0]) {
//       inputRefs.current[0].focus();
//     }
//   }, []);

//   useEffect(() => {
//     if (timer === 0) {
//       setResendDisabled(false);
//       return;
//     }
//     if (!resendDisabled) return;

//     const interval = setInterval(() => {
//       setTimer((prev) => prev - 1);
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [timer, resendDisabled]);

//   const clearOtpInputs = () => {
//     setOtp(Array(6).fill(""));
//     inputRefs.current[0]?.focus();
//   };

//   const handleResend = async () => {
//     if (resendDisabled) return;

//     try {
//       console.log("Resending OTP for:", email);
//       setResendDisabled(true);
//       setTimer(59);
//       setError("");
//       clearOtpInputs();

//       const response = await authApi.forgotPassword(email!);
//       console.log("Resend OTP success:", response);
//     } catch (err) {
//       console.error("Resend error:", err);
//       setError(err instanceof Error ? err.message : "Failed to resend OTP.");
//       setResendDisabled(false);
//     }
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
//     const value = e.target.value;
//     if (!/^\d*$/.test(value)) {
//       setInputError(true);
//       setTimeout(() => setInputError(false), 500);
//       return;
//     }

//     const newOtp = [...otp];
//     newOtp[index] = value.slice(-1);
//     setOtp(newOtp);

//     if (value && index < 5) {
//       inputRefs.current[index + 1]?.focus();
//     }
//   };

//   const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
//     if (e.key === "Backspace") {
//       e.preventDefault();
//       const newOtp = [...otp];
//       if (newOtp[index]) {
//         newOtp[index] = "";
//         setOtp(newOtp);
//       } else if (index > 0) {
//         inputRefs.current[index - 1]?.focus();
//       }
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError("");

//     try {
//       if (otp.some((digit) => digit === "")) {
//         throw new Error("Please enter all 6 digits of the OTP.");
//       }

//       const otpCode = otp.join("");
//       await authApi.verifyOtp(email!, otpCode);

//       clearOtpInputs(); // clear after success

//       navigate("/change-password", {
//         state: { email: email, otp: otpCode },
//         replace: true,
//       });
//     } catch (err) {
//       console.error("OTP verification error:", err);
//       setError(err instanceof Error ? err.message : "OTP verification failed");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const formatTimer = (seconds: number) => {
//     const m = Math.floor(seconds / 60).toString().padStart(2, "0");
//     const s = (seconds % 60).toString().padStart(2, "0");
//     return `${m}:${s}`;
//   };

//   if (!email) return null;

//   return (
//     <AuthLayout>
//       <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-md mx-auto">
//         <div className="text-center mb-4">
//           <h2 className="text-2xl font-normal text-gray-600 hidden md:block">
//             Check your inbox 📩
//           </h2>
//           <div className="h-px bg-gray-200 my-6" />
//           <p className="text-sm text-center text-gray-500">
//             We have sent a six-digit verification code to your email address. Please check your {email} inbox to retrieve it and complete the process.
//           </p>
//         </div>

//         <div className="flex justify-center gap-2 mt-4 relative">
//           {otp.map((digit, index) => (
//             <input
//               key={index}
//               type="text"
//               inputMode="numeric"
//               maxLength={1}
//               value={digit}
//               ref={(el) => { inputRefs.current[index] = el; }}
//               onChange={(e) => handleChange(e, index)}
//               onKeyDown={(e) => handleKeyDown(e, index)}
//               className={`w-10 h-12 text-center text-lg border rounded-md focus:outline-none focus:ring-[3px] ${
//                 inputError && !digit
//                   ? "border-red-500 focus:ring-red-200 animate-shake"
//                   : "border-green-600 focus:ring-[rgba(60,163,43,0.2)]"
//               }`}
//               disabled={isLoading}
//             />
//           ))}
//           {inputError && (
//             <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-red-500">
//               Only numbers are allowed
//             </div>
//           )}
//         </div>

//         {error && (
//           <p className="text-sm text-red-600 text-center mt-1">{error}</p>
//         )}

//         <button
//           type="submit"
//           disabled={isLoading}
//           className={`w-full mt-4 text-white font-semibold rounded-lg px-4 py-3 transition duration-300 ${
//             isLoading ? "opacity-70 cursor-not-allowed" : "hover:bg-green-700"
//           }`}
//           style={{ backgroundColor: "rgba(60, 163, 43, 1)" }}
//         >
//           {isLoading ? "Verifying..." : "Continue"}
//         </button>

//         {/* Countdown Timer + Resend */}
//         <div className="mt-4 text-center text-sm text-gray-600">
//           Code sent. Should arrive in {formatTimer(timer)} <br />
//           If you haven't received the code yet,{" "}
//           <button
//             type="button"
//             onClick={handleResend}
//             disabled={resendDisabled}
//             className={`font-semibold ${
//               resendDisabled
//                 ? "text-gray-400 cursor-not-allowed"
//                 : "text-[#3CA32B] hover:underline"
//             }`}
//           >
//             Resend
//           </button>
//           .
//         </div>

//         <button
//           type="button"
//           onClick={() => navigate("/login")}
//           className="block w-full text-sm text-gray-600 hover:text-green-600 transition text-center mt-4"
//         >
//           Back to Login
//         </button>
//       </form>
//     </AuthLayout>
//   );
// };

// export default OTPForm;
// nati 
import React, { useState, useRef, useEffect } from "react";
import { AuthLayout } from "../../components/LeftBox/Authlayout";
import { useNavigate, useLocation } from "react-router-dom";
import authApi from "../../api/auth";
import "./auth.css"

const OTPForm: React.FC = () => {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [error, setError] = useState("");
  const [inputError, setInputError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(59);
  const [resendDisabled, setResendDisabled] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const { email } = (location.state || {}) as { email?: string };

  useEffect(() => {
    if (!email) {
      navigate("/forgot-password", { replace: true });
    }
  }, [email, navigate]);

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  useEffect(() => {
    if (timer === 0) {
      setResendDisabled(false);
      return;
    }
    if (!resendDisabled) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer, resendDisabled]);

  const clearOtpInputs = () => {
    setOtp(Array(6).fill(""));
    inputRefs.current[0]?.focus();
  };

  const handleResend = async () => {
    if (resendDisabled) return;

    try {
      setResendDisabled(true);
      setTimer(59);
      setError("");
      clearOtpInputs();

      await authApi.forgotPassword(email!);
    } catch (err: any) {
      console.error("Resend error:", err);
      setError(err?.message || "Failed to resend OTP.");
      setResendDisabled(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) {
      setInputError(true);
      setTimeout(() => setInputError(false), 500);
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const newOtp = [...otp];
      if (newOtp[index]) {
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (otp.some((digit) => digit === "")) {
        throw new Error("Please enter all 6 digits of the OTP.");
      }

      const otpCode = otp.join("");
      await authApi.verifyOtp(email!, otpCode);

      clearOtpInputs();

      navigate("/change-password", {
        state: { email: email, otp: otpCode },
        replace: true,
      });
    } catch (err: any) {
      console.error("OTP verification error:", err);
      setError(err?.message || "OTP verification failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  if (!email) return null;

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-md mx-auto">
        <div className="text-center mb-4">
          <h2 className="text-2xl font-normal text-gray-600 hidden md:block">
            Check your inbox 📩
          </h2>
          <div className="h-px bg-gray-200 my-6" />
          <p className="text-sm text-center text-gray-500">
            We have sent a six-digit verification code to your email address. Please check your {email} inbox to retrieve it and complete the process.
          </p>
        </div>

        <div className="flex justify-center gap-2 mt-4 relative">
          {otp.map((digit, index) => (
            <input
              aria-label="numeric"
              key={index}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              ref={(el) => { inputRefs.current[index] = el; }}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`w-10 h-12 text-center text-lg border rounded-md focus:outline-none focus:ring-[3px] ${
                inputError && !digit
                  ? "border-red-500 focus:ring-red-200 animate-shake"
                  : "border-green-600 focus:ring-[rgba(60,163,43,0.2)]"
              }`}
              disabled={isLoading}
            />
          ))}
          {inputError && (
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-red-500">
              Only numbers are allowed
            </div>
          )}
        </div>

        {error && (
          <p className="text-sm text-red-600 text-center mt-1">{error}</p>
        )}

        <button

          type="submit"
          disabled={isLoading}
          className={`w-full button1 mt-4 text-white font-semibold rounded-lg px-4 py-3 transition duration-300 ${
            isLoading ? "opacity-70 cursor-not-allowed" : "hover:bg-green-700"
          }`}
          // style={{ backgroundColor: "rgba(60, 163, 43, 1)" }}
        >
          {isLoading ? "Verifying..." : "Continue"}
        </button>

        <div className="mt-4 text-center text-sm text-gray-600">
          Code sent. Should arrive in {formatTimer(timer)} <br />
          If you haven't received the code yet,{" "}
          <button
            type="button"
            onClick={handleResend}
            disabled={resendDisabled}
            className={`font-semibold ${
              resendDisabled
                ? "text-gray-400 cursor-not-allowed"
                : "text-[#3CA32B] hover:underline"
            }`}
          >
            Resend
          </button>
          .
        </div>

        <button
          type="button"
          onClick={() => navigate("/login")}
          className="block w-full text-sm text-gray-600 hover:text-green-600 transition text-center mt-4"
        >
          Back to Login
        </button>
      </form>
    </AuthLayout>
  );
};

export default OTPForm;
