// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { MdVerified } from "react-icons/md";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "h-14" : "h-20"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto flex justify-between items-center h-full px-6 transition-all duration-300 ${
          isScrolled
            ? // ✅ brighter gradient + text-black
              "backdrop-blur-md bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 text-black"
            : // ✅ colorful glass effect + white text
              "backdrop-blur-lg bg-gradient-to-r from-blue-500/70 via-purple-500/70 to-indigo-500/70 text-white"
        } rounded-b-2xl shadow-lg`}
      >
        {/* ✅ Logo */}
        <Link to="/" className="flex items-center">
          <h1
            className={`font-extrabold tracking-wide transition-all duration-300 ${
              isScrolled ? "text-lg" : "text-2xl"
            }`}
          >
            Sagar{" "}
            <span
              className={`transition-colors duration-300 ${
                isScrolled ? "text-indigo-700" : "text-yellow-300"
              }`}
            >
              Marines
            </span>
          </h1>
        </Link>

        {/* ✅ Search Box */}
        <div className="flex-1 mx-6">
          <input
            type="text"
            placeholder="Search destination..."
            className={`w-full transition-all duration-300 ${
              isScrolled
                ? "py-1 px-3 text-sm bg-white/80"
                : "py-2 px-4 text-base bg-white/90"
            } rounded-full text-black placeholder-gray-600 focus:ring-2 focus:ring-yellow-300`}
          />
        </div>

        {/* ✅ Icons */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <MdVerified
              size={22}
              className={`drop-shadow-md ${
                isScrolled ? "text-indigo-700" : "text-yellow-300"
              }`}
            />
            <span
              className={`transition-all duration-300 ${
                isScrolled
                  ? "hidden md:inline text-sm text-black"
                  : "inline text-base text-white"
              }`}
            >
              On Time
            </span>
          </div>
          <FaUserCircle
            size={28}
            className={`transition-colors duration-300 ${
              isScrolled ? "text-black hover:text-indigo-700" : "text-white hover:text-yellow-500"
            }`}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
