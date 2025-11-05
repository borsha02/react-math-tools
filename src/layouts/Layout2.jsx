import React from "react";
import { Link } from "react-router-dom";

function Layout1({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
          <h1 className="text-2xl font-bold text-indigo-600">MyReactApp</h1>
          <nav className="flex space-x-6 text-gray-700 font-medium">
            <Link to="/" className="hover:text-indigo-600 transition">Home</Link>
            <Link to="/calculator" className="hover:text-indigo-600 transition">Calculator</Link>
            <Link to="/Scientific" className="hover:text-indigo-600 transition">Scientific-Calculator</Link>
            <Link to="/converter" className="hover:text-indigo-600 transition">Converter</Link>
            <Link to="/bmi" className="hover:text-indigo-600 transition">BMI</Link>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="flex flex-col items-center flex-grow mt-24 px-6 py-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-200 py-6 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} MyReactApp — Built with 💙 React & Tailwind
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Designed by <span className="text-indigo-400 font-semibold">Samsun Nahar Borsha</span>
        </p>
      </footer>
    </div>
  );
}

export default Layout1;
