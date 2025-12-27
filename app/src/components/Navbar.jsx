import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-orange-600 via-white to-green-600 shadow-md py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
        {/* Logo / App Name */}
        <h1 className="text-2xl font-bold text-green-900 tracking-wide">
          MGNREGA Portal
        </h1>

        {/* Navigation Links */}
        <ul className="flex space-x-6 text-lg font-medium">
          <li>
            <Link
              to="/"
              className="text-gray-800 hover:text-orange-600 transition-all duration-300"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="text-gray-800 hover:text-orange-600 transition-all duration-300"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/login"
              className="text-gray-800 hover:text-orange-600 transition-all duration-300"
            >
              Login
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard"
              className="text-gray-800 hover:text-orange-600 transition-all duration-300"
            >
              Dashboard
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
