import React, { useState } from 'react';
import { X, Mail, Lock, UserCircle, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import authService from '../services/authService';
import OTPVerification from './OTPVerification';

const SignupModal = ({ isOpen, onClose, onSwitchToLogin }) => {
  const [step, setStep] = useState('signup');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.password) {
      setError('All fields are required');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await authService.register(formData.email, formData.password, formData.name);
      setStep('otp');
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPVerified = (response) => {
    login(response.user, response.token);
    onClose();
    setStep('signup');
    setFormData({ name: '', email: '', password: '' });
  };

  const handleBackToSignup = () => {
    setStep('signup');
    setError('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md">
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-gray-300 transition"
        >
          <X className="w-8 h-8" />
        </button>

        {step === 'signup' ? (
          <div className="bg-black/90 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">Sign Up</h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Full Name</label>
                <div className="relative">
                  <UserCircle className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onKeyPress={handleKeyPress}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg py-3 pl-11 pr-4 text-white focus:border-red-600 focus:outline-none transition"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onKeyPress={handleKeyPress}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg py-3 pl-11 pr-4 text-white focus:border-red-600 focus:outline-none transition"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onKeyPress={handleKeyPress}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg py-3 pl-11 pr-12 text-white focus:border-red-600 focus:outline-none transition"
                    placeholder="Create a password"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-white transition"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-500 text-sm">
                  {error}
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creating Account...' : 'Sign Up'}
              </button>
            </div>

            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm">
                Already have an account?{' '}
                <button
                  onClick={onSwitchToLogin}
                  className="text-red-600 hover:text-red-500 font-medium transition"
                >
                  Login
                </button>
              </p>
            </div>
          </div>
        ) : (
          <OTPVerification
            email={formData.email}
            onVerified={handleOTPVerified}
            onBack={handleBackToSignup}
          />
        )}
      </div>
    </div>
  );
};

export default SignupModal;