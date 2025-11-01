import React from "react";
import CarsCard from "./CarsCard";
import Cars from "../../pages/Cars";

const CarsCollection = () => {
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

  return (
    <section className="container pt-24">
      <div>
        <h1 className="font-bold text-4xl text-center">
          Our <span className="text-primary">Cars</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
        {carsData.map((item) => {
          return (
            <div>
              <CarsCard
                key={item.id}
                name={item.carsName}
                price={item.price}
                img={item.img}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CarsCollection;
