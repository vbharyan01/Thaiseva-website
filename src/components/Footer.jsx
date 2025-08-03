import React from 'react';
import Logo from "../assets/Landing-Img/Home/logo.png";
import whatsapp from "../assets/Landing-Img/whatsapp-icon.png";
import facebook from "../assets/Landing-Img/facebook.png";
import instagram from "../assets/Landing-Img/instagram.png";
import AppStore from "../assets/Landing-Img/Home/app-store.png";
import googlePay from "../assets/Landing-Img/Home/google-pay.png";
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand Info */}
        <div className="flex flex-col items-start justify-start self-start">
          <div className="-mt-6 sm:-mt-11">
            <img src={Logo} alt="Thaiseva Logo" className="w-48 sm:w-60 h-auto object-contain" />
          </div>
          <p className="text-lg ml-2 sm:ml-6 mt-4">
            <i className="bi bi-envelope-at-fill"></i> thaiseva@gmail.com
          </p>
          <p className="text-lg mt-2 ml-2 sm:ml-6">
            <i className="bi bi-phone-fill"></i> +66 7209169866
          </p>
        </div>

        {/* Company Links */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Company</h2>
          <ul className="space-y-2 text-lg text-gray-300">
            <li>
              <Link to="/about" className="hover:text-yellow-400 cursor-pointer">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-yellow-400 cursor-pointer">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/service" className="hover:text-yellow-400 cursor-pointer">
                Services
              </Link>
            </li>
          </ul>
        </div>


        {/* Support Links */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Support</h2>
          <ul className="space-y-2 text-lg text-gray-300">
            <li>
              <Link to="/#faq" className="hover:text-yellow-400 cursor-pointer">
                FAQs
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-yellow-400 cursor-pointer">
                Help
              </Link>
            </li>
            <li>
              <Link to="/service" className="hover:text-yellow-400 cursor-pointer">
                Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>
        {/* Social + CTA */}
        <div className="text-center sm:text-left">
          <div className="flex justify-center sm:justify-start space-x-4 mb-6">
            <img src={whatsapp} alt="WhatsApp" className="w-6 h-6 hover:scale-110 transition" />
            <img src={instagram} alt="Instagram" className="w-6 h-6 hover:scale-110 transition" />
            <img src={facebook} alt="Facebook" className="w-6 h-6 hover:scale-110 transition" />
          </div>

          <p className="text-lg font-semibold mb-3">Let's try out!</p>

          <div className="flex flex-col items-center sm:items-start space-y-3">
            <button>
              <img src={AppStore} alt="App Store" className="w-32 hover:opacity-80 transition" />
            </button>
            <button>
              <img src={googlePay} alt="Google Play" className="w-32 hover:opacity-80 transition" />
            </button>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 py-6 border-t border-gray-700 text-sm sm:text-base">
        © 2024 Thaiseva. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
