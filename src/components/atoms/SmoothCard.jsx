import React from "react";

const SmoothCard = ({ children, id, name, className }) => {
  return (
    <div
      className={`text-center p-8 space-y-4 bg-slate-100 hover:bg-secondary hover:text-white transition duration-200 ease-in-out rounded-md cursor-pointer ${className}`}>
      {children}
    </div>
  );
};

export default SmoothCard;
