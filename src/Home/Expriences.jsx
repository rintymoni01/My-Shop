import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";

const Expriences = () => {
  return (
    <section className="px-25 my-24 flex flex-col md:flex-row items-center container mx-auto justify-between md:gap-20 ">
      <div className="md:w-1/2 md:h-[541px]  ">
        <img className="rounded-3xl" src="/public/image/shopping.jpg" alt="" />
      </div>
      <div className=" mx-auto md:w-1/2 pb-35">
        <h3 className="text-lg md:w-1/2 font-semibold text-orange-500 ">
          EXPERIENCES
        </h3>
        <h2 className="capitalize text-3xl font-bold my-4">
          Quality you can trust, designs <br /> you will love.
        </h2>
        <p className="text-gray-500 text  dark:text-white  ">
          Our products are crafted with premium materials to ensure long-lasting
          comfort and durability. Choose from our curated collection and
          experience the perfect blend of quality, comfort, and modern design.
        </p>
        <div className="flex justify-center text-base font-semibold items-center mt-8">
                   
                        <button className="text-sx text-orange-500 flex items-center gap-1 ">
                          
                          <p>Click Me</p>
                          <IoIosArrowRoundForward />
                       
                      </button>
                    </div>
      </div>
    </section>
  );
};

export default Expriences;
