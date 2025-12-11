import React from "react";
import { CopyrightIcon,TwitterIcon, InstagramIcon, FacebookIcon } from "lucide-react"

function FooterNote() {
    return (
        <div className="flex gap-10 item-center justify-evenly">
            <div className="flex flex-2 justify-center text-[#8295BA] text-xs gap-4">
                <div className="flex">
                <CopyrightIcon className="w-4 h-4 mr-2" />
                <p>2025 Khan Academy</p>
                </div>
                <a href=""></a>
                <a href="">Terms of use</a>
                <a href="">Privacy Policy</a>
                <a href="">Cookie Notice</a>
                <a href="">Accessibility Statement</a>
            </div>
            <div className="flex text-[#8295BA] flex-1 justify-center gap-5">
                <FacebookIcon/>
                <TwitterIcon />
                <InstagramIcon />
            </div>
        </div>
    )
}

export default FooterNote;