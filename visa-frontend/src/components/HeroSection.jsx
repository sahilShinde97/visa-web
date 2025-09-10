// src/components/HeroSection.jsx
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight animate-fadeInUp">
          Apply for Visas Online{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
            Easily & Securely
          </span>
        </h1>

        <p className="text-base md:text-lg mb-8 text-gray-700 max-w-2xl mx-auto animate-fadeIn delay-200">
          Complete your visa applications online in minutes. Fast, safe, and reliable.
        </p>

        <Link
          to="/countries"
          className="inline-block px-8 py-4 rounded-xl text-lg font-semibold text-white shadow-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition transform hover:scale-105 animate-fadeIn delay-400"
        >
          🌍 Explore Countries
        </Link>
      </div>

      {/* Floating Illustration */}
      <div className="absolute bottom-0 right-0 w-1/2 opacity-30 animate-float">
        <img src="/hero-illustration.png" alt="Travel Illustration" />
      </div>

      {/* Decorative Gradient Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl animate-blob"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl animate-blob delay-2000"></div>
    </section>
  );
}
