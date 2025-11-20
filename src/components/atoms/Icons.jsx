import React from "react";

const Icons = ({ icon, className, ...props }) => {
  return (
    <div className={`w-full ${className}`} {...props}>
      {icon}
    </div>
  );
};

export default Icons;
