import React from 'react';
import { TiStarFullOutline } from "react-icons/ti";
import { GoStar } from "react-icons/go";


const Rating = ({ rating }) => {
  const totalStars =5;
  return (
    <p className=" flex space-x-1 ">
     {
      Array.from({length:totalStars } , (_, index) =>{
        const starIndex = index+1;
        return  starIndex<= rating? (<TiStarFullOutline  key={index} className='text-yellow-500'/>):(<GoStar key={index} className='text-gray-400'/>)
      })
     }
    </p>
  );
};

export default Rating;