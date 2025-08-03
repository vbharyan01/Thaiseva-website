import React from "react";
import AppStore from "../assets/Landing-Img/Home/app-store.png";
import googlePay from "../assets/Landing-Img/Home/google-pay.png";
import ThaiSevaApp from "../assets/Landing-Img/Preview/thaisevaApp.png";

const Subscribe = () => {
  return (
    <>
      {/* Newsletter Section */}
      <div className="previewBackImg pb-16 px-4 pt-16">
        <div className="text-center">
          <p className="md:text-4xl text-3xl text-white font-semibold">
            Subscribe to Our
            <span
              className="font-semibold"
              style={{ color: "rgba(255, 159, 43, 1)" }}
            >
              {" "}Newsletter{" "}
            </span>
          </p>
          <p className="mt-4 max-w-xl mx-auto text-sm md:text-base font-medium text-white">
            Improving your small business's growth through the THAISEVA app.
          </p>
        </div>

        {/* Email Form */}
        <div className="flex flex-col sm:flex-row items-center justify-center mt-10 px-4">
          <input
            type="email"
            className="p-3 w-full sm:w-[40rem] text-black bg-white text-base sm:text-lg border border-gray-300 rounded-none sm:rounded-l-md sm:rounded-r-none focus:outline-none"
            placeholder="Enter your email"
          />
          <button
            className="px-8 py-3 w-full sm:w-auto text-white font-semibold text-base sm:text-lg border border-l-0 border-gray-300 rounded-none sm:rounded-r-md sm:rounded-l-none"
            style={{ backgroundColor: "rgba(255, 159, 43, 1)" }}
          >
            Subscribe
          </button>
        </div>
      </div>

      {/* App Download Section */}
      <div className="text-center pt-20 pb-10 px-4 bg-white">
        <p className="md:text-4xl text-3xl font-semibold relative text-black inline-block">
          <i className="bi bi-dot text-orange-500 text-5xl absolute -left-16 -top-3"></i>
          DOWNLOAD <span className="text-black">THAISEVA APP</span> TODAY!
        </p>
        <p className="mt-4 text-gray-700 max-w-xl mx-auto">
          THAISEVA application is available to download both on iOS App Store and Google Play.
          Customers can simply download and sign in using their credentials.
          It is a secured system where your data privacy is guaranteed to be safe.
        </p>
      </div>

      {/* Store Cards */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16 px-6 pb-20">
        {/* App Store */}
        <div className="text-center">
          <img src={ThaiSevaApp} alt="ThaiSeva App" className="h-24 mx-auto mb-4" />
          <img src={AppStore} alt="App Store" className="mx-auto h-12" />
          <div className="flex justify-center items-center text-orange-500 mt-4 gap-1">
            {[...Array(5)].map((_, i) => (
              <i key={i} className="bi bi-star-fill"></i>
            ))}
            <p className="text-black text-sm ml-2">(305)</p>
          </div>
          <p className="text-black text-base mt-1">Rating 4.2</p>
        </div>

        {/* Google Play */}
        <div className="text-center mt-10 sm:mt-0">
          <img src={ThaiSevaApp} alt="ThaiSeva App" className="h-24 mx-auto mb-4" />
          <img src={googlePay} alt="Google Play" className="mx-auto h-12" />
          <div className="flex justify-center items-center text-orange-500 mt-4 gap-1">
            {[...Array(5)].map((_, i) => (
              <i key={i} className="bi bi-star-fill"></i>
            ))}
            <p className="text-black text-sm ml-2">(395)</p>
          </div>
          <p className="text-black text-base mt-1">Rating 4.8</p>
        </div>
      </div>
    </>
  );
};

export default Subscribe;
