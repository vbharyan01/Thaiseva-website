import React from "react";
import Navbar from "../../components/Navbar";
import { Link } from "react-router-dom";
import AboutApp from "./AboutApp";
import Mission from "./Mission";
import Team from "./Team";
import Footer from "../../components/Footer";

const About = () => {
  return (
    <div className="aboutImg min-h-screen w-full">
      <div className="bg-slate-950 bg-opacity-90 text-white">
        <Navbar />
        <div className="flex flex-col items-center justify-center text-center py-24 px-4 sm:px-6 md:px-12 lg:px-20">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 relative">
            <span style={{ color: "rgba(255, 159, 43, 1)" }}>ABOUT</span>{" "}
            <span className="text-white relative inline-block">
              US
              <i className="bi bi-dot text-orange-500 text-5xl absolute -top-7 -right-5"></i>
            </span>
          </h1>



          <p className="max-w-2xl text-sm sm:text-base md:text-lg italic uppercase text-gray-400 mb-8">
            WE ARE A THAI LAND TOUR COMPANY , AUTHORIZED UNDER TOURISM AUTHORITY OF THAILAND - WE ARE NOT LIMITED TO TOUR SERVICES ONLY BUT ALSO A RELIABLE PLATFORM TO PROVIDE YOU WITH THE SERVICES TO MAKE YOUR TRAVEL EASIER.
          </p>
        </div>
      </div>

      <AboutApp />
      <Mission />
      <Team />
      <Footer />
    </div>
  );
};

export default About;
