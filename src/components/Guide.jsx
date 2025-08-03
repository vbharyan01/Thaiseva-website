import React from "react";
import "../components/backImg.css";
import img1 from "../assets/Landing-Img/guide/img-1.png";
import img2 from "../assets/Landing-Img/guide/img-2.png";
import img3 from "../assets/Landing-Img/guide/img-3.png";
import img4 from "../assets/Landing-Img/guide/img-4.png";

const guideData = [
  {
    number: "01",
    title: "Local Assistance Agents",
    desc: "Our Local Assistance is your personal concierge in Thailand. Whether you are facing an unexpected challenge or a resident needing help with everyday life, instantly connect with vetted professionals to assist you with services for your business , for your local ordering services Experience unparalleled convenience and get the support you need, precisely when you need it. We empower you with trusted, on-demand local support.",
    img: img1,
    bgClass: "guideBackImg1",
    reverse: false,
    aos: "fade-right",
  },
  {
    number: "02",
    title: "Easy Food Ordering",
    desc: "Experience the best of Thai & international cuisine with our app, making food ordering and restarurant dining out effortless for everyone in Thailand. Business travelers and tourists can easily discover and order from a wide array of local restaurants, enjoying convenient delivery directly to their location, saving precious time. For residents, it's the simplest way to explore and enjoy local flavors. Our restaurant partners gain a powerful platform to promote their unique dishes and manage their sales through a dedicated portal, ensuring a thriving culinary connection for all.",
    img: img2,
    bgClass: "guideBackImg2",
    reverse: true,
    aos: "fade-left",
  },
  {
    number: "03",
    title: "Fast Room Booking",
    desc: "Our mobile app simplifies finding your perfect stay in Thailand. Business travelers can effortlessly book accommodations tailored to their needs, while tourists and locals seeking stay can explore a wide variety of options.",
    img: img3,
    bgClass: "guideBackImg3",
    reverse: false,
    aos: "fade-right",
  },
  {
    number: "04",
    title: "Transportation booking with sightseeing packages",
    desc: "Our app provides seamless transportation solutions across Thailand, including convenient pick-up/drop-off services and curated sightseeing tours to enhance your exploration. Business travelers and tourists can easily arrange reliable transport, while local residents benefit from efficient options for daily commutes or special outings. For those preferring to drive themselves, our unique feature offers guidance and assistance with the process of obtaining or verifying their local driving permits, making self-drive travel in Thailand significantly easier.",
    img: img4,
    bgClass: "guideBackImg4",
    reverse: true,
    aos: "fade-left",
  },
];

const Guide = () => {
  return (
    <div className="bg-white pt-10">
      {/* Header */}
      <div className="text-center items-center pt-10 pb-6" data-aos="fade-up">
        <p className="text-3xl md:text-4xl font-bold tracking-wide text-black leading-tight flex flex-col items-center">
          <span className="relative inline-block">
            <i className="bi bi-dot text-[3.8rem] text-[#FF8C00] absolute -top-6 left-[-8%]"></i>
            GET YOUR BEST COMPANION
          </span>
          <span className="mt-2">THAISEVA PLATFORM</span>
        </p>

        {/* Updated Style with consistent font and gray background */}
        <div className="flex justify-center mt-6 px-4">
          <p
            className="font-medium text-sm sm:text-base md:text-base leading-relaxed px-10 py-3 rounded-md md:max-w-[700px] lg:max-w-[750px] text-center"
            style={{ color: "rgba(105, 105, 105, 0.83)" }}
          >
            Our platform has been designed to assist our clients with the immediate response for their services and each activity is being monitored closely to ensure a quality of service.
          </p>
        </div>
      </div>

      {/* Guide Sections */}
      <div className="grid grid-cols-12 gap-0 text-white mx-6 md:mx-10 lg:mx-20">
        {guideData.map((item, index) => (
          <React.Fragment key={index}>
            {item.reverse ? (
              <>
                {/* Text First */}
                <div
                  className={`col-span-12 md:col-span-6 lg:col-span-6 ${item.bgClass} p-8 lg:p-12 flex flex-col justify-center`}
                  data-aos={item.aos}
                >
                  <p className="text-5xl text-slate-700 font-semibold">{item.number}</p>
                  <p className="my-4 text-2xl md:text-3xl font-semibold">{item.title}</p>
                  <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
                {/* Image */}
                <div
                  className="col-span-12 md:col-span-6 lg:col-span-6"
                  data-aos="zoom-in"
                >
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                </div>
              </>
            ) : (
              <>
                {/* Image */}
                <div
                  className="col-span-12 md:col-span-6 lg:col-span-6"
                  data-aos="zoom-in"
                >
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                </div>
                {/* Text */}
                <div
                  className={`col-span-12 md:col-span-6 lg:col-span-6 ${item.bgClass} p-8 lg:p-12 flex flex-col justify-center`}
                  data-aos={item.aos}
                >
                  <p className="text-5xl text-slate-700 font-semibold">{item.number}</p>
                  <p className="my-4 text-2xl md:text-3xl font-semibold">{item.title}</p>
                  <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Guide;
