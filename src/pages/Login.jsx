import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, USER_ROLES } from '../contexts/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { 
  HiAcademicCap,
  HiUser,
  HiLockClosed,
  HiMail,
  HiEye,
  HiEyeOff,
  HiArrowRight,
  HiCheckCircle
} from 'react-icons/hi';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [selectedRole, setSelectedRole] = useState(USER_ROLES.STUDENT);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { login, isAuthenticated, register } = useAuth();
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    mobileNumber: '',
    collegeName: '',
    companyName: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isAuthenticated) {
      const user = JSON.parse(localStorage.getItem('myCourseBuddy_user'));
      if (user) {
        if (user.role === USER_ROLES.STUDENT) {
          navigate('/dashboard', { replace: true });
        } else if (user.role === USER_ROLES.ADMIN) {
          navigate('/admin', { replace: true });
        } else if (user.role === USER_ROLES.GLOBAL_ADMIN) {
          navigate('/global', { replace: true });
        }
      }
    }
  }, [isAuthenticated, navigate]);

  const validateLogin = () => {
    const newErrors = {};
    if (!loginData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(loginData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!loginData.password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateRegister = () => {
    const newErrors = {};
    if (!registerData.name) {
      newErrors.name = 'Name is required';
    }
    if (!registerData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(registerData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!registerData.password) {
      newErrors.password = 'Password is required';
    } else if (registerData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (registerData.password !== registerData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (validateLogin()) {
      login(selectedRole, loginData.email, loginData.password);
      
      // Redirect based on selected role
      if (selectedRole === USER_ROLES.STUDENT) {
        navigate('/dashboard', { replace: true });
      } else if (selectedRole === USER_ROLES.ADMIN) {
        navigate('/admin', { replace: true });
      } else if (selectedRole === USER_ROLES.GLOBAL_ADMIN) {
        navigate('/global', { replace: true });
      }
    }
  };

  const handleRegister = () => {
    if (validateRegister()) {
      // Mock registration - in real app, this would register the user
      register(selectedRole, {
        name: registerData.name,
        email: registerData.email,
        mobileNumber: registerData.mobileNumber,
        collegeName: registerData.collegeName,
        companyName: registerData.companyName,
      });
      
      // Redirect based on selected role
      if (selectedRole === USER_ROLES.STUDENT) {
        navigate('/dashboard', { replace: true });
      } else if (selectedRole === USER_ROLES.ADMIN) {
        navigate('/admin', { replace: true });
      } else if (selectedRole === USER_ROLES.GLOBAL_ADMIN) {
        navigate('/global', { replace: true });
      }
    }
  };

  const roleOptions = [
    {
      value: USER_ROLES.STUDENT,
      label: 'Student',
      icon: <HiUser className="w-5 h-5" />,
      description: 'Learn and grow with our courses',
      color: 'indigo',
    },
    {
      value: USER_ROLES.ADMIN,
      label: 'Admin',
      icon: <HiAcademicCap className="w-5 h-5" />,
      description: 'Manage courses and students',
      color: 'blue',
    },
    {
      value: USER_ROLES.GLOBAL_ADMIN,
      label: 'Global Admin',
      icon: <HiCheckCircle className="w-5 h-5" />,
      description: 'Platform administration',
      color: 'purple',
    },
  ];

  const getRoleColor = (color) => {
    const colors = {
      indigo: 'bg-indigo-500 border-indigo-500 text-indigo-600',
      blue: 'bg-blue-500 border-blue-500 text-blue-600',
      purple: 'bg-purple-500 border-purple-500 text-purple-600',
    };
    return colors[color] || colors.indigo;
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-12 flex-col justify-between text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <HiAcademicCap className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-bold">MyCourseBuddy</h1>
          </div>
          <h2 className="text-4xl font-bold mb-4">Welcome to the Future of Learning</h2>
          <p className="text-xl text-indigo-100 mb-8">
            Join thousands of students and professionals advancing their careers with our comprehensive courses.
          </p>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <HiCheckCircle className="w-6 h-6 text-green-300" />
              <span className="text-lg">Access to 100+ courses</span>
            </div>
            <div className="flex items-center space-x-3">
              <HiCheckCircle className="w-6 h-6 text-green-300" />
              <span className="text-lg">Learn at your own pace</span>
            </div>
            <div className="flex items-center space-x-3">
              <HiCheckCircle className="w-6 h-6 text-green-300" />
              <span className="text-lg">Get certified and advance your career</span>
            </div>
          </div>
        </div>
        <div className="relative z-10">
          <p className="text-indigo-100 text-sm">
            © 2024 MyCourseBuddy. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
              <HiAcademicCap className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">MyCourseBuddy</h1>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 bg-white p-1 rounded-lg shadow-sm mb-8">
            <button
              onClick={() => {
                setIsLogin(true);
                setErrors({});
              }}
              className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-all ${
                isLogin
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setIsLogin(false);
                setErrors({});
              }}
              className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-all ${
                !isLogin
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {isLogin ? 'Welcome Back' : 'Create Your Account'}
              </h2>
              <p className="text-gray-600">
                {isLogin
                  ? 'Sign in to continue your learning journey'
                  : 'Start your learning journey today'}
              </p>
            </div>

            {/* Role Selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Your Role
              </label>
              <div className="grid grid-cols-1 gap-3">
                {roleOptions.map((role) => (
                  <button
                    key={role.value}
                    onClick={() => setSelectedRole(role.value)}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      selectedRole === role.value
                        ? `${getRoleColor(role.color)} border-current shadow-md`
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`p-2 rounded-lg ${
                          selectedRole === role.value
                            ? 'bg-white/20'
                            : 'bg-gray-100'
                        }`}
                      >
                        {role.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">{role.label}</div>
                        <div className="text-xs text-gray-500 mt-1">{role.description}</div>
                      </div>
                      {selectedRole === role.value && (
                        <HiCheckCircle className="w-5 h-5 flex-shrink-0" />
                      )}
                </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Login Form */}
            {isLogin ? (
              <div className="space-y-5">
                <Input
                  label="Email Address"
                  type="email"
                  value={loginData.email}
                  onChange={(e) => {
                    setLoginData({ ...loginData, email: e.target.value });
                    setErrors({ ...errors, email: '' });
                  }}
                  placeholder="Enter your email"
                  error={errors.email}
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginData.password}
                      onChange={(e) => {
                        setLoginData({ ...loginData, password: e.target.value });
                        setErrors({ ...errors, password: '' });
                      }}
                      placeholder="Enter your password"
                      className={`w-full px-3 py-2 pr-10 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${
                        errors.password ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <HiEyeOff className="w-5 h-5" />
                      ) : (
                        <HiEye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                    />
                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700">
                    Forgot password?
                  </a>
                </div>
                <Button
                  variant="primary"
                  onClick={handleLogin}
                  className="w-full flex items-center justify-center"
                  size="lg"
                >
                  Sign In
                  <HiArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            ) : (
              /* Register Form */
              <div className="space-y-5">
                <Input
                  label="Full Name"
                  value={registerData.name}
                  onChange={(e) => {
                    setRegisterData({ ...registerData, name: e.target.value });
                    setErrors({ ...errors, name: '' });
                  }}
                  placeholder="Enter your full name"
                  error={errors.name}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  value={registerData.email}
                  onChange={(e) => {
                    setRegisterData({ ...registerData, email: e.target.value });
                    setErrors({ ...errors, email: '' });
                  }}
                  placeholder="Enter your email"
                  error={errors.email}
                  required
                />
                <Input
                  label="Mobile Number"
                  type="tel"
                  value={registerData.mobileNumber}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, mobileNumber: e.target.value })
                  }
                  placeholder="+1 234 567 8900"
                />
                {selectedRole === USER_ROLES.STUDENT && (
                  <Input
                    label="College Name"
                    value={registerData.collegeName}
                    onChange={(e) =>
                      setRegisterData({ ...registerData, collegeName: e.target.value })
                    }
                    placeholder="Enter your college/university name"
                  />
                )}
                {selectedRole !== USER_ROLES.STUDENT && (
                  <Input
                    label="Company Name"
                    value={registerData.companyName}
                    onChange={(e) =>
                      setRegisterData({ ...registerData, companyName: e.target.value })
                    }
                    placeholder="Enter your company name"
                  />
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={registerData.password}
                      onChange={(e) => {
                        setRegisterData({ ...registerData, password: e.target.value });
                        setErrors({ ...errors, password: '' });
                      }}
                      placeholder="Create a password"
                      className={`w-full px-3 py-2 pr-10 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${
                        errors.password ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <HiEyeOff className="w-5 h-5" />
                      ) : (
                        <HiEye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={registerData.confirmPassword}
                      onChange={(e) => {
                        setRegisterData({ ...registerData, confirmPassword: e.target.value });
                        setErrors({ ...errors, confirmPassword: '' });
                      }}
                      placeholder="Confirm your password"
                      className={`w-full px-3 py-2 pr-10 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${
                        errors.confirmPassword ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? (
                        <HiEyeOff className="w-5 h-5" />
                      ) : (
                        <HiEye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
                  )}
                </div>
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    className="mt-1 w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                  />
                  <span className="ml-2 text-sm text-gray-600">
                    I agree to the{' '}
                    <a href="#" className="text-indigo-600 hover:text-indigo-700">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#" className="text-indigo-600 hover:text-indigo-700">
                      Privacy Policy
                    </a>
                  </span>
                </div>
                <Button
                  variant="primary"
                  onClick={handleRegister}
                  className="w-full flex items-center justify-center"
                  size="lg"
                >
                  Create Account
                  <HiArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            )}

            {/* Divider */}
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span className="ml-2">Google</span>
                </button>
                <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span className="ml-2">GitHub</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
