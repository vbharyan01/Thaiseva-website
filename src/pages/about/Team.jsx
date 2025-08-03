import React from "react";
import TeamOne from "../../assets/AboutImg/Team-1.png";
import TeamTwo from "../../assets/AboutImg/Team-2.png";
import TeamThree from "../../assets/AboutImg/Team-3.png";
import WorkImg from "../../assets/AboutImg/work.png";

const teamMembers = [
  {
    name: "Luna Smith",
    role: "Lead Strategist",
    description:
      "Luna brings over a decade of experience in digital wellness strategy. She's passionate about creating tech that heals and empowers.",
    image: TeamOne,
  },
  {
    name: "Mika Sharma",
    role: "Product Designer",
    description:
      "Mika leads our design efforts, ensuring that ThaiSeva is as intuitive and calming as the therapies we offer.",
    image: TeamThree,
  },
  {
    name: "Joy Patel",
    role: "Developer & Tech Lead",
    description:
      "Joy drives the backend architecture and app performance, ensuring seamless service across devices.",
    image: TeamTwo,
  },
];

const Team = () => {
  return (
    <>
      {/* TEAM SECTION */}
      <div className="teamBackImg relative">
        <div className="bg-slate-900 bg-opacity-70 absolute inset-0 -z-10 h-full w-full"></div>
        <div className="z-10 px-4 md:px-8">
          <div className="text-center text-white pt-20">
            <p className="md:text-4xl text-3xl font-semibold">
              MEET OUR <span className="text-orange-500">TEAM</span>
            </p>
            <div className="flex justify-center">
              <p className="m-6 text-slate-300 text-lg italic max-w-2xl">
                With the industry experienced team members, we are committed with our services & support to reach our clients throughout their access. 
              </p>
            </div>
          </div>

          {/* Team Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-16">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="rounded-xl overflow-hidden shadow-2xl bg-white">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-[380px] object-cover"
                />
                <div className="p-6">
                  <p className="text-xl font-bold text-gray-900">{member.name}</p>
                  <p className="text-orange-500 font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 pb-10">
            <div className="h-3 w-3 rounded-full bg-slate-300" />
            <div className="h-3 w-3 rounded-full bg-slate-300" />
            <div className="h-3 w-6 rounded-lg bg-orange-300" />
            <div className="h-3 w-3 rounded-full bg-slate-300" />
            <div className="h-3 w-3 rounded-full bg-slate-300" />
          </div>
        </div>
      </div>

      {/* WORK WITH US SECTION */}
      <div className="bg-white pb-16 px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-10 items-center">
          <div>
            <img src={WorkImg} alt="Work with ThaiSeva" className="rounded-xl shadow-lg w-full h-auto" />
          </div>
          <div>
            <p className="text-orange-500 font-semibold text-2xl">THAISEVA</p>
            <p className="md:text-4xl text-3xl text-gray-800 font-bold mt-3 capitalize">
              WORK WITH US
            </p>
            <div className="border-b-[3px] rounded-xl border-orange-500 md:w-80 w-[10rem] my-2" />
            <div className="text-lg space-y-4 mt-10 text-gray-700 leading-relaxed">
              <p>
                We are always looking for passionate individuals who believe in wellness,
                technology, and meaningful impact. Whether you're a developer, therapist, designer, or
                strategist — ThaiSeva offers a space to grow and thrive.
              </p>
              <p>
                Join us in shaping the future of well-being and digital service in India and beyond.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Team;
