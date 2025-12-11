import React from "react";

function Links() {
    return (
        <div className="flex item-center flex-col justify-evenly text-white p-5">
            <div className="flex item-center justify-evenly">
                <div className="flex flex-1/3 flex-col justify-start align-center text-xl text-[#8295BA] pl-20">
                    <p>Our mission is to provide a free, world-class education to anyone, anywhere.</p>
                    <br />
                    <p>Khan Academy is a 501(c)(3) nonprofit organization. <a>Donate</a> or <a href="">volunteer</a> today!</p>
                </div>
                <div className="flex flex-2/3 justify-center text-xs gap-15 text-left">
                    <ul>
                        <li className="mb-3">About</li>
                        <li className="mb-3">News</li>
                        <li className="mb-3">Impact</li>
                        <li className="mb-3">Our Team</li>
                        <li className="mb-3">Our Interns</li>
                        <li className="mb-3">Our Leadership</li>
                        <li className="mb-3">Our Supporters</li>
                        <li className="mb-3">Careers</li>
                        <li className="mb-3">Internships</li>
                    </ul>
                    <ul>
                        <li className="mb-3">Contact</li>
                        <li className="mb-3">Support</li>
                        <li className="mb-3">Share your story</li>
                        <li className="mb-3">Press</li>
                        <li className="mb-3">Download our app</li>
                    </ul>
                    <ul>
                        <li className="mb-3">Math (NCERT)</li>
                        <li className="mb-3">Math (Bridge - NCERT)</li>
                        <li className="mb-3">Science (Bridge)</li>
                        <li className="mb-3">Science (NCERT)</li>
                        <li className="mb-3">Math (Bridge - Maharashtra)</li>
                        <li className="mb-3">Math (Maharashtra)</li>
                        <li className="mb-3">Science (Maharashtra)</li>
                        <li className="mb-3">All boards</li>
                        <li className="mb-3">Explore more</li>
                        <li className="mb-3">Khan for Educators</li>
                    </ul>
                </div>
            </div>
            <div>
                <p className="flex pl-20 text-xs">
                    <span className="text-[#8295BA] mr-3">Language</span>
                    <span>English ▼</span>
                </p>
                <p className="flex pl-20 text-xs">
                    <span className="text-[#8295BA] mr-3">Country</span>
                    <ul className="flex gap-3">
                        <li>🇺🇸 U.S.</li>
                        <li>🇮🇳 India</li>
                        <li>🇲🇽 Mexico</li>
                        <li>🇧🇷 Brazil</li>
                    </ul>
                </p>
            </div>
        </div>
    )
}

export default Links;