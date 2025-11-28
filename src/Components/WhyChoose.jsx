import React from 'react';
import { MdArrowRightAlt } from "react-icons/md";

const WhyChoose = () => {
    return (
       <section className='section-container '>
<div className='my-24'>
   <div className=' grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center gap-8 md:grid-12 text-left'>
     <div>
        <h2 className='text-2xl font-bold'>Why <br /> Choose  Our 
         Product</h2>
    </div>
    <div>
      <div className=''>
          <h3  className='text-xl font-semibold mb-3'>Premium Quality Materials</h3>
        <p className='text-base  mb-2'>We use only premium-quality materials to ensure durability, comfort, and long-lasting performance.</p>
         <button className='text-sm text-orange-600 flex items-center'>
        <p >View More</p>
        <MdArrowRightAlt />
       </button>
      </div>
    </div>
    <div>
       <div>
         <h3 className='text-xl font-semibold mb-3'>Modern & Trendy Design</h3>
        <p  className='text-base  mb-2'>Crafted with a sleek and contemporary look, the design ensures you always stay ahead of the trend.</p>
        <button className='text-sm text-orange-600 flex items-center'>
        <p >View More</p>
        <MdArrowRightAlt />
       </button>
    </div>
       </div>
<div>
   <div>
     <h3 className='text-xl font-semibold mb-3'>Affordable Luxury</h3>
    <p className='text-base  mb-2'>Experience the perfect blend of quality and elegance with our products, crafted to deliver luxury at an affordable price.</p>
      <button className='text-sm text-orange-600 flex items-center'>
        <p >View More</p>
        <MdArrowRightAlt />
       </button>
</div>
   </div>
</div>
   </div>

       </section>
    );
};

export default WhyChoose;