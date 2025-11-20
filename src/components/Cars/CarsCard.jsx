import React from "react";
import ButtonPrimary from "../atoms/ButtonPrimary";
import BoldCard from "../atoms/BoldCard";

const CarsCard = ({ id, img, name, price }) => {
  return (
    <BoldCard className="cursor-pointer" key={id}>
      <img src={img} alt="img" />

      <h1 className="font-bold text-xl pl-5 text-primary">{name}</h1>

      <p className="pl-5 pb-4">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit.
      </p>

      <div className=" flex justify-between px-6 pb-2">
        <h3 className="font-semibold text-xl">{price}</h3>
        <ButtonPrimary className="bg-secondary text-white text-base md:text-lg md:px-3  hover:bg-primary">
          Book Now
        </ButtonPrimary>
      </div>
    </BoldCard>
  );
};

export default CarsCard;
