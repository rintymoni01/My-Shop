import React, { useEffect, useState } from "react";
import ProductsCard from "./ProductsCard";
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaPhone, FaMailBulk } from "react-icons/fa";
import { CgMail } from "react-icons/cg";

const Products = ({ headline }) => {
  // MUST MATCH JSON CATEGORY NAMES
  const categories = ["Jama", "Jewelry", "Shirt", "Jacket"];

  const [selectedCategory, setSelectedCategory] = useState("Jama");
  const [visibleProducts, setVisibleProducts] = useState(4);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // Filter products based on selected category
  const filterProducts = products.filter(
    (product) => product.category === selectedCategory
  );

  const loadMoreProducts = () => {
    setVisibleProducts((prev) => prev + 4);
  };

  return (
    <div>
      <div className="section-container">
        {/* Headline */}
        <h2 className="text-4xl font-bold text-center my-6">{headline}</h2>

        {/* Category tabs */}
        <div className="bg-[#EEEEEE] max-w-md mx-auto sm:rounded-full md:p-2.5 py-5 mb-16">
          <div className="flex flex-col sm:flex-row items-center md:justify-between justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleProducts(4);
                }}
                className={`py-1.5 sm:px-5 px-6 rounded-full transition-colors ${
                  selectedCategory === category
                    ? "bg-amber-500 text-white"
                    : "text-gray-700 hover:bg-amber-600 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products grid */}
        <div className="container mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filterProducts.slice(0, visibleProducts).map((product) => (
              <ProductsCard key={product.id} product={product} />
            ))}
          </div>

          {/* Load more button */}
          {visibleProducts < filterProducts.length && (
            <div className="flex justify-center items-center mt-8">
              <button
                onClick={loadMoreProducts}
                className="text-sm text-orange-500 flex items-center gap-1"
              >
                <p>View All</p>
                <IoIosArrowRoundForward />
              </button>
            </div>
          )}
        </div>


   <div className="py-10">
    <div className="bg-gray-100 ">
      <div className="flex items-center justify-center py-20">
      <div className="w-120"> 
         <h1 className="text-4xl font-bold mb-4">
    Explore Our Exclusive Collection
  </h1>
  <p className="text-gray-600 max-w-xl mx-auto">
    Handpicked Jama, stylish Kapor, and unique Juyelary — crafted to add elegance to your everyday wardrobe.
  </p>
      </div>
         <div className="flex gap-5 ">
         <div className="pt-35">
           <img className="h-110 w-100  rounded-2xl" src="/image/bbgg.jpg" alt="" />
         </div>
          <div className="flex flex-col gap-5">
            <img className="h-70 w-70  rounded-2xl" src="/image/bggb.jpg" alt="" />
            <img className="h-70 w-70  rounded-2xl" src="/image/bgb.jpg" alt="" />
          </div>
        </div>
   </div>

     </div>
   </div>
        {/* Contact / Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
          <a
            href="tel:+8801834XXXXXX"
            className="flex items-center gap-4 p-4 bg-white/90 rounded shadow hover:shadow-md transition"
          >
            <FaPhone className="text-2xl text-gray-800" />
            <div>
              <h3 className="font-semibold">Call Us</h3>
              <p className="text-sm text-gray-500">+880 1834XXXXXX</p>
            </div>
          </a>

          <a
            href="mailto:rintymoni@gmail.com"
            className="flex items-center gap-4 p-4 bg-white/90 rounded shadow hover:shadow-md transition"
          >
            <CgMail className="text-2xl text-gray-800" />
            <div>
              <h3 className="font-semibold">Email Support</h3>
              <p className="text-sm text-gray-500">rintymoni@gmail.com</p>
            </div>
          </a>

          <a
            href="#"
            className="flex items-center gap-4 p-4 bg-white/90 rounded shadow hover:shadow-md transition"
          >
            <FaMailBulk className="text-2xl text-gray-800" />
            <div>
              <h3 className="font-semibold">Visit Us</h3>
              <p className="text-sm text-gray-500">123 Mohakhali, Dhaka</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Products;
