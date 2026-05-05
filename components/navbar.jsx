 import React, { useState } from "react";
import doctor from "../assets/doctor.jpg";
import medical from "../assets/medical logo.jpg";
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";
 
 const Navbar = () => {
  const [open, setOpen] = useState(false);
   return (
     <div >
       {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md ">
        <div className="flex items-center gap-2">
          <img src={medical} alt="logo" className="h-15 w-15 object-contain" />
          <h1 className="text-xl font-bold text-gray-800">Medical Portal</h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-gray-700 font-medium ">
          <Link to="/LoginPage" className="hover:text-red-600 transition">Home</Link>
          <Link to="/chat" className="hover:text-red-600 transition">Chat</Link>
          <Link to="/About" className="hover:text-red-600 transition">About</Link>
          <Link to="/contact" className="hover:text-red-600 transition">Contact</Link>
        </div>

        {/* Mobile Menu Button */}
        <Menu size={28} className="md:hidden cursor-pointer" onClick={() => setOpen(!open)} />
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className=" flex flex-col justify-center items-center md:hidden bg-white px-6 py-4 shadow ">
          <Link to="/" className="block py-2">Home</Link>
          <Link to="/about" className="block py-2">About</Link>
          <Link to="/contact" className="block py-2">Contact</Link>
        </div>
      )}
     </div>
   )
 }
 
 export default Navbar
 
 