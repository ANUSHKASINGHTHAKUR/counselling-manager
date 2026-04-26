import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../contexts/AuthContext';
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const result = await login(data.email, data.password);
      if (result.success) {
        setTimeout(() => {
          navigate(user?.role === 'admin' ? '/admin' : '/student');
        }, 500);
      }
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-gray-100 relative overflow-hidden">
      {/* Neon background orbs */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-700 rounded-full blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-pink-600 rounded-full blur-3xl opacity-40 animate-pulse"></div>

      <div className="max-w-md w-full space-y-8 p-8 rounded-2xl bg-gray-900/70 backdrop-blur-xl border border-gray-800 shadow-2xl shadow-purple-900/30">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors duration-300"
        >
          <ArrowLeft className="h-5 w-5" />
          Back
        </button>

        <div className="text-center">
          <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 shadow-lg shadow-purple-800/50 animate-bounce">
            <span className="text-4xl">🎓</span>
          </div>
          <h2 className="mt-6 text-3xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
            Sign in to EduPortal
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Or{" "}
            <Link
              to="/register"
              className="font-medium text-purple-400 hover:text-pink-400 transition duration-300"
            >
              create a new account
            </Link>
          </p>
        </div>

        {/* Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                Email address
              </label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-purple-400" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  className={`w-full rounded-xl border border-gray-700 bg-gray-800/60 px-10 py-3 text-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 outline-none transition duration-300 ${
                    errors.email ? "border-red-500 focus:ring-red-500/50" : ""
                  }`}
                  placeholder="Enter your email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                Password
              </label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-purple-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  className={`w-full rounded-xl border border-gray-700 bg-gray-800/60 px-10 py-3 text-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 outline-none transition duration-300 ${
                    errors.password ? "border-red-500 focus:ring-red-500/50" : ""
                  }`}
                  placeholder="Enter your password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                />
                <button
                  type="button"
                  className="absolute right-3 top-2.5 text-purple-400 hover:text-pink-400 transition duration-300"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>
              )}
            </div>

            <div className="p-3 rounded-xl bg-blue-900/20 border border-blue-500/30">
              <p className="text-sm text-blue-300">✓ Login as either Student or Admin account</p>
            </div>
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 text-white rounded-xl py-3 px-4 text-sm font-semibold shadow-lg shadow-purple-900/40 transform hover:scale-[1.02] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Signing in...
                </div>
              ) : (
                "Sign in"
              )}
            </button>
          </div>

          {/* Google Sign-In (kept optional as you had commented) */}
          {/* <div className="mt-4">
            <p className="text-center text-sm text-gray-500 mb-2">or</p>
            <GoogleSignIn mode="login" role={selectedRole} />
          </div> */}
        </form>
      </div>
    </div>
  );
};

export default Login;
