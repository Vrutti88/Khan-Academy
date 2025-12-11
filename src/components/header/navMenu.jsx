import React from "react";
import { Routes,Route,Link } from 'react-router-dom'
import About from '../../pages/about.jsx'
import Contact from '../../pages/contact.jsx'
import Home from '../../pages/home.jsx'

function NavMenu() {
    return (
        <div className="flex flex-1 item-center justify-center gap-8">
            <a href="" className="font-bold">Donate ↗</a>
            <a href="" className="font-bold">Login</a>
            <button className="text-white">Sign Up</button>
        </div>
    )
}

export default NavMenu;