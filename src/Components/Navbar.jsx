import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaShoppingBag } from "react-icons/fa";
import { IoMenu } from "react-icons/io5";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/shop", label: "Shop" },
  { path: "/contact", label: "Contact" },
];

const NavItems = ({ togglMenu }) => {
  return (
    <ul className="flex flex-col md:flex-row items-center md:space-x-8 gap-8">
      {navItems.map((item, index) => (
        <li key={index} onClick={togglMenu}>
          <NavLink
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "text-orange-500 font-bold "
                : "hover:text-orange-500"
            }
          >
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

const Navbar = () => {
  const [isMenuOption, setIsMenuOption] = useState(false);
 const [isscrolled, setIsscrolled] = useState(false);
  const togglMenu = () => {
    setIsMenuOption((prevState) => !prevState);
  };


                    //  scroll bg color to navbar
  useEffect(()=>{
   const handleScroll =()=>{
    if(window.scrollY >50 ){
      setIsscrolled(true)
    }else{
      false
    }
   }

   window.addEventListener("scroll", handleScroll);
   return()=>{
    window.addEventListener("scroll", handleScroll);
   }

  },[])







  return (
    <header className={`fixed  top-0 left-0 right-0 z-50 transition text-white  duration-300 ease-in-out ${isscrolled ? "bg-black shadow-md":"bg-transparent "}` }>
      <nav className="container max-w-screen-2xl mx-auto flex justify-between items-center py-1 px-4">
        <img className="h-10 w-35" src="public/image/white-logo-reeni.png" alt="" />

        {/* hambergar menu mobile */}
        <div onClick={togglMenu} className="md:hidden cursor-pointer">
          {isMenuOption ? null : <IoMenu  className="text-white"/> }
        </div>

        <div className="hidden md:flex">
          <NavItems />
        </div>

        {/* mobile menu items */}
        <div
          className={`flex fixed top-0 left-0 w-full h-screen bg-black bg-opacity-80 
          space-y-8 text-white transition-transform transform flex-col 
          items-center justify-center ${
            isMenuOption ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="cursor-pointer absolute top-6 right-6" onClick={togglMenu}>
            <img className="bg-gray-800 text-white rounded-full" src="/image/Close.svg" alt="" />
          </div>

          <NavItems togglMenu={togglMenu} />
        </div>

        <div className="hidden md:block cursor-pointer relative">
         <FaShoppingBag  className="h-6 w-6"/> 
          <sup className="absolute top-0 -right-3 bg-orange-500 w-5 h-5 rounded-full flex items-center justify-center text-xs text-white">
            0
          </sup>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
