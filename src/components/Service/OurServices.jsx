import React from "react";
import { GiCarWheel } from "react-icons/gi";
import { SiGoogleearthengine } from "react-icons/si";
import { FaCar } from "react-icons/fa";
import { SiCoronaengine } from "react-icons/si";
import { IoSettings } from "react-icons/io5";
import { MdDesignServices } from "react-icons/md";
import ServiceCard from "./ServiceCard";

const OurServices = () => {
  const icon1 = <GiCarWheel className="text-green-500 mx-auto" size={70} />;
  const icon2 = (
    <SiGoogleearthengine className="text-green-500 mx-auto" size={70} />
  );
  const icon3 = <FaCar className="text-green-500 mx-auto" size={70} />;
  const icon4 = <IoSettings className="text-green-500 mx-auto" size={70} />;
  const icon5 = <SiCoronaengine className="text-green-500 mx-auto" size={70} />;
  const icon6 = (
    <MdDesignServices className="text-green-500 mx-auto" size={70} />
  );

  const services = [
    { icon: icon1, title: "Tires & Wheels" },
    { icon: icon2, title: "Exhaust & System" },
    { icon: icon6, title: "Cars Maintenances" },
    { icon: icon4, title: "Brake Repairs" },
    { icon: icon3, title: "Body Services" },
    { icon: icon5, title: "Engine Services" },
  ];

  return (
    <section className="container pt-24">
      <div className="">
        <h1 className="font-bold text-4xl text-center">
          Our <span className="text-primary">Services</span>
        </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 gap-5">
        {services.map((s) => (
          <ServiceCard key={s.title} icon={s.icon} title={s.title} />
        ))}
      </div>
    </section>
  );
};

export default OurServices;
