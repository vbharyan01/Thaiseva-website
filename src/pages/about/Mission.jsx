import React from "react";
import MissionImg from "../../assets/AboutImg/mission.png";
import MissionImgTwo from "../../assets/AboutImg/mission-2.png";

const Mission = () => {
  return (
    <>
      <div className="bg-white py-12 px-4 md:px-10">
        {/* OUR MISSION */}
        <div className="grid grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 col-span-12 space-y-4">
            <p
              className="font-semibold text-2xl tracking-wide"
              style={{ color: "rgba(255, 159, 43, 1)" }}
            >
              THAISEVA
            </p>
            <h2 className="md:text-4xl text-3xl text-gray-800 font-bold mt-2 capitalize">
              OUR MISSION STATEMENT
            </h2>
            <div
              className="border-b-4 rounded-xl w-10/4 max-w-md my-3"
              style={{ borderColor: "rgba(255, 159, 43, 1)" }}
            ></div>
            <div className="text-lg space-y-5 text-gray-700 font-medium leading-relaxed">
              <p>
                As a dedicated Thailand tour service operator, our mission is to
                empower travelers and travel agents — especially our valued
                partners across the globe — with seamless access to Thailand’s
                best experiences. Through our integrated mobile platform and
                on-ground support team, we provide easy booking, real-time
                assistance, and reliable local services. We aim to grow together
                with our partners by delivering exceptional value in both B2B and
                B2C travel solutions.
              </p>
              <p>
                By blending technology with authentic local expertise, we strive
                to become the most trusted travel service partner for discovering
                the true essence of Thailand.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6 col-span-12">
            <img
              src={MissionImg}
              alt="Mission visual"
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>

        {/* OUR PHILOSOPHY */}
        <div className="grid grid-cols-12 gap-8 items-center mt-20">
          <div className="lg:col-span-6 hidden lg:block">
            <img
              src={MissionImgTwo}
              alt="Philosophy visual"
              className="w-full rounded-xl shadow-lg"
            />
          </div>
          <div className="lg:col-span-6 col-span-12 space-y-4">
            <p
              className="font-semibold text-2xl tracking-wide"
              style={{ color: "rgba(255, 159, 43, 1)" }}
            >
              THAISEVA
            </p>
            <h2 className="md:text-4xl text-3xl text-gray-800 font-bold mt-2 capitalize">
              OUR PHILOS
              <span className="relative inline-block">
                <span className="z-10 relative">OPHY</span>
                <span
                  className="absolute -bottom-1 left-0 h-1 w-[420%] rounded-xl z-0"
                  style={{ backgroundColor: "rgba(255, 159, 43, 1)" }}
                ></span>
              </span>
            </h2>
            <div className="text-lg space-y-5 text-gray-700 font-medium leading-relaxed">
              <p>
                We believe wellness is not a luxury—it’s a lifestyle. Our
                philosophy blends the wisdom of Thai traditions with personalized
                care to create meaningful, healing experiences for our clients.
              </p>
              <p>
                Our mobile platform is designed to make bookings smooth,
                flexible, and accessible from anywhere. Reliability at Every Step
                – From booking to travel completion, we are committed to
                supporting our clients. We don’t just book trips — we build
                confidence in travel.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6 lg:hidden block mt-6 col-span-12">
            <img
              src={MissionImgTwo}
              alt="Philosophy visual"
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Mission;