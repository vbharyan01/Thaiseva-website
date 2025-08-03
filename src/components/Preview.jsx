import React, { useEffect, useState } from "react";
import Iphone from "../assets/Landing-Img/Preview/iPhone-img.png";
import Img1 from "../assets/Landing-Img/Preview/img-1.png";
import Img2 from "../assets/Landing-Img/Preview/img-2.png";
import Img3 from "../assets/Landing-Img/Preview/img-3.png";
import Img4 from "../assets/Landing-Img/Preview/img-4.png";
import Img5 from "../assets/Landing-Img/Preview/img-5.png";
import Img6 from "../assets/Landing-Img/Preview/img-6.png";
import AppPreviewImg from "../assets/Landing-Img/Preview/app-previw.png";

const images = [Img1, Img2, Img3, Img4, Img5, Img6];

const Preview = () => {
  const [count, setCount] = useState(0);
  const [countTwo, setCountTwo] = useState(0);
  const [countThree, setCountThree] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount((prev) => (prev >= 150 ? 150 : prev + 5));
      setCountTwo((prev) => (prev >= 100 ? 100 : prev + 5));
      setCountThree((prev) => (prev >= 50 ? 50 : prev + 5));
    }, 100);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      {/* HEADER */}
      <div className="flex flex-col text-center items-center mt-24 px-4">
        <p className="text-3xl md:text-5xl font-extrabold tracking-tight relative inline-block text-black">
          <span className="relative z-10">
            <span className="text-[#FF8C00]">App</span>{" "}
            <span className="text-black">PREVIEW</span>
          </span>
          <i className="bi bi-dot text-[#FF8C00] text-[3.8rem] absolute -right-10 -top-6" />
        </p>

        <p
          className="mt-6 text-sm md:text-lg max-w-2xl leading-relaxed font-medium text-center"
          style={{ color: "rgba(105, 105, 105, 0.83)" }}
        >
          Improving your small business's growth through Thaisva app. It also helps to improve your customer service an
        </p>
      </div>

      {/* Static App Preview Image */}
      <div className="flex justify-center mt-10 mb-20 px-4">
        <img
          src={AppPreviewImg}
          alt="App Preview"
          className="w-full max-w-4xl object-contain rounded-xl shadow-md"
        />
      </div>

      {/* COUNTER SECTION */}
      <div className="previewBackImg group">
        <div className="bg-slate-900 bg-opacity-80 py-10 lg:h-[29rem]">
          <div className="grid grid-cols-12 px-4 md:px-10 gap-6 items-center">
            {/* Counter Cards */}
            <div className="col-span-6 sm:col-span-4 lg:col-span-2">
              <div className="bg-slate-800 text-white hover:bg-slate-700 p-4 h-40 w-full max-w-[10rem] mx-auto rounded-2xl flex flex-col justify-center items-center text-center">
                <p className="text-sm">PEOPLE USE</p>
                <p className="font-bold">THAISEVA</p>
                <p className="text-4xl mt-2 font-bold">{countThree}+</p>
              </div>
            </div>

            <div className="col-span-6 sm:col-span-4 lg:col-span-2">
              <div className="bg-slate-800 text-white hover:bg-slate-700 p-4 h-40 w-full max-w-[10rem] mx-auto rounded-2xl flex flex-col justify-center items-center text-center">
                <p className="text-sm">PEOPLE LIKE</p>
                <p className="font-bold">THAISEVA</p>
                <p className="text-4xl mt-2 font-bold">{countTwo}+</p>
              </div>
            </div>

            <div className="col-span-12 sm:col-span-4 lg:col-span-2">
              <div className="bg-slate-800 text-white hover:bg-slate-700 p-4 h-40 w-full max-w-[10rem] mx-auto rounded-2xl flex flex-col justify-center items-center text-center">
                <p className="text-sm">TOTAL</p>
                <p className="font-bold">DOWNLOADS</p>
                <p className="text-4xl mt-2 font-bold">{count}+</p>
              </div>
            </div>

            {/* iPhone Image (ENLARGED) */}
            <div className="col-span-12 lg:col-span-6 flex justify-center mt-[-40px] lg:mt-[-130px]">
              <img
                src={Iphone}
                alt="iPhone Preview"
                className="w-full max-w-[12rem] sm:max-w-[16rem] md:max-w-[20rem] lg:max-w-[24rem] xl:max-w-[26rem]"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Preview;
