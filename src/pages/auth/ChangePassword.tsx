import React, { useState, useEffect } from "react";
import { AuthLayout } from "../../components/LeftBox/Authlayout";
import { useNavigate, useLocation } from "react-router-dom";
import PasswordField from "../../components/PasswordField";
import authApi from "../../api/auth"; // fixed import
import "./auth.css"

const ChangePassword: React.FC = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as { email?: string; otp?: string } | undefined;
  const email = locationState?.email;
  const otp = locationState?.otp;

  useEffect(() => {
    if (!email || !otp) {
      navigate("/forgot-password");
    }
  }, [email, otp, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      setError("Both fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      if (!email || !otp) {
        throw new Error("Session expired. Please start the password reset process again.");
      }

      await authApi.resetPassword(email, password); // fixed usage

      setSuccess("Password changed successfully!");
      setTimeout(() => navigate("/signin", { replace: true }), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Password reset failed");
    } finally {
      setIsLoading(false);
    }
  };

  if (!email || !otp) {
    return null;
  }

  return (
    <AuthLayout>
      <form
        onSubmit={handleSubmit}
        className="space-y-5 w-full max-w-md mx-auto"
      >
        <div className="text-center mb-4">
          <h2 className="text-2xl font-normal text-gray-600 hidden md:block">
            Create Your New Password 🔑
          </h2>
          <div className="h-px bg-gray-200 my-6" />
          <p className="text-sm text-gray-500 mt-2">
            We have verified the code we sent you. <br />
            Please create a new password to continue.
          </p>
        </div>

        {error && (
          <div className="text-sm text-red-600 text-center">{error}</div>
        )}

        {success && (
          <div className="text-sm text-green-600 text-center">{success}</div>
        )}

        <PasswordField
          label="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your new password"
        />

        <PasswordField
          label="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Re-enter your new password"
        />

        <button
        aria-label="submit"
          type="submit"
          disabled={isLoading}
          className={`w-full button1 text-white font-semibold rounded-lg px-4 py-3 transition duration-300 ${
            isLoading ? 'opacity-70 cursor-not-allowed' : ''
          }`}
          // style={{
          //   backgroundColor: "rgba(60, 163, 43, 1)",
          // }}
        >
          {isLoading ? 'Processing...' : 'Continue'}
        </button>
      </form>
    </AuthLayout>
  );
};

export default ChangePassword;
