import React, { useState } from 'react';
import { AuthLayout } from '../../components/LeftBox/Authlayout';
import { useNavigate } from 'react-router-dom';
import EmailField from '../../components/EmailField';
import authApi from '../../api/auth';  // fixed import
import "./auth.css";

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setMessage('');
      
      await authApi.forgotPassword(email);  // fixed usage
      
      setMessage('OTP sent to your email!');
      
      setTimeout(() => {
        navigate('/otp', { state: { email } });
      }, 1500);
      
    } catch (err: any) {
      setError(err.message || 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-700 hidden md:block">Forgot your password?</h2>
        <div className="h-px bg-gray-200 my-6" />
        <p className="text-sm text-gray-500 mt-2">
          Forgot your password? No need to worry. Please enter your email address to initiate the password reset process.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {error && <div className="text-sm text-red-600 text-center">{error}</div>}
        {message && <div className="text-sm text-green-600 text-center">{message}</div>}

        <EmailField
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          errorText={error && !email.trim() ? 'Email is required.' : undefined}
        />

        <button
          type="submit"
          className={`w-full button1 hover:bg-green-700 text-white font-semibold rounded-lg px-4 py-3 transition duration-300 ${
            loading ? 'opacity-75 cursor-not-allowed' : ''
          }`}
          // style={{ backgroundColor: 'rgba(60, 163, 43, 1)' }}
          disabled={loading}
        >
          {loading ? 'Sending OTP...' : 'Send OTP'}
        </button>

        <button
          type="button"
          onClick={() => navigate("/login")}
          className="block w-full text-sm text-gray-600 transition text-center custom-hover-green"
        >
          Back to Login
        </button> 
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;
