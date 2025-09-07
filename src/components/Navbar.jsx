import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // lightweight icons

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/dashboard", label: "Dashboard" },
    { path: "/apply", label: "Apply" },
    { path: "/login", label: "Login" },
  ];

  return (
    <nav className="bg-purple-800 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <Link to="/" className="font-bold text-xl tracking-wide">
          StaySync
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`hover:text-gray-200 transition ${
                location.pathname === link.path ? "underline font-semibold" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Highlighted CTA */}
          <Link to="/signup">
            <button className="ml-4 px-4 py-2 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition">
              Sign Up
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-purple-800 text-white px-4 pb-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block hover:text-gray-200 transition ${
                location.pathname === link.path ? "underline font-semibold" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/signup">
            <button
              onClick={() => setIsOpen(false)}
              className="w-full mt-2 px-4 py-2 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition"
            >
              Sign Up
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
}
