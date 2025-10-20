import React from "react";
import { NavLink } from "react-router";

const Login = () => {
    return (
        <div className="border border-gray-300 rounded-md max-w-md w-full p-10">
            {/* Heading */}
            <h1 className="text-2xl font-bold text-gray-900 mb-5">Login</h1>

            <form className="flex flex-col space-y-3">
                {/* Username or Email */}
                <div>
                    <input
                        id="username"
                        type="text"
                        className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                        placeholder="Username or Email"
                    />
                </div>

                {/* Password */}
                <div>
                    <input
                        id="password"
                        type="password"
                        className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                        placeholder="Passowrd"
                    />
                </div>

                {/* Remember & Forgot Password */}
                <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center space-x-2 text-gray-700">
                        <input
                            type="checkbox"
                            className="h-4 w-4 border border-gray-500 rounded-sm accent-orange-400"
                        />
                        <span>Remember Me</span>
                    </label>

                    <button
                        type="button"
                        className="text-orange-500 hover:text-orange-600 font-normal text-sm hover:underline cursor-pointer"
                    >
                        Forgot Password
                    </button>
                </div>

                {/* Login Button */}
                <button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium text-[16px] rounded-sm py-3 transition-all duration-200"
                >
                    Login
                </button>
            </form>

            {/* Register Link */}
            <p className="text-center text-sm text-gray-700 mt-6">
                Don’t have an account?{" "}
                <NavLink
                    to="/register"
                    className="text-orange-500 font-medium hover:text-orange-600 hover:underline"
                >
                    Create an account
                </NavLink>
            </p>
        </div>

    );
};

export default Login;
