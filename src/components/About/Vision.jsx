import img_vision from "../../assets/image/vision.jpg";
import React from "react";

const Vision = () => {
  return (
    <div className="flex flex-col justify-center md:flex-row items-center gap-8 mt-16">
      {/* img section */}
      <div className="w-full md:2/5">
        <img src={img_vision} className="rounded-lg" alt="img" />
      </div>

      {/* content section */}
      <div className="w-full md:w-2/4 space-y-4">
        <h1 className="text-4xl font-bold"> Our Vision</h1>

        <h2 className="font-semibold text-lg lg:text-2xl">
          Empower individuals to achieve sustainable mobility solutions and
          inspire a positive impact on the environment.
        </h2>
        <p className="text-sm lg:text-base">lorem ipsum dolor sit amet</p>
        <p className="text-sm lg:text-base">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Adipisci
          maiores obcaecati est natus fugiat officiis, iste ut harum consequatur
          laboriosam praesentium non velit perferendis perspiciatis temporibus,
          error nemo itaque autem.
        </p>
      </div>
    </div>
  );
};

export default Vision;
