import React from 'react';
import Products from './Products';

const Shop = () => {
  return (
    <>
      {/* Hero Section */}
      <section className='bg-[url("/image/bbg.jpg")] h-[60vh] w-full flex bg-center justify-center text-white bg-cover items-center'>
        <h1 className='text-4xl font-bold'>Shop Our Collection</h1>
      </section>

      {/* Products Section (Image এর নিচে) */}
      <Products headline="Your choice" />
    </>
  );
};

export default Shop;
