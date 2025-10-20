import React from "react";
import { FaCalendarAlt } from "react-icons/fa";

const BookingForm = () => {
    return (
        <div className="bg-white w-full max-w-sm rounded-lg shadow-md p-6">
            {/* Origin */}
            <div className="mb-4">
                <label className="block text-gray-600 text-sm mb-1">Origin</label>
                <div className="bg-gray-100 text-gray-900 font-semibold rounded-md py-3 px-4">
                    Dhaka
                </div>
            </div>

            {/* Destination */}
            <div className="mb-4">
                <label className="block text-gray-600 text-sm mb-1">Destination</label>
                <div className="bg-gray-100 text-gray-900 font-semibold rounded-md py-3 px-4">
                    Cox’s Bazar
                </div>
            </div>

            {/* Date Selection */}
            <div className="grid grid-cols-2 gap-3 mb-5">
                {/* From */}
                <div>
                    <label className="block text-gray-600 text-sm mb-1">From</label>
                    <div className="flex items-center justify-between bg-gray-100 rounded-md py-3 px-4">
                        <span className="text-gray-800 font-medium">01/09</span>
                        <FaCalendarAlt className="text-gray-500 text-lg" />
                    </div>
                </div>

                {/* To */}
                <div>
                    <label className="block text-gray-600 text-sm mb-1">To</label>
                    <div className="flex items-center justify-between bg-gray-100 rounded-md py-3 px-4">
                        <span className="text-gray-800 font-medium">12/09</span>
                        <FaCalendarAlt className="text-gray-500 text-lg" />
                    </div>
                </div>
            </div>

            {/* Button */}
            <button className="w-full bg-orange-500 hover:bg-orange-600 text-black font-medium py-3 rounded-md transition-all duration-200">
                Start Booking
            </button>
        </div>
    );
};

export default BookingForm;
