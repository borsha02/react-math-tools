import React from "react";
import { Link } from "react-router-dom";
import Layout1 from "../layouts/Layout1";
import '../App.css';

function Home() {
  return (
    <Layout1>
      <div className="flex flex-col items-center text-center space-y-6">
        <h1 className="text-4xl font-bold">🎉 Welcome to My First React Project!</h1>
        <p className="text-lg">
          Explore my small projects built with <span className="font-semibold text-indigo-600">React + Tailwind CSS</span>.
        </p>
         <p className="text-lg">
          💡 What you can do here: <span className="font-semibold text-indigo-600"></span>
                   
                        <p>🧮 <span>Calculator – Quickly perform arithmetic operations with ease.</span></p>
                        <p>🧮 <span>Scientific-Calculator – Quickly perform Scientific operations with ease.</span></p>
                        <p>🔁 <span>Converter – Convert units and currencies in just a few clicks.</span></p>
                        <p>⚖️ <span>BMI Calculator – Check your body mass index instantly.</span></p>
                        <p>✨ <span>Learn React & Tailwind – See practical examples of components, layout and styling.</span></p>
                        <p>📚 <span>Experiment & Customize – Feel free to tweak and expand these projects.</span></p>
                        <p>🚀 <span>Get started: Click on any of the cards below to explore!</span></p>
                   
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            to="/calculator"
            className="bg-white shadow-md hover:shadow-lg transition rounded-2xl p-6 w-60 text-xl font-semibold text-indigo-700 border border-indigo-300 hover:bg-indigo-50"
          >
          🧮 Normal-Calculator
          </Link>

          <Link
            to="/Scientific"
            className="bg-white shadow-md hover:shadow-lg transition rounded-2xl p-6 w-60 text-xl font-semibold text-indigo-700 border border-indigo-300 hover:bg-indigo-50"
          >

          🧮Scientific-Calculator
          </Link>

          <Link
            to="/converter"
            className="bg-white shadow-md hover:shadow-lg transition rounded-2xl p-6 w-60 text-xl font-semibold text-indigo-700 border border-indigo-300 hover:bg-indigo-50"
          >

          🔁 Converter
          </Link>

          <Link
            to="/bmi"
            className="bg-white shadow-md hover:shadow-lg transition rounded-2xl p-6 w-60 text-xl font-semibold text-indigo-700 border border-indigo-300 hover:bg-indigo-50"
          >
            ⚖️ BMI Calculator
          </Link>

        </div>
      </div>
    </Layout1>
  );
}

export default Home;
