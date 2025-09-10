// src/components/Footer.jsx
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white py-10 mt-16 rounded-t-2xl shadow-xl">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-extrabold tracking-wide">
            Sagar <span className="text-yellow-300">Marines</span>
          </h2>
          <p className="mt-3 text-gray-200 text-sm leading-relaxed">
            Simplifying your visa process with trusted guidance, 
            faster approvals, and 24/7 support.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-200">
            <li><Link to="/" className="hover:text-yellow-300 transition">Home</Link></li>
            <li><Link to="/countries" className="hover:text-yellow-300 transition">Visa Services</Link></li>
            <li><Link to="/dashboard" className="hover:text-yellow-300 transition">Dashboard</Link></li>
            <li><Link to="/payment/sample" className="hover:text-yellow-300 transition">Payments</Link></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Connect with Us</h3>
          <div className="flex gap-4">
            <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-yellow-300 hover:text-black transition">
              <FaFacebookF size={18} />
            </a>
            <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-yellow-300 hover:text-black transition">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-yellow-300 hover:text-black transition">
              <FaLinkedinIn size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-white/20 pt-4 text-center text-sm text-gray-200">
        &copy; {new Date().getFullYear()} Sagar Marines. All rights reserved.
      </div>
    </footer>
  );
}
