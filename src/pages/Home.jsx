import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Home/Hero/Hero";
import Feature from "../components/Home/Featured/Feature";
import WhyUs from "../components/Home/Whyus/WhyUs";
import OurMission from "../components/Home/Mission/OurMission";
import News from "../components/Home/News/News";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Feature />
      <WhyUs />
      <OurMission />
      <News />
      <Footer />
    </>
  );
};

export default Home;
