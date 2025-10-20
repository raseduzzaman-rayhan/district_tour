import React from "react";
import { NavLink } from "react-router";

const Register = () => {
    return (

        <div className="border border-gray-300 rounded-md max-w-md w-full p-10">
            {/* Heading */}
            <h1 className="text-2xl font-bold text-gray-900 mb-5">
                Create an account
            </h1>

            <form className="flex flex-col space-y-3">
                <input
                    id="firstName"
                    type="text"
                    placeholder="First Name"
                    className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                />
                <input
                    id="lastName"
                    type="text"
                    placeholder="Last Name"
                    className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                />
                <input
                    id="usernameEmail"
                    type="text"
                    placeholder="Username or Email"
                    className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                />
                <input
                    id="password"
                    type="password"
                    placeholder="Passowrd"
                    className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                />
                <input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm Passowrd"
                    className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                />
                <button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium text-[16px] rounded-sm py-3 transition-all duration-200"
                >
                    Create an account
                </button>
            </form>

            <p className="text-center text-sm text-gray-700 mt-6">
                Already have an account?{" "}

                <NavLink
                    to="/login"
                    className="text-orange-500 font-normal hover:text-orange-600 hover:underline"
                >
                    Login
                </NavLink>
            </p>
        </div>

    );
};

export default Register;
