import React from "react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
    return (
        <nav className="w-full py-6">
            <div className="max-w-6xl mx-auto flex justify-end items-center space-x-12 px-6">
                {/* Menu Links */}
                <ul className="flex items-center space-x-12 text-md font-medium text-black">
                    <NavLink to="/" className="hover:hover:text-yellow-500 transition-colors cursor-pointer">Home</NavLink>
                    <NavLink to="/" className="hover:hover:text-yellow-500 transition-colors cursor-pointer">Destination</NavLink>
                    <NavLink to="/" className="hover:hover:text-yellow-500 transition-colors cursor-pointer">Blog</NavLink>
                    <NavLink to="/" className="hover:hover:text-yellow-500 transition-colors cursor-pointer">My Bookings</NavLink>
                </ul>

                {/* Login Button */}
                <Link to="/login">
                    <button className="bg-yellow-500 text-black font-medium px-8 py-2 rounded-md hover:bg-yellow-600 transition-all duration-200">
                        Login
                    </button>
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
