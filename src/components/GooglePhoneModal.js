import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Phone, X, User, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

const GooglePhoneModal = ({ isOpen, onClose, userData, role }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { completeGoogleAuth } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      console.log('🔍 Phone Modal - Starting completion...');
      const result = await completeGoogleAuth(data.phone, { ...userData, role });
      console.log('🔍 Phone Modal - Result:', result);
      
      if (result.success) {
        onClose();
        // Use the user's actual role from the response for navigation
        const userRole = result.user?.role || role;
        console.log('🔍 Phone Modal - User role:', userRole);
        console.log('🔍 Phone Modal - Navigating to:', userRole === 'admin' ? '/admin' : '/student');
        
        // Add a small delay to ensure state is updated
        setTimeout(() => {
          navigate(userRole === 'admin' ? '/admin' : '/student');
        }, 100);
      }
    } catch (error) {
      console.error('Phone completion error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Complete Registration
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-center space-x-3 mb-4">
            {userData?.picture && (
              <img
                src={userData.picture}
                alt="Profile"
                className="w-12 h-12 rounded-full"
              />
            )}
            <div>
              <p className="font-medium text-gray-900">{userData?.name}</p>
              <p className="text-sm text-gray-500">{userData?.email}</p>
            </div>
          </div>
          
          <p className="text-sm text-gray-600 mb-4">
            Please provide your phone number to complete your registration.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="phone" className="form-label">
              Phone Number
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="phone"
                type="tel"
                className={`input pl-10 ${errors.phone ? 'input-error' : ''}`}
                placeholder="Enter your phone number"
                {...register('phone', {
                  required: 'Phone number is required',
                  pattern: {
                    value: /^[+]?[\d\s\-\(\)]{10,}$/,
                    message: 'Please enter a valid phone number',
                  },
                })}
              />
            </div>
            {errors.phone && (
              <p className="form-error">{errors.phone.message}</p>
            )}
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? 'Completing...' : 'Complete Registration'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GooglePhoneModal;
