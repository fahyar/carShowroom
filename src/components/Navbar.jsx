import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AiOutlineClose } from "react-icons/ai";
import { RiMenuUnfoldFill } from "react-icons/ri";
import { GiSteeringWheel } from "react-icons/gi";
import ButtonPrimary from "./atoms/ButtonPrimary";
import Login from "./SignInForm/Login";

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const handleChange = () => {
    setMenu(!menu);
  };

  const handleSignInModal = () => {
    setSignInOpen(!signInOpen);
  };

  return (
    <header className="fixed w-full z-10 bg-secondary text-white py-4">
      {/* Desktop Navigation */}
      <nav className="container flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <GiSteeringWheel size={35} className="text-primary" />
          <h2>Car Showroom</h2>
        </Link>
        <div className="hidden md:flex items-center gap-8 font-medium text-xl">
          <Link
            to="/"
            className="hover:text-primary transition duration-200 ease-linear">
            Home
          </Link>
          <Link
            to="/About"
            className="hover:text-primary transition duration-200 ease-linear">
            About
          </Link>
          <Link
            to="/Cars"
            className="hover:text-primary transition duration-200 ease-linear">
            Our Cars
          </Link>
          <Link
            to="/Services"
            className="hover:text-primary transition duration-200 ease-linear">
            Services
          </Link>
          <ButtonPrimary
            onClick={handleSignInModal}
            className="hidden lg:flex md:flex border-2 border-primary text-lg hover:bg-primary ">
            Sign In
          </ButtonPrimary>
        </div>
        <div className="md:hidden flex items-center">
          {menu ? (
            <AiOutlineClose size={25} onClick={handleChange} />
          ) : (
            <RiMenuUnfoldFill size={25} onClick={handleChange} />
          )}
        </div>

        {signInOpen && (
          <div>
            <Login />
          </div>
        )}

        {/* responsive section */}
        <div
          className={` ${menu ? "translate-x-0" : "-translate-x-full"} 
                md:hidden flex flex-col absolute bg-secondary text-white left-0 top-16 font-semibold text-2xl text-center pt-8 pb-4 gap-8 w-3/4 h-fit rounded-br-xl transition-transform duration-300`}>
          <Link
            to="/"
            className="hover:text-primary transition duration-200 ease-linear">
            Home
          </Link>
          <Link
            to="/About"
            className="hover:text-primary transition duration-200 ease-linear">
            About Us
          </Link>
          <Link
            to="/Cars"
            className="hover:text-primary transition duration-200 ease-linear">
            Our Cars
          </Link>
          <Link
            to="/Services"
            className="hover:text-primary transition duration-200 ease-linear">
            Services
          </Link>

          <div>
            <ButtonPrimary className="border-2 border-primary py-1 px-4 rounded-md hover:bg-primary">
              Sign In
            </ButtonPrimary>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
