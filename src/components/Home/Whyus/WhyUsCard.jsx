import React from "react";
import SmoothCard from "../../atoms/SmoothCard";
import Icons from "../../atoms/Icons";

const WhyUsCard = ({ icon, title }) => {
  return (
    <SmoothCard className="">
      <Icons icon={icon} />
      <h1 className="text-primary text-3xl font-bold">{title}</h1>
      <p className="text-sm">Lorem ipsum dolor sit amet </p>
    </SmoothCard>
  );
};

export default WhyUsCard;
