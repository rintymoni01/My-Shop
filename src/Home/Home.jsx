import React from 'react';
import Hero from './Hero';
import WhyChoose from '../Components/WhyChoose';
import Products from '../Pages/Shop/Products';
import Expriences from './Expriences';
import Matrials from './Matrials';
import Testimonial from './Testimonial';

const Home = () => {
    return (
        <div>
           <Hero></Hero>
           <WhyChoose/>
           <Products headline= "Best Selling Collection"/>
           <Expriences></Expriences>
           <Matrials></Matrials>
           <Testimonial></Testimonial>
        </div>
    );
};

export default Home;