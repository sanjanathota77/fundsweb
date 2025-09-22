import { Link } from "react-router-dom";
import { useState } from "react";
import {
  FaHome, FaMoneyCheckAlt, FaUserCircle, FaSignInAlt, FaCalendarAlt,
  FaUserPlus, FaInfoCircle, FaBalanceScale, FaUsers, FaChevronDown, FaBars, FaTimes
} from "react-icons/fa";

function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Function to close mobile menu on selection
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-gradient-to-r from-yellow-400 via-green-700 to-blue-900 p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <img src="/logo.png" alt="Logo" className="w-10 h-10" />
          <h1 className="text-3xl font-bold text-white tracking-wide">Chit Fund</h1>
        </div>

        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/" className="text-white flex items-center space-x-2 hover:text-pink-300 transition">
            <FaHome /> <span>Home</span>
          </Link>
          <Link to="/plans" className="text-white flex items-center space-x-2 hover:text-pink-300 transition">
            <FaMoneyCheckAlt /> <span>Plans</span>
          </Link>
          <Link to="/dashboard" className="text-white flex items-center space-x-2 hover:text-pink-300 transition">
            <FaUserCircle /> <span>Dashboard</span>
          </Link>
          <Link to="/events" className="text-white flex items-center space-x-2 hover:text-pink-300 transition">
            <FaCalendarAlt /> <span>Events</span>
          </Link>
          <div className="relative">
            <button 
              className="text-white flex items-center space-x-2 hover:text-pink-300 transition"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <FaChevronDown /> <span>Others</span>
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg overflow-hidden z-50">
                <Link to="/about" className="block px-4 py-2 text-gray-800 hover:bg-yellow-300 flex items-center">
                  <FaInfoCircle className="mr-2 text-blue-900" /> About Us
                </Link>
                <Link to="/rules" className="block px-4 py-2 text-gray-800 hover:bg-yellow-300 flex items-center">
                  <FaBalanceScale className="mr-2 text-green-700" /> Rules & Rights
                </Link>
                <Link to="/departments" className="block px-4 py-2 text-gray-800 hover:bg-yellow-300 flex items-center">
                  <FaUsers className="mr-2 text-pink-500" /> Dept. Heads
                </Link>
              </div>
            )}
          </div>
          <Link to="/login" className="bg-white text-green-700 hover:bg-green-200 px-4 py-2 rounded-full flex items-center space-x-2 transition">
            <FaSignInAlt /> <span>Login</span>
          </Link>
          <Link to="/signup" className="bg-white text-blue-900 hover:bg-blue-200 px-4 py-2 rounded-full flex items-center space-x-2 transition">
            <FaUserPlus /> <span>Sign Up</span>
          </Link>
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white text-2xl">
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="w-48 md:hidden bg-green-700 p-4 space-y-4 flex flex-col items-start">
          <Link to="/" onClick={closeMobileMenu} className="text-white flex items-center space-x-2 hover:text-yellow-300 transition">
            <FaHome /> <span>Home</span>
          </Link>
          <Link to="/plans" onClick={closeMobileMenu} className="text-white flex items-center space-x-2 hover:text-yellow-300 transition">
            <FaMoneyCheckAlt /> <span>Plans</span>
          </Link>
          <Link to="/dashboard" onClick={closeMobileMenu} className="text-white flex items-center space-x-2 hover:text-yellow-300 transition">
            <FaUserCircle /> <span>Dashboard</span>
          </Link>
          <Link to="/events" onClick={closeMobileMenu} className="text-white flex items-center space-x-2 hover:text-yellow-300 transition">
            <FaCalendarAlt /> <span>Events</span>
          </Link>
          <Link to="/about" onClick={closeMobileMenu} className="text-white flex items-center space-x-2 hover:text-yellow-300 transition">
            <FaInfoCircle /> <span>About Us</span>
          </Link>
          <Link to="/rules" onClick={closeMobileMenu} className="text-white flex items-center space-x-2 hover:text-yellow-300 transition">
            <FaBalanceScale /> <span>Rules & Rights</span>
          </Link>
          <Link to="/departments" onClick={closeMobileMenu} className="text-white flex items-center space-x-2 hover:text-yellow-300 transition">
            <FaUsers /> <span>Dept. Heads</span>
          </Link>
          <Link to="/login" onClick={closeMobileMenu} className="bg-white text-green-700 hover:bg-green-200 px-4 py-2 rounded-full flex items-center space-x-2 transition">
            <FaSignInAlt /> <span>Login</span>
          </Link>
          <Link to="/signup" onClick={closeMobileMenu} className="bg-white text-blue-900 hover:bg-blue-200 px-4 py-2 rounded-full flex items-center space-x-2 transition">
            <FaUserPlus /> <span>Sign Up</span>
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
