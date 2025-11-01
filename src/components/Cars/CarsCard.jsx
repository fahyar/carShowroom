import React from "react";
import ButtonPrimary from "../atoms/ButtonPrimary";

const CarsCard = ({ id, img, name, price }) => {
  return (
    <div
      className="border-2 border-secondary bg-slate-100 text-black rounded-xl mb-2 cursor-pointer"
      key={id}>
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
    </div>
  );
};

export default CarsCard;
