import React from 'react'
import { Moon, Sun } from "lucide-react";
import { Routes,Route } from 'react-router';
import { NavLink ,Link } from "react-router-dom";

const Nav = ({ darkMode, setDarkMode }) => {
  return (
  <nav className="h-24 border-b border-gray-300 px-8 flex items-center justify-between">
      <Link to="/"><h1 className="text-4xl social-icon1 font-semibold">
        Home
      </h1></Link>

      <div className="flex items-center gap-10 text-xl font-semibold">
        <NavLink to="/blogs" className=  {({ isActive }) => isActive ? "text-red-500 social-icon1": "social-icon1"}>Blogs</NavLink>
        <NavLink to="/projects" className=  {({ isActive }) => isActive ? "text-red-500 social-icon1": "social-icon1"}>Projects</NavLink>
        <NavLink to="/resume" className=  {({ isActive }) => isActive ? "text-red-500 social-icon1": "social-icon1"}>Resume</NavLink>
        <div class="hover:underline">Courses</div>
        <div class="hover:underline">Talks</div>

       {/* <button className="text-2xl">☀</button>*/}
       <button onClick={() => { console.log("clicked"); setDarkMode(!darkMode);}}> {darkMode ? <Sun class="social-icon" /> : <Moon class="social-icon" />} </button> 
        
      </div>
    </nav>
  )
}

export default Nav