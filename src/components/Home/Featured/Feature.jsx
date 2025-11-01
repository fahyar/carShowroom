import React from "react";
import FeatureCard from "./FeatureCard";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Feature = () => {
  const carsData = [
    {
      id: 0,
      carsName: "Cadillac Escalade",
      img: "/src/assets/image/Cars/car1.png",
      price: "22,000",
    },
    {
      id: 1,
      carsName: "BMW 3 Series",
      img: "/src/assets/image/Cars/car2.png",
      price: "55,000",
    },
    {
      id: 2,
      carsName: "Mercedes",
      img: "/src/assets/image/Cars/car3.png",
      price: "75,500",
    },
    {
      id: 3,
      carsName: "BMW 7 Series",
      img: "/src/assets/image/Cars/car4.png",
      price: "56,000",
    },
    {
      id: 4,
      carsName: "Mercedes-Benz",
      img: "/src/assets/image/Cars/car5.png",
      price: "87,000",
    },
    {
      id: 5,
      carsName: "Range Rover",
      img: "/src/assets/image/Cars/car6.png",
      price: "80,000",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 3000,
    cssEase: "linear",
    arrows: true,
    responsive: [
      {
        breakpoint: 1023,
        setting: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        setting: {
          slidesToShow: 2,
          slideToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        setting: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
    ],
  };
  return (
    <div className="container mt-14">
      <h1 className="font-bold text-4xl text-center">
        Feature <span className="text-primary">Cars</span>
      </h1>

      <p className="text-center mt-2">Choose that suit you</p>

      <div className="mt-8">
        <Slider {...settings}>
          {carsData.map((item) => (
            <FeatureCard
              key={item.id}
              img={item.img}
              name={item.carsName}
              price={item.price}
            />
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Feature;
