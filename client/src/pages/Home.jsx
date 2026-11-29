import React from 'react'
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import Problem from '../components/Problem';
import Features from '../components/Features';
import Steps from '../components/Steps';
import FAQ from '../components/FAQ';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <div className='min-h-screen'>
        <Navbar/>
        <Hero/>
        <Problem/>
        <Features/>
        <Steps/>
        <FAQ/>
        <CTA/>
        <Footer/>
        
      
    </div>
  )
}

export default Home
