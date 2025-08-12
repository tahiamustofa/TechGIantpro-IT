import React from 'react';
import Hero from '../components/Hero';
import AboutUs from '../components/AboutUs';
import InfiniteSlider from '../components/InfiniteSlider';



const Home = () => {
    return (
        <div>
           <Hero></Hero>
           <AboutUs></AboutUs>
           <InfiniteSlider></InfiniteSlider>
        </div>
    );
};

export default Home;