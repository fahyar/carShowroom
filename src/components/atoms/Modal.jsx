import { React, useState } from "react";

//design pop up modal for sign in form and other
const Modal = ({ title, className, children, ...props }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isClosing, setIsClosing] = useState(true);

  if (!isOpen) return null;

  const handleCloseModal = () => {
    setIsClosing(false);
    setTimeout(() => {
      setIs;
    }, 300);
  };

  //prevent

  return (
    <div className="fixed inset-0 flex items-center pt-7 justify-center sm:p-6 overflow-y-auto backdrop-blur-[2px] z-50 ">
      <div
        className={`relative bg-primary w-full max-w-md p-8 rounded-xl shadow-2xl max-h-min sm:p-8 transition-all ease-out ${className}`}>
        <button
          onClick={() => setIsOpen(false)}
          className="absolute mr-1 top-4 right-4 text-gray-600 hover:text-gray-900 transition-colors"
          type="button"
          aria-label="close modal">
          {/* This is an SVG icon for a clean "X" */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-xl font-bold text-center sm:text-3xl ">
            {title}
          </h1>
        </div>
        <div {...props}>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
