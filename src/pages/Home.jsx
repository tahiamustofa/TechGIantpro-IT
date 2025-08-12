import React from 'react';
import Hero from '../components/Hero';
import AboutUs from '../components/AboutUs';
import InfiniteSlider from '../components/InfiniteSlider';
import OurServices from '../components/OurServices';
import TeamSection from '../components/TeamSection';
import InfoCards from '../components/InfoCards';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import NavigationBar from '../components/NavigationBar';



const Home = () => {
    return (
        <div className=''>
            <NavigationBar></NavigationBar>
           <Hero></Hero>
           <AboutUs></AboutUs>
           <InfiniteSlider></InfiniteSlider>
           <OurServices></OurServices>
           <TeamSection></TeamSection>
           <InfoCards></InfoCards>
           <ContactForm></ContactForm>
           <Footer></Footer>
        </div>
    );
};

export default Home;