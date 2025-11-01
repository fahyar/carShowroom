import React from "react";
import { GiCarWheel } from "react-icons/gi";
import { SiGoogleearthengine } from "react-icons/si";
import { FaCar } from "react-icons/fa";
import { SiCoronaengine } from "react-icons/si";
import { IoSettings } from "react-icons/io5";
import { MdDesignServices } from "react-icons/md";
import ServiceCard from "./ServiceCard";

const OurServices = () => {
  const icon1 = <GiCarWheel className="text-green-500 mx-auto" size={50} />;
  const icon2 = (
    <SiGoogleearthengine className="text-green-500 mx-auto" size={50} />
  );
  const icon3 = <FaCar className="text-green-500 mx-auto" size={50} />;
  const icon4 = <IoSettings className="text-green-500 mx-auto" size={50} />;
  const icon5 = <SiCoronaengine className="text-green-500 mx-auto" size={50} />;
  const icon6 = (
    <MdDesignServices className="text-green-500 mx-auto" size={50} />
  );

  return (
    <section className="container pt-24">
      <div className="">
        <h1 className="font-bold text-4xl text-center">
          Our <span className="text-primary">Services</span>
        </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 gap-5">
        <ServiceCard icon={icon1} title="Tires & Wheels" />
        <ServiceCard icon={icon2} title="Exhaust & System" />
        <ServiceCard icon={icon6} title="Cars Maintenances" />
        <ServiceCard icon={icon4} title="Brake Repairs" />
        <ServiceCard icon={icon3} title="Body Services" />
        <ServiceCard icon={icon5} title="Engine Services" />
      </div>
    </section>
  );
};

export default OurServices;
