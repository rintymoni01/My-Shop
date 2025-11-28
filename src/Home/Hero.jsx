import React from 'react';
import { FaSearch } from 'react-icons/fa';
import TooltipButton from '../Components/TooltipButton';

const Hero = () => {
    return (
        <section className='bg-[url("/image/bbg.jpg")] h-screen bg-cover object-cover bg-center relative  text-white'>
             <div className='md:pt-48 pt-24 px-2 text-center md:w-1/2 mx-auto'>
                <h1 className='text-4xl font-medium lg-text-6xl lg:leading-tight leading-snug px-2 '>Step into the season with confidence
discover your signature look</h1>
<p className='lg:w-1/2 mx-auto text-xs py-5 text-gray-300 '>Step into the season with confidence and redefine your style.
Explore our  exclusive collection designed to elevate your true personality.</p>



{/* search field */}
<div  className='relative inline-block z-30'>
    <input type="text" placeholder='Search products' className='w-full placeholder:text-white text-xs md:w-80 px-6 py-2 rounded-full border border-gray-400 bg-white/25 focus:outline-none'/>

<div className='absolute right-3 top-1/2 transform -translate-y-1/2 p-1 bg-indigo-400 cursor-pointer rounded-full'>
    <FaSearch></FaSearch>
</div>
        </div>   
          </div>
{/* bottom shadow */} 
          <div className='absolute  inset-x-0 bottom-0 h-2/3 -mb-2 bg-gradient-to-t from-white via-transparent to-transparent'/>
{/*    
   hover button for display tooltip box */} 

  
 <div className='hidden xl:block absolute bottom-40 left-24'>
          <TooltipButton position="bottom"/>             
                      </div>
<div className='hidden xl:block absolute bottom-52 left-96'>
  <TooltipButton position="bottom"/>
</div>
<div className='hidden xl:block absolute bottom-37 right-[700px]'>
  <TooltipButton position="bottom"/>
</div>
          
        </section>
    );
};

export default Hero;