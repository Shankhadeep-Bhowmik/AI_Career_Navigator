import React from 'react'
import Navbar from "../Components/Navbar.jsx";
import Hero from "../Components/Hero.jsx";
import HowItWorks from "../Components/HowItWorks.jsx";
import Features from "../Components/Features.jsx";
import Footer from "../Components/Footer.jsx";
const Home = () => {
  return (
    <div style={{backgroundColor:'rgb(2, 2, 60)'}}>
      <Navbar/>
      <Hero/>
      <HowItWorks/>
      <Features/>
      <Footer/>
    </div>
  )
}

export default Home
