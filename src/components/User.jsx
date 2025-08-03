import React, { useState } from "react";
import Users from "../assets/Landing-Img/users.png";
import FeedbackImg from "../assets/Landing-Img/Preview/feedback.png";



const faqData = [
  {
    question:
      "Is your tour company authorized to operate under TOUR AND TRAVEL BUSINESS?",
    answer: [
      "Yes, our tour company is fully licensed and registered under the required government regulations for the tour and travel business.",
      "We ensure compliance with all legal and safety standards.",
    ],
  },
  {
    question: "Can I book tours directly through the app?",
    answer: [
      "Absolutely! You can browse, customize, and book tours directly through the Thaiseva app.",
      "Our platform is user-friendly and offers real-time availability and secure payments.",
    ],
  },
  {
    question: "Do you provide custom travel packages?",
    answer: [
      "Yes, we specialize in creating tailor-made travel packages based on your preferences, dates, and budget.",
      "Our team works with local partners to give you the best experience possible.",
    ],
  },
  {
    question: "Do I need to create an account to use the app?",
    answer: [
      "Creating an account is recommended for booking and managing your tours efficiently.",
      "However, you can explore some features without an account.",
    ],
  },
];

const User = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="pt-20 pb-10">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-black relative inline-block">
          WHAT{" "}
          <span style={{ color: "rgba(255, 159, 43, 1)" }}>
            THAISEVA
          </span>{" "}
          USERS SAY
          <i
            className="bi bi-dot text-5xl absolute -left-9 -top-4"
            style={{ color: "rgba(255, 159, 43, 1)" }}
          ></i>
        </h2>

        <p
          className="mt-4 max-w-2xl mx-auto text-sm md:text-base font-medium text-center leading-relaxed"
          style={{ color: "rgba(105, 105, 105, 0.83)" }}
        >
          Highly a recommended platform for business travelers to download the mobile app to make their life easier with more options while staying in Thailand.    </p>
      </div>

      {/* Feedback Image Section */}
      <div className="flex justify-center mt-10 px-4">
        <img
          src={FeedbackImg}
          alt="User Feedback"
          className="w-full max-w-4xl object-contain rounded-xl shadow-md"
        />
      </div>


      {/* Testimonials - You can leave these as-is */}

      {/* FAQ Section */}
      <div id="faq" className="text-center mt-28 mb-10">
        <h2 className="text-3xl md:text-4xl font-semibold text-black relative inline-block">
          <span style={{ color: "rgba(255, 159, 43, 1)" }}>FREQUENTLY </span>
          ASKED QUESTION
          <i
            className="bi bi-dot text-5xl absolute -right-8 -top-4"
            style={{ color: "rgba(255, 159, 43, 1)" }}
          ></i>
        </h2>

        <p
          className="mt-4 max-w-2xl mx-auto text-sm md:text-base font-medium text-center leading-relaxed"
          style={{ color: "rgba(105, 105, 105, 0.83)" }}
        >
          Those common questions that was asked by mostly of our clients
        </p>
      </div>
      {/* Accordion FAQ */}
      <div className="max-w-4xl mx-auto px-6 md:px-0 divide-y divide-gray-300">
        {faqData.map((faq, index) => (
          <div key={index}>
            <button
              className="w-full flex justify-between items-center py-4 text-left text-lg font-medium text-black focus:outline-none"
              onClick={() => toggleFAQ(index)}
              aria-expanded={openIndex === index}
            >
              <span>{faq.question}</span>
              <i
                className={`bi ${openIndex === index ? "bi-chevron-up rotate-180" : "bi-chevron-down"
                  } text-2xl text-black transition-transform duration-300`}
              ></i>
            </button>

            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? "max-h-96 pb-4" : "max-h-0"
                }`}
            >
              <ul className="text-gray-700 list-disc pl-6 pr-2 space-y-2">
                {faq.answer.map((line, idx) => (
                  <li key={idx} className="text-base">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default User;
