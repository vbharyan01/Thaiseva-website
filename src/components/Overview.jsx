import React from "react";
import "../components/backImg.css";
import img1 from "../assets/Landing-Img/About/img-1.png";
import img2 from "../assets/Landing-Img/About/img-2.png";
import img3 from "../assets/Landing-Img/About/img-3.png";
import LockIcon from "../assets/Landing-Img/About/lock.png";
import TabIcon from "../assets/Landing-Img/About/tab.png";
import TimerIcon from "../assets/Landing-Img/About/timer.png";

const Overview = () => {
  return (
    <>
      <div className="overviewBackImg">
        <div className="bg-slate-900 bg-opacity-80 w-full">
          {/* Header */}
          <div className="flex flex-col text-center items-center text-white py-20 px-4 sm:px-6">
            <p className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide">
              <i className="bi bi-dot text-orange-500 text-5xl sm:text-6xl"></i>
              WHY CHOOSING <span className="text-white">THAISEVA</span>
            </p>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl">
              Improving your user experience while exploring your services in Thailand through our ALL IN ONE mobile app.
            </p>
          </div>

          {/* Card Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 px-4 sm:px-6 pb-16 sm:pb-24">
            {[
              {
                img: img1,
                title: "Partner across the country",
                icon: TabIcon,
                desc: "Explore Thailand with us — your local tour expert, backed by trusted partners in hotels, food dining, and unforgettable experiences while traveling.",
              },
              {
                img: img2,
                title: "Local assistance & services booking to accomodate you",
                icon: TimerIcon,
                desc: "With a team of local support across Thailand, we ensure real-time support and services platform to help you fulfill your needs.",
              },
              {
                img: img3,
                title: "Secured & Payment flexibility",
                icon: LockIcon,
                desc: "Our mobile app is built with strong security and 24/7 monitoring. We offer flexible payment options, accepting both online and offline modes.",
              },
            ].map((card, index) => (
              <div
                key={index}
                className="relative group transition duration-300 transform hover:-translate-y-2 hover:scale-105"
              >
                {/* Background Image */}
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-[320px] sm:h-[360px] md:h-[400px] object-cover rounded-2xl shadow-xl group-hover:brightness-75 transition-all duration-500"
                />

                {/* Floating White Content Box */}
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 bg-white text-black rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md transition-all duration-500 min-h-[180px] flex flex-col justify-start">
                  {/* Icon + Title Row */}
                  <div className="flex items-start gap-3">
                    <img
                      src={card.icon}
                      alt="icon"
                      className={`w-[24px] h-[24px] sm:w-[26px] sm:h-[26px] object-contain ${index === 1 ? "mt-1" : "mt-[2px]"}`}
                    />
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold">
                      {card.title}
                    </h3>
                  </div>
                  {/* Description */}
                  <p className="mt-3 sm:mt-4 text-slate-700 font-medium text-sm sm:text-base leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Overview;
