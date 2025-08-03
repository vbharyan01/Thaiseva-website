import React from "react";
import Navbar from "../../components/Navbar";
import googlePay from "../../assets/Landing-Img/Home/google-pay.png";
import AppStore from "../../assets/Landing-Img/Home/app-store.png";
import Iphone from "../../assets/Landing-Img/Home/iPhone-Pro.png";
import WorkImg from "../../assets/Landing-Img/Home/work-img.png";
import Work from "../../assets/Landing-Img/guide/img-1.png";
import LocalIcon from "../../assets/ServicesImg/local.png";
import FoodIcon from "../../assets/ServicesImg/food.png";
import RoomIcon from "../../assets/ServicesImg/room.png";
import TravelIcon from "../../assets/ServicesImg/travel.png";
import T2TTravel from "../../assets/ServicesImg/t2t_travel.png";
import T2TFood from "../../assets/ServicesImg/t2t_food.png";
import T2TRoom from "../../assets/ServicesImg/t2t_room.png";
import T2TCar from "../../assets/ServicesImg/t2t_car.png";
import Footer from "../../components/Footer";




const Service = () => {
  return (
    <>
      <div className="overflow-x-hidden font-sans">
        <div className="backImg">
          <div className="bg-slate-950 bg-opacity-130">
            <Navbar />

            {/* Main Service Block */}
            <div className="bg-white grid grid-cols-12 px-6 py-16 md:px-20 md:gap-14">
              <div className="md:col-span-6 col-span-12">
                <img
                  src={WorkImg}
                  alt=""
                  className="w-full md:h-[24rem] rounded-2xl shadow-lg"
                />
              </div>
              <div className="md:col-span-6 col-span-12 mt-10 md:mt-0">
                <h2 className="text-5xl font-extrabold text-gray-900 mb-4 border-b-4 w-fit pb-1">
                  SERVICES
                </h2>
                <p className="text-gray-700 text-lg font-medium leading-relaxed mt-4">
                  Thaiseva offers comprehensive client services, both offline via our Bangkok ground staff  and online through our mobile app. Our app is specifically designed to provide business travelers and group of tourist with customized support throughout their stay in Thailand.
                </p>
                <p className="text-gray-700 text-lg font-medium leading-relaxed mt-2">
                  Our app is comprehensively designed to provide a range of essential services, including room booking, sightseeing tours, and transportation services  We also offer exclusive private services to cater to our clients' unique needs.
                </p>
              </div>
            </div>
            {/* Thaiseva Services Section */}
            <div
              className="pt-16 pb-28"
              style={{ backgroundColor: "rgba(255, 245, 233, 1)" }}
            >
              <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-800 mb-12">
                What Kind Of Services Thaiseva Provide
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-6 md:px-10 lg:px-20">
                {
                  [
                    {
                      iconSrc: LocalIcon,
                      title: "Local assistance",
                      color: "bg-purple-200",
                      description:
                        "Our local assistance will help you with the local requests and assistance while you are exploring different services in Thailand.",
                    },
                    {
                      iconSrc: FoodIcon,
                      title: "Food Ordering",
                      color: "bg-orange-200",
                      description:
                        "We are partnered with local food partners to bring the best user experience to our clients through a food ordering feature and a partnered model for managing restaurants with increased business revenue. We offer both food ordering and fine-dine booking.",
                    },
                    {
                      iconSrc: RoomIcon,
                      title: "Room Booking",
                      color: "bg-blue-200",
                      description:
                        "Clients can easily book rooms of different types through our platform. Notifications are sent based on room availability. Our transparent and user-friendly payment modes let users pay at their convenience.",
                    },
                    {
                      iconSrc: TravelIcon,
                      title: "Travel and Sightseeing",
                      color: "bg-green-200",
                      description:
                        "As a tour operator, we provide the best sightseeing packages via our listed partners. Clients can tailor their programs through our staff anytime. We also offer comprehensive transportation services including airport pickups and city-to-city travel.",
                    },
                  ].map((card, index) => (
                    <div
                      key={index}
                      className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
                    >
                      <img
                        src={card.iconSrc}
                        alt={card.title}
                        className="w-14 h-14 mx-auto mb-4 object-contain rounded-full"
                      />

                      <h3 className="font-semibold text-lg text-slate-700">{card.title}</h3>
                      <p className="text-sm text-slate-600 mt-3">{card.description}</p>
                    </div>
                  ))}
              </div>
            </div>


            {/* How It Works Section */}
            <div className="bg-white grid grid-cols-12 px-6 py-20 md:px-20 md:gap-14">
              <div className="md:col-span-6 col-span-12">
                <img
                  src={Work}
                  alt=""
                  className="w-full md:h-[24rem] rounded-2xl shadow-md"
                />
              </div>
              <div className="md:col-span-6 col-span-12 mt-10 md:mt-0">
                <h2 className="text-4xl font-bold text-gray-900 mb-3 leading-snug">
                  HOW LOCAL ASSISTANCE <br /> SERVICE WORK
                </h2>
                <div className="h-1 w-80 bg-slate-300 rounded-full mb-6"></div>

                <p className="text-gray-700 text-lg font-medium leading-relaxed">
                  Our app's Local Assistance feature connects you directly with our dedicated agents online who is there to respond to your request . This personalized service allows you to effortlessly select from a wide array of support options available on our platform. All services are managed by our team in backend who monitors each case real-time, ensuring you receive timely notifications. Beyond messaging, we also offer calling services for more information or doubts, providing comprehensive support tailored to your needs.

                </p>
              </div>
            </div>

            {/* About T2T Section */}
            <div className="bg-white grid grid-cols-12 px-6 py-20 md:px-20 md:gap-14">
              <div className="md:col-span-6 col-span-12 mt-10 md:mt-0">
                <h2 className="text-4xl font-bold text-gray-900 mb-3">
                  PARTNERS ON BOARD
                </h2>
                <div className="h-1 w-80 bg-slate-300 rounded-full mb-6"></div>

                <p className="text-gray-700 text-lg font-medium leading-relaxed">
                  At Thaiseva, we believe in providing a truly comprehensive experience. That's why we've built a robust network of trusted local partners across Thailand. This collaboration enables us to offer you a full spectrum of services, seamlessly integrated: from delightful food deliveries and reliable transportation to comfortable hotel bookings and enriching sightseeing tours. Beyond travel, our partners also provide crucial local assistance, including legal entity setup, expert consulting, home services, real estate guidance, and efficient pick-up/drop-off. Together, we ensure every aspect of your stay and local needs is covered with unparalleled quality and convenience.

                  Our combined expertise ensures you receive comprehensive, reliable support for every need, making your Thailand experience truly seamless.

                </p>
              </div>
              <div className="md:col-span-6 col-span-12">
                <img
                  src={WorkImg}
                  alt=""
                  className="w-full md:h-[24rem] rounded-2xl shadow-md"
                />
              </div>
            </div>

            {/* T2T Services */}
            {/* T2T Services */}
            <div className="bg-white py-16">
              <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-800 mb-12">
                What Kind Of Services T2T World Provide
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6 md:px-10 lg:px-20">
                {[
                  {
                    iconSrc: T2TTravel,
                    title: "Travel Package",
                    description:
                      "Improving your small business's growth through Onir app. It also helps to improve your customer service and travel experience across Thailand.",
                  },
                  {
                    iconSrc: T2TFood,
                    title: "Food",
                    description:
                      "Enjoy curated dining options, local street food, and quick delivery—straight from our local partners with quality assurance.",
                  },
                  {
                    iconSrc: T2TRoom,
                    title: "Room",
                    description:
                      "Book verified stays with ease, from luxury hotels to budget rooms. Enjoy transparent pricing and instant confirmation.",
                  },
                  {
                    iconSrc: T2TCar,
                    title: "Travel",
                    description:
                      "Reliable transportation services including rentals, chauffeur drives, and inter-city travel options tailored to your itinerary.",
                  },
                ].map((card, index) => (
                  <div
                    key={index}
                    className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow duration-200"
                  >
                    <img
                      src={card.iconSrc}
                      alt={card.title}
                      className="w-14 h-14 mx-auto mb-4 object-contain"
                    />
                    <h3 className="font-semibold text-lg text-gray-800 capitalize">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-2">{card.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Get App Section */}
            <div className="px-10 py-16" style={{ backgroundColor: "rgba(255, 245, 233, 1)" }}>
              <div className="grid grid-cols-12">
                <div className="lg:col-span-4 md:col-span-12 col-span-12 flex justify-center items-center">
                  <div>
                    <h2 className="text-4xl  text-black leading-snug">
                      GET THIS APP FOR <br />
                      <span className="text-orange-500">FREE</span>
                    </h2>
                    <p className="text-black mt-6 font-medium">
                      Your all-in-one platform while exploring Thailand.
                    </p>
                    <div className="flex gap-6 mt-8">
                      <button>
                        <img className="h-14" src={googlePay} alt="Google Play" />
                      </button>
                      <button>
                        <img className="h-14" src={AppStore} alt="App Store" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-8 md:col-span-12 col-span-12 mt-10 lg:mt-0">
                  <img
                    src={Iphone}
                    alt="iPhone"
                    className="w-full h-[32rem] object-contain"
                  />
                </div>

              </div>
            </div>
            <Footer />


          </div>
        </div>
      </div>
    </>
  );
};

export default Service;
