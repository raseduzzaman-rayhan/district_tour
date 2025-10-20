import { Search } from "lucide-react";
import React from "react";

const SearchBar = () => {
    return (
     <div className="relative">
            <input
              type="text"
              placeholder="Search your Destination..."
              className="px-4 py-2 pl-10 rounded-md bg-white/20 text-white placeholder-gray-200 focus:outline-none"
            />
            <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-300" />
          </div>
    );
};

export default SearchBar;
