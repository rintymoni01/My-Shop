import React, { useEffect, useState } from 'react';
import { GoStarFill } from "react-icons/go";
import { FaStarHalfStroke } from "react-icons/fa6";
import { Link } from 'react-router';

const About = () => {
  const [products, setProducts] = useState([]); // FIXED STATE

  useEffect(() => {
    fetch("products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
   const [reviews, setReviews] = useState([]); // ✅ FIXED

  useEffect(() => {
    fetch("reviews.json")
      .then((res) => res.json())
      .then((data) => setReviews(data));
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className='bg-[url("/image/bbg.jpg")] h-[60vh] w-full pt-10 flex bg-center justify-center text-white bg-cover items-center'>
        <h1 className='text-4xl font-bold'>Explore Collection</h1>
      </section>

      {/* Products Section */}
   <div className='py-10'>
    <div className='text-center container mx-auto px-4 ' >
        <h3 className='text-3xl font-semibold pb-7'>Quality, style, and comfort —
            <br /> all in one collection.</h3>
    </div>
       <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-5 '>
        {products.slice(8,12).map((product, index) => (
          <div key={index} className=' border border-gray-300 w-80 rounded-lg pb-5 hover hover:scale-105 object-cover duration-300'>
            <img src={product.image} alt={product.name} className='w-80 h-80 rounded-lg' />
           <div className='pl-3 '>
             <p className='text-xl pt-3 font-semibold'>{product.name}</p>
            <div className='text-gray-600 flex gap-8 items-center py-2'>
                <p className='hover hover:text-orange-500'>{product.price}</p>
            <p className='hover hover:text-orange-500'>{product.rating}</p>
            </div>
            <div className='hover:bg-orange-400 w-30 text-center py-1 rounded-full hover:duration-300 border border-gray-300 bg-gray-100 hover:text-white '>
             <Link to="/shop"><button >Shop Now</button></Link>
           </div>
          </div>
           </div>
        ))}
      </div>
       <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-5 '>
        {products.slice(0,4).map((product, index) => (
          <div key={index} className=' border border-gray-300 w-80 rounded-lg pb-5 hover hover:scale-105 object-cover duration-300'>
            <img src={product.image} alt={product.name} className='w-80 h-80 rounded-lg' />
           <div className='pl-3 '>
             <p className='text-xl font-semibold pt-3'>{product.name}</p>
            <div className='text-gray-600 flex gap-8 items-center py-2'>
                <p className='hover hover:text-orange-500'>{product.price}</p>
            <p className='hover hover:text-orange-500'>{product.rating}</p>
            </div>
           <div className='hover:bg-orange-400 w-30 text-center py-1 rounded-full hover:duration-300 border border-gray-300 bg-gray-100 hover:text-white '>
             <Link to="/shop"><button >Shop Now</button></Link>
           </div>
          </div>
           </div>
        ))}
      </div>
   </div>
   <div>
<div className='flex flex-wrap gap-5 justify-center container mx-auto px-4'>
  {reviews.slice(0,3).map((review, index) => (
    <div
      key={index}
      className='flex flex-col items-center justify-center rounded-2xl border border-gray-300 p-4'
    >
      <img src={review.image} alt="" className=' object-cover rounded-full' />
      <div className='text-center mt-2'>
        <p className='font-semibold'>{review.name}</p>
        <p className='text-sm w-70'>{review.review}</p>
        <div className='flex text-orange-600 text-xs items-center justify-center mt-1'>
          <GoStarFill /><GoStarFill /><GoStarFill /><GoStarFill />
        </div>
      </div>
    </div>
  ))}
</div>

   </div>
    </>
  );
};

export default About;
