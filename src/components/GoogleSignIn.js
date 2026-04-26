import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import GooglePhoneModal from './GooglePhoneModal';

const GoogleSignIn = ({ mode = 'login', role = 'student' }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [pendingUserData, setPendingUserData] = useState(null);
  const { googleAuth } = useAuth();
  const navigate = useNavigate();

  const handleGoogleSuccess = async (credentialResponse) => {
    setIsLoading(true);
    try {
      console.log('🔍 Google OAuth - Starting authentication...');
      const result = await googleAuth(credentialResponse.credential, role);
      console.log('🔍 Google OAuth - Result:', result);
      
      if (result.success) {
        // Use the user's actual role from the response for navigation
        const userRole = result.user?.role || role;
        console.log('🔍 Google OAuth - User role:', userRole);
        console.log('🔍 Google OAuth - Navigating to:', userRole === 'admin' ? '/admin' : '/student');
        
        // Add a small delay to ensure state is updated
        setTimeout(() => {
          navigate(userRole === 'admin' ? '/admin' : '/student');
        }, 100);
      } else if (result.requiresPhone) {
        console.log('🔍 Google OAuth - Phone number required');
        setPendingUserData(result.userData);
        setShowPhoneModal(true);
      }
    } catch (error) {
      console.error('Google authentication error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleError = () => {
    toast.error('Google authentication failed. Please try again.');
  };

  const handlePhoneModalClose = () => {
    setShowPhoneModal(false);
    setPendingUserData(null);
  };

  return (
    <>
      <div className="w-full">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-gray-50 text-gray-500">
              {mode === 'login' ? 'Or continue with' : 'Or sign up with'}
            </span>
          </div>
        </div>

        <div className="mt-6">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
            disabled={isLoading}
            theme="outline"
            size="large"
            text={mode === 'login' ? 'signin_with' : 'signup_with'}
            shape="rectangular"
            width="100%"
            useOneTap={false}
          />
        </div>
      </div>

      <GooglePhoneModal
        isOpen={showPhoneModal}
        onClose={handlePhoneModalClose}
        userData={pendingUserData}
        role={role}
      />
    </>
  );
};

export default GoogleSignIn;
