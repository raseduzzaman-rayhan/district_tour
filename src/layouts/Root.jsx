import React from 'react';
import { AtSign, Facebook, Lock } from 'lucide-react';

const Root = () => {
    return (
        <div>

            <div className="w-full max-w-lg bg-white p-8 sm:p-12 rounded-2xl shadow-xl">
                <h2 className="text-3xl font-bold mb-8 text-gray-800">Create an account</h2>

                <form className="space-y-6">
                    {/* First Name */}
                    <div>
                        <input
                            type="text"
                            name="firstName"
                            placeholder="First Name"
                            required
                        />
                    </div>

                    {/* Last Name */}
                    <div>
                        <input
                            type="text"
                            name="lastName"
                            placeholder="Last Name"
                        />
                    </div>

                    {/* Username or Email */}
                    <div className="relative">
                        <input
                            type="email"
                            name="email"
                            placeholder="Username or Email"
                        />
                        <AtSign className="absolute right-0 top-1/2 -mt-2.5 h-5 w-5 text-gray-400 pointer-events-none" />
                    </div>

                    {/* Password */}
                    <div className="relative">
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                        />
                        <Lock className="absolute right-0 top-1/2 -mt-2.5 h-5 w-5 text-gray-400 pointer-events-none" />
                    </div>

                    {/* Confirm Password */}
                    <div className="relative">
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                        />
                        <Lock className="absolute right-0 top-1/2 -mt-2.5 h-5 w-5 text-gray-400 pointer-events-none" />
                    </div>

                    {/* {error && (
                            <p className="text-sm text-red-500 text-center font-medium mt-3">{error}</p>
                        )} */}

                    {/* Create Account Button */}
                    <button
                        type="submit"
                        className={` bg-orange-500 hover:bg-orange-600 text-white mt-8`}

                    >
                        {/* {loading ? 'Creating Account...' : 'Create an account'} */}
                    </button>
                </form>

                <p className="text-center text-sm mt-4 text-gray-600">
                    Already have an account?{' '}
                    <a
                        href="#"
                        // onClick={() => navigate('Login')}
                        className="text-orange-500 font-semibold hover:text-orange-600 transition"
                    >
                        Login
                    </a>
                </p>

                {/* OR Divider */}
                <div className="flex items-center my-8">
                    <hr className="flex-grow border-t border-gray-300" />
                    <span className="mx-4 text-gray-500 text-sm font-light">Or</span>
                    <hr className="flex-grow border-t border-gray-300" />
                </div>

                {/* Social Login Buttons */}
                <div className="space-y-4">
                    <button

                        className={` border border-gray-300 text-gray-700 flex items-center justify-center hover:bg-gray-50`}
                    >
                        <Facebook className="w-5 h-5 mr-3 text-blue-600" />
                        Continue with Facebook
                    </button>
                    <button

                        className={` border border-gray-300 text-gray-700 flex items-center justify-center hover:bg-gray-50`}
                    >
                        {/* Using a simple SVG for Google icon mock-up */}
                        <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M22.56 12.02c0-.75-.06-1.5-.18-2.22H12v4.19h5.92c-.26 1.34-1.03 2.47-2.11 3.23v2.73h3.5c2.04-1.88 3.22-4.66 3.22-8.13z" fill="#4285F4" />
                            <path d="M12 23c3.31 0 6.07-1.09 8.09-2.96l-3.5-2.73c-.97.65-2.23 1.04-4.59 1.04-3.56 0-6.57-2.35-7.65-5.54h-3.69v2.85C3.39 20.37 7.21 23 12 23z" fill="#34A853" />
                            <path d="M4.35 12c0-1.19.2-2.34.57-3.41h-4.26V7.08C1.59 8.95 2.5 10.45 4.35 12z" fill="#FBBC04" />
                            <path d="M12 4.97c1.78 0 3.39.61 4.67 1.83l3.12-3.12C18.06 1.76 15.22.97 12 .97c-4.79 0-8.61 2.63-10.27 6.11l3.69 2.85c1.08-3.19 4.09-5.54 7.65-5.54z" fill="#EA4335" />
                        </svg>
                        Continue with Google
                    </button>
                </div>
            </div>
        </div>

    );
};

export default Root;