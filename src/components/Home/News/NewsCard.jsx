import React from "react";
import BoldCard from "../../atoms/BoldCard";

const NewsCard = ({ id, img, desc }) => {
  return (
    <BoldCard className="h-[400px]" key={id}>
      <img src={img} alt="img" />
      <h3 className="font-semibold text-lg p-2">{desc}</h3>
    </BoldCard>
  );
};

export default NewsCard;
