import React from "react";

function Logo() {
    return (
        <div className="flex items-center gap-2 cursor-pointer select-none">
            <img src="src/components/header/khan-academy-icon.svg" alt="" className="w-8 h-8 mr-2" />
            <span className="font-semibold text-xl">Khan Academy</span>
        </div>
    )
}

export default Logo;