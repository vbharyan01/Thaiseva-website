import React from "react";
import Navbar from "./Navbar";
import googlePay from "../assets/Landing-Img/Home/google-pay.png";
import AppStore from "../assets/Landing-Img/Home/app-store.png";
import Iphone from "../assets/Landing-Img/Home/iPhone-Pro.png";
import WorkImg from "../assets/Landing-Img/Home/work-img.png";
import Underline from "../assets/Landing-Img/Home/underline.png";
import OrangeBlob from "../assets/Landing-Img/Home/orange-blob.png";
import Orange from "../assets/Landing-Img/Home/orange.png";
import backOrange from "../assets/Landing-Img/Home/backOrange.png";


// import Iphone from "../assets/Landing-Img/Home/work-img.png";
import "../components/backImg.css";
import Overview from "./Overview";
import Guide from "./Guide";
import Preview from "./Preview";
import User from "./User";
import Subscribe from "./Subscribe";
import Footer from "./Footer";
const Home = () => {
  return (
    <div className="bg-white overflow-x-hidden">
      <div className="backImg">
        <div className=" bg-slate-950  bg-opacity-80 ">
          <Navbar />
          <div className="px-10">
            <div className="grid grid-cols-12">
              <div className="lg:col-span-4 md:col-span-12 col-span-12 flex justify-center items-center">
                <div>
                  <div className="mt-16">
                    {/* Line 1: White */}
                    <p className="text-white text-[50px] leading-[100%] font-medium">
                      GET THIS APP FOR
                    </p>

                    {/* Line 2: Orange */}
                    <p className="text-[#FF9F2B] text-[50px] leading-[100%] font-medium">
                      FREE
                    </p>

                    {/* Underline */}
                    <img src={Underline} alt="Underline" className="mt-2 w-[150px] h-auto" />

                  </div>


                  <p className="text-white mt-10 text-lg md:text-xl font-light animate-fade-in transition-opacity duration-1000 ease-in-out">
                    Your all-in-one platform while exploring Thailand.
                  </p>

                  <div className="flex gap-6 mt-10">
                    <button>
                      <img
                        className="lg:h-[3.5rem] md:h-[3.2rem] h-14"
                        src={googlePay}
                        alt=""
                      />
                    </button>
                    <button>
                      <img
                        className="lg:h-[3.5rem] md:h-[3.2rem] h-14"
                        src={AppStore}
                        alt=""
                      />
                    </button>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8  md:col-span-12 col-span-12 ">
                <img
                  src={Iphone}
                  alt="iPhone Mockup"
                  className="w-full h-auto max-h-[32rem] object-contain mx-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>



      <div className="bg-white grid grid-cols-12 px-4 py-10 md:px-20 md:py-20 md:gap-14 relative">
        <div className="md:col-span-6 col-span-12 relative">
          {/* Orange Blob Background */}
          <img
            src={OrangeBlob}
            alt="Orange background blob"
            className="absolute top-[-4rem] left-[-5rem] w-[480px] md:w-[500px] -z-10 pointer-events-none"
          />

          {/* Phone Image */}
          <img
            src={WorkImg}
            alt="How Thaiseva works"
            className="w-full h-auto max-h-[24rem] object-contain rounded-2xl shadow-md shadow-yellow-500 relative z-10"
          />
        </div>




        <div className="md:col-span-6 col-span-12 md:mt-0 mt-10 relative">
          <div className="mb-6">
            <p className="text-[50px] leading-[100%] font-medium text-black relative inline-block">
              How <span className="text-[#FF9F2B]">Thaiseva</span> work
              <i className="bi bi-dot text-[#FF9F2B] text-[3.5rem] absolute -right-9 -top-4"></i>
            </p>
          </div>


          <p
            className="font-medium text-justify text-sm sm:text-base leading-relaxed mb-6"
            style={{ color: "rgba(63, 63, 63, 0.99)" }}
          >
            Our all-in-one app is your ultimate travel companion in Thailand! Effortlessly explore with seamless food ordering, room booking, transportation, as well as captivating sightseeing tours right at your fingertips. Beyond typical travel needs, we also provide essential local assistance for residents, covering everything from your business-related services, stay-related document support to home services and legal consulting. We've partnered with trusted local resources, integrating their services directly into our system to ensure you receive top-quality and reliable support throughout your journey.
          </p>

          {/* Video CTA Section */}
          <div className="lg:flex md:block mt-12 items-center gap-6">
            {/* Left Description */}
            <div className="font-bold relative mb-6 lg:mb-0">
              <p className="text-gray-700 font-bold text-lg">Watch shortly how this</p>

              {/* Wrapping 'app works' with background image */}
              <div className="relative inline-block w-fit">
                <img
                  src={Orange}
                  alt="Background blob"
                  className="absolute -top-2 -left-4 w-[130px] h-auto -z-10"
                />
                <p className="text-gray-700 font-bold text-lg">app works</p>
              </div>

              {/* Decorative Yellow Circles (unchanged) */}
              <div className="bg-yellow-200 h-10 w-10 rounded-3xl absolute top-0 -left-6 -z-10 border border-blue-200"></div>
              <div className="bg-yellow-200 h-10 w-10 rounded-3xl absolute top-1 left-2 -z-10"></div>
            </div>


            {/* Play Video Button */}
            <div className="flex gap-3 bg-black p-3 rounded-xl w-full md:w-60 justify-center items-center text-white shadow-md hover:shadow-lg transition duration-300">
              <i className="bi bi-play-circle-fill text-4xl"></i>
              <div>
                <p className="font-bold text-base">Watch the Video</p>
                <p className="text-sm text-gray-300">2:40 min</p>
              </div>
            </div>
          </div>
        </div>
      </div>



      <Overview />
      <Guide />
      <Preview />
      <User />
      <Subscribe />
      <Footer />
    </div>
  );
};

export default Home;
