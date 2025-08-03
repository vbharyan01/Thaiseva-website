import React, { useState } from "react";
import AboutImg from "../../assets/AboutImg/about.png";

const faqData = [
  {
    question: "What services we provide ?",
    answers: [
      "Collaboration: We work together to achieve common goals.",
      "Communication: Open and clear communication is essential.",
      "Adaptability: We remain flexible to navigate challenges and changes.",
    ],
  },
  {
    question: "How can we book our own trip ?",
    answers: [
      "Depends on our expertise and resources.",
      "We offer a range of services tailored to client needs.",
      "It can vary from consulting to product development to support.",
    ],
  },
  {
    question: "How does local assistance work?",
    answers: [
      "Local team familiar with the area.",
      "Tailored support for community needs.",
      "Direct, accessible assistance.",
    ],
  },
  {
    question: "How can you book a car with one click?",
    answers: [
      "Quick booking interface in the app.",
      "Location-based smart suggestions.",
      "Seamless confirmation with a tap.",
    ],
  },
];

const AboutApp = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      {/* About Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6">
          <div>
            <img
              src={AboutImg}
              alt="About"
              className="w-auto h-[800px] md:h-[700px] lg:h-[750px] -mt-32 md:-mt-40  shadow-xl object-cover"
            />


          </div>
          <div>
            <h2 className="text-orange-500 text-2xl font-semibold mb-2">
              THAISEVA
            </h2>
            <h3 className="text-4xl text-gray-700 font-bold mb-2">
              ABOUT US
            </h3>
            <div className="w-42 h-1 bg-orange-500 mb-6 rounded-full"></div>
            <p className="text-gray-600 text-lg mb-4">
              Thaiseva is a TAT-certified ,licensed company in Thailand, dedicated to offering a complete service experience for business travelers and tourists. With multi-year expertise in the hospitality industry, our dedicated team provides comprehensive support to both clients and partners through a diverse range of services.

            </p>
            <p className="text-gray-600 text-lg">
              Thaiseva offers its own industry-leading mobile application, empowering users to seamlessly access a diverse range of services online while exploring Thailand. Through strong partnerships within our ecosystem, we've onboarded numerous trusted providers, ensuring a comprehensive array of top-tier services for food, hotels, transportation, and crucial local assistance for residents.
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="useAppBackImg">
        <div className="bg-slate-900 bg-opacity-80 py-16 px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-white">
            <div>
              <h2
                className="text-2xl font-semibold"
                style={{ color: "rgba(255, 159, 43, 1)" }}
              >
                THAISEVA
              </h2>

              <h3 className="text-4xl font-bold mt-2 capitalize">
                WHY YOU USE{" "}
                <span style={{ color: "rgba(255, 159, 43, 1)" }}>OUR SERVICE</span>
              </h3>

              <div
                className="h-1 mt-2 mb-6 rounded-full"
                style={{
                  width: "410px", // visually similar to w-92
                  backgroundColor: "rgba(255, 159, 43, 1)",
                }}
              ></div>

              <p className="text-lg leading-relaxed">
                As a trusted Thai tour operator with years of experience, we go beyond
                just planning trips — we deliver seamless, secure, and memorable travel
                experiences.
              </p>
            </div>


            <div>
              {faqData.map((item, index) => (
                <div key={index} className="border-b border-slate-600 py-4">
                  <button
                    className="flex justify-between items-center w-full text-left text-lg font-semibold focus:outline-none"
                    onClick={() => toggleAccordion(index)}
                  >
                    <span>{item.question}</span>
                    <i
                      className={`bi ${activeIndex === index
                        ? "bi-chevron-up"
                        : "bi-chevron-down"
                        }`}
                    ></i>
                  </button>
                  {activeIndex === index && (
                    <ul className="mt-3 space-y-2 text-base text-slate-200 pl-2">
                      {item.answers.map((answer, i) => (
                        <li key={i} className="hover:text-yellow-400 transition">
                          {answer}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutApp;
