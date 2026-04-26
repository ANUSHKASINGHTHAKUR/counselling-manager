import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../contexts/AuthContext';
import { Eye, EyeOff, Mail, Lock, User, Phone } from 'lucide-react';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register: registerUser, user } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const result = await registerUser(data);
      if (result.success) {
        setTimeout(() => {
          navigate(user?.role === 'admin' ? '/admin' : '/student');
        }, 500);
      }
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-pink-900 to-black text-gray-100 py-12 px-4">
      <div className="max-w-md w-full space-y-8 bg-white/5 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/20">
        
        {/* Back Button */}
        <div className="flex items-center">
          <Link
            to="/login"
            className="flex items-center text-sm text-gray-300 hover:text-pink-400 transition"
          >
            ← Back to Login
          </Link>
        </div>

        {/* Header */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-white/10 shadow-md">
            <span className="text-4xl">📚</span>
          </div>
          <h2 className="mt-4 text-2xl font-semibold text-white">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-gray-300">
            Or{' '}
            <Link
              to="/login"
              className="font-medium text-pink-400 hover:text-pink-300"
            >
              sign in to your existing account
            </Link>
          </p>
        </div>

        {/* Form */}
        <form className="mt-6 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          {/* Full Name */}
          <div>
            <label htmlFor="name" className="form-label">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                id="name"
                type="text"
                className={`input pl-10 bg-transparent border-b-2 border-gray-400 focus:border-pink-400 outline-none py-2 w-full ${errors.name ? 'input-error' : ''}`}
                placeholder="Enter your full name"
                {...register('name', { required: 'Full name is required' })}
              />
            </div>
            {errors.name && <p className="form-error text-red-400 text-xs mt-1">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="form-label">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                id="email"
                type="email"
                className={`input pl-10 bg-transparent border-b-2 border-gray-400 focus:border-pink-400 outline-none py-2 w-full ${errors.email ? 'input-error' : ''}`}
                placeholder="Enter your email"
                {...register('email', { required: 'Email is required' })}
              />
            </div>
            {errors.email && <p className="form-error text-red-400 text-xs mt-1">{errors.email.message}</p>}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="form-label">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                id="phone"
                type="tel"
                className={`input pl-10 bg-transparent border-b-2 border-gray-400 focus:border-pink-400 outline-none py-2 w-full ${errors.phone ? 'input-error' : ''}`}
                placeholder="Enter your phone number"
                {...register('phone', { required: 'Phone number is required' })}
              />
            </div>
            {errors.phone && <p className="form-error text-red-400 text-xs mt-1">{errors.phone.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="form-label">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className={`input pl-10 pr-10 bg-transparent border-b-2 border-gray-400 focus:border-pink-400 outline-none py-2 w-full ${errors.password ? 'input-error' : ''}`}
                placeholder="Create a password"
                {...register('password', { required: 'Password is required' })}
              />
              <button
                type="button"
                className="absolute right-3 top-2.5 text-gray-400"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {errors.password && <p className="form-error text-red-400 text-xs mt-1">{errors.password.message}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                className={`input pl-10 pr-10 bg-transparent border-b-2 border-gray-400 focus:border-pink-400 outline-none py-2 w-full ${errors.confirmPassword ? 'input-error' : ''}`}
                placeholder="Confirm your password"
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: (value) => value === password || 'Passwords do not match',
                })}
              />
              <button
                type="button"
                className="absolute right-3 top-2.5 text-gray-400"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {errors.confirmPassword && <p className="form-error text-red-400 text-xs mt-1">{errors.confirmPassword.message}</p>}
          </div>

          {/* Role */}
          <div>
            <label htmlFor="role" className="form-label">Register as</label>
            <select
              id="role"
              className={`input bg-transparent border-b-2 border-gray-400 focus:border-pink-400 outline-none py-2 w-full px-2 ${errors.role ? 'input-error' : ''}`}
              {...register('role', { required: 'Please select a role' })}
            >
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
            {errors.role && <p className="form-error text-red-400 text-xs mt-1">{errors.role.message}</p>}
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2 mt-4 rounded-md bg-pink-400 text-white font-medium hover:bg-pink-500 transition-all disabled:opacity-50"
            >
              {isLoading ? 'Creating account...' : 'Create account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
