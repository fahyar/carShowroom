import React from "react";
import img_hero from "../../../assets/image/hero.jpg";

const Hero = () => {
  return (
    <section className="bg-black text-white">
      <div className=" h-screen mx-8 flex flex-col justify-center md:flex-row items-center">
        {/* Content Section */}
        <div className="w-full md:w-3/4 space-y-5 mt-10">
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
            Find your perfect ride today
          </h1>
          <p className="text-lg lg:text-2xl font-medium">
            over 500+ cards available
          </p>
          <p className="text-sm lg:text-base">
            lorem ipsum dolor sit amet Lorem ipsum dolor sit amet, consectetur
            adipisicing elit. A aperiam recusandae ratione ducimus molestias ab
            neque accusamus eveniet cumque corrupti.
          </p>

          <div className="flex gap-8">
            <button className="bg-primary py-1 px-4 rounded-md hover:scale-125 transition duration-150 ease-linearß">
              Explore More
            </button>
            <button className="border-2 py-1 px-4 rounded-md hover:bg-primary transition duration-200 ease-linearß">
              See Cars
            </button>
          </div>
        </div>
        {/* Image Section */}
        <div className="w-full md:2/4 mt-4">
          <img src={img_hero} alt="img_hero" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
