import React from "react";

const Footer = () => {
  return (
    <footer className="mt-14 bg-secondary text-white">
      <div className="flex flex-col md:flex-row justify-between p-8 lg:px-28 md:px-16 px-5">
        <div className="w-full md:w-1/4">
          <h1 className="font-semibold text-2xl pb-4">Car Showroom</h1>
          <p className="mb-2 text-sm">lorem ipsum dolor sit amet</p>
        </div>

        <div>
          <h1 className="font-semibold text-xl pb-4 md:pt-0">pages Links</h1>
          <div className="flex flex-col gap-2 font-medium">
            <a className="hover:translate-x-3 transition duration-200 ease-linear">
              About Us
            </a>
            <a className="hover:translate-x-3 transition duration-200 ease-linear">
              Our Cars
            </a>
            <a className="hover:translate-x-3 transition duration-200 ease-linear">
              Services
            </a>
          </div>
        </div>

        <div>
          <h1 className="font-semibold text-xl pb-4 pt-5 md:pt-0">
            Used Car For Sale
          </h1>
          <div className="flex flex-col gap-2 font-medium">
            <a className="hover:translate-x-3 transition duration-200 ease-linear">
              Toyota Camry
            </a>
            <a className="hover:translate-x-3 transition duration-200 ease-linear">
              Chevrolet Corvette
            </a>
            <a className="hover:translate-x-3 transition duration-200 ease-linear">
              Volkswagen Golf
            </a>
            <a className="hover:translate-x-3 transition duration-200 ease-linear">
              Nissan Rogue
            </a>
          </div>
        </div>

        <div>
          <h1 className="font-semibold text-xl pb-4 pt-5 md:pt-0">
            Learn More
          </h1>
          <div className="flex flex-col gap-2 font-medium">
            <a className="hover:translate-x-3 transition duration-200 ease-linear">
              User Friendly
            </a>
            <a className="hover:translate-x-3 transition duration-200 ease-linear">
              Search Filter
            </a>
            <a className="hover:translate-x-3 transition duration-200 ease-linear">
              Secure Payment
            </a>
            <a className="hover:translate-x-3 transition duration-200 ease-linear">
              Geolocation Services
            </a>
          </div>
        </div>
      </div>

      <div>
        <p className="text-center py-4"></p>
      </div>
    </footer>
  );
};

export default Footer;
