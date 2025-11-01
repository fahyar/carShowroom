import React from "react";

const ButtonPrimary = ({ className, children }) => {
  return (
    <button
      className={`py-1 px-4 rounded-md transition duration-200 ease-linear ${className}`}>
      {children}
    </button>
  );
};

export default ButtonPrimary;
