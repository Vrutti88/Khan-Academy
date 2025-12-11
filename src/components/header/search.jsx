import React from "react";
import { Search } from "lucide-react";


function SearchBar() {
    return (
        <div className="flex flex-1 item-center justify-evenly gap-4">
            <div>
                <a className="text-[#1865f2] font-semibold hover:underline cursor-pointer">Explore ▼</a>
            </div>
            <div className="flex border-1 border-darkgray rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300 ">
                <Search className="text-[#1865f2] mr-2" />
                <input type="text" placeholder="Search" className="focus:outline-none text-[#1865f2] font-semibold placeholder-[#1865f2]" />
            </div>
        </div>
    )
}

export default SearchBar;