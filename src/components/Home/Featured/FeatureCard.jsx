import React from "react";
import BoldCard from "../../atoms/BoldCard";

const FeatureCard = ({ id, img, name, price }) => {
  return (
    <BoldCard
      className="cursor-pointer hover:scale-95 hover:bg-slate-200 transition duration ease-linear "
      key={id}>
      <div>
        <img src={img} alt="img" className="rounded-t-xl w-full" />
      </div>
      <div className="flex flex-col justify-center items-center">
        <h1 className="font-semibold text-xl text-primary pt-2">{name}</h1>
        <div className="flex gap-10 pt-2">
          <h2 className="font-medium text-lg">Starting at ${price}</h2>
        </div>
      </div>
    </BoldCard>
  );
};

export default FeatureCard;
