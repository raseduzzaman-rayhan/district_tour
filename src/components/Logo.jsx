import React from "react";
import logo from "../assets/logo.png";

const Logo = () => {
    return (
        <div className="flex items-center justify-center">
            <img
                src={logo}
                alt="TravelGuru Logo"
                className="w-24 sm:w-28 md:w-32 object-contain"
                loading="lazy"
            />
        </div>
    );
};

export default Logo;
