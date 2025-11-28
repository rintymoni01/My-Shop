import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";

const Matrials = () => {
  return (
    <section className="px-10 mt-20 flex flex-col md:flex-row items-center container mx-auto justify-between md:gap-15 ">
      <div className=" mx-auto md:w-1/2 pb-35">
        <h3 className="text-lg md:w-1/2 font-semibold text-orange-500 ">
          PREMIUM SELECTION
        </h3>
        <h2 className="capitalize text-3xl font-bold my-4">
          Where quality meets style,<br />  and every  product tells <br /> a
          story.
        </h2>
        <p className="text-gray-500 text  dark:text-white  ">
          Discover outfits and accessories crafted with care, precision, and
          premium materials to ensure unmatched comfort and durability. Explore
          our exclusive range and experience the perfect fusion of quality,
          craftsmanship, and contemporary design.
        </p>
        <div className="flex justify-center text-base font-semibold items-center mt-5">
          <button className="text-sx text-orange-500 flex items-center gap-1 ">
            <p>View All</p>
            <IoIosArrowRoundForward />
          </button>
        </div>
      </div>
      <div className="md:w-1/2  grid grid-cols-2 md:grid-cols-3 md:items-end items-center gap-6">
      <div>
          <img className="h-50" src="/public/image/mekap.png" alt="" />
        <img className="h-60  rounded-3xl" src="/public/image/images3.jpg" alt="" />
      </div>
      <div className="md:col-span-2 col-span-1">
<img className="h-90 rounded-3xl w-90" src="/public/image/shartcollection.webp" alt="" />
      </div>
      </div>
    </section>
  );
};

export default Matrials;
