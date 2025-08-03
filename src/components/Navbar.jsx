import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/Landing-Img/Home/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { path: "/", label: "Home" },
    { path: "/service", label: "Services" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="w-full bg-transparent z-50">
      <div className="w-full px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-start">
          <img
            src={Logo}
            alt="Thaiseva Logo"
            className="h-[100px] w-auto object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-8 items-center text-base font-medium text-white">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.path}
                className="hover:text-yellow-400 transition duration-200"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/get-app"
              className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold rounded-full px-5 py-2 transition-all duration-300"
            >
              Get App
            </Link>
          </li>
        </ul>

        {/* Mobile Hamburger Icon */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-3xl text-white focus:outline-none"
        >
          <i className="bi bi-list"></i>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden bg-black bg-opacity-90 px-6 py-4 space-y-4">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block text-white font-medium hover:text-yellow-400"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/get-app"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-yellow-400 hover:bg-yellow-300 text-black font-semibold rounded-full px-5 py-2 transition-all duration-300"
          >
            Get App
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
