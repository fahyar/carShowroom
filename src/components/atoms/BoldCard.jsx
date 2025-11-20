import React from "react";

const BoldCard = ({ children, img, name, className }) => {
  return (
    <div
      className={`border-2 border-secondary bg-slate-200 text-black rounded-2xl mb-2 ${className}`}>
      {children}
    </div>
  );
};

export default BoldCard;
