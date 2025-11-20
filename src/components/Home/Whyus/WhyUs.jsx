import React from "react";

import { FaUsers, FaShippingFast } from "react-icons/fa";
import WhyUsCard from "./WhyUsCard";
import { SiWebmoney } from "react-icons/si";

const WhyUs = () => {
  const icon1 = <SiWebmoney className="text-green-500 mx-auto" size={100} />;
  const icon2 = <FaUsers className="text-green-500 mx-auto" size={48} />;
  const icon3 = <FaShippingFast className="text-green-500 mx-auto" size={48} />;
  const icon4 = <FaShippingFast className="text-green-500 mx-auto" size={48} />;

  return (
    <div className="flex flex-col justify-center container md:mt-16 py-10">
      <h1 className="font-bold text-4xl text-center">
        Why choose us{" "}
        <span className="text-primary ">The best car showroom?</span>
      </h1>

      <p className="text-center">lorem ipsum dolor sit amet contestectur sit</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 mt-10 gap-5">
        <WhyUsCard icon={icon1} title="Financing options" />
        <WhyUsCard icon={icon2} title="Satisfied Customers" />
        <WhyUsCard icon={icon3} title="Fast & Easy Booking" />
        <WhyUsCard icon={icon4} title="Continous Services" />
      </div>
    </div>
  );
};

export default WhyUs;
