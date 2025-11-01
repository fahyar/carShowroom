import React from "react";
import Approch from "./Approch";
import Vision from "./Vision";

const AboutUs = () => {
  return (
    <section className="container pt-24">
      <div>
        <h1 className="font-bold text-4xl text-center">
          About <span className="text-primary">Us</span>
        </h1>
      </div>

      <Vision />
      <Approch />
    </section>
  );
};

export default AboutUs;
