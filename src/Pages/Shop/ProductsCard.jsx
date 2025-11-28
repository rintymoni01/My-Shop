import React from 'react';
import Rating from '../../Components/Rating';
import { FaPlus } from "react-icons/fa6";

const ProductsCard = ({ product }) => {
  return (
    <div>
      <div className='bg-[#FAFAFA] '>
        <img className='h-80 w-90' src={product.image} alt="" />
      </div>
      <div className='p-6 bg-white dark:bg-black shadow-sm'>
        <h4 className='text-base mb-1'>{product.category}</h4>
        <h3 className='font-semibold text-xl mb-2'>{product.name}</h3>
        <Rating rating={product.rating}></Rating>
        <div className='mt-5 flex justify-between items-center'>
          <p className='text-gray-800 dark:text-white font-bold  text-lg'><sup>$</sup><span>{product.price}</span></p>
          <button className='bg-gray-800 text-white hover:bg-black/60 p-2 rounded-full'><FaPlus /></button>
        </div>
      </div>
    </div>
  );
};

export default ProductsCard;
